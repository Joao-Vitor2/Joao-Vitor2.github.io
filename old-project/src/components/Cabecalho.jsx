import { useEffect, useRef, useState } from "react";
import { perfil } from "../data/conteudo.js";

const links = [
  { href: "#projetos", texto: "Projetos" },
  { href: "#faculdade", texto: "Faculdade" },
  { href: "#github", texto: "Números" },
  { href: "#trajetoria", texto: "Trajetória" },
  { href: "#contato", texto: "Contato" },
];

export default function Cabecalho() {
  const barra = useRef(null);
  const [rolou, setRolou] = useState(false);
  const [atual, setAtual] = useState("");

  useEffect(() => {
    // A altura real da barra vira o recuo das âncoras, para o título não ficar escondido.
    const medir = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--topo", `${barra.current.offsetHeight}px`);
    });
    medir.observe(barra.current);

    const aoRolar = () => {
      setRolou(window.scrollY > 8);
      // Seção atual: a última que já passou de um terço da tela.
      const linha = window.innerHeight / 3;
      const passadas = links.filter(
        (l) => document.querySelector(l.href)?.getBoundingClientRect().top <= linha,
      );
      const noFim = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      setAtual(noFim ? links.at(-1).href : (passadas.at(-1)?.href ?? ""));
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);

    return () => {
      medir.disconnect();
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, []);

  return (
    <header ref={barra} className={`cabecalho${rolou ? " cabecalho--rolou" : ""}`}>
      <a className="marca" href="#topo" aria-label={`${perfil.nome}, início da página`}>
        {perfil.nome}
      </a>
      <nav aria-label="Seções da página">
        <ul className="menu">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} aria-current={atual === l.href ? "location" : undefined}>
                {l.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
