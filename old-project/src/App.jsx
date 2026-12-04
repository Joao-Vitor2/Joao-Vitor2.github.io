import { useRevelar } from "./animacao.js";
import Cabecalho from "./components/Cabecalho.jsx";
import Hero from "./components/Hero.jsx";
import Projetos from "./components/Projetos.jsx";
import Aprendizados from "./components/Aprendizados.jsx";
import Repositorios from "./components/Repositorios.jsx";
import Trajetoria from "./components/Trajetoria.jsx";
import Contato from "./components/Contato.jsx";

export default function App() {
  useRevelar();

  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Projetos />
        <Aprendizados />
        <Repositorios />
        <Trajetoria />
        <Contato />
      </main>
      <footer className="rodape">
        <div className="container">
          <p>
            Feito com React e Vite. Os números de repositórios vêm de um script em Python que
            consulta a API do GitHub, e o deploy é automático por GitHub Actions.
          </p>
        </div>
      </footer>
    </>
  );
}
