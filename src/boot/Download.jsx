import { useState } from "react";
import { Barra, BotaoPular, Caixa, TelaTexto, esperar, usePular, useSequencia } from "./util.jsx";

// "Download" dos componentes do instalador, ainda em inglês (o idioma vem depois).
const COMPONENTES = [
  "hw-detect", "netcfg", "network-preseed", "choose-mirror", "anna", "partman-base",
  "partman-auto", "partman-ext3", "partman-efi", "lvmcfg", "crypto-modules-6.12-amd64-di",
  "kernel-image-6.12-amd64-di", "nic-modules-6.12-amd64-di", "base-installer",
  "bootstrap-base", "pkgsel", "tasksel-data", "grub-installer", "finish-install",
  "user-setup-udeb", "clock-setup", "apt-setup-udeb", "localechooser-data",
];

export default function Download({ aoTerminar }) {
  const [fase, setFase] = useState({ titulo: "Detect network hardware", texto: "Detecting network hardware…", valor: 0 });
  const [info, setInfo] = useState("");
  const [log, setLog] = useState([]);

  usePular(aoTerminar);

  useSequencia(async (vivo) => {
    for (let v = 0; v <= 100; v += 20) {
      await esperar(140);
      if (!vivo()) return;
      setFase((f) => ({ ...f, valor: v }));
    }
    setFase({ titulo: "Configure the network", texto: "Configuring the network with DHCP…", valor: 0 });
    for (let v = 0; v <= 100; v += 10) {
      await esperar(110);
      if (!vivo()) return;
      setFase((f) => ({ ...f, valor: v }));
    }
    setLog(["IP address 10.0.2.15 obtained.", "Mirror: deb.debian.org (trixie)"]);

    const total = COMPONENTES.length;
    let baixados = 0;
    for (let i = 0; i < total; i++) {
      const nome = COMPONENTES[i];
      const tamanho = 40 + ((i * 7919) % 900); // kB, só para variar
      setFase({ titulo: "Loading additional components", texto: `Retrieving ${nome}`, valor: (i / total) * 100 });
      const passos = 3;
      for (let p = 1; p <= passos; p++) {
        await esperar(70 + (i % 4) * 25);
        if (!vivo()) return;
        baixados += tamanho / passos;
        const vel = (2.1 + Math.sin(i + p) * 0.9).toFixed(1);
        setInfo(`File ${i + 1} of ${total} · ${(baixados / 1024).toFixed(1)} MB · ${vel} MB/s`);
        setFase((f) => ({ ...f, valor: ((i + p / passos) / total) * 100 }));
      }
      setLog((l) => [...l.slice(-6), `Get:${i + 1} ${nome}.udeb [${tamanho} kB]`]);
    }
    await esperar(500);
    if (vivo()) aoTerminar();
  }, []);

  return (
    <TelaTexto ajuda="Downloading the installer · Esc skips">
      <Caixa titulo={fase.titulo} largura="min(36rem, 92vw)">
        <p>{fase.texto}</p>
        <Barra valor={fase.valor} />
        <p className="tui__info">{info || " "}</p>
      </Caixa>
      <pre className="tui__log" aria-hidden="true">{log.join("\n")}</pre>
      <BotaoPular aoPular={aoTerminar} />
    </TelaTexto>
  );
}
