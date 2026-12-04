import { useEffect, useRef, useState } from "react";
import stats from "../data/github-stats.json";
import { listarProgramas, pacote } from "../data/programas.js";
import Snake from "./Snake.jsx";

const PROMPTS = { debian: "joao@debian:~$", android: "joao@android:~$" };

const ARQUIVOS = ["sobre.txt", "projetos/", "curriculo.pdf", "contato.txt"];

const APPS_ALIAS = {
  sobre: "sobre", about: "sobre",
  projetos: "projetos", projects: "projetos", files: "projetos", nautilus: "projetos",
  curriculo: "curriculo", resume: "curriculo", cv: "curriculo",
  contato: "contato", contact: "contato",
  programas: "programas", software: "programas", apps: "programas",
  mensagens: "mensagens", messages: "mensagens", chat: "mensagens",
  terminal: "terminal",
  navegador: "navegador", browser: "navegador", firefox: "navegador", web: "navegador",
};

function neofetch(c, idioma, android) {
  const p = c.perfil;
  const linguas = stats.linguagens.slice(0, 4).map((l) => l.linguagem).join(", ");
  const arte = [
    "",
    "      ,------.",
    "    ,'  ,--.  `.",
    "   /   /  _ \\   \\",
    "  |   |  (_) |   |",
    "  |    \\    /   /",
    "   \\    `--'  ,'",
    "    `.      ,'",
    "      `----'",
  ];
  const info = [
    ["", android ? "joao@android" : "joao@debian"],
    ["", "-----------"],
    ["OS", android ? "Android 15 (Portfolio build) aarch64" : "Debian GNU/Linux 13 (trixie) x86_64"],
    [idioma === "pt" ? "Nome" : "Name", p.nome],
    [idioma === "pt" ? "Função" : "Role", p.titulo],
    [idioma === "pt" ? "Local" : "Location", p.localizacao],
    ["Shell", "bash 5.2"],
    android ? ["Launcher", "Portfolio Launcher"] : ["DE", "GNOME 48"],
    [idioma === "pt" ? "Repositórios" : "Repositories", String(stats.totais.repositorios)],
    [idioma === "pt" ? "Linguagens" : "Languages", linguas],
    [idioma === "pt" ? "Prêmios" : "Awards", c.conquistas.map((q) => `${q.medalha} ${q.titulo}`).join(" · ")],
  ];
  const n = Math.max(arte.length, info.length);
  const linhas = [];
  for (let i = 0; i < n; i++) {
    linhas.push(
      <div key={i} className="neo">
        <span className="neo__arte">{(arte[i] || "").padEnd(24, " ")}</span>
        {info[i] && (
          <span>
            {info[i][0] ? <b>{info[i][0]}: </b> : <b>{info[i][1]}</b>}
            {info[i][0] ? info[i][1] : ""}
          </span>
        )}
      </div>,
    );
  }
  return linhas;
}

