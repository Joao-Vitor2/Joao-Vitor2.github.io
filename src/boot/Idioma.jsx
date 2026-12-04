import { useEffect, useRef, useState } from "react";
import { Caixa, TelaTexto } from "./util.jsx";
import { textos } from "../i18n.js";

const IDIOMAS = [
  { id: "en", rotulo: "English", nativo: "English" },
  { id: "pt", rotulo: "Portuguese (Brazil)", nativo: "Português do Brasil" },
];

export default function Idioma({ inicial, aoEscolher, aoVoltar }) {
  const [sel, setSel] = useState(Math.max(0, IDIOMAS.findIndex((i) => i.id === inicial)));
  const refs = useRef([]);
  // A tela muda de idioma conforme a seleção, como uma prévia.
  const t = textos[IDIOMAS[sel].id];

  useEffect(() => {
    refs.current[sel]?.focus();
  }, [sel]);

  const tecla = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(IDIOMAS.length - 1, s + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === "Escape") {
      aoVoltar();
    }
  };

  return (
    <TelaTexto>
      <Caixa titulo={t.idiomaTitulo} pergunta largura="min(40rem, 94vw)">
        <p>{t.idiomaTexto}</p>
        <p className="tui__rotulo">{t.idiomaRotulo}</p>
        <div className="tui__lista" role="listbox" aria-label={t.idiomaRotulo} onKeyDown={tecla}>
          {IDIOMAS.map((l, i) => (
            <button
              key={l.id}
              ref={(el) => (refs.current[i] = el)}
              type="button"
              role="option"
              aria-selected={i === sel}
              className={"tui__opcao" + (i === sel ? " ativo" : "")}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => aoEscolher(l.id)}
            >
              <span>{l.rotulo}</span>
              <span>-</span>
              <span>{l.nativo}</span>
            </button>
          ))}
        </div>
        <div className="tui__botoes">
          <button type="button" className="tui__botao" onClick={aoVoltar}>
            {t.voltar}
          </button>
          <button type="button" className="tui__botao" onClick={() => aoEscolher(IDIOMAS[sel].id)}>
            {t.continuar}
          </button>
        </div>
      </Caixa>
    </TelaTexto>
  );
}
