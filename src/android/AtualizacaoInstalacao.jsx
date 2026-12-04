import { useState } from "react";
import { esperar, usePular, useSequencia } from "../boot/util.jsx";
import { textosAndroid } from "./textos.js";
import { textos } from "../i18n.js";

const APPS_OTIMIZAR = [
  "Sem Patrão", "Pizzaria Ávalos", "Datathon 2026", "DATAMOL",
  "Python", "FastAPI", "PostgreSQL", "Docker", "React", "pandas",
];

export default function AtualizacaoInstalacao({ idioma, aoTerminar }) {
  const t = textosAndroid[idioma];
  const [fase, setFase] = useState("instalar");
  const [valor, setValor] = useState(0);
  const [app, setApp] = useState(0);
  const [feitos, setFeitos] = useState(0);

  usePular(aoTerminar);

  useSequencia(async (vivo) => {
    for (let v = 0; v <= 100; v += 2) {
      await esperar(60);
      if (!vivo()) return;
      setValor(v);
    }
    setFase("otimizar");
    for (let i = 1; i <= APPS_OTIMIZAR.length; i++) {
      setApp(i);
      await esperar(320);
      if (!vivo()) return;
    }
    setFase("preparar");
    for (let i = 1; i <= t.checklist.length; i++) {
      await esperar(700);
      if (!vivo()) return;
      setFeitos(i);
    }
    setFase("pronto");
    await esperar(1300);
    if (vivo()) aoTerminar();
  }, []);

  return (
    <div className="and-tela claro">
      <div className="and-tela__corpo">
        {fase === "instalar" && (
          <>
            <p className="and-tela__etapa">{t.etapa(1, 2)}</p>
            <h1>{t.instalando}</h1>
            <div className="and-card">
              <div className="and-progresso">
                <div style={{ width: valor + "%" }} />
              </div>
              <p className="and-card__info">{valor}%</p>
            </div>
          </>
        )}
        {fase === "otimizar" && (
          <>
            <p className="and-tela__etapa">{t.etapa(2, 2)}</p>
            <h1>{t.otimizando}</h1>
            <div className="and-card">
              <div className="and-progresso">
                <div style={{ width: (app / APPS_OTIMIZAR.length) * 100 + "%" }} />
              </div>
              <p className="and-card__info">{t.otimizandoApp(app, APPS_OTIMIZAR.length, APPS_OTIMIZAR[app - 1])}</p>
            </div>
          </>
        )}
        {(fase === "preparar" || fase === "pronto") && (
          <>
            <div className={"and-girando" + (fase === "pronto" ? " pronto" : "")} aria-hidden="true" />
            <h1>{fase === "pronto" ? t.pronto : t.preparando}</h1>
            <ul className="and-checklist">
              {t.checklist.map((item, i) => (
                <li key={item} className={i < feitos ? "feito" : i === feitos ? "atual" : ""}>
                  <span aria-hidden="true">{i < feitos ? "✓" : "•"}</span> {item}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      {fase !== "pronto" && (
        <button type="button" className="and-pular" onClick={aoTerminar}>
          {textos[idioma].pular}
        </button>
      )}
    </div>
  );
}
