import { useCallback, useEffect, useRef, useState } from "react";
import { textos } from "../i18n.js";
import { conteudo } from "../data/conteudo.js";
import { buscar } from "../busca.js";
import { lerPreferencia, gravarPreferencia, tocarSom, usePreferencia } from "../preferencias.js";
import Janela from "./Janela.jsx";
import {
  Espiral, IconeContato, IconeDocumento, IconeEnergia, IconeGrade, IconeMensagens, IconePasta,
  IconeNavegador, IconeProgramas, IconeRede, IconeSobre, IconeTerminal, IconeVolume,
} from "./Icones.jsx";
import Sobre from "../apps/Sobre.jsx";
import Projetos from "../apps/Projetos.jsx";
import Curriculo from "../apps/Curriculo.jsx";
import Terminal from "../apps/Terminal.jsx";
import Contato from "../apps/Contato.jsx";
import Programas from "../apps/Programas.jsx";
import Mensagens from "../apps/Mensagens.jsx";
import Navegador from "../apps/Navegador.jsx";

export const APPS = {
  sobre: { Icone: IconeSobre, Comp: Sobre, w: 660, h: 540 },
  projetos: { Icone: IconePasta, Comp: Projetos, w: 900, h: 600 },
  navegador: { Icone: IconeNavegador, Comp: Navegador, w: 980, h: 640 },
  programas: { Icone: IconeProgramas, Comp: Programas, w: 860, h: 600 },
  mensagens: { Icone: IconeMensagens, Comp: Mensagens, w: 440, h: 560 },
  curriculo: { Icone: IconeDocumento, Comp: Curriculo, w: 760, h: 620 },
  terminal: { Icone: IconeTerminal, Comp: Terminal, w: 740, h: 460 },
  contato: { Icone: IconeContato, Comp: Contato, w: 500, h: 460 },
};
const ORDEM = ["sobre", "projetos", "navegador", "programas", "mensagens", "curriculo", "terminal", "contato"];
const PAPEIS = 3;
const CONVITE_MS = 40000;

