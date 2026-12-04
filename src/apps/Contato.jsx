import { useState } from "react";

export default function Contato({ t, c }) {
  const p = c.perfil;
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(p.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      /* sem permissão de área de transferência: o link mailto continua ali */
    }
  };

  return (
    <div className="app-contato">
      <h1>{t.escrevaMe}</h1>
      <p>{p.fechamento}</p>
      <ul className="lista-adw">
        <li>
          <span>E-mail</span>
          <a href={`mailto:${p.email}`}>{p.email}</a>
          <button type="button" className="botao-adw pequeno" onClick={copiar}>
            {copiado ? t.copiado : t.copiar}
          </button>
        </li>
        <li>
          <span>LinkedIn</span>
          <a href={p.linkedin} target="_blank" rel="noreferrer">
            João Vitor Lucas Schmidt
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={p.githubPrincipal.url} target="_blank" rel="noreferrer">
            {p.githubPrincipal.conta}
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={p.githubFaculdade.url} target="_blank" rel="noreferrer">
            {p.githubFaculdade.conta}
          </a>
        </li>
      </ul>
      <a className="botao-adw sugerido grande" href={`mailto:${p.email}`}>
        {t.escrevaMe}
      </a>
    </div>
  );
}
