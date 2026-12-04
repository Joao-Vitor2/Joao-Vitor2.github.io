import { useEffect, useRef, useState } from "react";
import { textos } from "../i18n.js";
import { conteudo } from "../data/conteudo.js";
import { textosAndroid } from "./textos.js";
import { tocarSom } from "../preferencias.js";

// Tela de bloqueio: deslize para cima (ou toque no cadeado) para desbloquear.
export default function Bloqueio({ idioma, aoEntrar }) {
  const ta = textosAndroid[idioma];
  const t = textos[idioma];
  const p = conteudo[idioma].perfil;
  const loc = idioma === "pt" ? "pt-BR" : "en-US";
  const [agora, setAgora] = useState(() => new Date());
  const [puxada, setPuxada] = useState(0);
  const [saindo, setSaindo] = useState(false);
  const inicio = useRef(null);

  useEffect(() => {
    const i = setInterval(() => setAgora(new Date()), 15000);
    return () => clearInterval(i);
  }, []);

  const desbloquear = () => {
    if (saindo) return;
    setSaindo(true);
    tocarSom("desbloquear");
    setTimeout(() => {
      tocarSom("inicio");
      aoEntrar();
    }, 380);
  };

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowUp") desbloquear();
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  });

  return (
    <div
      className={"and-bloqueio" + (saindo ? " saindo" : "")}
      style={puxada ? { transform: `translateY(${puxada}px)`, transition: "none" } : undefined}
      onPointerDown={(e) => {
        inicio.current = e.clientY;
      }}
      onPointerMove={(e) => {
        if (inicio.current === null) return;
        setPuxada(Math.min(0, e.clientY - inicio.current));
      }}
      onPointerUp={(e) => {
        const dy = inicio.current === null ? 0 : e.clientY - inicio.current;
        inicio.current = null;
        setPuxada(0);
        if (dy < -90) desbloquear();
      }}
      onPointerCancel={() => {
        inicio.current = null;
        setPuxada(0);
      }}
    >
      <div className="and-papel" aria-hidden="true">
        <span className="and-papel__forma a" />
        <span className="and-papel__forma b" />
        <span className="and-papel__forma c" />
      </div>
      <div className="and-bloqueio__conteudo">
        <p className="and-bloqueio__hora">{agora.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" })}</p>
        <p className="and-bloqueio__data">{agora.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" })}</p>
        <div className="and-bloqueio__notif">
          <span className="and-bloqueio__app">● {t.apps.mensagens}</span>
          <strong>{p.nome.split(" ")[0]}</strong>
          <p>{t.msgConvite}</p>
        </div>
      </div>
      <button type="button" className="and-bloqueio__cadeado" onClick={desbloquear} aria-label={ta.desbloquear}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="10" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M8 10V7.5a4 4 0 0 1 8 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <p className="and-bloqueio__dica">{ta.deslize}</p>
    </div>
  );
}