function Relogio({ idioma }) {
  const [agora, setAgora] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setAgora(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const loc = idioma === "pt" ? "pt-BR" : "en-US";
  return (
    <time dateTime={agora.toISOString()}>
      {agora.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short" })}{" "}
      {agora.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}

function Notificacoes({ itens, aoFechar }) {
  return (
    <div className="notificacoes" aria-live="polite">
      {itens.map((n) => (
        <div key={n.id} className="notificacao" role="status">
          <span className="notificacao__icone" aria-hidden="true">
            <n.Icone />
          </span>
          <div className="notificacao__corpo">
            <strong>{n.titulo}</strong>
            {n.linhas.map((l) => (
              <p key={l}>{l}</p>
            ))}
            {n.acoes && (
              <div className="notificacao__acoes">
                {n.acoes.map((a) => (
                  <button
                    key={a.rotulo}
                    type="button"
                    onClick={() => {
                      a.acao?.();
                      aoFechar(n.id);
                    }}
                  >
                    {a.rotulo}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="button" className="notificacao__fechar" aria-label="×" onClick={() => aoFechar(n.id)}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export default function Desktop({ idioma, setIdioma, aoReiniciar, aoBloquear }) {
  const t = textos[idioma];
  const c = conteudo[idioma];
  const [janelas, setJanelas] = useState([]);
  const [menu, setMenu] = useState(false);
  const [visao, setVisao] = useState(false);
  const [consulta, setConsulta] = useState("");
  const [contexto, setContexto] = useState(null);
  const [selecionado, setSelecionado] = useState(null);
  const [notificacoes, setNotificacoes] = useState([]);
  const [papel, setPapel] = usePreferencia("papel", 0);
  const [som, setSom] = usePreferencia("som", true);
  const [crt, setCrt] = usePreferencia("crt", true);
  const zRef = useRef(10);
  const abertasRef = useRef(0);
  const buscaRef = useRef(null);

  const focar = useCallback((id) => {
    zRef.current += 1;
    const z = zRef.current;
    setJanelas((js) => js.map((j) => (j.id === id ? { ...j, z, min: false } : j)));
  }, []);

  const abrir = useCallback((id, arg) => {
    setVisao(false);
    setConsulta("");
    setJanelas((js) => {
      zRef.current += 1;
      const z = zRef.current;
      if (js.some((j) => j.id === id)) {
        return js.map((j) => (j.id === id ? { ...j, z, min: false, arg: arg ?? j.arg } : j));
      }
      const app = APPS[id];
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const salvo = lerPreferencia("janelas", {})[id];
      let w = Math.min(salvo?.w ?? app.w, vw - 40);
      let h = Math.min(salvo?.h ?? app.h, vh - 120);
      const desloc = (abertasRef.current++ % 5) * 28;
      let x = salvo ? salvo.x : Math.max(12, (vw - w) / 2 - 60 + desloc);
      let y = salvo ? salvo.y : Math.max(44, (vh - h) / 2 - 30 + desloc);
      x = Math.min(Math.max(0, x), vw - 120);
      y = Math.min(Math.max(34, y), vh - 120);
      h = Math.max(220, Math.min(h, vh - 92 - y));
      return [...js, { id, z, x, y, w, h, min: false, max: false, arg }];
    });
  }, []);

  const fechar = (id) => setJanelas((js) => js.filter((j) => j.id !== id));

  // Mudanças de posição e tamanho ficam salvas para a próxima visita.
  const alterar = (id, mud) =>
    setJanelas((js) =>
      js.map((j) => {
        if (j.id !== id) return j;
        const nova = { ...j, ...mud };
        if (!nova.max && !nova.lado && ("x" in mud || "w" in mud)) {
          const todas = lerPreferencia("janelas", {});
          todas[id] = { x: nova.x, y: nova.y, w: nova.w, h: nova.h };
          gravarPreferencia("janelas", todas);
        }
        return nova;
      }),
    );

  const notificar = useCallback((n) => {
    const id = Math.random().toString(36).slice(2);
    setNotificacoes((ns) => [...ns.slice(-2), { ...n, id }]);
    tocarSom("notificacao");
    if (n.duracao) setTimeout(() => setNotificacoes((ns) => ns.filter((x) => x.id !== id)), n.duracao);
  }, []);
  const fecharNotificacao = (id) => setNotificacoes((ns) => ns.filter((x) => x.id !== id));

  const mostrarDicas = useCallback(() => {
    const tx = textos[idioma];
    notificar({ Icone: IconeSobre, titulo: tx.boasVindasTitulo, linhas: tx.dicas, duracao: 12000 });
  }, [idioma, notificar]);

  // Boas-vindas: abre o "Sobre mim", mostra as dicas e, depois de um tempo, o convite para conversar.
  useEffect(() => {
    const t0 = setTimeout(() => abrir("sobre"), 350);
    const t1 = setTimeout(mostrarDicas, 1100);
    let t2;
    let convidado = false;
    try {
      convidado = sessionStorage.getItem("portfolio_convite") === "1";
    } catch {
      /* sem armazenamento */
    }
    if (!convidado) {
      t2 = setTimeout(() => {
        try {
          sessionStorage.setItem("portfolio_convite", "1");
        } catch {
          /* sem armazenamento */
        }
        const tx = textos[idioma];
        notificar({
          Icone: IconeMensagens,
          titulo: tx.msgConviteTitulo,
          linhas: [tx.msgConvite],
          acoes: [{ rotulo: tx.responder, acao: () => abrir("mensagens") }, { rotulo: tx.dispensar }],
          duracao: 20000,
        });
      }, CONVITE_MS);
    }
    return () => [t0, t1, t2].forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Esc fecha menus; digitar na área de trabalho abre a busca, como no GNOME.
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Escape") {
        setMenu(false);
        setVisao(false);
        setContexto(null);
        setConsulta("");
        return;
      }
      const alvo = e.target;
      const digitando = alvo.closest?.("input, textarea, [contenteditable], .snake, .janela");
      if (!digitando && !visao && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && /\S/.test(e.key)) {
        e.preventDefault();
        setConsulta(e.key);
        setVisao(true);
      }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [visao]);


  const topo = janelas.filter((j) => !j.min).sort((a, b) => b.z - a.z)[0];

  const cliqueDock = (id) => {
    const j = janelas.find((x) => x.id === id);
    if (!j) return abrir(id);
    if (j.min) return focar(id);
    if (topo?.id === id) return alterar(id, { min: true });
    focar(id);
  };

  const resultados = visao ? buscar(consulta, { c, t, idioma, apps: ORDEM }) : [];
  const grupos = resultados.reduce((acc, r) => {
    (acc[r.grupo] ||= []).push(r);
    return acc;
  }, {});

  const abrirContexto = (e) => {
    if (e.target.closest(".janela, .dock, .barra-topo, .visao, .notificacoes, .icone-mesa")) return;
    e.preventDefault();
    setContexto({ x: Math.min(e.clientX, window.innerWidth - 230), y: Math.min(e.clientY, window.innerHeight - 200) });
  };

  const itensContexto = [
    { rotulo: t.menuAbrirTerminal, acao: () => abrir("terminal") },
    { rotulo: t.menuPapel, acao: () => setPapel((p) => (p + 1) % PAPEIS) },
    { rotulo: t.menuDicas, acao: mostrarDicas },
    { rotulo: t.menuOrganizar, acao: () => setJanelas([]) },
  ];

  return (
    <div
      className="desktop"
      onPointerDown={(e) => {
        if (menu && !e.target.closest(".menu-status")) setMenu(false);
        if (contexto && !e.target.closest(".menu-contexto")) setContexto(null);
        if (!e.target.closest(".icone-mesa")) setSelecionado(null);
      }}
      onContextMenu={abrirContexto}
    >
      <header className="barra-topo">
        <button type="button" className="barra-topo__botao" onClick={() => setVisao((v) => !v)} aria-pressed={visao}>
          {t.atividades}
        </button>
        <span className="barra-topo__relogio">
          <Relogio idioma={idioma} />
        </span>
        <button
          type="button"
          className="barra-topo__botao barra-topo__status"
          aria-haspopup="menu"
          aria-expanded={menu}
          aria-label={t.desligarTitulo}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setMenu((m) => !m)}
        >
          <IconeRede />
          <span className={som ? "" : "mudo"}>
            <IconeVolume />
          </span>
          <IconeEnergia />
        </button>
        {menu && (
          <div className="menu-status" role="menu" onPointerDown={(e) => e.stopPropagation()}>
            <p className="menu-status__usuario">joao@debian</p>
            <div className="menu-status__alternar">
              <button type="button" role="menuitemcheckbox" aria-checked={som} className={som ? "ligado" : ""} onClick={() => setSom(!som)}>
                <IconeVolume /> {t.som}
              </button>
              <button type="button" role="menuitemcheckbox" aria-checked={crt} className={crt ? "ligado" : ""} onClick={() => setCrt(!crt)}>
                ▤ {t.crt}
              </button>
            </div>
            <button type="button" role="menuitem" onClick={() => { setIdioma(idioma === "pt" ? "en" : "pt"); setMenu(false); }}>
              🌐 {t.trocarIdioma}
            </button>
            <button type="button" role="menuitem" onClick={aoBloquear}>
              🔒 {t.bloquear}
            </button>
            <button type="button" role="menuitem" onClick={aoReiniciar}>
              ⟳ {t.reiniciar}
            </button>
          </div>
        )}
      </header>

      <div className={"papel-parede papel-" + papel} aria-hidden="true">
        <Espiral className="papel-parede__espiral" />
      </div>

      <nav className="icones-mesa" aria-label="Desktop">
        {ORDEM.map((id) => {
          const { Icone } = APPS[id];
          return (
            <button
              key={id}
              type="button"
              className={"icone-mesa" + (selecionado === id ? " selecionado" : "")}
              aria-pressed={selecionado === id}
              // Como no Debian: um clique seleciona e dois abrem. Teclado (Enter) e toque abrem direto.
              onClick={(e) => {
                setSelecionado(id);
                if (e.detail === 0 || e.nativeEvent.pointerType === "touch") abrir(id);
              }}
              onDoubleClick={() => abrir(id)}
            >
              <Icone />
              <span>{id === "curriculo" ? (idioma === "pt" ? "Curriculo.pdf" : "Resume.pdf") : t.apps[id]}</span>
            </button>
          );
        })}
      </nav>

      <div className="area-janelas">
        {janelas.map((j) => {
          const { Comp, Icone } = APPS[j.id];
          return (
            <Janela
              key={j.id}
              janela={j}
              titulo={t.apps[j.id]}
              Icone={Icone}
              ativa={topo?.id === j.id}
              t={t}
              aoFocar={() => focar(j.id)}
              aoFechar={() => fechar(j.id)}
              aoAlterar={(m) => alterar(j.id, m)}
            >
              <Comp
                t={t}
                c={c}
                idioma={idioma}
                setIdioma={setIdioma}
                abrir={abrir}
                arg={j.arg}
                aoReiniciar={aoReiniciar}
                aoFechar={() => fechar(j.id)}
              />
            </Janela>
          );
        })}
      </div>

      {visao && (
        <div className="visao" onClick={() => setVisao(false)}>
          <input
            ref={buscaRef}
            autoFocus
            className="visao__busca"
            type="search"
            value={consulta}
            placeholder={t.buscar}
            aria-label={t.buscar}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setConsulta(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && resultados[0]) abrir(resultados[0].app, resultados[0].arg);
            }}
          />
          {consulta.trim() ? (
            <div className="visao__resultados" onClick={(e) => e.stopPropagation()}>
              {resultados.length === 0 && <p className="visao__vazio">{t.semResultados}</p>}
              {Object.entries(grupos).map(([grupo, rs]) => (
                <section key={grupo}>
                  <h2>{grupo}</h2>
                  {rs.map((r) => {
                    const { Icone } = APPS[r.app];
                    return (
                      <button key={r.grupo + r.titulo} type="button" onClick={() => abrir(r.app, r.arg)}>
                        <Icone />
                        <span>
                          <strong>{r.titulo}</strong>
                          {r.sub && <small>{r.sub}</small>}
                        </span>
                      </button>
                    );
                  })}
                </section>
              ))}
            </div>
          ) : (
            <div className="visao__grade">
              {ORDEM.map((id) => {
                const { Icone } = APPS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    className="visao__app"
                    onClick={(e) => {
                      e.stopPropagation();
                      abrir(id);
                    }}
                  >
                    <Icone />
                    <span>{t.apps[id]}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {contexto && (
        <div className="menu-contexto" role="menu" style={{ left: contexto.x, top: contexto.y }}>
          {itensContexto.map((i) => (
            <button
              key={i.rotulo}
              type="button"
              role="menuitem"
              onClick={() => {
                i.acao();
                setContexto(null);
              }}
            >
              {i.rotulo}
            </button>
          ))}
        </div>
      )}

      <Notificacoes itens={notificacoes} aoFechar={fecharNotificacao} />

      <nav className="dock" aria-label="Dock">
        {ORDEM.map((id) => {
          const { Icone } = APPS[id];
          const j = janelas.find((x) => x.id === id);
          return (
            <button
              key={id}
              type="button"
              className={"dock__app" + (j ? " aberto" : "") + (topo?.id === id ? " ativo" : "")}
              onClick={() => cliqueDock(id)}
              title={t.apps[id]}
              aria-label={t.apps[id]}
            >
              <Icone />
            </button>
          );
        })}
        <span className="dock__sep" aria-hidden="true" />
        <button type="button" className="dock__app" onClick={() => setVisao((v) => !v)} aria-label={t.atividades} title={t.atividades}>
          <span className="dock__grade">
            <IconeGrade />
          </span>
        </button>
      </nav>
    </div>
  );
}
