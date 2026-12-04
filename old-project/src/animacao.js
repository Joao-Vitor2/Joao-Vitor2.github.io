// Movimento do site. A ideia é uma só: os bytes "carregam na memória" antes de mostrar o valor.
import { useLayoutEffect } from "react";

export const poucoMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const sorteio = (largura) =>
  Math.floor(Math.random() * 16 ** largura)
    .toString(16)
    .toUpperCase()
    .padStart(largura, "0");

/**
 * Embaralha cada elemento e trava no valor real depois do seu atraso.
 * Mexe só no texto e no atributo data-cru, que o React não controla.
 * Devolve uma função que encerra tudo já no estado final.
 */
export function decodificar(itens, duracao = 240) {
  const celulas = itens.map(({ el, atraso }) => ({
    texto: el.firstChild,
    final: el.firstChild.nodeValue,
    el,
    atraso,
    pronta: false,
  }));
  let quadro = 0;
  let ultimaTroca = -Infinity;
  const inicio = performance.now();

  const travar = (c) => {
    c.texto.nodeValue = c.final;
    c.el.removeAttribute("data-cru");
    c.pronta = true;
  };
  const encerrar = () => {
    cancelAnimationFrame(quadro);
    clearTimeout(garantia);
    celulas.forEach(travar);
  };

  celulas.forEach((c) => c.el.setAttribute("data-cru", ""));

  const passo = (agora) => {
    const t = agora - inicio;
    // Trocar o valor a cada quadro pisca demais: a cada 60 ms dá para acompanhar.
    const trocar = agora - ultimaTroca > 60;
    if (trocar) ultimaTroca = agora;
    let faltam = false;
    for (const c of celulas) {
      if (c.pronta) continue;
      if (t >= c.atraso + duracao) travar(c);
      else {
        faltam = true;
        if (trocar) c.texto.nodeValue = sorteio(c.final.length);
      }
    }
    if (faltam) quadro = requestAnimationFrame(passo);
    else clearTimeout(garantia);
  };

  // Se o navegador pausar os quadros (aba em segundo plano), o valor real aparece mesmo assim.
  const ultimo = Math.max(...celulas.map((c) => c.atraso));
  const garantia = setTimeout(encerrar, ultimo + duracao + 600);
  passo(inicio);
  return encerrar;
}

/** Revela os elementos marcados com data-revela quando entram na tela, uma vez só. */
export function useRevelar() {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const raiz = document.documentElement;
    raiz.classList.add("anima");
    const encerramentos = [];

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (!isIntersecting) continue;
          observador.unobserve(target);
          target.setAttribute("data-visivel", "");
          const bytes = target.querySelectorAll("[data-decodifica] > span");
          if (bytes.length && !poucoMovimento()) {
            encerramentos.push(
              decodificar([...bytes].map((el, i) => ({ el, atraso: i * 35 }))),
            );
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-revela]").forEach((el) => observador.observe(el));

    return () => {
      observador.disconnect();
      encerramentos.forEach((encerrar) => encerrar());
      raiz.classList.remove("anima");
    };
  }, []);
}
