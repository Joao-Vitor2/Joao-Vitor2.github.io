import { useState } from "react";
import { Barra, BotaoPular, Caixa, TelaTexto, esperar, usePular, useSequencia } from "./util.jsx";
import { textos } from "../i18n.js";

const BASE = [
  "base-files", "libc6", "bash", "coreutils", "dpkg", "systemd", "udev", "apt",
  "openssl", "ca-certificates", "linux-image-amd64", "locales", "sudo", "network-manager",
];

const SOFTWARE = [
  "python3", "python3-pip", "python3-venv", "python3-fastapi", "python3-pandas",
  "python3-sklearn", "postgresql-17", "redis-server", "docker.io", "docker-compose",
  "nodejs", "npm", "git", "gnome-shell", "gnome-terminal", "nautilus", "firefox-esr",
];

const TAREFAS = {
  en: [
    "Debian desktop environment",
    "GNOME",
    "data science toolkit (Python, pandas, scikit-learn)",
    "web and API development (FastAPI, React, Node.js)",
    "database server (PostgreSQL)",
    "SSH server",
    "standard system utilities",
  ],
  pt: [
    "ambiente de área de trabalho Debian",
    "GNOME",
    "ferramentas de ciência de dados (Python, pandas, scikit-learn)",
    "desenvolvimento web e de APIs (FastAPI, React, Node.js)",
    "servidor de banco de dados (PostgreSQL)",
    "servidor SSH",
    "utilitários de sistema padrão",
  ],
};

export default function Instalacao({ idioma, aoTerminar }) {
  const t = textos[idioma];
  const tarefas = TAREFAS[idioma];
  const [tela, setTela] = useState({ tipo: "progresso", titulo: t.etapas.base, texto: "", valor: 0 });
  const [marcadas, setMarcadas] = useState(0);

  usePular(aoTerminar);

  useSequencia(async (vivo) => {
    const progresso = async (titulo, pacotes, ms, verbo) => {
      for (let i = 0; i < pacotes.length; i++) {
        for (const v of verbo) {
          setTela({ tipo: "progresso", titulo, texto: `${v} ${pacotes[i]}…`, valor: ((i + 0.5) / pacotes.length) * 100 });
          await esperar(ms);
          if (!vivo()) return false;
        }
      }
      setTela((s) => ({ ...s, valor: 100 }));
      await esperar(250);
      return vivo();
    };

    if (!(await progresso(t.etapas.base, BASE, 130, [t.baixando, t.desempacotando]))) return;
    if (!(await progresso(t.etapas.apt, ["deb.debian.org trixie", "security.debian.org", "trixie-updates"], 280, [t.configurando]))) return;

    // Escolha de software: as caixas vão sendo marcadas sozinhas.
    setTela({ tipo: "tarefas", titulo: t.etapas.software });
    for (let i = 1; i <= tarefas.length; i++) {
      await esperar(260);
      if (!vivo()) return;
      setMarcadas(i);
    }
    await esperar(600);
    if (!vivo()) return;

    if (!(await progresso(t.etapas.software, SOFTWARE, 110, [t.desempacotando, t.configurando]))) return;
    if (!(await progresso(t.etapas.grub, ["grub-pc", "/dev/sda", "update-grub"], 320, [t.configurando]))) return;
    if (!(await progresso(t.etapas.fim, ["clock", "users", "network"], 220, [t.configurando]))) return;

    setTela({ tipo: "fim", titulo: t.concluidoTitulo });
    await esperar(4500);
    if (vivo()) aoTerminar();
  }, []);

  return (
    <TelaTexto ajuda={`${t.pular}: Esc`}>
      {tela.tipo === "progresso" && (
        <Caixa titulo={tela.titulo} largura="min(36rem, 92vw)">
          <Barra valor={tela.valor} />
          <p className="tui__info">{tela.texto}</p>
        </Caixa>
      )}
      {tela.tipo === "tarefas" && (
        <Caixa titulo={tela.titulo} pergunta largura="min(40rem, 94vw)">
          <p className="tui__rotulo">{t.tarefas}</p>
          <ul className="tui__tarefas">
            {tarefas.map((nome, i) => (
              <li key={nome} className={i < marcadas ? "marcada" : ""}>
                <span aria-hidden="true">[{i < marcadas ? "*" : " "}]</span> {nome}
              </li>
            ))}
          </ul>
          <div className="tui__botoes">
            <span className="tui__botao ativo">{t.continuar}</span>
          </div>
        </Caixa>
      )}
      {tela.tipo === "fim" && (
        <Caixa titulo={tela.titulo} pergunta largura="min(40rem, 94vw)">
          <p>{t.concluidoTexto}</p>
          <div className="tui__botoes">
            <button type="button" className="tui__botao ativo" autoFocus onClick={aoTerminar}>
              {t.continuar}
            </button>
          </div>
        </Caixa>
      )}
      {tela.tipo !== "fim" && <BotaoPular aoPular={aoTerminar} rotulo={t.pular} />}
    </TelaTexto>
  );
}
