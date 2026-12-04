import { useEffect, useRef, useState } from "react";
import { SITES, montarSite } from "../data/sites.js";

const base = import.meta.env.BASE_URL;
const INICIO = "inicio";
const normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const endereco = (pag) => (pag === INICIO ? "" : pag.erro !== undefined ? pag.erro : SITES.find((s) => s.id === pag)?.dominio);

// Procura um favorito pelo que foi digitado na barra de endereço.
function resolver(texto) {
  const q = normalizar(texto).replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (!q) return INICIO;
  const achado = SITES.find(
    (s) => s.dominio === q || s.id === q || normalizar(s.pt.nome ?? s.id.replace(/-/g, " ")).includes(q) || s.id.replace(/-/g, "").includes(q.replace(/[\s-]/g, "")),
  );
  return achado ? achado.id : { erro: texto.trim() };
}

function Logo({ site, grande }) {
  return (
    <span className={"nav-logo" + (grande ? " grande" : "")} style={{ "--site-cor": site.cor }} aria-hidden="true">
      {site.simbolo}
    </span>
  );
}

function Seta({ d }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Inicio({ t, c, idioma, ir }) {
  return (
    <div className="nav-inicio">
      <p className="nav-inicio__marca">
        <IconeNavegadorPequeno /> {t.navNovaAba}
      </p>
      <h1>{t.navFavoritos}</h1>
      <ul className="nav-favoritos">
        {SITES.map((s) => {
          const m = montarSite(s, c, idioma);
          return (
            <li key={s.id}>
              <button type="button" onClick={() => ir(s.id)}>
                <Logo site={s} />
                <strong>{m.nome}</strong>
                <small>{s.dominio}</small>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="nav-inicio__nota">{t.navNota}</p>
    </div>
  );
}

function PaginaProjeto({ site, t, abrir }) {
  return (
    <article className="nav-site" style={{ "--site-cor": site.cor }}>
      <header className="nav-site__topo">
        <span className="nav-site__marca">
          <Logo site={site} /> {site.nome}
        </span>
        {site.links.site ? (
          <a href={site.links.site} target="_blank" rel="noreferrer">{t.navSiteReal} ↗</a>
        ) : site.links.repo ? (
          <a href={site.links.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
        ) : null}
      </header>

      <section className="nav-site__heroi">
        <Logo site={site} />
        <p className="nav-site__tag">{site.tag}</p>
        <h1>{site.chamada}</h1>
        <p>{site.resumo}</p>
        <div className="nav-site__botoes">
          {site.links.site && (
            <a className="primario" href={site.links.site} target="_blank" rel="noreferrer">{t.navSiteReal}</a>
          )}
          {site.links.repo && (
            <a className={site.links.site ? "" : "primario"} href={site.links.repo} target="_blank" rel="noreferrer">{t.navCodigo}</a>
          )}
          {site.projeto && (
            <button type="button" onClick={() => abrir("projetos", { projeto: site.projeto })}>{t.navDetalhes}</button>
          )}
        </div>
      </section>

      {site.midia?.tipo === "video" && (
        <video className="nav-site__midia" src={base + site.midia.src} poster={base + site.midia.capa} controls muted playsInline preload="none" />
      )}

      {site.numeros && (
        <ul className="nav-site__numeros">
          {site.numeros.map((n) => (
            <li key={n.rotulo}>
              <strong>{n.valor}</strong>
              <span>{n.rotulo}</span>
            </li>
          ))}
        </ul>
      )}

      <section className="nav-site__secao">
        <h2>{t.navComoFunciona}</h2>
        <ol className="nav-site__passos">
          {site.passos.map((p) => (
            <li key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {site.destaques.length > 0 && (
        <section className="nav-site__secao">
          <h2>{t.navDestaques}</h2>
          <ul className="nav-site__destaques">
            {site.destaques.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="nav-site__secao">
        <h2>{t.navTecnologias}</h2>
        <ul className="nav-site__stack">
          {site.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <footer className="nav-site__rodape">
        {site.tipo} · {t.navRodape}
      </footer>
    </article>
  );
}

function NaoEncontrado({ texto, t, ir }) {
  return (
    <div className="nav-erro">
      <p className="nav-erro__icone" aria-hidden="true">:(</p>
      <h1>{t.navErroTitulo}</h1>
      <p>{t.navErroTexto(texto)}</p>
      <button type="button" onClick={() => ir(INICIO)}>{t.navFavoritos}</button>
    </div>
  );
}

export function IconeNavegadorPequeno() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="nav-icone-peq">
      <circle cx="24" cy="24" r="20" fill="#3584e4" />
      <path d="M4 24h40M24 4c-7 7-7 33 0 40M24 4c7 7 7 33 0 40" stroke="#fff" strokeWidth="2.6" fill="none" />
    </svg>
  );
}

// Navegador simples: favoritos com as páginas dos projetos, histórico e barra de endereço.
export default function Navegador({ t, c, idioma, abrir, arg, plataforma = "debian" }) {
  const [hist, setHist] = useState({ lista: [arg?.site ?? INICIO], pos: 0 });
  const [texto, setTexto] = useState(() => endereco(arg?.site ?? INICIO) ?? "");
  const [carregando, setCarregando] = useState(false);
  const [versao, setVersao] = useState(0);
  const conteudoRef = useRef(null);
  const atual = hist.lista[hist.pos];

  const mostrar = (pag) => {
    setTexto(endereco(pag) ?? "");
    setCarregando(true);
    setVersao((v) => v + 1);
    conteudoRef.current?.scrollTo(0, 0);
  };

  const ir = (pag) => {
    setHist((h) => {
      const lista = [...h.lista.slice(0, h.pos + 1), pag];
      return { lista, pos: lista.length - 1 };
    });
    mostrar(pag);
  };

  const mover = (d) => {
    const pos = hist.pos + d;
    if (pos < 0 || pos >= hist.lista.length) return;
    setHist({ ...hist, pos });
    mostrar(hist.lista[pos]);
  };

  // Abrir pelo resto do sistema (busca, terminal) com um site já escolhido.
  useEffect(() => {
    if (arg?.site && arg.site !== atual) ir(arg.site);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arg]);

  useEffect(() => {
    if (!carregando) return;
    const id = setTimeout(() => setCarregando(false), 380);
    return () => clearTimeout(id);
  }, [carregando, versao]);

  const siteAtual = typeof atual === "string" && atual !== INICIO ? SITES.find((s) => s.id === atual) : null;
  const titulo = siteAtual ? montarSite(siteAtual, c, idioma).nome : atual === INICIO ? t.navNovaAba : t.navErroTitulo;

  let pagina;
  if (atual === INICIO) pagina = <Inicio t={t} c={c} idioma={idioma} ir={ir} />;
  else if (siteAtual) pagina = <PaginaProjeto site={montarSite(siteAtual, c, idioma)} t={t} abrir={abrir} />;
  else pagina = <NaoEncontrado texto={atual.erro} t={t} ir={ir} />;

  return (
    <div className={"navegador " + plataforma}>
      {plataforma === "debian" && (
        <div className="navegador__abas" role="tablist">
          <span className="navegador__aba" role="tab" aria-selected="true">
            {siteAtual ? <Logo site={siteAtual} /> : <IconeNavegadorPequeno />}
            <span>{titulo}</span>
          </span>
        </div>
      )}
      <div className="navegador__barra">
        <button type="button" onClick={() => mover(-1)} disabled={hist.pos === 0} aria-label={t.navVoltar}>
          <Seta d="M15 5l-7 7 7 7" />
        </button>
        {plataforma === "debian" && (
          <button type="button" onClick={() => mover(1)} disabled={hist.pos >= hist.lista.length - 1} aria-label={t.navAvancar}>
            <Seta d="M9 5l7 7-7 7" />
          </button>
        )}
        <button type="button" onClick={() => mostrar(atual)} aria-label={t.navRecarregar}>
          <Seta d="M19 12a7 7 0 1 1-2.1-5M19 4v4h-4" />
        </button>
        <form
          className="navegador__endereco"
          onSubmit={(e) => {
            e.preventDefault();
            ir(resolver(texto));
          }}
        >
          {siteAtual && <span className={"navegador__cadeado" + (siteAtual.real ? "" : " local")} aria-hidden="true">{siteAtual.real ? "🔒" : "ⓘ"}</span>}
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onFocus={(e) => e.target.select()}
            placeholder={t.navEndereco}
            aria-label={t.navEndereco}
            spellCheck="false"
            autoCapitalize="off"
            enterKeyHint="go"
          />
        </form>
        <button type="button" onClick={() => ir(INICIO)} aria-label={t.navFavoritos}>
          <Seta d="M12 4l2.4 5 5.6.7-4.1 3.8 1 5.5L12 16.3 7.1 19l1-5.5L4 9.7l5.6-.7z" />
        </button>
        {carregando && <span className="navegador__progresso" aria-hidden="true" />}
      </div>
      <div ref={conteudoRef} className="navegador__conteudo" aria-busy={carregando}>
        <div key={versao} className="navegador__pagina">
          {pagina}
        </div>
      </div>
    </div>
  );
}
