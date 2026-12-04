import { experiencias, formacao, idiomas } from "../data/conteudo.js";

export default function Trajetoria() {
  return (
    <section className="secao" id="trajetoria" aria-labelledby="titulo-trajetoria">
      <div className="container">
        <div className="abertura" data-revela="sobe">
          <h2 id="titulo-trajetoria">Trajetória</h2>
        </div>

        <div className="trajetoria">
          <div>
            <h3 className="subtitulo">Experiência</h3>
            <ol className="registros">
              {experiencias.map((e) => (
                <li key={e.empresa} data-revela="sobe">
                  <p className="registros__periodo mono">{e.periodo}</p>
                  <h4>
                    {e.cargo} · {e.empresa}
                  </h4>
                  <ul>
                    {e.itens.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="subtitulo">Formação</h3>
            <ol className="registros">
              {formacao.map((f) => (
                <li key={f.curso} data-revela="sobe">
                  <p className="registros__periodo mono">{f.periodo}</p>
                  <h4>{f.curso}</h4>
                  <p>{f.instituicao}</p>
                </li>
              ))}
            </ol>

            <h3 className="subtitulo">Idiomas</h3>
            <ul className="pilha mono" aria-label="Idiomas">
              {idiomas.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
