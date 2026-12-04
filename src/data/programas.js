// "Programas instalados": as ferramentas do João, agrupadas por área.
// O "usado em" é calculado a partir de conteudo.js, então só aparece o que tem prova num projeto.

const CATEGORIAS = [
  { id: "linguagens", pt: "Linguagens", en: "Languages", itens: ["Python", "TypeScript", "JavaScript", "HTML/CSS"] },
  { id: "dados", pt: "Dados e IA", en: "Data and AI", itens: ["pandas", "scikit-learn", "Jupyter", "Streamlit", "Plotly", "Chart.js", "LLM"] },
  { id: "backend", pt: "Back-end e bancos", en: "Back-end and databases", itens: ["FastAPI", "Flask", "SQLAlchemy", "Alembic", "PostgreSQL", "Redis", "MinIO"] },
  { id: "frontend", pt: "Front-end", en: "Front-end", itens: ["React", "Next.js", "Vite", "MUI"] },
  { id: "infra", pt: "Infra e testes", en: "Infra and testing", itens: ["Docker", "Docker Compose", "Locust", "Render + Neon"] },
];

const CORES = { linguagens: "#3584e4", dados: "#e66100", backend: "#26a269", frontend: "#9141ac", infra: "#c01c28" };

// Nome alternativo para procurar no texto (ex.: "HTML/CSS" aparece como "HTML/CSS/JS").
const APELIDOS = {
  "HTML/CSS": ["HTML"],
  JavaScript: ["JavaScript", "JS", "React"],
  // FastAPI, Flask, pandas etc. são bibliotecas de Python: quem usa uma, usou Python.
  Python: ["Python", "FastAPI", "Flask", "pandas", "SQLAlchemy", "scikit-learn", "Streamlit"],
};

function contem(texto, nome) {
  const esc = nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^A-Za-z])${esc}([^A-Za-z]|$)`, "i").test(texto);
}

export function listarProgramas(c, idioma) {
  const fontes = [
    ...c.projetos.map((p) => ({
      id: p.id,
      tipo: "projeto",
      nome: p.nome,
      texto: [p.stack.join(" · "), p.resumo, ...p.destaques].join(" "),
    })),
    ...c.aprendizados.map((a) => ({
      id: a.repo,
      tipo: "estudo",
      nome: a.titulo,
      texto: [a.tags.join(" · "), a.texto].join(" "),
    })),
  ];

  return CATEGORIAS.map((cat) => ({
    id: cat.id,
    nome: cat[idioma],
    cor: CORES[cat.id],
    itens: cat.itens
      .map((nome) => {
        const termos = APELIDOS[nome] || [nome];
        const usado = fontes.filter((f) => termos.some((t) => contem(f.texto, t)));
        return { nome, categoria: cat[idioma], cor: CORES[cat.id], usadoEm: usado };
      })
      .filter((p) => p.usadoEm.length > 0),
  })).filter((cat) => cat.itens.length > 0);
}

// Nome do pacote para o "apt list --installed" do terminal.
export const pacote = (nome) =>
  nome.toLowerCase().replace(/\s*\+\s*/g, "-").replace(/[^a-z0-9.-]+/g, "-").replace(/^-|-$/g, "");
