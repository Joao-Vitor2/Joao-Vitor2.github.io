import { listarProgramas } from "./data/programas.js";
import { SITES, montarSite } from "./data/sites.js";

// Busca usada nas Atividades (Debian) e na barra de pesquisa (Android).
const normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function buscar(consulta, { c, t, idioma, apps }) {
  const q = normalizar(consulta.trim());
  if (!q) return [];
  const casa = (...textos) => textos.some((x) => x && normalizar(x).includes(q));

  const resultados = [];

  apps.forEach((id) => {
    if (casa(t.apps[id] || id, id)) resultados.push({ grupo: t.resApps, titulo: t.apps[id], app: id });
  });

  c.projetos.forEach((p) => {
    if (casa(p.nome, p.tag, p.resumo, p.stack.join(" "), ...p.destaques)) {
      resultados.push({ grupo: t.resProjetos, titulo: p.nome, sub: p.tag, app: "projetos", arg: { projeto: p.id } });
    }
  });

  // Páginas do Navegador (inclui o Radar ENEM, que não está na pasta Projetos).
  SITES.forEach((s) => {
    const m = montarSite(s, c, idioma);
    if (casa(m.nome, s.dominio, m.chamada, m.resumo, m.stack.join(" "))) {
      resultados.push({ grupo: t.apps.navegador, titulo: m.nome, sub: s.dominio, app: "navegador", arg: { site: s.id } });
    }
  });

  c.aprendizados.forEach((a) => {
    if (casa(a.titulo, a.area, a.texto, a.tags.join(" "))) {
      resultados.push({ grupo: t.resEstudos, titulo: a.titulo, sub: a.area, app: "projetos", arg: { estudo: a.repo } });
    }
  });

  listarProgramas(c, idioma).forEach((cat) =>
    cat.itens.forEach((p) => {
      if (casa(p.nome, cat.nome)) {
        resultados.push({ grupo: t.resProgramas, titulo: p.nome, sub: cat.nome, app: "programas", arg: { programa: p.nome } });
      }
    }),
  );

  return resultados.slice(0, 24);
}
