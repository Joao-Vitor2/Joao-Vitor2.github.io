import { useCallback, useEffect, useRef, useState } from "react";
import { textos } from "../i18n.js";
import { conteudo } from "../data/conteudo.js";
import { buscar } from "../busca.js";
import { tocarSom } from "../preferencias.js";
import { textosAndroid } from "./textos.js";
import {
  IconeContato, IconeDocumento, IconeMensagens, IconeNavegador, IconePasta, IconeProgramas, IconeSobre, IconeTerminal,
} from "../desktop/Icones.jsx";
import Sobre from "../apps/Sobre.jsx";
import Projetos from "../apps/Projetos.jsx";
import Curriculo from "../apps/Curriculo.jsx";
import Terminal from "../apps/Terminal.jsx";
import Contato from "../apps/Contato.jsx";
import Programas from "../apps/Programas.jsx";
import Mensagens from "../apps/Mensagens.jsx";
import Navegador from "../apps/Navegador.jsx";
import Configuracoes from "./Configuracoes.jsx";

function IconeConfig() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="#5f6368" />
      <path
        d="M24 15l2.2 1.3 2.5-.5 1.3 2.2 2.3 1-.2 2.5 1.4 2.2-1.4 2.1.2 2.6-2.3 1-1.3 2.2-2.5-.5L24 33l-2.2-1.3-2.5.5-1.3-2.2-2.3-1 .2-2.6L14.5 24l1.4-2.2-.2-2.5 2.3-1 1.3-2.2 2.5.5z"
        fill="#fff"
      />
      <circle cx="24" cy="24" r="3.6" fill="#5f6368" />
    </svg>
  );
}

function IconeGithub() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#1f2328" />
      <path d="M17 19l-4 5 4 5M31 19l4 5-4 5M26 16l-4 16" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconeLinkedin() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#0a66c2" />
      <text x="24" y="30.5" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">in</text>
    </svg>
  );
}

const APPS = {
  sobre: { Icone: IconeSobre, Comp: Sobre },
  projetos: { Icone: IconePasta, Comp: Projetos },
  navegador: { Icone: IconeNavegador, Comp: Navegador },
  programas: { Icone: IconeProgramas, Comp: Programas },
  mensagens: { Icone: IconeMensagens, Comp: Mensagens },
  curriculo: { Icone: IconeDocumento, Comp: Curriculo },
  terminal: { Icone: IconeTerminal, Comp: Terminal, escuro: true },
  contato: { Icone: IconeContato, Comp: Contato },
  config: { Icone: IconeConfig, Comp: Configuracoes },
};
const BUSCAVEIS = ["sobre", "projetos", "navegador", "programas", "mensagens", "curriculo", "terminal", "contato"];
const CONVITE_MS = 40000;

