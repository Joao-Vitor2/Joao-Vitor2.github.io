import { useEffect, useRef } from "react";

// Quem pediu menos movimento no sistema vê as animações bem mais curtas.
export const fator =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ? 0.25
    : 1;

export const esperar = (ms) => new Promise((r) => setTimeout(r, ms * fator));

// Roda uma sequência assíncrona; `vivo()` diz se o componente ainda está na tela.
export function useSequencia(roteiro, deps = []) {
  useEffect(() => {
    let ativo = true;
    roteiro(() => ativo);
    return () => {
      ativo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

// Esc pula a animação atual.
export function usePular(aoPular) {
  const ref = useRef(aoPular);
  ref.current = aoPular;
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Escape") ref.current();
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);
}

export function BotaoPular({ aoPular, rotulo = "Skip" }) {
  return (
    <button type="button" className="pular-anim" onClick={aoPular}>
      {rotulo} <kbd>Esc</kbd>
    </button>
  );
}

// Tela do instalador em modo texto: fundo azul, caixa cinza e linha de ajuda embaixo.
export function TelaTexto({ children, ajuda }) {
  return (
    <div className="tui" role="application">
      <div className="tui__centro">{children}</div>
      <div className="tui__ajuda">
        {ajuda ?? "<Tab> moves; <Space> selects; <Enter> activates buttons"}
      </div>
    </div>
  );
}

export function Caixa({ titulo, children, largura, pergunta }) {
  return (
    <section className="tui__caixa" style={largura ? { width: largura } : undefined} aria-label={titulo}>
      <h1 className="tui__titulo">
        <span>{pergunta ? "[!!] " : ""}{titulo}</span>
      </h1>
      <div className="tui__corpo">{children}</div>
    </section>
  );
}

export function Barra({ valor }) {
  const v = Math.max(0, Math.min(100, Math.round(valor)));
  return (
    <div className="tui__barra" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <div className="tui__barra-cheia" style={{ width: v + "%" }} />
      <span className="tui__barra-num">{v}%</span>
    </div>
  );
}
