// Páginas dos projetos que abrem no app Navegador (favoritos).
// Resumo, destaques e tecnologias vêm de conteudo.js quando o projeto já existe lá;
// aqui fica só o que é próprio da página: endereço, cores, chamada, passos e números.
// Endereços ".local" são internos do portfólio, não são sites reais (só o Sem Patrão é).

export const SITES = [
  {
    id: "sem-patrao",
    projeto: "sem-patrao",
    dominio: "sempatrao.site",
    real: true,
    simbolo: "SP",
    cor: "#1d4ed8",
    links: { site: "https://sempatrao.site" },
    midia: { tipo: "video", src: "videos/sem-patrao-demo.mp4", capa: "videos/sem-patrao-capa.jpg" },
    pt: {
      chamada: "Seu negócio de serviços organizado, sem planilha e sem caderninho.",
      passos: [
        { titulo: "Cadastre seus clientes", texto: "Contato, histórico e observações de cada cliente num lugar só." },
        { titulo: "Organize a agenda", texto: "O sistema não deixa marcar dois compromissos no mesmo horário." },
        { titulo: "Acompanhe o trabalho", texto: "Ordens de serviço, tarefas e financeiro ligados ao mesmo cliente." },
      ],
    },
    en: {
      chamada: "Your service business organized, without spreadsheets or notebooks.",
      passos: [
        { titulo: "Register your clients", texto: "Contact details, history and notes for each client in one place." },
        { titulo: "Organize the schedule", texto: "The system won't let you book two appointments at the same time." },
        { titulo: "Track the work", texto: "Work orders, tasks and finances tied to the same client." },
      ],
    },
  },
  {
    id: "datathon",
    projeto: "datathon",
    dominio: "datathon.local",
    simbolo: "1º",
    cor: "#b45309",
    links: { repo: "https://github.com/Joojizitos65/datathon" },
    pt: {
      chamada: "Onde falta gente na indústria de Santa Catarina, e por quê.",
      numeros: [
        { valor: "1º", rotulo: "lugar no Datathon 2026" },
        { valor: "413 MB", rotulo: "de dados do CAGED" },
        { valor: "295", rotulo: "municípios de SC" },
        { valor: "354", rotulo: "ocupações agrupadas com LLM" },
      ],
      passos: [
        { titulo: "Juntar os dados", texto: "Admissões e desligamentos do CAGED cruzados com dados do IBGE de cada município." },
        { titulo: "Classificar", texto: "Cada microrregião e setor vira expansão acelerada, sinal de apagão ou retração." },
        { titulo: "Mostrar", texto: "Painel interativo de 8 abas e um pitch de 3 minutos para a banca." },
      ],
    },
    en: {
      chamada: "Where Santa Catarina's industry is short of workers, and why.",
      numeros: [
        { valor: "1st", rotulo: "place at Datathon 2026" },
        { valor: "413 MB", rotulo: "of CAGED data" },
        { valor: "295", rotulo: "municipalities in SC" },
        { valor: "354", rotulo: "occupations grouped with an LLM" },
      ],
      passos: [
        { titulo: "Join the data", texto: "CAGED hiring and layoff records crossed with IBGE data for each municipality." },
        { titulo: "Classify", texto: "Each micro-region and sector becomes accelerated growth, shortage warning or contraction." },
        { titulo: "Show it", texto: "An 8-tab interactive dashboard and a 3-minute pitch for the judges." },
      ],
    },
  },
  {
    id: "datamol",
    projeto: "datamol",
    dominio: "datamol.local",
    simbolo: "DM",
    cor: "#0f766e",
    links: { repo: "https://github.com/Joojizitos65/projetoaplicado_cdia" },
    pt: {
      chamada: "Um composto de espectrometria de massas, vários bancos de dados, uma resposta.",
      passos: [
        { titulo: "Regras locais primeiro", texto: "Expressões regulares resolvem o que dá sem consultar nada lá fora." },
        { titulo: "Busca em paralelo", texto: "As consultas aos bancos globais rodam ao mesmo tempo, não uma depois da outra." },
        { titulo: "Classificação", texto: "Uma árvore de decisão classifica o resultado, que aparece no dashboard." },
      ],
    },
    en: {
      chamada: "One mass spectrometry compound, several databases, one answer.",
      passos: [
        { titulo: "Local rules first", texto: "Regular expressions solve what they can without any external call." },
        { titulo: "Parallel search", texto: "Queries to the global databases run at the same time, not one after another." },
        { titulo: "Classification", texto: "A decision tree classifies the result, which shows up on the dashboard." },
      ],
    },
  },
  {
    id: "radar-enem",
    projeto: null,
    dominio: "radar-enem.local",
    simbolo: "RE",
    cor: "#7c3aed",
    links: { repo: "https://github.com/Joao-Vitor2/cdia-projetoAplicado3" },
    stack: ["Python", "Polars", "Parquet", "Streamlit", "Altair"],
    pt: {
      nome: "Radar ENEM",
      tag: "Projeto Aplicado 3 · Uni Senai",
      tipo: "Faculdade, em grupo",
      chamada: "Sua nota do ENEM comparada com quem estava na mesma situação que você.",
      resumo:
        "Aplicação em que o candidato informa o seu perfil e vê em qual percentil a sua nota fica, comparada com o grupo socioeconômico (INSE), o estado e o Brasil, usando os microdados oficiais do INEP.",
      numeros: [
        { valor: "3", rotulo: "edições com INSE (2019, 2021, 2023)" },
        { valor: "3", rotulo: "escalas: grupo INSE, estado e Brasil" },
        { valor: "1,7 GB", rotulo: "de microdados só em 2023" },
        { valor: "30", rotulo: "candidatos no mínimo por grupo" },
      ],
      passos: [
        { titulo: "Extrair", texto: "Baixa os microdados do ENEM e o INSE no site do INEP, com retomada se a conexão cair." },
        { titulo: "Converter", texto: "Os CSVs pesados viram Parquet em streaming, e as consultas são feitas com Polars." },
        { titulo: "Comparar", texto: "O app em Streamlit cruza o perfil do candidato e mostra os percentis em gráficos." },
      ],
      destaques: [
        "Pipeline separado em extração, tabelas e app, documentado com diagramas.",
        "Grupos com menos de 30 candidatos não são mostrados, para a comparação não enganar.",
        "Gráfico de percentis em três escalas com uma frase explicando o resultado.",
      ],
    },
    en: {
      nome: "Radar ENEM",
      tag: "Applied Project 3 · Uni Senai",
      tipo: "College, group project",
      chamada: "Your ENEM score compared with people who were in the same situation as you.",
      resumo:
        "An app where a candidate enters their profile and sees which percentile their score falls in, compared with their socioeconomic group (INSE), their state and Brazil, using INEP's official microdata.",
      numeros: [
        { valor: "3", rotulo: "editions with INSE (2019, 2021, 2023)" },
        { valor: "3", rotulo: "scales: INSE group, state and Brazil" },
        { valor: "1.7 GB", rotulo: "of microdata for 2023 alone" },
        { valor: "30", rotulo: "candidates minimum per group" },
      ],
      passos: [
        { titulo: "Extract", texto: "Downloads ENEM microdata and INSE from INEP's site, resuming if the connection drops." },
        { titulo: "Convert", texto: "The heavy CSVs become Parquet in streaming, and queries run on Polars." },
        { titulo: "Compare", texto: "The Streamlit app crosses the candidate's profile and shows the percentiles in charts." },
      ],
      destaques: [
        "Pipeline split into extraction, tables and app, documented with diagrams.",
        "Groups with fewer than 30 candidates are hidden, so the comparison doesn't mislead.",
        "Percentile chart on three scales with a sentence explaining the result.",
      ],
    },
  },
];

// Junta a página com os dados do projeto em conteudo.js.
export function montarSite(site, c, idioma) {
  const proj = site.projeto ? c.projetos.find((p) => p.id === site.projeto) : null;
  const txt = site[idioma];
  return {
    ...site,
    ...txt,
    nome: txt.nome ?? proj?.nome,
    tag: txt.tag ?? proj?.tag,
    tipo: txt.tipo ?? proj?.tipo,
    resumo: txt.resumo ?? proj?.resumo,
    destaques: txt.destaques ?? proj?.destaques ?? [],
    stack: site.stack ?? proj?.stack ?? [],
  };
}
