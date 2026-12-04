import { useCallback, useEffect, useState } from "react";

// Preferências salvas no navegador (som, efeito de monitor, papel de parede, posição das janelas).
const PREFIXO = "portfolio_";
const ouvintes = new Set();

export function lerPreferencia(chave, padrao) {
  try {
    const v = localStorage.getItem(PREFIXO + chave);
    return v === null ? padrao : JSON.parse(v);
  } catch {
    return padrao;
  }
}

export function gravarPreferencia(chave, valor) {
  try {
    localStorage.setItem(PREFIXO + chave, JSON.stringify(valor));
  } catch {
    /* sem armazenamento: vale só nesta visita */
  }
  ouvintes.forEach((f) => f(chave, valor));
}

export function usePreferencia(chave, padrao) {
  const [valor, setValor] = useState(() => lerPreferencia(chave, padrao));
  useEffect(() => {
    const f = (k, v) => k === chave && setValor(v);
    ouvintes.add(f);
    return () => ouvintes.delete(f);
  }, [chave]);
  const definir = useCallback(
    (novo) => {
      const atual = lerPreferencia(chave, padrao);
      gravarPreferencia(chave, typeof novo === "function" ? novo(atual) : novo);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chave],
  );
  return [valor, definir];
}

// Sons sintetizados na hora (nenhum arquivo de áudio de terceiros).
const MELODIAS = {
  inicio: { notas: [[523.25, 0], [659.25, 0.13], [783.99, 0.26], [1046.5, 0.42]], duracao: 1.1, tipo: "sine" },
  notificacao: { notas: [[880, 0], [1174.66, 0.11]], duracao: 0.45, tipo: "sine" },
  mensagem: { notas: [[987.77, 0], [1318.51, 0.09], [1567.98, 0.18]], duracao: 0.4, tipo: "triangle" },
  desbloquear: { notas: [[660, 0], [990, 0.07]], duracao: 0.25, tipo: "sine" },
  comer: { notas: [[1200, 0]], duracao: 0.08, tipo: "square" },
  fim: { notas: [[300, 0], [220, 0.15]], duracao: 0.4, tipo: "square" },
};
let contexto;

export function tocarSom(nome) {
  if (!lerPreferencia("som", true)) return;
  const m = MELODIAS[nome];
  if (!m) return;
  try {
    contexto = contexto || new (window.AudioContext || window.webkitAudioContext)();
    if (contexto.state === "suspended") contexto.resume();
    const t0 = contexto.currentTime + 0.02;
    for (const [freq, atraso] of m.notas) {
      const osc = contexto.createOscillator();
      const ganho = contexto.createGain();
      osc.type = m.tipo;
      osc.frequency.value = freq;
      const vol = m.tipo === "square" ? 0.04 : 0.11;
      ganho.gain.setValueAtTime(0, t0 + atraso);
      ganho.gain.linearRampToValueAtTime(vol, t0 + atraso + 0.015);
      ganho.gain.exponentialRampToValueAtTime(0.0001, t0 + atraso + m.duracao);
      osc.connect(ganho).connect(contexto.destination);
      osc.start(t0 + atraso);
      osc.stop(t0 + atraso + m.duracao + 0.05);
    }
  } catch {
    /* navegador sem áudio */
  }
}
