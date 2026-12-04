// Curvas de mola amostradas (princípio da Apple: amortecimento e resposta, não uma duração qualquer).
// As mesmas curvas existem no CSS como --mola e --mola-viva.

// Amortecimento 1,0 e resposta 0,42 s: chega sem passar do ponto.
export const MOLA = {
  duracao: 700,
  curva:
    "linear(0, 0.043, 0.14, 0.258, 0.376, 0.487, 0.584, 0.667, 0.736, 0.793, 0.838, 0.874, 0.903, 0.925, 0.943, 0.956, 0.967, 0.975, 0.981, 0.986, 0.989, 0.992, 0.994, 0.995, 0.997, 0.997, 0.998, 0.999, 0.999, 0.999, 0.999, 1, 1)",
};
