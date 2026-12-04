// Todo o conteúdo do site fica aqui, em português (pt) e inglês (en).
// Para atualizar o portfólio, edite só este arquivo e mantenha os dois idiomas iguais.
// Galeria de um projeto: lista `midia` com { tipo: "imagem" | "video", src, capa?, alt } (arquivos em public/).

const contatos = {
  nome: "João Vitor Lucas Schmidt",
  email: "contato.joaoschmidt@gmail.com",
  linkedin: "https://www.linkedin.com/in/jo%C3%A3o-vitor-lucas-schmidt-495319306/",
  githubPrincipal: { conta: "Joao-Vitor2", url: "https://github.com/Joao-Vitor2" },
  githubFaculdade: { conta: "Joojizitos65", url: "https://github.com/Joojizitos65" },
};

const pt = {
  perfil: {
    ...contatos,
    titulo: "Cientista de Dados e IA · desenvolvimento fullstack",
    chamada: "Soluções com dados e código, com projetos que você pode conferir.",
    resumo:
      "Estudante de Ciência de Dados e IA e técnico em Desenvolvimento de Sistemas. Construo APIs em Python, pipelines de dados e aplicações completas, e já coloquei LLMs para trabalhar em projetos reais.",
    fechamento: "Aberto a estágios e a projetos de dados e web.",
    localizacao: "Palhoça, Santa Catarina, Brasil",
  },
  // Texto do app "Sobre mim": pessoal, diferente do resumo do currículo.
  sobre: {
    chamada: "Eu gosto de entender como as coisas funcionam por dentro, e de construir as minhas.",
    paragrafos: [
      "Sou o João, de Palhoça (SC). Programo desde 2022 e nunca parei de mexer em computador: desmontar, configurar, quebrar e consertar. Hoje estudo Ciência de Dados e IA na Uni Senai e passo boa parte do tempo construindo coisas que alguém de verdade usa, como o sistema de pedidos de uma pizzaria e um CRM para autônomos.",
      "Fora da faculdade, estudo segurança e hacking ético, faço páginas para pequenos negócios da minha região e, nas horas vagas, gosto de jogar CS.",
    ],
    fecho: "Se você tem um problema com dados, um sistema para tirar do papel ou só quer trocar uma ideia, me chama.",
  },
  conquistas: [
    { medalha: "1º lugar", titulo: "Datathon 2026", texto: "Análise do mercado de trabalho industrial de Santa Catarina." },
    { medalha: "2º lugar", titulo: "Hackathon Intelbras", texto: "Agente de IA para atendimento. Ficamos a 0,1 ponto do primeiro lugar." },
  ],
  projetos: [
    {
      id: "sem-patrao",
      nome: "Sem Patrão",
      tag: "SaaS · No ar, em evolução",
      tipo: "Produto próprio",
      papel: "Desenvolvimento completo (back-end e front-end)",
      site: { url: "https://sempatrao.site", texto: "Abrir sempatrao.site" },
      midia: [{ tipo: "video", src: "videos/sem-patrao-demo.mp4", capa: "videos/sem-patrao-capa.jpg", alt: "Demo" }],
      resumo:
        "CRM para autônomos e pequenos negócios de serviços. Reúne cadastro de clientes, agenda, ordens de serviço, tarefas e financeiro em uma plataforma multi-tenant.",
      destaques: [
        "Agenda que impede dois compromissos no mesmo horário, com regra no banco (PostgreSQL) e checagem na aplicação.",
        "Cada organização enxerga só os próprios dados, e as permissões podem ser limitadas por unidade.",
        "Login por cookie HttpOnly com proteção CSRF, auditoria de eventos e migrations com Alembic.",
      ],
      stack: ["FastAPI", "PostgreSQL", "Alembic", "Next.js", "TypeScript", "Docker"],
      nota: "Código privado. Mostro o sistema e o código numa conversa.",
    },
    {
      id: "pizzaria-avalos",
      nome: "Pizzaria Ávalos",
      tag: "Sistema web completo",
      tipo: "Cliente",
      papel: "Desenvolvimento completo (back-end e front-end)",
      resumo:
        "Sistema de pedidos (balcão e delivery) e controle de caixa, feito a partir dos requisitos e da tabela de preços da pizzaria.",
      destaques: [
        "Preço por categoria e tamanho, com pizza fracionada: cada sabor paga a sua fração e o total é arredondado uma única vez.",
        "Taxa de entrega por bairro, congelada no pedido para não mudar o histórico.",
        "Acesso por PIN com hash, limite de tentativas, backup com pg_dump e mais de 90 testes automatizados.",
      ],
      stack: ["FastAPI", "SQLAlchemy", "PostgreSQL", "React", "Vite", "MUI", "Render + Neon"],
      nota: "Código privado. Mostro o sistema e o código numa conversa.",
    },
    {
      id: "datathon",
      nome: "Datathon 2026",
      tag: "1º lugar · Equipe",
      tipo: "Competição, em equipe",
      repo: { url: "https://github.com/Joojizitos65/datathon", conta: "Joojizitos65" },
      resumo:
        "Raio-X do mercado de trabalho industrial de SC: quais regiões e setores enfrentam falta de mão de obra ou expansão acelerada, e como renda e escolaridade explicam isso.",
      destaques: [
        "Pipeline em Python sobre 413 MB do CAGED, cruzado com dados do IBGE para os 295 municípios catarinenses.",
        "Classifica cada microrregião e setor em expansão acelerada, sinal de apagão ou retração.",
        "Usa LLM para agrupar 354 ocupações (CBO) em macrofamílias, com regra própria de reserva.",
        "Painel interativo de 8 abas e roteiro de pitch de 3 minutos.",
      ],
      stack: ["Python", "pandas", "Streamlit", "Plotly", "LLM", "HTML/CSS/JS"],
      nota: "Feito em equipe, com código público.",
    },
    {
      id: "datamol",
      nome: "DATAMOL",
      tag: "Projeto Aplicado II · Uni Senai",
      tipo: "Faculdade, em grupo",
      repo: { url: "https://github.com/Joojizitos65/projetoaplicado_cdia", conta: "Joojizitos65" },
      resumo:
        "Ferramenta que identifica compostos de espectrometria de massas cruzando vários bancos de dados globais em um único fluxo.",
      destaques: [
        "Regras locais com expressões regulares evitam chamadas externas desnecessárias.",
        "Busca em paralelo com ThreadPoolExecutor para contornar a lentidão das consultas sequenciais.",
        "Classificador em árvore de decisão, API REST em Flask com PostgreSQL e dashboard web.",
      ],
      stack: ["Python", "Flask", "PostgreSQL", "RegEx", "Multithreading", "JavaScript"],
      nota: "Feito em grupo, com código público.",
    },
  ],
  aprendizados: [
    {
      area: "Machine Learning",
      titulo: "Risco de crédito com Random Forest",
      texto:
        "Modelo para prever inadimplência em 2.000 clientes. Com balanceamento e limiar ajustado, o recall da classe de risco foi de 7,4% para 81,5%.",
      repo: "https://github.com/Joojizitos65/Modelos-de-Machine-Learning",
      tags: ["scikit-learn", "ROC-AUC", "Desbalanceamento"],
    },
    {
      area: "Computação em Nuvem",
      titulo: "Mini Radar ENEM em containers",
      texto:
        "Aplicação com Flask e FastAPI orquestrada com Docker Compose, health checks, teste de carga com Locust, runbook de operação e armazenamento com Postgres, MinIO e Redis.",
      repo: "https://github.com/Joojizitos65/computacao_nuvem",
      tags: ["Docker Compose", "Locust", "MinIO", "Redis"],
    },
    {
      area: "Estrutura de Dados",
      titulo: "BST vs AVL com Merge Sort",
      texto:
        "Trabalho em grupo: árvore binária de busca, árvore AVL e Merge Sort implementados do zero e testados com o histórico de partidas internacionais de futebol, com relatório de complexidade de cada função.",
      repo: "https://github.com/Joojizitos65/estrutura_de_dados",
      tags: ["Python", "AVL", "Complexidade"],
    },
    {
      area: "Engenharia de Dados",
      titulo: "Dashboard de inteligência eleitoral",
      texto:
        "ETL em Jupyter com dados abertos do TSE e dashboard com duas visões, uma para o eleitor e outra para o analista, seguindo boas práticas de visualização.",
      repo: "https://github.com/Joojizitos65/Estudo-de-Caso-Dashboard-Eleicoes",
      tags: ["pandas", "Chart.js", "TSE"],
    },
  ],
  experiencias: [
    {
      cargo: "Aprendiz de Backend",
      empresa: "Intelbras",
      periodo: "02/2025 a 08/2025",
      itens: [
        "Automatizei em Python processos manuais repetitivos do time de backend, eliminando retrabalho.",
        "Desenvolvi validações automáticas de gravação contínua de câmeras de segurança, detectando falhas após interrupções técnicas sem intervenção humana.",
        "Produzi relatórios técnicos documentando metodologia, critérios e resultados dos testes.",
      ],
    },
    {
      cargo: "Estagiário de Testes de Software",
      empresa: "Educat",
      periodo: "06/2024 a 12/2024",
      itens: [
        "Mapeei falhas e inconsistências no sistema educacional da empresa, cobrindo fluxos críticos.",
        "Documentei casos de teste e evidências de bugs, acelerando a triagem pela equipe de desenvolvimento.",
      ],
    },
  ],
  formacao: [
    { curso: "Ciência de Dados e IA", instituicao: "Uni Senai", periodo: "Em andamento · conclusão em 12/2028" },
    { curso: "Técnico em Desenvolvimento de Sistemas", instituicao: "Sesi Senai", periodo: "Concluído em 12/2024" },
  ],
  idiomas: ["Português (nativo)", "Inglês avançado (C1)", "Espanhol básico"],
};

