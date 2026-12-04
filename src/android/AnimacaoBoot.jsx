import { useState } from "react";
import { esperar, usePular, useSequencia } from "../boot/util.jsx";

// Animação de boot própria: quatro pontos que giram e se juntam, depois o nome aparece.
export default function AnimacaoBoot({ rapido, aoTerminar }) {
  const [fase, setFase] = useState(0);
  usePular(aoTerminar);

  useSequencia(async (vivo) => {
    await esperar(rapido ? 1300 : 2400);
    if (!vivo()) return;
    setFase(1);
    await esperar(rapido ? 900 : 1500);
    if (!vivo()) return;
    setFase(2);
    await esperar(450);
    if (vivo()) aoTerminar();
  }, []);

  return (
    <div className={"and-boot" + (fase >= 1 ? " nome" : "") + (fase === 2 ? " saindo" : "")} role="status" aria-label="Booting">
      <div className="and-boot__pontos" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="and-boot__marca">android</p>
      <p className="and-boot__rodape">João Vitor Lucas Schmidt</p>
    </div>
  );
}
