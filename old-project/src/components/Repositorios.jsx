import stats from "../data/github-stats.json";

// Um quadrado por repositório público: dá para contar, e não precisa de biblioteca de gráfico.
const CLASSES = { "Joao-Vitor2": "celula celula--principal", Joojizitos65: "celula" };

export default function Repositorios() {
  // Quantos quadrados vêm antes dos desta conta na mesma linha.
  const anteriores = (l, conta) =>
    stats.contas.slice(0, stats.contas.indexOf(conta)).reduce((soma, c) => soma + l[c], 0);

  const { totais, linguagens, contas, atualizado_em } = stats;
  const semLinguagem = totais.repositorios - linguagens.reduce((soma, l) => soma + l.total, 0);

  return (
    <section className="secao secao--branca" id="github" aria-labelledby="titulo-github">
      <div className="container">
        <div className="abertura" data-revela="sobe">
          <h2 id="titulo-github">GitHub em números</h2>
          <p>
            {totais.repositorios} repositórios públicos nas duas contas, em {totais.linguagens}{" "}
            linguagens principais. A conta do portfólio é Joao-Vitor2. Joojizitos65 guarda os
            trabalhos da faculdade. Os repositórios privados não entram na conta.
          </p>
        </div>

        <ul className="chave" aria-hidden="true">
          {contas.map((c) => (
            <li key={c}>
              <span className={CLASSES[c]} />
              {c}
            </li>
          ))}
        </ul>

        <div className="unidades" data-revela="celulas" aria-hidden="true">
          {linguagens.map((l, linha) => (
            <div className="unidades__linha" key={l.linguagem}>
              <span className="unidades__nome">{l.linguagem}</span>
              <span className="unidades__celulas">
                {contas.flatMap((c) =>
                  Array.from({ length: l[c] }, (_, i) => (
                    <span
                      key={`${c}-${i}`}
                      className={CLASSES[c]}
                      // Os quadrados aparecem um a um, na ordem em que se conta.
                      style={{ "--atraso": `${linha * 90 + (anteriores(l, c) + i) * 28}ms` }}
                    />
                  )),
                )}
                <strong>{l.total}</strong>
              </span>
            </div>
          ))}
        </div>

        {/* Alternativa em texto para leitores de tela. A div é necessária: uma tabela ignora
            a largura de 1px e criaria rolagem horizontal em telas estreitas. */}
        <div className="sr-only">
          <table>
            <caption>Repositórios por linguagem principal</caption>
            <thead>
              <tr>
                <th scope="col">Linguagem</th>
                {contas.map((c) => (
                  <th scope="col" key={c}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {linguagens.map((l) => (
                <tr key={l.linguagem}>
                  <th scope="row">{l.linguagem}</th>
                  {contas.map((c) => (
                    <td key={c}>{l[c]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="unidades__nota">
          Cada quadrado é um repositório.
          {semLinguagem > 0 && ` Os ${semLinguagem} sem linguagem principal não aparecem.`} Dados
          gerados por <code>scripts/gerar_stats.py</code> a partir da API do GitHub. Última
          atualização: {atualizado_em}.
        </p>
      </div>
    </section>
  );
}
