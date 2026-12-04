import { useEffect, useRef, useState } from "react";
import { BotaoPular, esperar, usePular, useSequencia } from "./util.jsx";

const KERNEL = [
  "[    0.000000] Linux version 6.12.0-amd64 (debian-kernel@lists.debian.org) #1 SMP PREEMPT_DYNAMIC Debian 6.12",
  "[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz-6.12.0-amd64 root=UUID=7f3a-joao ro quiet",
  "[    0.004211] DMI: Portfolio Machine/Palhoca-SC, BIOS 2026.12",
  "[    0.120583] Memory: 16384000K available",
  "[    0.351002] smpboot: CPU0: curiosity @ 3.60GHz",
  "[    1.208734] EXT4-fs (sda1): mounted filesystem with ordered data mode.",
];

const SERVICOS = [
  "Started systemd-journald.service - Journal Service.",
  "Mounted boot.mount - /boot.",
  "Reached target local-fs.target - Local File Systems.",
  "Started NetworkManager.service - Network Manager.",
  "Started postgresql@17-main.service - PostgreSQL Cluster 17-main.",
  "Started redis-server.service - Advanced key-value store.",
  "Started docker.service - Docker Application Container Engine.",
  "Started datathon.service - 1st place, Datathon 2026.",
  "Started hackathon.service - 2nd place, Intelbras Hackathon.",
  "Started sem-patrao.service - CRM for freelancers (live).",
  "Started portfolio.service - João Vitor Lucas Schmidt.",
  "Reached target graphical.target - Graphical Interface.",
  "Started gdm.service - GNOME Display Manager.",
];

export default function BootLog({ rapido, aoTerminar }) {
  const [menu, setMenu] = useState(!rapido);
  const [linhas, setLinhas] = useState([]);
  const [saindo, setSaindo] = useState(false);
  const fimRef = useRef(null);

  usePular(aoTerminar);

  useEffect(() => {
    fimRef.current?.scrollIntoView({ block: "end" });
  }, [linhas]);

  useSequencia(async (vivo) => {
    if (!rapido) {
      await esperar(1800);
      if (!vivo()) return;
      setMenu(false);
      setLinhas(["Loading Linux 6.12.0-amd64 ...", "Loading initial ramdisk ..."]);
      await esperar(700);
    }
    const ms = rapido ? 45 : 90;
    for (const l of KERNEL) {
      await esperar(ms);
      if (!vivo()) return;
      setLinhas((ls) => [...ls, { k: l }]);
    }
    for (const s of SERVICOS) {
      await esperar(ms * 1.4);
      if (!vivo()) return;
      setLinhas((ls) => [...ls, { ok: s }]);
    }
    await esperar(400);
    if (!vivo()) return;
    setSaindo(true);
    await esperar(500);
    if (vivo()) aoTerminar();
  }, []);

  if (menu) {
    return (
      <div className="grub-instalado">
        <p className="grub-instalado__topo">GNU GRUB version 2.12</p>
        <ul className="grub-instalado__lista">
          <li className="ativo">*Debian GNU/Linux</li>
          <li>Advanced options for Debian GNU/Linux</li>
          <li>UEFI Firmware Settings</li>
        </ul>
        <p className="grub-instalado__rodape">
          Use the ↑ and ↓ keys to select which entry is highlighted.
          <br />
          The highlighted entry will be executed automatically in 1s.
        </p>
      </div>
    );
  }

  return (
    <div className={"bootlog" + (saindo ? " saindo" : "")} aria-live="polite">
      <pre>
        {linhas.map((l, i) =>
          typeof l === "string" ? (
            <div key={i}>{l}</div>
          ) : l.k ? (
            <div key={i} className="bootlog__kernel">{l.k}</div>
          ) : (
            <div key={i}>
              [<span className="bootlog__ok">  OK  </span>] {l.ok}
            </div>
          ),
        )}
        <span className="cursor" ref={fimRef}>_</span>
      </pre>
      <BotaoPular aoPular={aoTerminar} />
    </div>
  );
}
