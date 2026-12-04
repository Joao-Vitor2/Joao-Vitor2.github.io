import { useEffect, useRef, useState } from "react";
import { Espiral } from "../desktop/Icones.jsx";

// Menu de boot do pendrive de instalação, sempre em inglês.
const OPCOES = [
  { id: "rapido", texto: "Quick boot (live system)", dica: "Skips the installer: pick a language and go straight to the desktop." },
  { id: "instalar", texto: "Install", dica: "Full installation: downloads components, asks for a language and installs the system." },
];

const ESPERA = 20; // segundos até o boot rápido automático

export default function Grub({ aoEscolher }) {
  const [sel, setSel] = useState(0);
  const [restante, setRestante] = useState(ESPERA);
  const [contando, setContando] = useState(true);
  const escolher = useRef(aoEscolher);
  escolher.current = aoEscolher;

  useEffect(() => {
    if (!contando) return;
    if (restante <= 0) {
      escolher.current("rapido");
      return;
    }
    const t = setTimeout(() => setRestante((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [restante, contando]);

  useEffect(() => {
    const tecla = (e) => {
      setContando(false);
      if (e.key === "ArrowDown" || e.key === "Tab") {
        e.preventDefault();
        setSel((s) => (s + 1) % OPCOES.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSel((s) => (s - 1 + OPCOES.length) % OPCOES.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        setSel((s) => {
          escolher.current(OPCOES[s].id);
          return s;
        });
      }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);

  return (
    <div className="grub">
      <div className="grub__arte" aria-hidden="true">
        <Espiral />
      </div>
      <main className="grub__painel">
        <p className="grub__marca">
          debian <span>GNU/Linux</span>
        </p>
        <h1 className="grub__titulo">Debian GNU/Linux installer menu (BIOS mode)</h1>
        <ul className="grub__lista" role="menu" aria-label="Boot menu">
          {OPCOES.map((o, i) => (
            <li key={o.id} role="none">
              <button
                type="button"
                role="menuitem"
                className={"grub__item" + (i === sel ? " ativo" : "")}
                onMouseEnter={() => {
                  setSel(i);
                  setContando(false);
                }}
                onFocus={() => setSel(i)}
                onClick={() => aoEscolher(o.id)}
              >
                {o.texto}
              </button>
            </li>
          ))}
        </ul>
        <p className="grub__dica">{OPCOES[sel].dica}</p>
      </main>
      <footer className="grub__rodape">
        <span>Use the ↑ and ↓ keys (or the mouse) to select, then press Enter.</span>
        {contando && (
          <span className="grub__conta">Quick boot starts automatically in {restante}s.</span>
        )}
        <span>
          Portfolio of João Vitor Lucas Schmidt · <a href="?simples">Plain version (no boot)</a>
        </span>
      </footer>
    </div>
  );
}
