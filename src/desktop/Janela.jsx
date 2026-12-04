import { useRef, useState } from "react";
import { createPortal } from "react-dom";

const TOPO = 34; // barra superior
const BASE = 84; // espaço do dock

// Retângulo de encaixe: arrastar até a borda esquerda/direita ocupa metade da tela; até o topo, maximiza.
function encaixe(lado) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const h = vh - TOPO - BASE;
  if (lado === "esq") return { x: 0, y: TOPO, w: Math.round(vw / 2), h };
  if (lado === "dir") return { x: Math.round(vw / 2), y: TOPO, w: Math.round(vw / 2), h };
  return { x: 0, y: TOPO, w: vw, h };
}

// Janela no estilo GNOME. Arrasta pela barra, maximiza com clique duplo; no celular ocupa a tela.
export default function Janela({ janela, titulo, Icone, ativa, t, aoFocar, aoFechar, aoAlterar, children }) {
  const arrasto = useRef(null);
  const ref = useRef(null);
  const [previa, setPrevia] = useState(null);

  const inicio = (e) => {
    if (e.button !== 0 || e.target.closest("button") || window.innerWidth < 720) return;
    // Arrastar uma janela maximizada ou encaixada a solta de volta ao tamanho anterior.
    if (janela.max || janela.lado) {
      const antes = janela.antes || { w: 720, h: 480 };
      const x = Math.max(0, e.clientX - antes.w / 2);
      aoAlterar({ max: false, lado: null, x, y: TOPO, w: antes.w, h: antes.h });
      arrasto.current = { px: e.clientX, py: e.clientY, x, y: TOPO };
    } else {
      arrasto.current = { px: e.clientX, py: e.clientY, x: janela.x, y: janela.y };
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const mover = (e) => {
    const a = arrasto.current;
    if (!a) return;
    const x = Math.min(window.innerWidth - 80, Math.max(-janela.w + 80, a.x + e.clientX - a.px));
    const y = Math.min(window.innerHeight - 80, Math.max(TOPO, a.y + e.clientY - a.py));
    ref.current.style.transform = `translate(${x - a.x}px, ${y - a.y}px)`;
    a.nx = x;
    a.ny = y;
    const lado = e.clientX <= 6 ? "esq" : e.clientX >= window.innerWidth - 6 ? "dir" : e.clientY <= TOPO + 4 ? "topo" : null;
    a.lado = lado;
    setPrevia(lado);
  };

  const fim = () => {
    const a = arrasto.current;
    arrasto.current = null;
    setPrevia(null);
    if (!a || a.nx === undefined) return;
    ref.current.style.transform = "";
    if (a.lado === "topo") {
      aoAlterar({ max: true, antes: { w: janela.w, h: janela.h }, x: a.nx, y: a.ny });
    } else if (a.lado) {
      aoAlterar({ ...encaixe(a.lado), lado: a.lado, antes: { w: janela.w, h: janela.h } });
    } else {
      aoAlterar({ x: a.nx, y: a.ny });
    }
  };

  // Tamanho final depois de o usuário redimensionar pelo canto.
  const soltarTamanho = () => {
    const el = ref.current;
    if (!el || janela.max) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    if (Math.abs(w - janela.w) > 1 || Math.abs(h - janela.h) > 1) aoAlterar({ w, h, lado: null });
  };

  const alternarMax = () =>
    aoAlterar(janela.max ? { max: false } : { max: true, antes: { w: janela.w, h: janela.h } });

  const estilo = janela.max
    ? { zIndex: janela.z }
    : { zIndex: janela.z, left: janela.x, top: janela.y, width: janela.w, height: janela.h };

  return (
    <>
      <section
        ref={ref}
        className={"janela" + (ativa ? " ativa" : "") + (janela.max ? " max" : "") + (janela.min ? " min" : "") + (janela.lado ? " encaixada" : "")}
        style={estilo}
        aria-label={titulo}
        aria-hidden={janela.min || undefined}
        onPointerDown={aoFocar}
        onPointerUp={soltarTamanho}
      >
        <header
          className="janela__barra"
          onPointerDown={inicio}
          onPointerMove={mover}
          onPointerUp={fim}
          onPointerCancel={fim}
          onDoubleClick={(e) => !e.target.closest("button") && alternarMax()}
        >
          <span className="janela__icone">
            <Icone />
          </span>
          <h2 className="janela__titulo">{titulo}</h2>
          <div className="janela__botoes">
            <button type="button" aria-label={t.minimizar} title={t.minimizar} onClick={() => aoAlterar({ min: true })}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 11h8" /></svg>
            </button>
            <button type="button" aria-label={t.maximizar} title={t.maximizar} onClick={alternarMax}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="4" width="8" height="8" rx="1" /></svg>
            </button>
            <button type="button" aria-label={t.fechar} title={t.fechar} onClick={aoFechar}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 5l6 6M11 5l-6 6" /></svg>
            </button>
          </div>
        </header>
        <div className="janela__conteudo">{children}</div>
      </section>
      {previa &&
        createPortal(
          <div
            className="encaixe-previa"
            style={(() => {
              const r = encaixe(previa);
              return { left: r.x + 6, top: r.y + 6, width: r.w - 12, height: r.h - 12 };
            })()}
            aria-hidden="true"
          />,
          document.body,
        )}
    </>
  );
}
