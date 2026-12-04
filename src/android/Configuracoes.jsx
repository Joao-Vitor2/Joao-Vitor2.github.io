import { usePreferencia } from "../preferencias.js";

// App de Configurações: idioma, som, efeito de monitor, bloquear, reiniciar e "Sobre o telefone".
export default function Configuracoes({ t, ta, idioma, setIdioma, aoReiniciar, aoBloquear }) {
  const [som, setSom] = usePreferencia("som", true);
  const [crt, setCrt] = usePreferencia("crt", true);

  return (
    <div className="and-config">
      <h2>{ta.idiomaSistema}</h2>
      <div className="and-config__grupo" role="radiogroup" aria-label={ta.idiomaSistema}>
        {[
          ["en", "English (United States)"],
          ["pt", "Português (Brasil)"],
        ].map(([id, nome]) => (
          <label key={id}>
            <input type="radio" name="idioma-sistema" checked={idioma === id} onChange={() => setIdioma(id)} />
            <span>{nome}</span>
          </label>
        ))}
      </div>

      <div className="and-config__grupo">
        {[
          [t.som, som, setSom],
          [t.crt, crt, setCrt],
        ].map(([nome, valor, definir]) => (
          <label key={nome} className="and-config__chave">
            <span>{nome}</span>
            <input type="checkbox" role="switch" checked={valor} onChange={() => definir(!valor)} />
          </label>
        ))}
      </div>

      <div className="and-config__grupo">
        <button type="button" onClick={aoBloquear}>
          <strong>{ta.bloquearTela}</strong>
          <small>{ta.bloquearTexto}</small>
        </button>
        <button type="button" onClick={aoReiniciar}>
          <strong>{ta.reiniciar}</strong>
          <small>{ta.reiniciarTexto}</small>
        </button>
      </div>

      <h2>{ta.sobreTelefone}</h2>
      <dl className="and-config__grupo and-config__dados">
        <div>
          <dt>{ta.versao}</dt>
          <dd>15 · Portfolio build</dd>
        </div>
        <div>
          <dt>{ta.compilacao}</dt>
          <dd>AP4A.261203</dd>
        </div>
        <div>
          <dt>Kernel</dt>
          <dd>6.6.50-android15 (joao@palhoca)</dd>
        </div>
      </dl>
    </div>
  );
}
