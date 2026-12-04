import { useEffect, useMemo, useRef, useState } from "react";
import { listarProgramas } from "../data/programas.js";

// Central de programas: cada ferramenta aparece "instalada", com os projetos onde foi usada.
export default function Programas({ t, c, idioma, abrir, arg }) {
  const categorias = useMemo(() => listarProgramas(c, idioma), [c, idioma]);
  const [filtro, setFiltro] = useState("todos");
  const [destaque, setDestaque] = useState(null);
  const refs = useRef({});
  const total = categorias.reduce((n, cat) => n + cat.itens.length, 0);

  useEffect(() => {
    if (!arg?.programa) return;
    setFiltro("todos");
    setDestaque(arg.programa);
    const t0 = setTimeout(() => refs.current[arg.programa]?.scrollIntoView({ block: "center", behavior: "smooth" }), 80);
    return () => clearTimeout(t0);
  }, [arg]);

  const visiveis = filtro === "todos" ? categorias : categorias.filter((cat) => cat.id === filtro);

  const abrirFonte = (f) =>
    abrir("projetos", f.tipo === "projeto" ? { projeto: f.id } : { estudo: f.id });

  return (
    <div className="programas">
      <header className="programas__topo">
        <h1>{t.apps.programas}</h1>
        <p>{t.programasSub(total)}</p>
        <div className="programas__filtros" role="tablist">
          <button type="button" role="tab" aria-selected={filtro === "todos"} className={filtro === "todos" ? "ativo" : ""} onClick={() => setFiltro("todos")}>
            {idioma === "pt" ? "Todos" : "All"}
          </button>
          {categorias.map((cat) => (
            <button key={cat.id} type="button" role="tab" aria-selected={filtro === cat.id} className={filtro === cat.id ? "ativo" : ""} onClick={() => setFiltro(cat.id)}>
              {cat.nome}
            </button>
          ))}
        </div>
      </header>
      {visiveis.map((cat) => (
        <section key={cat.id} className="programas__secao">
          <h2>{cat.nome}</h2>
          <div className="programas__grade">
            {cat.itens.map((p) => (
              <article
                key={p.nome}
                ref={(el) => (refs.current[p.nome] = el)}
                className={"programa" + (destaque === p.nome ? " destaque" : "")}
              >
                <div className="programa__cab">
                  <span className="programa__icone" style={{ background: p.cor }} aria-hidden="true">
                    {p.nome.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
                  </span>
                  <div>
                    <h3>{p.nome}</h3>
                    <span className="programa__instalado">✓ {t.instalado}</span>
                  </div>
                </div>
                <p className="programa__usado">{t.usadoEm}:</p>
                <ul className="programa__fontes">
                  {p.usadoEm.map((f) => (
                    <li key={f.id}>
                      <button type="button" onClick={() => abrirFonte(f)}>
                        {f.nome}
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
