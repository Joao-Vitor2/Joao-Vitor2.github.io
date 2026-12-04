import { useState } from "react";
import { esperar, usePular, useSequencia } from "../boot/util.jsx";

// Tela "Atualização do sistema" baixando o pacote, ainda em inglês (o idioma vem depois).
const TOTAL_MB = 1240;
const ARQUIVOS = [
  "payload.bin", "system.img", "vendor.img", "product.img", "boot.img",
  "vbmeta.img", "apps/projects.apk", "apps/resume.apk", "apps/terminal.apk", "care_map.pb",
];

export default function AtualizacaoDownload({ aoTerminar }) {
  const [mb, setMb] = useState(0);
  const [vel, setVel] = useState(0);
  const [arquivo, setArquivo] = useState(ARQUIVOS[0]);
  const [verificando, setVerificando] = useState(false);

  usePular(aoTerminar);

  useSequencia(async (vivo) => {
    await esperar(500);
    let atual = 0;
    let passo = 0;
    while (atual < TOTAL_MB) {
      await esperar(90);
      if (!vivo()) return;
      const v = 28 + Math.sin(passo / 3) * 9 + (passo % 5);
      atual = Math.min(TOTAL_MB, atual + v * 1.05);
      passo++;
      setMb(atual);
      setVel(v);
      setArquivo(ARQUIVOS[Math.min(ARQUIVOS.length - 1, Math.floor((atual / TOTAL_MB) * ARQUIVOS.length))]);
    }
    setVerificando(true);
    await esperar(1400);
    if (vivo()) aoTerminar();
  }, []);

  const pct = Math.round((mb / TOTAL_MB) * 100);

  return (
    <div className="and-tela claro">
      <div className="and-tela__corpo">
        <div className="and-icone-update" aria-hidden="true">
          <svg viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="22" fill="#d3e3fd" />
            <path d="M24 12v18m-7-7l7 7 7-7M15 35h18" stroke="#0b57d0" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1>System update</h1>
        <p className="and-tela__sub">Android 15 · Portfolio build AP4A.261203</p>
        <div className="and-card">
          <p className="and-card__titulo">{verificando ? "Verifying update…" : "Downloading update…"}</p>
          <div className="and-progresso" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div style={{ width: (verificando ? 100 : pct) + "%" }} className={verificando ? "indeterminado" : ""} />
          </div>
          <p className="and-card__info">
            {verificando
              ? "Checking signature: release-keys"
              : `${Math.round(mb)} MB of ${TOTAL_MB} MB · ${vel.toFixed(1)} MB/s`}
          </p>
          <p className="and-card__arquivo">{verificando ? " " : arquivo}</p>
        </div>
        <ul className="and-lista-info">
          <li>Security patch: December 1, 2026</li>
          <li>New apps: About me, Projects, Resume, Terminal, Contact</li>
          <li>Includes: Python, FastAPI, PostgreSQL, Docker, React</li>
        </ul>
      </div>
      <button type="button" className="and-pular" onClick={aoTerminar}>
        Skip
      </button>
    </div>
  );
}