const en = {
  perfil: {
    ...contatos,
    titulo: "Data and AI Scientist · full-stack development",
    chamada: "Solutions built with data and code, with projects you can check for yourself.",
    resumo:
      "Data Science and AI student with a technical degree in Systems Development. I build Python APIs, data pipelines and complete applications, and I have already put LLMs to work in real projects.",
    fechamento: "Open to internships and to data and web projects.",
    localizacao: "Palhoça, Santa Catarina, Brazil",
  },
  sobre: {
    chamada: "I like to understand how things work on the inside, and to build my own.",
    paragrafos: [
      "I'm João, from Palhoça, in southern Brazil. I've been coding since 2022 and I never stopped tinkering with computers: taking them apart, setting them up, breaking and fixing them. Today I study Data Science and AI at Uni Senai and spend a good part of my time building things real people use, like the ordering system of a pizzeria and a CRM for freelancers.",
      "Outside college I study security and ethical hacking, build web pages for small businesses in my area and, in my free time, I like to play CS.",
    ],
    fecho: "If you have a data problem, a system you want to get off the ground or just want to talk, reach out.",
  },
  conquistas: [
    { medalha: "1st place", titulo: "Datathon 2026", texto: "Analysis of the industrial job market in Santa Catarina." },
    { medalha: "2nd place", titulo: "Intelbras Hackathon", texto: "AI agent for customer support. We finished 0.1 points behind first place." },
  ],
  projetos: [
    {
      id: "sem-patrao",
      nome: "Sem Patrão",
      tag: "SaaS · Live, still evolving",
      tipo: "My own product",
      papel: "Full development (back-end and front-end)",
      site: { url: "https://sempatrao.site", texto: "Open sempatrao.site" },
      midia: [{ tipo: "video", src: "videos/sem-patrao-demo.mp4", capa: "videos/sem-patrao-capa.jpg", alt: "Demo" }],
      resumo:
        "CRM for freelancers and small service businesses. Clients, schedule, work orders, tasks and finances in one multi-tenant platform.",
      destaques: [
        "A schedule that blocks two appointments at the same time, enforced in the database (PostgreSQL) and checked in the application.",
        "Each organization sees only its own data, and permissions can be limited per branch.",
        "HttpOnly cookie login with CSRF protection, event auditing and Alembic migrations.",
      ],
      stack: ["FastAPI", "PostgreSQL", "Alembic", "Next.js", "TypeScript", "Docker"],
      nota: "Private code. I can show the system and the code in a call.",
    },
    {
      id: "pizzaria-avalos",
      nome: "Pizzaria Ávalos",
      tag: "Complete web system",
      tipo: "Client",
      papel: "Full development (back-end and front-end)",
      resumo:
        "Ordering system (counter and delivery) and cash register control, built from the pizzeria's requirements and price list.",
      destaques: [
        "Prices by category and size, with split pizzas: each flavor pays for its share and the total is rounded only once.",
        "Delivery fee by neighborhood, frozen on the order so history never changes.",
        "Hashed PIN access, attempt limits, pg_dump backups and more than 90 automated tests.",
      ],
      stack: ["FastAPI", "SQLAlchemy", "PostgreSQL", "React", "Vite", "MUI", "Render + Neon"],
      nota: "Private code. I can show the system and the code in a call.",
    },
    {
      id: "datathon",
      nome: "Datathon 2026",
      tag: "1st place · Team",
      tipo: "Competition, team",
      repo: { url: "https://github.com/Joojizitos65/datathon", conta: "Joojizitos65" },
      resumo:
        "An X-ray of Santa Catarina's industrial job market: which regions and sectors face labor shortages or fast growth, and how income and education explain it.",
      destaques: [
        "Python pipeline over 413 MB of CAGED data, joined with IBGE data for the state's 295 municipalities.",
        "Classifies each micro-region and sector as fast growth, shortage warning or decline.",
        "Uses an LLM to group 354 occupations (CBO) into macro-families, with its own fallback rule.",
        "Interactive 8-tab dashboard and a 3-minute pitch script.",
      ],
      stack: ["Python", "pandas", "Streamlit", "Plotly", "LLM", "HTML/CSS/JS"],
      nota: "Team project, public code.",
    },
    {
      id: "datamol",
      nome: "DATAMOL",
      tag: "Applied Project II · Uni Senai",
      tipo: "College, group work",
      repo: { url: "https://github.com/Joojizitos65/projetoaplicado_cdia", conta: "Joojizitos65" },
      resumo:
        "A tool that identifies mass spectrometry compounds by querying several global databases in a single flow.",
      destaques: [
        "Local regular-expression rules avoid unnecessary external calls.",
        "Parallel lookups with ThreadPoolExecutor to get around slow sequential queries.",
        "Decision tree classifier, Flask REST API with PostgreSQL and a web dashboard.",
      ],
      stack: ["Python", "Flask", "PostgreSQL", "RegEx", "Multithreading", "JavaScript"],
      nota: "Group project, public code.",
    },
  ],
  aprendizados: [
    {
      area: "Machine Learning",
      titulo: "Credit risk with Random Forest",
      texto:
        "A model that predicts default across 2,000 customers. With class balancing and a tuned threshold, recall for the risk class went from 7.4% to 81.5%.",
      repo: "https://github.com/Joojizitos65/Modelos-de-Machine-Learning",
      tags: ["scikit-learn", "ROC-AUC", "Imbalanced data"],
    },
    {
      area: "Cloud Computing",
      titulo: "Mini Radar ENEM in containers",
      texto:
        "Flask and FastAPI app orchestrated with Docker Compose, health checks, load testing with Locust, an operations runbook and storage with Postgres, MinIO and Redis.",
      repo: "https://github.com/Joojizitos65/computacao_nuvem",
      tags: ["Docker Compose", "Locust", "MinIO", "Redis"],
    },
    {
      area: "Data Structures",
      titulo: "BST vs AVL with Merge Sort",
      texto:
        "Group work: binary search tree, AVL tree and Merge Sort written from scratch and tested on the history of international football matches, with a complexity report for each function.",
      repo: "https://github.com/Joojizitos65/estrutura_de_dados",
      tags: ["Python", "AVL", "Complexity"],
    },
    {
      area: "Data Engineering",
      titulo: "Election intelligence dashboard",
      texto:
        "Jupyter ETL over open TSE data and a dashboard with two views, one for voters and one for analysts, following data visualization best practices.",
      repo: "https://github.com/Joojizitos65/Estudo-de-Caso-Dashboard-Eleicoes",
      tags: ["pandas", "Chart.js", "TSE"],
    },
  ],
  experiencias: [
    {
      cargo: "Backend Apprentice",
      empresa: "Intelbras",
      periodo: "Feb 2025 – Aug 2025",
      itens: [
        "Automated repetitive manual processes of the backend team in Python, removing rework.",
        "Built automatic checks for continuous recording on security cameras, catching failures after outages with no human intervention.",
        "Wrote technical reports documenting the method, criteria and test results.",
      ],
    },
    {
      cargo: "Software Testing Intern",
      empresa: "Educat",
      periodo: "Jun 2024 – Dec 2024",
      itens: [
        "Mapped failures and inconsistencies in the company's education platform, covering critical flows.",
        "Documented test cases and bug evidence, speeding up triage for the development team.",
      ],
    },
  ],
  formacao: [
    { curso: "Data Science and AI", instituicao: "Uni Senai", periodo: "In progress · graduating Dec 2028" },
    { curso: "Technical degree in Systems Development", instituicao: "Sesi Senai", periodo: "Completed Dec 2024" },
  ],
  idiomas: ["Portuguese (native)", "English, advanced (C1)", "Spanish, basic"],
};

export const conteudo = { pt, en };

// Formulário do app Mensagens. Vazio: abre o e-mail do visitante com a mensagem pronta.
// Para enviar direto, crie um formulário grátis (ex.: https://formspree.io) e cole aqui a URL dele.
export const FORMULARIO_URL = "";
