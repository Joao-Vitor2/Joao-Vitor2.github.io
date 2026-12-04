import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IconeProjeto } from "../desktop/Icones.jsx";

const base = import.meta.env.BASE_URL;
const CORES = ["#3584e4", "#e66100", "#26a269", "#9141ac"];
const CORES_ESTUDO = ["#1c71d8", "#c64600", "#2ec27e", "#813d9c"];

// Galeria: item grande + miniaturas; imagens abrem em tela cheia.
function Galeria({ midia, t }) {
  const [atual, setAtual] = useState(0);
  const [cheia, setCheia] = useState(false);
  const m = midia[atual];

  useEffect(() => {
    if (!cheia) return;
    const tecla = (e) => {
      if (e.key === "Escape") setCheia(false);
      if (e.key === "ArrowRight") setAtual((i) => (i + 1) % midia.length);
      if (e.key === "ArrowLeft") setAtual((i) => (i - 1 + midia.length) % midia.length);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [cheia, midia.length]);

  return (
    <div className="galeria">
      {m.tipo === "video" ? (
        <video key={m.src} className="galeria__principal" controls preload="none" poster={m.capa ? base + m.capa : undefined}>
          <source src={base + m.src} type="video/mp4" />
        </video>
      ) : (
        <button type="button" className="galeria__principal galeria__img" onClick={() => setCheia(true)}>
          <img src={base + m.src} alt={m.alt || ""} loading="lazy" />
        </button>
      )}
      {midia.length > 1 && (
        <div className="galeria__miniaturas">
          {midia.map((x, i) => (
            <button key={x.src} type="button" className={i === atual ? "ativo" : ""} onClick={() => setAtual(i)} aria-label={x.alt || String(i + 1)}>
              <img src={base + (x.tipo === "video" ? x.capa || "" : x.src)} alt="" loading="lazy" />
              {x.tipo === "video" && <span aria-hidden="true">▶</span>}
            </button>
          ))}
        </div>
      )}
      {cheia &&
        createPortal(
          <div className="galeria__cheia" onClick={() => setCheia(false)} role="dialog" aria-label={m.alt || "Imagem"}>
            <img src={base + m.src} alt={m.alt || ""} />
            <button type="button" className="galeria__fechar" aria-label={t.fechar}>
              ✕
            </button>
          </div>,
          document.body,
        )}
    </div>
  );
}

function DetalheProjeto({ p, t }) {
  return (
    <article className="arquivo">
      <p className="arquivo__tag">{p.tag}</p>
      <h1>{p.nome}</h1>
      <dl className="arquivo__meta">
        {p.tipo && (
          <div>
            <dt>{t.tipo}</dt>
            <dd>{p.tipo}</dd>
          </div>
        )}
        {p.papel && (
          <div>
            <dt>{t.papel}</dt>
            <dd>{p.papel}</dd>
          </div>
        )}
      </dl>
      {p.midia?.length > 0 && <Galeria midia={p.midia} t={t} />}
      <p>{p.resumo}</p>
      <h2>{t.destaques}</h2>
      <ul>
        {p.destaques.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <h2>{t.stack}</h2>
      <ul className="chips">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="arquivo__nota">{p.nota}</p>
      <div className="arquivo__links">
        {p.site && (
          <a className="botao-adw sugerido" href={p.site.url} target="_blank" rel="noreferrer">
            {p.site.texto}
          </a>
        )}
        {p.repo && (
          <a className="botao-adw" href={p.repo.url} target="_blank" rel="noreferrer">
            {t.verCodigo}
          </a>
        )}
      </div>
    </article>
  );
}

function DetalheEstudo({ a, t }) {
  return (
    <article className="arquivo">
      <p className="arquivo__tag">{a.area}</p>
      <h1>{a.titulo}</h1>
      <p>{a.texto}</p>
      <ul className="chips">
        {a.tags.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="arquivo__links">
        <a className="botao-adw sugerido" href={a.repo} target="_blank" rel="noreferrer">
          {t.verCodigo}
        </a>
      </div>
    </article>
  );
}

export default function Projetos({ t, c, arg }) {
  const [pasta, setPasta] = useState("projetos");
  const [aberto, setAberto] = useState(null);

  // Aberto pela busca, pelos Programas ou pelo terminal com um item já escolhido.
  useEffect(() => {
    if (arg?.projeto) {
      setPasta("projetos");
      setAberto(arg.projeto);
    } else if (arg?.estudo) {
      setPasta("estudos");
      setAberto(arg.estudo);
    }
  }, [arg]);

  const itens =
    pasta === "projetos"
      ? c.projetos.map((p, i) => ({ id: p.id, nome: p.nome, cor: CORES[i % 4], dado: p }))
      : c.aprendizados.map((a, i) => ({ id: a.repo, nome: a.titulo, cor: CORES_ESTUDO[i % 4], dado: a }));

  const nomePasta = pasta === "projetos" ? t.pastaProjetos : t.pastaEstudos;
  const atual = aberto && itens.find((i) => i.id === aberto);

  return (
    <div className="arquivos">
      <aside className="arquivos__lado">
        <p className="arquivos__lado-titulo">{t.inicio}</p>
        {[
          ["projetos", t.pastaProjetos],
          ["estudos", t.pastaEstudos],
        ].map(([id, nome]) => (
          <button
            key={id}
            type="button"
            className={pasta === id ? "ativo" : ""}
            onClick={() => {
              setPasta(id);
              setAberto(null);
            }}
          >
            {nome}
          </button>
        ))}
      </aside>
      <div className="arquivos__principal">
        <div className="arquivos__caminho">
          <button type="button" disabled={!atual} onClick={() => setAberto(null)} aria-label={t.voltarPasta}>
            ‹
          </button>
          <span>~/{nomePasta}</span>
          {atual && <span>/ {atual.nome}</span>}
        </div>
        {atual ? (
          <div className="arquivos__detalhe" key={atual.id}>
            {pasta === "projetos" ? <DetalheProjeto p={atual.dado} t={t} /> : <DetalheEstudo a={atual.dado} t={t} />}
          </div>
        ) : (
          <>
            <div className="arquivos__grade">
              {itens.map((it) => (
                <button key={it.id} type="button" className="arquivos__item" onClick={() => setAberto(it.id)}>
                  <IconeProjeto cor={it.cor} />
                  <span>{it.nome}</span>
                  {it.dado.tipo && <small>{it.dado.tipo}</small>}
                </button>
              ))}
            </div>
            <p className="arquivos__rodape">{t.itens(itens.length)}</p>
          </>
        )}
      </div>
    </div>
  );
}
