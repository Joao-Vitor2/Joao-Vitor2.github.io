export default function Sobre({ t, c, abrir }) {
  const p = c.perfil;
  return (
    <div className="app-sobre">
      <div className="app-sobre__topo">
        <div className="app-sobre__avatar" aria-hidden="true">JV</div>
        <div>
          <h1>{p.nome}</h1>
          <p className="app-sobre__titulo">{p.titulo}</p>
          <p className="app-sobre__local">{p.localizacao}</p>
        </div>
      </div>
      <p className="app-sobre__chamada">{c.sobre.chamada}</p>
      {c.sobre.paragrafos.map((texto) => (
        <p key={texto}>{texto}</p>
      ))}

      <h2>{t.conquistas}</h2>
      <ul className="app-sobre__conquistas">
        {c.conquistas.map((q) => (
          <li key={q.titulo}>
            <strong>{q.medalha}</strong>
            <span>{q.titulo}</span>
            <small>{q.texto}</small>
          </li>
        ))}
      </ul>

      <p className="app-sobre__fecho">{c.sobre.fecho}</p>
      <div className="app-sobre__acoes">
        <button type="button" className="botao-adw sugerido" onClick={() => abrir("projetos")}>
          {t.apps.projetos}
        </button>
        <button type="button" className="botao-adw" onClick={() => abrir("curriculo")}>
          {t.apps.curriculo}
        </button>
        <button type="button" className="botao-adw" onClick={() => abrir("terminal")}>
          {t.apps.terminal}
        </button>
        <button type="button" className="botao-adw" onClick={() => abrir("contato")}>
          {t.apps.contato}
        </button>
      </div>
    </div>
  );
}
