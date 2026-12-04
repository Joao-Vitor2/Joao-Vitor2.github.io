import { useEffect } from "react";
import { textos } from "./i18n.js";
import { conteudo } from "./data/conteudo.js";

const base = import.meta.env.BASE_URL;

// Versão simples: o portfólio inteiro numa página comum, sem boot e sem animações.
export default function Simples({ idioma, setIdioma }) {
  const t = textos[idioma];
  const c = conteudo[idioma];
  const p = c.perfil;

  useEffect(() => {
    document.documentElement.classList.add("rolavel");
    return () => document.documentElement.classList.remove("rolavel");
  }, []);

  const interativa = () => {
    const url = new URL(location.href);
    url.searchParams.delete("simples");
    location.href = url.toString();
  };

  return (
    <div className="simples">
      <header className="simples__topo">
        <div>
          <h1>{p.nome}</h1>
          <p className="simples__titulo">{p.titulo}</p>
          <p>{p.localizacao}</p>
        </div>
        <nav>
          <button type="button" onClick={() => setIdioma(idioma === "pt" ? "en" : "pt")}>
            {t.trocarIdioma}
          </button>
          <button type="button" className="sugerido" onClick={interativa}>
            {t.versaoSistema}
          </button>
        </nav>
      </header>

      <main>
        <section>
          <h2>{t.apps.sobre}</h2>
          <p className="simples__chamada">{c.sobre.chamada}</p>
          {c.sobre.paragrafos.map((x) => (
            <p key={x}>{x}</p>
          ))}
          <ul>
            {c.conquistas.map((q) => (
              <li key={q.titulo}>
                <strong>{q.medalha}</strong> · {q.titulo}: {q.texto}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.pastaProjetos}</h2>
          {c.projetos.map((pr) => (
            <article key={pr.id} className="simples__projeto">
              <h3>{pr.nome}</h3>
              <p className="simples__tag">
                {pr.tag}
                {pr.papel ? ` · ${pr.papel}` : ""}
              </p>
              {pr.midia?.[0]?.tipo === "video" && (
                <video controls preload="none" poster={pr.midia[0].capa ? base + pr.midia[0].capa : undefined}>
                  <source src={base + pr.midia[0].src} type="video/mp4" />
                </video>
              )}
              <p>{pr.resumo}</p>
              <ul>
                {pr.destaques.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="simples__stack">{pr.stack.join(" · ")}</p>
              <p>
                {pr.site && (
                  <a href={pr.site.url} target="_blank" rel="noreferrer">
                    {pr.site.texto}
                  </a>
                )}
                {pr.site && pr.repo && " · "}
                {pr.repo && (
                  <a href={pr.repo.url} target="_blank" rel="noreferrer">
                    {t.verCodigo}
                  </a>
                )}
                {!pr.repo && !pr.site && <small>{pr.nota}</small>}
              </p>
            </article>
          ))}
        </section>

        <section>
          <h2>{t.pastaEstudos}</h2>
          {c.aprendizados.map((a) => (
            <article key={a.repo} className="simples__projeto">
              <h3>{a.titulo}</h3>
              <p className="simples__tag">{a.area}</p>
              <p>{a.texto}</p>
              <a href={a.repo} target="_blank" rel="noreferrer">
                {t.verCodigo}
              </a>
            </article>
          ))}
        </section>

        <section>
          <h2>{t.experiencia}</h2>
          {c.experiencias.map((e) => (
            <article key={e.empresa}>
              <h3>
                {e.cargo} · {e.empresa} <small>{e.periodo}</small>
              </h3>
              <ul>
                {e.itens.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>
          ))}
          <h2>{t.formacao}</h2>
          <ul>
            {c.formacao.map((f) => (
              <li key={f.curso}>
                {f.curso} · {f.instituicao} ({f.periodo})
              </li>
            ))}
          </ul>
          <h2>{t.idiomasTitulo}</h2>
          <p>{c.idiomas.join(" · ")}</p>
        </section>

        <section>
          <h2>{t.apps.contato}</h2>
          <p>{p.fechamento}</p>
          <ul>
            <li>
              E-mail: <a href={`mailto:${p.email}`}>{p.email}</a>
            </li>
            <li>
              <a href={p.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </li>
            <li>
              GitHub: <a href={p.githubPrincipal.url} target="_blank" rel="noreferrer">{p.githubPrincipal.conta}</a> ·{" "}
              <a href={p.githubFaculdade.url} target="_blank" rel="noreferrer">{p.githubFaculdade.conta}</a>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