function useAgora() {
  const [agora, setAgora] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setAgora(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return agora;
}

function BarraStatus({ agora, loc, escura }) {
  return (
    <div className={"and-status" + (escura ? " escura" : "")}>
      <span>{agora.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" })}</span>
      <span className="and-status__icones" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M2 9a15 15 0 0 1 20 0l-10 12z" fill="currentColor" /></svg>
        <svg viewBox="0 0 24 24"><path d="M3 21h3v-4H3zm5 0h3v-8H8zm5 0h3V9h-3zm5 0h3V4h-3z" fill="currentColor" /></svg>
        <svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="19" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><rect x="9" y="8" width="6" height="12" fill="currentColor" /></svg>
        <small>87%</small>
      </span>
    </div>
  );
}

export default function Inicio({ idioma, setIdioma, aoReiniciar, aoBloquear }) {
  const t = textos[idioma];
  const ta = textosAndroid[idioma];
  const c = conteudo[idioma];
  const loc = idioma === "pt" ? "pt-BR" : "en-US";
  const agora = useAgora();
  const [atual, setAtual] = useState(null);
  const [arg, setArg] = useState(null);
  const [recentes, setRecentes] = useState([]);
  const [verRecentes, setVerRecentes] = useState(false);
  const [busca, setBusca] = useState(null); // null = fechada; string = consulta
  const [aviso, setAviso] = useState(null);
  const buscaRef = useRef(null);

  const nomeApp = (id) => (id === "config" ? ta.configuracoes : t.apps[id]);

  // O botão "voltar" do celular fecha o app (ou a busca) em vez de sair do site.
  useEffect(() => {
    const volta = () => {
      setAtual(null);
      setVerRecentes(false);
      setBusca(null);
    };
    window.addEventListener("popstate", volta);
    return () => window.removeEventListener("popstate", volta);
  }, []);

  const empilhar = (estado) => {
    if (history.state?.camada) history.replaceState({ camada: estado }, "");
    else history.pushState({ camada: estado }, "");
  };

  const abrir = useCallback((id, novoArg) => {
    setVerRecentes(false);
    setBusca(null);
    setAviso(null);
    setRecentes((r) => [id, ...r.filter((x) => x !== id)]);
    setArg(novoArg ?? null);
    empilhar(id);
    setAtual(id);
  }, []);

  const irInicio = () => {
    setVerRecentes(false);
    setBusca(null);
    if (history.state?.camada) history.back();
    else setAtual(null);
  };

  const abrirBusca = () => {
    empilhar("busca");
    setBusca("");
    setAviso(null);
    setTimeout(() => buscaRef.current?.focus(), 50);
  };

  const notificar = useCallback((n) => {
    setAviso({ ...n, id: Date.now() });
    tocarSom("notificacao");
  }, []);

  useEffect(() => {
    if (!aviso?.duracao) return;
    const id = setTimeout(() => setAviso(null), aviso.duracao);
    return () => clearTimeout(id);
  }, [aviso]);

  // Boas-vindas e, depois de um tempo, o convite para conversar.
  useEffect(() => {
    const t1 = setTimeout(
      () => notificar({ Icone: IconeSobre, titulo: textos[idioma].boasVindasTitulo.replace("Debian", "Android"), texto: textosAndroid[idioma].boasVindasNotif, duracao: 7000 }),
      900,
    );
    let convidado = false;
    try {
      convidado = sessionStorage.getItem("portfolio_convite") === "1";
    } catch {
      /* sem armazenamento */
    }
    const t2 = convidado
      ? null
      : setTimeout(() => {
          try {
            sessionStorage.setItem("portfolio_convite", "1");
          } catch {
            /* sem armazenamento */
          }
          notificar({ Icone: IconeMensagens, titulo: textos[idioma].msgConviteTitulo, texto: textos[idioma].msgConvite, app: "mensagens", duracao: 12000 });
        }, CONVITE_MS);
    return () => [t1, t2].forEach((x) => x && clearTimeout(x));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const p = c.perfil;
  const grade = [
    { id: "navegador" },
    { id: "programas" },
    { id: "mensagens" },
    { id: "curriculo" },
    { id: "config" },
    { link: p.githubPrincipal.url, nome: "GitHub", Icone: IconeGithub },
    { link: p.linkedin, nome: "LinkedIn", Icone: IconeLinkedin },
  ];
  const dock = ["sobre", "projetos", "terminal", "contato"];

  const App = atual && APPS[atual];
  const escuraStatus = (!!App && !APPS[atual]?.escuro) || busca !== null;
  const resultados = busca ? buscar(busca, { c, t, idioma, apps: BUSCAVEIS }) : [];

  return (
    <div className="and-inicio">
      <div className="and-papel" aria-hidden="true">
        <span className="and-papel__forma a" />
        <span className="and-papel__forma b" />
        <span className="and-papel__forma c" />
      </div>
      <BarraStatus agora={agora} loc={loc} escura={escuraStatus} />

      <main className="and-home" aria-hidden={!!App || undefined}>
        <section className="and-relogio">
          <p className="and-relogio__data">{agora.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" })}</p>
          <p className="and-relogio__hora">{agora.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" })}</p>
          <p className="and-relogio__nome">{p.nome}</p>
          <p className="and-relogio__titulo">{p.titulo}</p>
        </section>

        <div className="and-grade">
          {grade.map((g) => {
            if (g.link) {
              return (
                <a key={g.nome} className="and-app" href={g.link} target="_blank" rel="noreferrer" title={ta.abrirNovaAba}>
                  <g.Icone />
                  <span>{g.nome}</span>
                </a>
              );
            }
            const { Icone } = APPS[g.id];
            return (
              <button key={g.id} type="button" className="and-app" onClick={() => abrir(g.id)}>
                <span className="and-app__icone"><Icone /></span>
                <span>{nomeApp(g.id)}</span>
              </button>
            );
          })}
        </div>

        <div className="and-dock">
          <button type="button" className="and-pesquisa" onClick={abrirBusca}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M15 15l5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <span>{ta.pesquisar}</span>
          </button>
          <div className="and-dock__apps">
            {dock.map((id) => {
              const { Icone } = APPS[id];
              return (
                <button key={id} type="button" className="and-app" onClick={() => abrir(id)} aria-label={nomeApp(id)}>
                  <span className="and-app__icone"><Icone /></span>
                  <span>{nomeApp(id)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {App && (
        <section key={atual} className={"and-janela" + (App.escuro ? " escura" : "")} aria-label={nomeApp(atual)}>
          <header className="and-janela__barra">
            <button type="button" onClick={irInicio} aria-label={ta.voltar}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <h1>{nomeApp(atual)}</h1>
          </header>
          <div className="and-janela__conteudo">
            <App.Comp
              t={t}
              ta={ta}
              c={c}
              idioma={idioma}
              setIdioma={setIdioma}
              abrir={abrir}
              arg={arg}
              aoReiniciar={aoReiniciar}
              aoBloquear={aoBloquear}
              aoFechar={irInicio}
              plataforma="android"
            />
          </div>
        </section>
      )}

      {busca !== null && (
        <section className="and-busca" aria-label={ta.pesquisar}>
          <div className="and-busca__barra">
            <button type="button" onClick={irInicio} aria-label={ta.voltar}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <input
              ref={buscaRef}
              type="search"
              value={busca}
              placeholder={ta.pesquisar}
              aria-label={ta.pesquisar}
              onChange={(e) => setBusca(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && resultados[0] && abrir(resultados[0].app, resultados[0].arg)}
            />
          </div>
          <div className="and-busca__lista">
            {!busca.trim() ? (
              <div className="and-busca__sugestoes">
                {BUSCAVEIS.map((id) => {
                  const { Icone } = APPS[id];
                  return (
                    <button key={id} type="button" className="and-app escuro" onClick={() => abrir(id)}>
                      <span className="and-app__icone"><Icone /></span>
                      <span>{nomeApp(id)}</span>
                    </button>
                  );
                })}
              </div>
            ) : resultados.length === 0 ? (
              <p className="and-busca__vazio">{t.semResultados}</p>
            ) : (
              resultados.map((r) => {
                const { Icone } = APPS[r.app];
                return (
                  <button key={r.grupo + r.titulo} type="button" className="and-busca__item" onClick={() => abrir(r.app, r.arg)}>
                    <Icone />
                    <span>
                      <strong>{r.titulo}</strong>
                      <small>{r.grupo}{r.sub ? ` · ${r.sub}` : ""}</small>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </section>
      )}

      {aviso && (
        <button
          key={aviso.id}
          type="button"
          className="and-aviso"
          onClick={() => {
            setAviso(null);
            if (aviso.app) abrir(aviso.app);
          }}
        >
          <span className="and-aviso__icone"><aviso.Icone /></span>
          <span>
            <strong>{aviso.titulo}</strong>
            <small>{aviso.texto}</small>
          </span>
        </button>
      )}

      {verRecentes && (
        <div className="and-recentes" onClick={() => setVerRecentes(false)}>
          <p className="and-recentes__titulo">{ta.recentes}</p>
          {recentes.length === 0 ? (
            <p className="and-recentes__vazio">{ta.semRecentes}</p>
          ) : (
            <div className="and-recentes__cartoes">
              {recentes.map((id) => {
                const { Icone } = APPS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    className="and-recentes__cartao"
                    onClick={(e) => {
                      e.stopPropagation();
                      abrir(id);
                    }}
                  >
                    <span className="and-recentes__cab">
                      <Icone /> {nomeApp(id)}
                    </span>
                    <span className="and-recentes__previa" aria-hidden="true">
                      <Icone />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
          {recentes.length > 0 && (
            <button
              type="button"
              className="and-botao tonal"
              onClick={(e) => {
                e.stopPropagation();
                setRecentes([]);
                irInicio();
              }}
            >
              {ta.limpar}
            </button>
          )}
        </div>
      )}

      <nav className={"and-nav" + (escuraStatus ? " escura" : "")} aria-label="Navigation">
        <button type="button" aria-label={ta.voltar} onClick={() => (verRecentes ? setVerRecentes(false) : irInicio())}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5L8 12l8 7z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" aria-label={ta.inicio} onClick={irInicio}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
        <button type="button" aria-label={ta.recentes} onClick={() => setVerRecentes((v) => !v)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
      </nav>
    </div>
  );
}
