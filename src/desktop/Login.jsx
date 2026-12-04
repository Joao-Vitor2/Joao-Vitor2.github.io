import { useEffect, useState } from "react";
import { textos } from "../i18n.js";
import { conteudo } from "../data/conteudo.js";
import { esperar } from "../boot/util.jsx";
import { tocarSom } from "../preferencias.js";

// Tela de login no estilo do GDM: clica no usuário, a senha se digita sozinha e entra.
export default function Login({ idioma, aoEntrar }) {
  const t = textos[idioma];
  const p = conteudo[idioma].perfil;
  const [fase, setFase] = useState("usuarios");
  const [pontos, setPontos] = useState(0);
  const [agora, setAgora] = useState(() => new Date());
  const loc = idioma === "pt" ? "pt-BR" : "en-US";

  useEffect(() => {
    const i = setInterval(() => setAgora(new Date()), 15000);
    return () => clearInterval(i);
  }, []);

  const entrar = async () => {
    if (fase !== "usuarios") return;
    setFase("senha");
    for (let i = 1; i <= 10; i++) {
      await esperar(55);
      setPontos(i);
    }
    await esperar(250);
    setFase("entrando");
    await esperar(700);
    tocarSom("inicio");
    aoEntrar();
  };

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Enter" || e.key === " ") entrar();
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  });

  return (
    <div className="gdm">
      <div className="gdm__topo">
        <span />
        <span>
          {agora.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short" })}{" "}
          {agora.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" })}
        </span>
        <span />
      </div>
      <main className="gdm__centro">
        {fase === "usuarios" ? (
          <>
            <button type="button" className="gdm__usuario" onClick={entrar} autoFocus>
              <span className="gdm__avatar" aria-hidden="true">JV</span>
              <span>{p.nome}</span>
            </button>
            <p className="gdm__dica">{t.loginDica}</p>
          </>
        ) : (
          <div className="gdm__senha">
            <span className="gdm__avatar grande" aria-hidden="true">JV</span>
            <p className="gdm__nome">{p.nome}</p>
            <div className="gdm__campo" aria-label={t.senha}>
              {fase === "entrando" ? t.entrando : "●".repeat(pontos) || " "}
            </div>
          </div>
        )}
      </main>
      <p className="gdm__rodape">debian</p>
    </div>
  );
}
