import { useEffect, useState } from "react";
import { textosAndroid } from "./textos.js";

const IDIOMAS = [
  { id: "en", rotulo: "English (United States)" },
  { id: "pt", rotulo: "Português (Brasil)" },
];

// Primeira tela do assistente de configuração: "Olá", escolha de idioma e botão Começar.
export default function BoasVindas({ inicial, aoEscolher, aoVoltar }) {
  const [sel, setSel] = useState(inicial === "pt" ? "pt" : "en");
  const [saudacao, setSaudacao] = useState(0);
  const t = textosAndroid[sel];

  // A saudação alterna entre os idiomas, como no assistente real.
  useEffect(() => {
    const i = setInterval(() => setSaudacao((s) => s + 1), 2200);
    return () => clearInterval(i);
  }, []);
  const ola = [textosAndroid.en.ola, textosAndroid.pt.ola][saudacao % 2];

  return (
    <div className="and-tela claro and-boasvindas">
      <div className="and-tela__corpo">
        <h1 key={ola} className="and-boasvindas__ola">
          {ola}
        </h1>
        <p className="and-tela__sub">{t.boasVindas}</p>

        <fieldset className="and-idiomas">
          <legend>{t.idioma}</legend>
          {IDIOMAS.map((l) => (
            <label key={l.id} className={sel === l.id ? "ativo" : ""}>
              <input type="radio" name="idioma" value={l.id} checked={sel === l.id} onChange={() => setSel(l.id)} />
              <span>{l.rotulo}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="and-tela__rodape">
        <button type="button" className="and-botao texto" onClick={aoVoltar}>
          {textosAndroid[sel].voltar}
        </button>
        <button type="button" className="and-botao" onClick={() => aoEscolher(sel)}>
          {t.comecar}
        </button>
      </div>
    </div>
  );
}
