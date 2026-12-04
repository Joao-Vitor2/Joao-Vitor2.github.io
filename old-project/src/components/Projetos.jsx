import { Fragment, useRef } from "react";
import { projetos } from "../data/conteudo.js";
import { useBaralho } from "../rolagem.js";
import { bytesDe, hex } from "../bytes.js";
import IconeSeta from "./IconeSeta.jsx";

// Os vídeos ficam na raiz do site (public/ do portfólio novo), não são duplicados aqui.
const base = "/";

function Projeto({ p }) {
  return (
    <article className={`projeto projeto--${p.id} ${p.cor}`} aria-labelledby={`nome-${p.id}`}>
      {/* A faixa de cor se desenha da esquerda para a direita quando o capítulo chega. */}
      <span className="projeto__faixa" data-revela="faixa" aria-hidden="true" />

      <div className="container projeto__grade">
        <header className="projeto__topo" data-revela="sobe">
          <p className="projeto__bytes mono" data-decodifica="" aria-hidden="true">
            {bytesDe(p.nome).map((b, i) => (
              <span key={i}>{hex(b)}</span>
            ))}
          </p>
          <h3 id={`nome-${p.id}`} tabIndex={-1}>
            {p.nome}
          </h3>
          <p className="projeto__tag">{p.tag}</p>
        </header>

        {p.numero && (
          <p className="projeto__numero" data-revela="sobe" style={{ "--atraso": "140ms" }}>
            <strong>{p.numero.valor}</strong>
            <span>{p.numero.rotulo}</span>
          </p>
        )}

        {p.video && (
          <div className="projeto__video" data-revela="cresce" style={{ "--atraso": "140ms" }}>
            <video
              controls
              preload="none"
              poster={base + p.capa}
              width="848"
              height="478"
              aria-label={`Demonstração do ${p.nome}`}
            >
              <source src={base + p.video} type="video/mp4" />
              Seu navegador não suporta o elemento de vídeo.
            </video>
          </div>
        )}

        <div className="projeto__corpo" data-revela="sobe" style={{ "--atraso": "90ms" }}>
          <p className="projeto__resumo">{p.resumo}</p>

          <ul className="projeto__destaques">
            {p.destaques.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <ul className="pilha mono" aria-label="Tecnologias usadas">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className="projeto__rodape">
            {p.site && (
              <a className="botao botao--cheio" href={p.site.url} target="_blank" rel="noreferrer">
                {p.site.texto}
              </a>
            )}
            {p.repo && (
              <a className="botao" href={p.repo.url} target="_blank" rel="noreferrer">
                Ver código em {p.repo.conta} <IconeSeta />
              </a>
            )}
            <p className="projeto__nota">{p.nota}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projetos() {
  const baralho = useRef(null);
  useBaralho(baralho);

  return (
    <section id="projetos" aria-labelledby="titulo-projetos">
      <div className="container abertura" data-revela="sobe">
        <h2 id="titulo-projetos">Projetos em destaque</h2>
        <p>
          Sem Patrão e Pizzaria Ávalos seguem em repositório privado. Datathon e DATAMOL têm código
          público.
        </p>
      </div>
      <div ref={baralho} className="baralho">
        {projetos.map((p) => (
          <Fragment key={p.id}>
            {/* A âncora fica no lugar natural do capítulo; o capítulo em si gruda na tela. */}
            <span className="ancora" id={p.id} />
            <Projeto p={p} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
