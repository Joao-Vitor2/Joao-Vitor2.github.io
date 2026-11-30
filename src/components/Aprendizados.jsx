import { aprendizados } from "../data/conteudo.js";
import IconeSeta from "./IconeSeta.jsx";

export default function Aprendizados() {
  return (
    <section className="secao" id="faculdade" aria-labelledby="titulo-faculdade">
      <div className="container">
        <div className="abertura" data-revela="sobe">
          <h2 id="titulo-faculdade">O que aprendi na faculdade</h2>
          <p>Cada matéria do curso de Ciência de Dados e IA virou um repositório público.</p>
        </div>
        <ul className="materias">
          {aprendizados.map((a) => (
            <li key={a.titulo} data-revela="sobe">
              <p className="materias__area">{a.area}</p>
              <div>
                <h3>{a.titulo}</h3>
                <p>{a.texto}</p>
                <ul className="pilha mono" aria-label="Tópicos">
                  {a.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <a className="link-seta" href={a.repo} target="_blank" rel="noreferrer">
                Ver repositório <IconeSeta />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
