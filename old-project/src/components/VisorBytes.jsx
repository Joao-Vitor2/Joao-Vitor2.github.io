import { useLayoutEffect, useRef, useState } from "react";
import { projetos } from "../data/conteudo.js";
import { bytesDe, caractere, hex } from "../bytes.js";
import { decodificar, poucoMovimento } from "../animacao.js";
import { abrirProjeto } from "../transicao.js";

const COLUNAS = 8;

// Todos os projetos em sequência, separados por uma quebra de linha (0A).
const memoria = projetos.flatMap((p, i) => {
  const trecho = bytesDe(p.bytes).map((valor) => ({ valor, projeto: p }));
  // Os separadores " | " ficam sem cor, para o intervalo do projeto aparecer.
  const separadores = new Set();
  trecho.forEach((b, j) => {
    if (b.valor === 0x7c) [j - 1, j, j + 1].forEach((k) => separadores.add(k));
  });
  const marcado = trecho.map((b, j) => (separadores.has(j) ? { valor: b.valor } : b));
  return i < projetos.length - 1 ? [...marcado, { valor: 0x0a }] : marcado;
});

const linhas = [];
for (let i = 0; i < memoria.length; i += COLUNAS) {
  linhas.push(memoria.slice(i, i + COLUNAS));
}

const vazias = (linha) => Array.from({ length: COLUNAS - linha.length }, (_, i) => i);

export default function VisorBytes() {
  const [ativo, setAtivo] = useState(projetos[0].id);
  const tabela = useRef(null);
  const passeio = useRef([]);

  const pararPasseio = () => {
    passeio.current.forEach(clearTimeout);
    passeio.current = [];
  };

  // Abertura: a memória carrega em onda e depois o realce passa uma vez por cada projeto.
  useLayoutEffect(() => {
    if (poucoMovimento()) return undefined;
    const itens = [...tabela.current.querySelectorAll("[data-onda]")].map((el) => {
      const [linha, coluna] = el.dataset.onda.split(",").map(Number);
      return { el, atraso: 150 + linha * 48 + coluna * 22 };
    });
    const encerrar = decodificar(itens);

    const volta = [...projetos.slice(1), projetos[0]];
    passeio.current = volta.map((p, i) => setTimeout(() => setAtivo(p.id), 1500 + i * 520));

    return () => {
      encerrar();
      pararPasseio();
    };
  }, []);

  const mostrar = (id) => {
    pararPasseio();
    setAtivo(id);
  };
  const classe = (b) => {
    if (!b.projeto) return "byte";
    return `byte byte--marcado ${b.projeto.cor}${b.projeto.id === ativo ? " byte--ativo" : ""}`;
  };
  const apontar = (b) => b.projeto && mostrar(b.projeto.id);
  const abrir = (e, b) => {
    if (!b.projeto) return;
    pararPasseio();
    abrirProjeto(e, b.projeto);
  };

  return (
    <div className="visor">
      <div className="visor__tabela mono" aria-hidden="true" ref={tabela}>
        <div className="visor__linha visor__linha--cabecalho">
          <span className="visor__endereco">offset</span>
          {Array.from({ length: COLUNAS }, (_, i) => (
            <span key={i} className="byte">
              {hex(i)}
            </span>
          ))}
          <span className="visor__corte" />
          <span className="visor__rotulo-texto">texto</span>
        </div>

        {linhas.map((linha, n) => (
          <div className="visor__linha" key={n}>
            <span className="visor__endereco">{hex(n * COLUNAS).padStart(4, "0")}</span>
            {linha.map((b, i) => (
              <span
                key={i}
                className={classe(b)}
                data-onda={`${n},${i}`}
                onPointerEnter={() => apontar(b)}
                onClick={(e) => abrir(e, b)}
              >
                {hex(b.valor)}
              </span>
            ))}
            {vazias(linha).map((i) => (
              <span key={`v${i}`} />
            ))}
            <span className="visor__corte" />
            {linha.map((b, i) => (
              <span
                key={`t${i}`}
                className={`letra ${classe(b)}`}
                data-onda={`${n},${i}`}
                onPointerEnter={() => apontar(b)}
                onClick={(e) => abrir(e, b)}
              >
                {caractere(b.valor)}
              </span>
            ))}
          </div>
        ))}
      </div>

      <ul className="legenda" aria-label="Projetos mostrados em bytes">
        {projetos.map((p) => (
          <li key={p.id}>
            <a
              className={`${p.cor}${p.id === ativo ? " legenda--ativa" : ""}`}
              href={`#${p.id}`}
              onPointerEnter={() => mostrar(p.id)}
              onFocus={() => mostrar(p.id)}
              onClick={(e) => {
                pararPasseio();
                abrirProjeto(e, p);
              }}
            >
              <strong>{p.nome}</strong>
              <span>{p.legenda}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="visor__explicacao">
        Estes são os bytes reais, em UTF-8, dos nomes e fatos dos projetos. Cada cor marca onde um
        projeto começa e termina.
      </p>
    </div>
  );
}
