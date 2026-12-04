// A regra visual do site: todo texto de projeto aparece com os seus bytes reais em UTF-8.
const codificador = new TextEncoder();

export const hex = (n) => n.toString(16).toUpperCase().padStart(2, "0");

export const bytesDe = (texto) => Array.from(codificador.encode(texto));

// Como num editor hexadecimal: só o ASCII visível vira caractere, o resto vira ponto.
export const caractere = (b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : ".");
