import { Fragment, useRef } from "react";
import { perfil, conquistas } from "../data/conteudo.js";
import { useProfundidade } from "../rolagem.js";
import VisorBytes from "./VisorBytes.jsx";

export default function Hero() {
  const topo = useRef(null);
  useProfundidade(topo);

  return (
    <>
      <section ref={topo} className="hero" id="topo" aria-labelledby="titulo-hero">
        <div className="hero__texto">
          <p className="hero__titulo">{perfil.titulo}</p>
          {/* Cada palavra é um bloco para a manchete poder se montar; o texto lido continua o mesmo. */}
          <h1 id="titulo-hero">
            {perfil.chamada.split(" ").map((palavra, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="palavra" style={{ "--i": i }}>
                  {palavra}
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="hero__resumo">{perfil.resumo}</p>

          <div className="acoes">
            <a className="botao botao--cheio" href={`mailto:${perfil.email}`}>
              Falar comigo
            </a>
            <a className="botao" href="#projetos">
              Ver projetos
            </a>
          </div>

          <p className="hero__contas">
            <a href={perfil.githubPrincipal.url} target="_blank" rel="noreferrer">
              GitHub {perfil.githubPrincipal.conta}
            </a>
            <a href={perfil.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
            <span>
              Os trabalhos da faculdade estão em{" "}
              <a href={perfil.githubFaculdade.url} target="_blank" rel="noreferrer">
                {perfil.githubFaculdade.conta}
              </a>
              .
            </span>
          </p>
        </div>

        <VisorBytes />
      </section>

      <ul className="conquistas container" aria-label="Conquistas em competições">
        {conquistas.map((c, i) => (
          <li key={c.titulo} data-revela="sobe" style={{ "--atraso": `${i * 90}ms` }}>
            <span className="conquistas__posicao">{c.medalha}</span>
            <strong>{c.titulo}</strong>
            <span>{c.texto}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