export default function Terminal({ t, c, idioma, setIdioma, abrir, aoReiniciar, aoFechar, plataforma = "debian" }) {
  const pt = idioma === "pt";
  const android = plataforma === "android";
  const PROMPT = PROMPTS[plataforma];
  const [saida, setSaida] = useState(() => [
    { tipo: "txt", v: android ? "Android 15 · joao@android" : "Debian GNU/Linux 13 joao@debian tty1" },
    { tipo: "txt", v: t.dicaTerminal },
  ]);
  const [linha, setLinha] = useState("");
  const [jogando, setJogando] = useState(false);
  const [hist, setHist] = useState([]);
  const [pos, setPos] = useState(-1);
  const entrada = useRef(null);
  const fim = useRef(null);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end" });
  }, [saida]);

  useEffect(() => {
    entrada.current?.focus({ preventScroll: true });
  }, []);

  const executar = (cmdBruto) => {
    const cmd = cmdBruto.trim();
    const [nome, ...args] = cmd.split(/\s+/);
    const arg = args.join(" ");
    const out = [];
    const txt = (v) => out.push({ tipo: "txt", v });
    const p = c.perfil;

    switch ((nome || "").toLowerCase()) {
      case "":
        break;
      case "help":
      case "ajuda":
        [
          ["whoami", pt ? "quem sou eu" : "who I am"],
          ["neofetch", pt ? "resumo do sistema (e meu)" : "system (and my) summary"],
          ["ls", pt ? "lista os arquivos" : "list files"],
          ["cat <arquivo>", pt ? "mostra um arquivo, ex.: cat sobre.txt" : "show a file, e.g. cat sobre.txt"],
          ["projects", pt ? "lista os projetos" : "list projects"],
          ["open <app>", pt ? "abre: sobre, projetos, navegador, curriculo, contato, programas, mensagens" : "open: about, projects, browser, resume, contact, software, messages"],
          ["contact", pt ? "como falar comigo" : "how to reach me"],
          ["apt list --installed", pt ? "ferramentas que eu uso" : "tools I use"],
          ["snake", pt ? "um joguinho" : "a little game"],
          ["lang <en|pt>", pt ? "troca o idioma" : "switch language"],
          ["clear", pt ? "limpa a tela" : "clear the screen"],
          ["reboot", pt ? "reinicia (volta ao menu de boot)" : "restart (back to the boot menu)"],
          ["exit", pt ? "fecha o terminal" : "close the terminal"],
        ].forEach(([a, b]) => txt(`  ${a.padEnd(16, " ")}${b}`));
        break;
      case "whoami":
        txt(`${p.nome} · ${p.titulo}`);
        txt(p.chamada);
        break;
      case "neofetch":
      case "fastfetch":
        out.push({ tipo: "no", v: neofetch(c, idioma, android) });
        break;
      case "ls":
        out.push({ tipo: "no", v: <span className="ls">{ARQUIVOS.map((a) => <span key={a} className={a.endsWith("/") ? "dir" : ""}>{a}</span>)}</span> });
        break;
      case "cat":
        if (/sobre|about/.test(arg)) {
          c.sobre.paragrafos.forEach((texto) => txt(texto));
          txt(c.sobre.fecho);
        } else if (/contato|contact/.test(arg)) {
          txt(`e-mail:   ${p.email}`);
          txt(`linkedin: ${p.linkedin}`);
          txt(`github:   ${p.githubPrincipal.url}`);
        } else if (/curriculo|resume/.test(arg)) {
          txt(pt ? "Arquivo binário. Abrindo no visualizador…" : "Binary file. Opening in the document viewer…");
          abrir("curriculo");
        } else if (/projetos|projects/.test(arg)) {
          txt(`cat: ${arg}: ${pt ? "É um diretório" : "Is a directory"}`);
        } else {
          txt(`cat: ${arg || "''"}: ${pt ? "Arquivo ou diretório inexistente" : "No such file or directory"}`);
        }
        break;
      case "projects":
      case "projetos":
        c.projetos.forEach((pr) => txt(`  ${pr.nome.padEnd(18, " ")}${pr.tag}`));
        txt(pt ? "Dica: open projects" : "Tip: open projects");
        break;
      case "cd":
        if (/projetos|projects/.test(arg)) {
          abrir("projetos");
          txt(pt ? "Abrindo o gerenciador de arquivos…" : "Opening the file manager…");
        }
        break;
      case "open":
      case "xdg-open":
      case "abrir": {
        const app = APPS_ALIAS[arg.toLowerCase().replace(/[/.].*$/, "")];
        if (app) abrir(app);
        else txt(pt ? `open: não encontrei '${arg}'` : `open: '${arg}' not found`);
        break;
      }
      case "contact":
      case "contato":
      case "email":
        txt(`e-mail:   ${p.email}`);
        txt(`linkedin: ${p.linkedin}`);
        break;
      case "lang":
      case "idioma":
        if (arg === "pt" || arg === "en") {
          setIdioma(arg);
          txt(arg === "pt" ? "Idioma: português." : "Language: English.");
        } else txt("lang en | lang pt");
        break;
      case "apt":
      case "apt-get":
        if (/list/.test(arg)) {
          txt(pt ? "Listando... Pronto" : "Listing... Done");
          listarProgramas(c, idioma).forEach((cat) =>
            cat.itens.forEach((prog) =>
              txt(`${pacote(prog.nome)}/trixie,now 2026.12 all [${pt ? "instalado" : "installed"}]  # ${prog.usadoEm.map((f) => f.nome).join(", ")}`),
            ),
          );
        } else if (/install/.test(arg)) {
          txt(pt ? "E: Não foi possível abrir o arquivo de trava (você é root?)" : "E: Could not open lock file (are you root?)");
          txt(pt ? "Dica: open software" : "Tip: open software");
        } else txt("apt list --installed");
        break;
      case "snake":
        setSaida((s) => [...s, { tipo: "cmd", v: cmd }]);
        setJogando(true);
        return;
      case "clear":
        setSaida([]);
        return;
      case "reboot":
        aoReiniciar();
        return;
      case "exit":
      case "logout":
        aoFechar();
        return;
      case "date":
        txt(new Date().toString());
        break;
      case "uname":
        txt(android ? "Linux localhost 6.6.50-android15 #1 SMP PREEMPT aarch64 Toybox" : "Linux debian 6.12.0-amd64 #1 SMP PREEMPT_DYNAMIC Debian x86_64 GNU/Linux");
        break;
      case "pwd":
        txt("/home/joao");
        break;
      case "echo":
        txt(arg);
        break;
      case "sudo":
        if (/rm\s+-rf/.test(arg)) txt(pt ? "Boa tentativa. 🙂" : "Nice try. 🙂");
        else txt(pt ? "joao não está no arquivo sudoers. Este incidente será relatado." : "joao is not in the sudoers file. This incident will be reported.");
        break;
      default:
        txt(`bash: ${nome}: ${pt ? "comando não encontrado" : "command not found"}`);
    }

    setSaida((s) => [...s, { tipo: "cmd", v: cmd }, ...out]);
  };

  const tecla = (e) => {
    if (e.key === "Enter") {
      executar(linha);
      if (linha.trim()) setHist((h) => [linha, ...h].slice(0, 50));
      setLinha("");
      setPos(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const n = Math.min(hist.length - 1, pos + 1);
      if (n >= 0) {
        setPos(n);
        setLinha(hist[n]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const n = pos - 1;
      setPos(Math.max(-1, n));
      setLinha(n >= 0 ? hist[n] : "");
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setSaida([]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const cmds = ["help", "whoami", "neofetch", "ls", "cat ", "projects", "open ", "contact", "apt list --installed", "snake", "lang ", "clear", "reboot", "exit"];
      const achado = cmds.find((x) => x.startsWith(linha) && linha);
      if (achado) setLinha(achado);
    }
  };

  return (
    <div className="terminal" onClick={() => !jogando && entrada.current?.focus({ preventScroll: true })}>
      {saida.map((s, i) =>
        s.tipo === "cmd" ? (
          <div key={i}>
            <span className="terminal__prompt">{PROMPT}</span> {s.v}
          </div>
        ) : s.tipo === "no" ? (
          <div key={i}>{s.v}</div>
        ) : (
          <div key={i} className="terminal__txt">{s.v}</div>
        ),
      )}
      {jogando && (
        <Snake
          t={t}
          aoSair={(pontos) => {
            setJogando(false);
            setSaida((s) => [...s, { tipo: "txt", v: `${t.pontos}: ${pontos}` }]);
            setTimeout(() => entrada.current?.focus({ preventScroll: true }), 0);
          }}
        />
      )}
      <label className="terminal__linha" ref={fim} hidden={jogando}>
        <span className="terminal__prompt">{PROMPT}</span>
        <input
          ref={entrada}
          value={linha}
          onChange={(e) => setLinha(e.target.value)}
          onKeyDown={tecla}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Terminal"
        />
      </label>
    </div>
  );
}
