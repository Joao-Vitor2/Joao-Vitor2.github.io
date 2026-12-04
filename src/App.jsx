import { useCallback, useEffect, useState } from "react";
import Grub from "./boot/Grub.jsx";
import Download from "./boot/Download.jsx";
import Idioma from "./boot/Idioma.jsx";
import Instalacao from "./boot/Instalacao.jsx";
import BootLog from "./boot/BootLog.jsx";
import Desktop from "./desktop/Desktop.jsx";
import Recovery from "./android/Recovery.jsx";
import AtualizacaoDownload from "./android/AtualizacaoDownload.jsx";
import BoasVindas from "./android/BoasVindas.jsx";
import AtualizacaoInstalacao from "./android/AtualizacaoInstalacao.jsx";
import AnimacaoBoot from "./android/AnimacaoBoot.jsx";
import Inicio from "./android/Inicio.jsx";
import Login from "./desktop/Login.jsx";
import Bloqueio from "./android/Bloqueio.jsx";
import Simples from "./Simples.jsx";
import { usePreferencia } from "./preferencias.js";

// Mesmo fluxo nos dois sistemas:
//   rápido:     menu -> idioma -> boot -> login -> área de trabalho
//   instalação: menu -> download -> idioma -> instalação -> boot -> login -> área de trabalho
// ?simples abre a versão simples (sem boot), boa para recrutadores e leitores de tela.
// No computador é um Debian; no celular, um Android.
// Na mesma aba, quem já entrou volta direto para a área de trabalho.

const TELAS = {
  debian: { menu: Grub, download: Download, idioma: Idioma, instalacao: Instalacao, boot: BootLog, login: Login, mesa: Desktop },
  android: {
    menu: Recovery,
    download: AtualizacaoDownload,
    idioma: BoasVindas,
    instalacao: AtualizacaoInstalacao,
    boot: AnimacaoBoot,
    login: Bloqueio,
    mesa: Inicio,
  },
};

const CHAVE_SESSAO = "portfolio_sessao";
const CHAVE_IDIOMA = "portfolio_idioma";

// ?os=android ou ?os=debian força um dos sistemas (útil para testar).
function detectarSistema() {
  const forcado = new URLSearchParams(location.search).get("os");
  if (forcado === "android" || forcado === "debian") return forcado;
  const celular =
    /Android|iPhone|iPod|Mobile|Windows Phone/i.test(navigator.userAgent) ||
    (window.matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 768);
  return celular ? "android" : "debian";
}

function idiomaSalvo() {
  try {
    return localStorage.getItem(CHAVE_IDIOMA) === "pt" ? "pt" : "en";
  } catch {
    return "en";
  }
}

function jaEntrou() {
  try {
    if (new URLSearchParams(location.search).has("boot")) return false;
    return sessionStorage.getItem(CHAVE_SESSAO) === "1";
  } catch {
    return false;
  }
}

export default function App() {
  const [sistema] = useState(detectarSistema);
  const [etapa, setEtapa] = useState(() => (jaEntrou() ? "mesa" : "menu"));
  const [modo, setModo] = useState("rapido");
  const [idioma, setIdiomaEstado] = useState(idiomaSalvo);
  const [simples] = useState(() => new URLSearchParams(location.search).has("simples"));
  const [crt] = usePreferencia("crt", true);

  const setIdioma = useCallback((novo) => {
    setIdiomaEstado(novo);
    try {
      localStorage.setItem(CHAVE_IDIOMA, novo);
    } catch {
      /* navegador sem armazenamento: segue só na memória */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
  }, [idioma]);

  useEffect(() => {
    document.documentElement.dataset.sistema = sistema;
  }, [sistema]);

  useEffect(() => {
    document.documentElement.dataset.crt = crt ? "1" : "0";
  }, [crt]);

  useEffect(() => {
    try {
      if (etapa === "mesa") sessionStorage.setItem(CHAVE_SESSAO, "1");
    } catch {
      /* sem armazenamento */
    }
  }, [etapa]);

  const reiniciar = () => {
    try {
      sessionStorage.removeItem(CHAVE_SESSAO);
    } catch {
      /* sem armazenamento */
    }
    setEtapa("menu");
  };

  const T = TELAS[sistema];

  if (simples) return <Simples idioma={idioma} setIdioma={setIdioma} />;

  switch (etapa) {
    case "menu":
      return (
        <T.menu
          aoEscolher={(m) => {
            setModo(m);
            setEtapa(m === "instalar" ? "download" : "idioma");
          }}
        />
      );
    case "download":
      return <T.download aoTerminar={() => setEtapa("idioma")} />;
    case "idioma":
      return (
        <T.idioma
          inicial={idioma}
          aoEscolher={(l) => {
            setIdioma(l);
            setEtapa(modo === "instalar" ? "instalacao" : "boot");
          }}
          aoVoltar={() => setEtapa("menu")}
        />
      );
    case "instalacao":
      return <T.instalacao idioma={idioma} aoTerminar={() => setEtapa("boot")} />;
    case "boot":
      return <T.boot rapido={modo === "rapido"} idioma={idioma} aoTerminar={() => setEtapa("login")} />;
    case "login":
      return <T.login idioma={idioma} aoEntrar={() => setEtapa("mesa")} />;
    default:
      return (
        <T.mesa idioma={idioma} setIdioma={setIdioma} aoReiniciar={reiniciar} aoBloquear={() => setEtapa("login")} />
      );
  }
}
