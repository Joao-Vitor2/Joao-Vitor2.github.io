// Abrir um projeto a partir do topo: a cor sai de onde se clicou, ocupa a tela e se recolhe
// na faixa do capítulo. Origem e destino ficam ligados no espaço, e qualquer gesto interrompe.
import { poucoMovimento } from "./animacao.js";
import { bytesDe, hex } from "./bytes.js";
import { MOLA } from "./molas.js";

let emCurso = null;

const criar = (tag, classe, texto) => {
  const el = document.createElement(tag);
  el.className = classe;
  if (texto) el.textContent = texto;
  return el;
};

export function abrirProjeto(evento, projeto) {
  // Quem pede menos movimento, ou quer abrir em outra aba, segue o comportamento normal do link.
  const outroGesto = evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey;
  const ancora = document.getElementById(projeto.id);
  if (poucoMovimento() || outroGesto || !ancora || !Element.prototype.animate) return;
  evento.preventDefault();
  emCurso?.();

  const origem = evento.currentTarget.getBoundingClientRect();
  const largura = document.documentElement.clientWidth;
  const altura = window.innerHeight;
  const topo = document.querySelector(".cabecalho").offsetHeight;

  const folha = criar("div", `passagem ${projeto.cor}`);
  folha.setAttribute("aria-hidden", "true");
  const conteudo = criar("div", "passagem__conteudo");
  conteudo.append(
    criar("p", "passagem__bytes mono", bytesDe(projeto.nome).map(hex).join(" ")),
    criar("p", "passagem__nome", projeto.nome),
  );
  folha.append(conteudo);
  document.body.append(folha);

  const de = `inset(${origem.top}px ${largura - origem.right}px ${altura - origem.bottom}px ${origem.left}px round 6px)`;
  const cheio = "inset(0px 0px 0px 0px round 0px)";
  const faixa = `inset(${topo}px 0px ${altura - topo - 8}px 0px round 0px)`;

  let saltou = false;
  const saltar = () => {
    if (saltou) return;
    saltou = true;
    const y = ancora.getBoundingClientRect().top + window.scrollY - topo;
    window.scrollTo({ top: y, behavior: "instant" });
    window.history.pushState(null, "", `#${projeto.id}`);
    document.getElementById(`nome-${projeto.id}`)?.focus({ preventScroll: true });
  };

  const gestos = ["wheel", "touchstart", "pointerdown", "keydown"];
  const encerrar = () => {
    saltar();
    folha.remove();
    gestos.forEach((g) => window.removeEventListener(g, encerrar));
    if (emCurso === encerrar) emCurso = null;
  };
  emCurso = encerrar;
  gestos.forEach((g) => window.addEventListener(g, encerrar, { passive: true }));

  const mola = (duracao, extra) => ({ duration: duracao, easing: MOLA.curva, fill: "both", ...extra });
  const abre = folha.animate([{ clipPath: de }, { clipPath: cheio }], mola(620));
  conteudo.animate(
    [
      { opacity: 0, transform: "translateY(48px) scale(0.9)", filter: "blur(14px)" },
      { opacity: 1, transform: "none", filter: "blur(0)" },
    ],
    mola(MOLA.duracao, { delay: 130 }),
  );

  abre.finished
    .then(() => new Promise((ok) => setTimeout(ok, 180)))
    .then(() => {
      if (!folha.isConnected) return null;
      saltar();
      conteudo.animate(
        [{ opacity: 1 }, { opacity: 0, transform: "translateY(-40px)" }],
        { duration: 180, easing: "ease-out", fill: "forwards" },
      );
      return folha.animate([{ clipPath: cheio }, { clipPath: faixa }], mola(640, { delay: 60 }))
        .finished;
    })
    .then(encerrar)
    .catch(encerrar);
}
