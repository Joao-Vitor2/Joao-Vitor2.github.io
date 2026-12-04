import { useCallback, useEffect, useRef, useState } from "react";
import { tocarSom } from "../preferencias.js";

const COLS = 24;
const ROWS = 14;
const DIRS = {
  ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
  ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
  ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
  ArrowRight: [1, 0], d: [1, 0], D: [1, 0],
};

function novaComida(cobra) {
  for (;;) {
    const p = [Math.floor(Math.random() * COLS), Math.floor(Math.random() * ROWS)];
    if (!cobra.some(([x, y]) => x === p[0] && y === p[1])) return p;
  }
}

function estadoInicial() {
  const cobra = [[6, 7], [5, 7], [4, 7]];
  return { cobra, dir: [1, 0], prox: [1, 0], comida: novaComida(cobra), pontos: 0 };
}

// Minijogo do terminal, desenhado numa grade com as cores do terminal.
export default function Snake({ t, aoSair }) {
  const estado = useRef(null);
  if (!estado.current) estado.current = estadoInicial();
  const [, redesenhar] = useState(0);
  const [fim, setFim] = useState(false);
  const caixa = useRef(null);
  const toque = useRef(null);

  const iniciar = useCallback(() => {
    estado.current = estadoInicial();
    setFim(false);
    redesenhar((n) => n + 1);
  }, []);

  useEffect(() => {
    caixa.current?.focus();
  }, []);

  useEffect(() => {
    if (fim) return;
    const id = setInterval(() => {
      const s = estado.current;
      s.dir = s.prox;
      const [hx, hy] = s.cobra[0];
      const cabeca = [hx + s.dir[0], hy + s.dir[1]];
      const bateu =
        cabeca[0] < 0 || cabeca[0] >= COLS || cabeca[1] < 0 || cabeca[1] >= ROWS ||
        s.cobra.some(([x, y]) => x === cabeca[0] && y === cabeca[1]);
      if (bateu) {
        tocarSom("fim");
        setFim(true);
        return;
      }
      s.cobra.unshift(cabeca);
      if (cabeca[0] === s.comida[0] && cabeca[1] === s.comida[1]) {
        s.pontos += 10;
        s.comida = novaComida(s.cobra);
        tocarSom("comer");
      } else {
        s.cobra.pop();
      }
      redesenhar((n) => n + 1);
    }, 120);
    return () => clearInterval(id);
  }, [fim]);

  const mudar = (d) => {
    const s = estado.current;
    if (!s || (d[0] === -s.dir[0] && d[1] === -s.dir[1])) return;
    s.prox = d;
  };

  const tecla = (e) => {
    e.stopPropagation();
    if (e.key === "q" || e.key === "Q" || e.key === "Escape") {
      e.preventDefault();
      return aoSair(estado.current?.pontos ?? 0);
    }
    if (fim && (e.key === "Enter" || e.key === " ")) return iniciar();
    const d = DIRS[e.key];
    if (d) {
      e.preventDefault();
      mudar(d);
    }
  };

  const s = estado.current;
  if (!s) return null;
  const celulas = [];
  const corpo = new Set(s.cobra.slice(1).map(([x, y]) => x + "," + y));
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const k = x + "," + y;
      const cls =
        s.cobra[0][0] === x && s.cobra[0][1] === y ? "h" : corpo.has(k) ? "c" : s.comida[0] === x && s.comida[1] === y ? "f" : "";
      celulas.push(<span key={k} className={cls} />);
    }
  }

  return (
    <div
      ref={caixa}
      className="snake"
      tabIndex={0}
      onKeyDown={tecla}
      onPointerDown={(e) => (toque.current = [e.clientX, e.clientY])}
      onPointerUp={(e) => {
        if (!toque.current) return;
        const dx = e.clientX - toque.current[0];
        const dy = e.clientY - toque.current[1];
        toque.current = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
        mudar(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
      }}
    >
      <p className="snake__titulo">{t.snakeTitulo}</p>
      <div className="snake__tela" aria-hidden="true">{celulas}</div>
      <p>
        {t.pontos}: {s.pontos} {fim && <span className="snake__fim">· {t.snakeFim}</span>}
      </p>
      <div className="snake__controles">
        <button type="button" onClick={() => mudar([0, -1])} aria-label="up">▲</button>
        <button type="button" onClick={() => mudar([-1, 0])} aria-label="left">◀</button>
        <button type="button" onClick={() => mudar([1, 0])} aria-label="right">▶</button>
        <button type="button" onClick={() => mudar([0, 1])} aria-label="down">▼</button>
        {fim ? (
          <button type="button" onClick={iniciar}>↻</button>
        ) : null}
        <button type="button" onClick={() => aoSair(s.pontos)}>Q</button>
      </div>
    </div>
  );
}
