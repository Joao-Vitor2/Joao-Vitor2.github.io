// Efeitos ligados à posição da rolagem e do ponteiro. Só transform, opacity e clip-path.
// Nada aqui roda para quem pede menos movimento.
import { useEffect } from "react";
import { poucoMovimento } from "./animacao.js";

const entre = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const alturaDaBarra = () => document.querySelector(".cabecalho")?.offsetHeight ?? 0;

// Uma atualização por quadro, no máximo.
function aCadaRolagem(atualizar) {
  let quadro = 0;
  const pedir = () => {
    if (!quadro) {
      quadro = requestAnimationFrame(() => {
        quadro = 0;
        atualizar();
      });
    }
  };
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  atualizar();
  return () => {
    cancelAnimationFrame(quadro);
    window.removeEventListener("scroll", pedir);
    window.removeEventListener("resize", pedir);
  };
}

/**
 * Capítulos em pilha, como folhas: cada um para no lugar enquanto o próximo desliza por cima,
 * e o de baixo recua e escurece.
 */
export function useBaralho(ref) {
  useEffect(() => {
    if (poucoMovimento()) return undefined;
    const baralho = ref.current;
    const folhas = [...baralho.querySelectorAll(".projeto")];
    baralho.classList.add("baralho--ativo");

    const atualizar = () => {
      const topo = alturaDaBarra();
      const tela = window.innerHeight;
      folhas.forEach((folha, i) => {
        // Folha mais alta que a tela só para quando o fim dela aparece: nada fica inalcançável.
        folha.style.top = `${Math.min(topo, tela - folha.offsetHeight)}px`;
        const proxima = folhas[i + 1];
        const coberto = proxima
          ? entre((tela - proxima.getBoundingClientRect().top) / (tela - topo))
          : 0;
        folha.style.setProperty("--coberto", coberto.toFixed(4));
        // Vídeo escondido não continua tocando.
        if (coberto > 0.9) folha.querySelector("video")?.pause();
      });
    };

    // Foco do teclado em uma folha já coberta: volta até ela.
    const aoFocar = (e) => {
      const folha = e.target.closest(".projeto");
      if (!folha || !e.target.matches(":focus-visible")) return;
      const r = e.target.getBoundingClientRect();
      const visto = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (visto && !folha.contains(visto)) {
        const ancora = folha.previousElementSibling.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: ancora - alturaDaBarra(), behavior: "instant" });
      }
    };

    const medidas = new ResizeObserver(atualizar);
    folhas.forEach((f) => medidas.observe(f));
    baralho.addEventListener("focusin", aoFocar);
    const parar = aCadaRolagem(atualizar);

    return () => {
      parar();
      medidas.disconnect();
      baralho.removeEventListener("focusin", aoFocar);
      baralho.classList.remove("baralho--ativo");
      folhas.forEach((f) => f.removeAttribute("style"));
    };
  }, [ref]);
}

/**
 * Topo com profundidade: o visor inclina na direção do ponteiro (mola) e, ao rolar,
 * se afasta enquanto o texto sai um pouco mais rápido.
 */
export function useProfundidade(ref) {
  useEffect(() => {
    if (poucoMovimento()) return undefined;
    const topo = ref.current;
    const visor = topo.querySelector(".visor");
    const texto = topo.querySelector(".hero__texto");
    const duasColunas = window.matchMedia("(min-width: 1181px)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");

    const alvo = { x: 0, y: 0 };
    const atual = { x: 0, y: 0, vx: 0, vy: 0 };
    let saida = 0;
    let quadro = 0;
    let antes = 0;

    const desenhar = () => {
      if (!duasColunas.matches) {
        visor.style.transform = "";
        texto.style.transform = "";
        texto.style.opacity = "";
        return;
      }
      const parado = !saida && !atual.x && !atual.y;
      visor.style.transform = parado
        ? ""
        : `perspective(1400px) rotateX(${(atual.x + saida * 14).toFixed(3)}deg) rotateY(${atual.y.toFixed(3)}deg) scale(${(1 - saida * 0.12).toFixed(4)})`;
      texto.style.transform = saida ? `translateY(${(-saida * 70).toFixed(1)}px)` : "";
      texto.style.opacity = saida ? String(1 - saida * 0.75) : "";
    };

    // Mola criticamente amortecida: parte sempre do valor atual, então pode ser interrompida.
    const RIGIDEZ = 170;
    const ATRITO = 2 * Math.sqrt(RIGIDEZ);
    const passo = (agora) => {
      const dt = Math.min(0.032, (agora - antes) / 1000 || 0.016);
      antes = agora;
      for (const [eixo, vel] of [["x", "vx"], ["y", "vy"]]) {
        atual[vel] += (RIGIDEZ * (alvo[eixo] - atual[eixo]) - ATRITO * atual[vel]) * dt;
        atual[eixo] += atual[vel] * dt;
      }
      const quieto = ["x", "y"].every(
        (e) => Math.abs(alvo[e] - atual[e]) < 0.01 && Math.abs(atual[`v${e}`]) < 0.01,
      );
      if (quieto) Object.assign(atual, { ...alvo, vx: 0, vy: 0 });
      desenhar();
      quadro = quieto ? 0 : requestAnimationFrame(passo);
    };
    const mover = () => {
      if (!quadro) {
        antes = performance.now();
        quadro = requestAnimationFrame(passo);
      }
    };

    const aoApontar = (e) => {
      if (!mouse.matches) return;
      const r = topo.getBoundingClientRect();
      alvo.y = entre((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5) * 9;
      alvo.x = entre((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5) * -7;
      mover();
    };
    const aoSair = () => {
      alvo.x = 0;
      alvo.y = 0;
      mover();
    };

    topo.addEventListener("pointermove", aoApontar);
    topo.addEventListener("pointerleave", aoSair);
    const parar = aCadaRolagem(() => {
      saida = entre(window.scrollY / (topo.offsetHeight * 0.9));
      desenhar();
    });

    return () => {
      parar();
      cancelAnimationFrame(quadro);
      topo.removeEventListener("pointermove", aoApontar);
      topo.removeEventListener("pointerleave", aoSair);
      visor.style.transform = "";
      texto.removeAttribute("style");
    };
  }, [ref]);
}

/** Fecho: a área de contato chega como um cartão e se abre até ocupar a largura toda. */
export function useAbertura(ref) {
  useEffect(() => {
    if (poucoMovimento()) return undefined;
    const area = ref.current;
    const parar = aCadaRolagem(() => {
      const r = area.getBoundingClientRect();
      const falta = 1 - entre((window.innerHeight - r.top) / (r.height * 0.9));
      area.style.clipPath = falta
        ? `inset(0 ${(falta * 9).toFixed(2)}% round ${(falta * 48).toFixed(1)}px)`
        : "";
    });
    return () => {
      parar();
      area.style.clipPath = "";
    };
  }, [ref]);
}
