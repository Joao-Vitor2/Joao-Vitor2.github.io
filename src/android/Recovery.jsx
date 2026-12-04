import { useEffect, useRef, useState } from "react";

// Menu de recuperação do Android, sempre em inglês (equivale ao GRUB do Debian).
const OPCOES = [
  { id: "rapido", texto: "Reboot system now", dica: "Quick boot: pick a language and go straight to the home screen." },
  { id: "instalar", texto: "Apply system update", dica: "Full install: downloads the update, asks for a language and installs it." },
];

const ESPERA = 20;

export default function Recovery({ aoEscolher }) {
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
      if (e.key === "ArrowDown") setSel((s) => (s + 1) % OPCOES.length);
      else if (e.key === "ArrowUp") setSel((s) => (s - 1 + OPCOES.length) % OPCOES.length);
      else if (e.key === "Enter")
        setSel((s) => {
          escolher.current(OPCOES[s].id);
          return s;
        });
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);

  return (
    <div className="recovery">
      <header className="recovery__topo">
        <p className="recovery__nome">Android Recovery</p>
        <p>portfolio/joao_vitor/phone</p>
        <p>15/AP4A.261203/release-keys</p>
        <p>Tap an option, or use volume up/down and power.</p>
      </header>
      <ul className="recovery__lista" role="menu" aria-label="Recovery menu">
        {OPCOES.map((o, i) => (
          <li key={o.id} role="none">
            <button
              type="button"
              role="menuitem"
              className={i === sel ? "ativo" : ""}
              onPointerEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => aoEscolher(o.id)}
            >
              {o.texto}
            </button>
          </li>
        ))}
      </ul>
      <p className="recovery__dica">{OPCOES[sel].dica}</p>
      <footer className="recovery__rodape">
        {contando && <p>Rebooting automatically in {restante}s.</p>}
        <p>Portfolio of João Vitor Lucas Schmidt</p>
        <p>
          <a href="?simples">Plain version (no boot)</a>
        </p>
      </footer>
    </div>
  );
}
