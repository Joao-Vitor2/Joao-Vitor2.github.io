import { useEffect, useRef, useState } from "react";
import { FORMULARIO_URL } from "../data/conteudo.js";
import { tocarSom } from "../preferencias.js";

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Conversa guiada: pergunta nome, e-mail e mensagem, e envia.
// Sem FORMULARIO_URL abre o app de e-mail do visitante com tudo preenchido.
export default function Mensagens({ t, c }) {
  const p = c.perfil;
  const inicial = () => [
    { de: "joao", texto: t.msgOla },
    { de: "joao", texto: t.msgNome },
  ];
  const [conversa, setConversa] = useState(inicial);
  const [etapa, setEtapa] = useState("nome");
  const [dados, setDados] = useState({ nome: "", email: "", texto: "" });
  const [linha, setLinha] = useState("");
  const fim = useRef(null);
  const campo = useRef(null);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [conversa, etapa]);

  const responder = (texto, atraso = 450) =>
    setTimeout(() => {
      setConversa((cv) => [...cv, { de: "joao", texto }]);
      tocarSom("mensagem");
    }, atraso);

  const enviarLinha = (e) => {
    e.preventDefault();
    const v = linha.trim();
    if (!v) return;
    setConversa((cv) => [...cv, { de: "eu", texto: v }]);
    setLinha("");
    if (etapa === "nome") {
      setDados((d) => ({ ...d, nome: v }));
      setEtapa("email");
      responder(t.msgEmail(v.split(" ")[0]));
    } else if (etapa === "email") {
      if (!EMAIL_OK.test(v)) return responder(t.msgEmailInvalido);
      setDados((d) => ({ ...d, email: v }));
      setEtapa("texto");
      responder(t.msgTexto);
    } else if (etapa === "texto") {
      setDados((d) => ({ ...d, texto: v }));
      setEtapa("revisar");
      responder(t.msgPronto, 300);
    }
  };

  const enviar = async () => {
    setEtapa("enviando");
    const assunto = `Portfólio · ${dados.nome}`;
    if (!FORMULARIO_URL) {
      const corpo = `${dados.texto}\n\n${dados.nome}\n${dados.email}`;
      window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
      setEtapa("fim");
      responder(t.msgEnviadoMail, 600);
      return;
    }
    try {
      const r = await fetch(FORMULARIO_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: dados.nome, email: dados.email, message: dados.texto, _subject: assunto }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setEtapa("fim");
      responder(t.msgEnviadoForm, 200);
    } catch {
      setEtapa("fim");
      responder(`${t.msgErro} ${p.email}`, 200);
    }
  };

  const recomecar = () => {
    setConversa(inicial());
    setDados({ nome: "", email: "", texto: "" });
    setEtapa("nome");
  };

  const digitando = ["nome", "email", "texto"].includes(etapa);

  return (
    <div className="mensagens">
      <header className="mensagens__cab">
        <span className="mensagens__avatar" aria-hidden="true">JV</span>
        <div>
          <strong>{p.nome}</strong>
          <small>● online</small>
        </div>
      </header>
      <ol className="mensagens__lista" aria-live="polite">
        {conversa.map((m, i) => (
          <li key={i} className={"bolha " + m.de}>
            {m.texto}
          </li>
        ))}
        {etapa === "revisar" && (
          <li className="bolha resumo">
            <p>
              <b>{dados.nome}</b> · {dados.email}
            </p>
            <p>{dados.texto}</p>
            <button type="button" className="botao-adw sugerido" onClick={enviar}>
              {t.msgEnviar}
            </button>
          </li>
        )}
        {etapa === "enviando" && <li className="bolha joao">{t.msgEnviando}</li>}
        <li ref={fim} aria-hidden="true" />
      </ol>
      {digitando ? (
        <form className="mensagens__entrada" onSubmit={enviarLinha}>
          {etapa === "texto" ? (
            <textarea
              ref={campo}
              rows={2}
              value={linha}
              placeholder={t.msgDigite}
              onChange={(e) => setLinha(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) enviarLinha(e);
              }}
              aria-label={t.msgDigite}
            />
          ) : (
            <input
              ref={campo}
              type={etapa === "email" ? "email" : "text"}
              autoComplete={etapa === "email" ? "email" : "name"}
              value={linha}
              placeholder={t.msgDigite}
              onChange={(e) => setLinha(e.target.value)}
              aria-label={t.msgDigite}
            />
          )}
          <button type="submit" className="botao-adw sugerido" aria-label={t.msgEnviar}>
            ➤
          </button>
        </form>
      ) : (
        etapa === "fim" && (
          <div className="mensagens__entrada">
            <button type="button" className="botao-adw" onClick={recomecar}>
              {t.msgRecomecar}
            </button>
          </div>
        )
      )}
    </div>
  );
}
