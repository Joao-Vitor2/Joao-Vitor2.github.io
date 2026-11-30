import { useRef } from "react";
import { perfil } from "../data/conteudo.js";
import { useAbertura } from "../rolagem.js";

export default function Contato() {
  const [usuario, dominio] = perfil.email.split("@");
  const area = useRef(null);
  useAbertura(area);

  return (
    <section ref={area} className="contato" id="contato" aria-labelledby="titulo-contato">
      <div className="container contato__grade">
        <div data-revela="sobe">
          <h2 id="titulo-contato">Vamos conversar</h2>
          <p>
            {perfil.fechamento} Moro em {perfil.localizacao}.
          </p>
        </div>
        <div data-revela="sobe" style={{ "--atraso": "110ms" }}>
          <a className="contato__email" href={`mailto:${perfil.email}`}>
            {usuario}
            <wbr />@{dominio}
          </a>
          <ul className="contato__links">
            <li>
              <a href={perfil.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
