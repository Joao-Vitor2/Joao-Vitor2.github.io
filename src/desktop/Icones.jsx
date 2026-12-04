// Ícones em SVG desenhados para este site (nada copiado de temas existentes).

export function Espiral({ className }) {
  // Espiral simples, inspirada na ideia do redemoinho, desenhada à mão em curvas.
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <path
        d="M112 40c-44-8-78 22-78 62 0 36 28 62 62 62 30 0 52-22 52-50 0-24-18-42-40-42-20 0-34 14-34 32 0 14 10 24 24 24 11 0 18-8 18-17"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
      />
    </svg>
  );
}

const base = { viewBox: "0 0 48 48", "aria-hidden": true };

export function IconeSobre() {
  return (
    <svg {...base}>
      <rect x="4" y="6" width="40" height="36" rx="7" fill="#3d7fe0" />
      <circle cx="24" cy="20" r="7" fill="#fff" />
      <path d="M11 37c2-7 7-10 13-10s11 3 13 10" fill="#fff" />
    </svg>
  );
}

export function IconePasta() {
  return (
    <svg {...base}>
      <path d="M4 12a4 4 0 0 1 4-4h11l4 4h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#3584e4" />
      <path d="M4 18h40v18a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#62a0ea" />
    </svg>
  );
}

export function IconePastaVerde() {
  return (
    <svg {...base}>
      <path d="M4 12a4 4 0 0 1 4-4h11l4 4h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#26a269" />
      <path d="M4 18h40v18a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#57c88b" />
    </svg>
  );
}

export function IconeDocumento() {
  return (
    <svg {...base}>
      <path d="M10 4h20l10 10v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#f6f5f4" stroke="#9a9996" strokeWidth="1.5" />
      <path d="M30 4v10h10" fill="#deddda" />
      <path d="M14 22h20M14 28h20M14 34h13" stroke="#c01c28" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconeTerminal() {
  return (
    <svg {...base}>
      <rect x="4" y="7" width="40" height="34" rx="6" fill="#241f31" />
      <path d="M12 18l7 6-7 6" stroke="#8ff0a4" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 31h12" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function IconeContato() {
  return (
    <svg {...base}>
      <rect x="4" y="9" width="40" height="30" rx="6" fill="#e5a50a" />
      <path d="M7 13l17 13 17-13" stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

export function IconeProjeto({ cor = "#3584e4" }) {
  return (
    <svg {...base}>
      <path d="M4 12a4 4 0 0 1 4-4h11l4 4h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={cor} opacity="0.85" />
      <path d="M4 18h40v18a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={cor} />
    </svg>
  );
}

const linha = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

export function IconeRede() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0" />
      <circle cx="12" cy="20" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconeVolume() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <path d="M4 9h4l5-4v14l-5-4H4z" />
      <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
    </svg>
  );
}

export function IconeEnergia() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <path d="M12 3v9M6.3 6.3a8 8 0 1 0 11.4 0" />
    </svg>
  );
}

export function IconeGrade() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      {[5, 12, 19].flatMap((x) => [5, 12, 19].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />))}
    </svg>
  );
}

export function IconeProgramas() {
  return (
    <svg {...base}>
      <path d="M10 16h28l-2.5 24a3 3 0 0 1-3 2.7H15.5a3 3 0 0 1-3-2.7z" fill="#e66100" />
      <path d="M17 18v-4a7 7 0 0 1 14 0v4" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M19 30l4 4 7-8" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconeMensagens() {
  return (
    <svg {...base}>
      <path d="M8 10h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-9 7v-7H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="#26a269" />
      <circle cx="16" cy="23" r="2.6" fill="#fff" />
      <circle cx="24" cy="23" r="2.6" fill="#fff" />
      <circle cx="32" cy="23" r="2.6" fill="#fff" />
    </svg>
  );
}

export function IconeNavegador() {
  return (
    <svg {...base}>
      <circle cx="24" cy="24" r="19" fill="#1c71d8" />
      <path d="M24 5a19 19 0 0 1 17.4 11.4H24z" fill="#62a0ea" />
      <path d="M5 24h38M24 5c-6.5 6-6.5 32 0 38M24 5c6.5 6 6.5 32 0 38M8 15h32M8 33h32" stroke="#fff" strokeWidth="2" fill="none" opacity="0.9" />
      <circle cx="24" cy="24" r="19" fill="none" stroke="#fff" strokeWidth="2" opacity="0.35" />
    </svg>
  );
}
