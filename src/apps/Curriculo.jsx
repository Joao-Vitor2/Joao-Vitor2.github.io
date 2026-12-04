// Visualizador de documento: o currículo como uma folha de papel.
export default function Curriculo({ t, c }) {
  const p = c.perfil;
  return (
    <div className="leitor">
      <article className="folha">
        <header className="folha__topo">
          <h1>{p.nome}</h1>
          <p>{p.titulo}</p>
          <p className="folha__contato">
            {p.localizacao} · <a href={`mailto:${p.email}`}>{p.email}</a> ·{" "}
            <a href={p.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> ·{" "}
            <a href={p.githubPrincipal.url} target="_blank" rel="noreferrer">github.com/{p.githubPrincipal.conta}</a>
          </p>
        </header>
        <p>{p.resumo}</p>

        <h2>{t.experiencia}</h2>
        {c.experiencias.map((e) => (
          <section key={e.empresa} className="folha__bloco">
            <h3>
              {e.cargo} · {e.empresa} <span>{e.periodo}</span>
            </h3>
            <ul>
              {e.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}

        <h2>{t.conquistas}</h2>
        <ul>
          {c.conquistas.map((q) => (
            <li key={q.titulo}>
              <strong>{q.medalha}</strong> · {q.titulo}: {q.texto}
            </li>
          ))}
        </ul>

        <h2>{t.pastaProjetos}</h2>
        <ul>
          {c.projetos.map((pr) => (
            <li key={pr.id}>
              <strong>{pr.nome}</strong> · {pr.tag}. {pr.stack.join(", ")}.
            </li>
          ))}
        </ul>

        <h2>{t.formacao}</h2>
        {c.formacao.map((f) => (
          <section key={f.curso} className="folha__bloco">
            <h3>
              {f.curso} · {f.instituicao} <span>{f.periodo}</span>
            </h3>
          </section>
        ))}

        <h2>{t.idiomasTitulo}</h2>
        <p>{c.idiomas.join(" · ")}</p>
      </article>
    </div>
  );
}
