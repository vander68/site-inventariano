"use client";
import { useEffect, useRef } from "react";
import styles from "./observatorio.module.css";
import { obitos, idade, estados, estadosFull, itcmd, doacoes, divorcios, regime } from "./data";
import { BRL, fMi, fMil, fBi, vBi, pct1, makeTip, lineChart, barChart, donut } from "./charts";
import CsvButton from "./CsvButton";

export default function Observatorio() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const byId = (id) => root.querySelector("#" + id);
    const tip = makeTip(root.querySelector("#obs-tip"));
    const totReg = regime.reduce((s, x) => s + x[1], 0);

    lineChart(byId("lineObitos"), obitos, { highlight: [[2020, 2021]], yfmt: fMi, tfmt: BRL }, tip);
    barChart(byId("barIdade"), idade, tip);
    lineChart(byId("lineItcmd"), itcmd, { yfmt: fBi, tfmt: vBi }, tip);
    lineChart(byId("lineDoacoes"), doacoes, { yfmt: fMil, tfmt: BRL }, tip);
    lineChart(byId("lineDivorcio"), divorcios, { yfmt: fMil, tfmt: BRL }, tip);
    donut(byId("donutRegime"), regime, { center: pct1(regime[0][1] / totReg * 100) + "%", sub: "comunhão parcial" }, tip);
  }, []);

  const maxE = Math.max(...estados.map((e) => e[1]));
  const totR = regime.reduce((s, x) => s + x[1], 0);

  return (
    <div className={styles.obsRoot} ref={ref}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <a href="/" className={styles.brand}>Observatório</a>
          <a href="#p1">Mortalidade e sucessões</a>
          <a href="#p2">Heranças, impostos e doações</a>
          <a href="#p3">Partilha e meação</a>
        </div>
      </nav>

      <header className={styles.top}>
        <div className={styles.topInner}>
          <span className={styles.tag}>Dados oficiais · IBGE e CONFAZ</span>
          <h1 className={styles.h1}>Observatório Nacional de Inventários<br />e Regularização Imobiliária</h1>
          <p className={styles.by}>Uma iniciativa do Inventariano.com.br — Motta Alves Sociedade de Advogados.</p>
          <div className={styles.brasilLabel}>Brasil em números · 2025</div>
          <div className={styles.kpis}>
            <div className={`${styles.k} ${styles.sub}`}><div className={styles.num}>1.498.757</div><div className={styles.lab}>Óbitos</div></div>
            <div className={styles.k}><div className={styles.num}>185.861*</div><div className={styles.lab}>Doações de imóveis</div></div>
            <div className={styles.k}><div className={styles.num}>38.740*</div><div className={styles.lab}>Testamentos</div></div>
            <div className={styles.k}><div className={styles.num}>411.372</div><div className={styles.lab}>Divórcios</div></div>
          </div>
          <p className={styles.footNote}>* Doações e testamentos: dados do Colégio Notarial, em conferência documental. Óbitos e divórcios: IBGE.</p>
        </div>
      </header>

      <div className={styles.wrap}>
        {/* PAINEL 1 */}
        <section className={styles.panel} id="p1">
          <div className={styles.panelHead}><span className={styles.idx}>01</span><h2>Mortalidade e sucessões</h2></div>
          <p className={styles.panelSub}>Todo falecimento abre, em regra, uma sucessão. Veja como os óbitos evoluíram no país, onde se concentram e em que idade acontecem.</p>

          <div className={styles.card}>
            <h3>Quantas pessoas morrem por ano no Brasil?</h3>
            <p className={styles.ask}>Óbitos registrados, de 2003 a 2025. Passe o mouse para ver cada ano.</p>
            <div className={styles.ministrip}>
              <div className={styles.m}><div className={styles.mn}>1.498.757</div><div className={styles.ml}>Óbitos em 2025</div></div>
              <div className={styles.m}><div className={`${styles.mn} ${styles.up}`}>+0,53%</div><div className={styles.ml}>Variação 2024→2025</div></div>
              <div className={styles.m}><div className={`${styles.mn} ${styles.up}`}>+51,4%</div><div className={styles.ml}>Desde 2003</div></div>
            </div>
            <svg id="lineObitos" className={styles.chart} viewBox="0 0 720 300" role="img" aria-label="Evolução dos óbitos no Brasil"></svg>
            <div className={styles.legend}>
              <span className={styles.key}><span className={styles.sw} style={{ background: "#C9A84C" }}></span>Óbitos no ano</span>
              <span className={styles.key}><span className={styles.sw} style={{ background: "#b94a48" }}></span>Pandemia (2020–2021)</span>
            </div>
            <div className={styles.reading}><b>Leitura:</b> o pico de 2021 (1.781.370) reflete a pandemia. Fora dela, a tendência é de alta gradual, acompanhando o envelhecimento da população.</div>
            <a className={styles.cta} href="/observatorio/obitos-no-brasil">Ver análise completa de óbitos →</a>
            <div><CsvButton header={["Ano", "Óbitos"]} rows={obitos} filename="obitos-brasil-2003-2025.csv" /></div>
            <div className={styles.fonte}>Fonte: <b>IBGE — Estatísticas do Registro Civil</b> (SIDRA, tabela 2654, variável 343). Atualização anual. Consulta em 21/12/2026. <a href="https://apisidra.ibge.gov.br/values/t/2654/n1/all/v/343/p/all" target="_blank" rel="noopener noreferrer">Ver dados no IBGE</a></div>
          </div>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <h3>Em que idade acontecem?</h3>
              <p className={styles.ask}>Óbitos por faixa etária, 2025.</p>
              <svg id="barIdade" className={styles.chart} viewBox="0 0 360 250" role="img" aria-label="Óbitos por faixa etária"></svg>
              <div style={{ textAlign: "center", marginTop: ".7rem" }}>
                <span className={styles.big}>1.087.133</span>
                <span className={styles.bigL}>falecimentos de pessoas com <b>60 anos ou mais</b> (72,6% do total)</span>
              </div>
              <div className={styles.reading}><b>Leitura:</b> em 2025, cerca de 72,6% dos óbitos com idade informada ocorreram entre pessoas de 60 anos ou mais. Isso reforça a importância de organizar documentos, conhecer o patrimônio familiar e entender as opções de planejamento sucessório.</div>
              <div><CsvButton header={["Faixa etária", "Óbitos"]} rows={idade} filename="obitos-por-idade-2025.csv" /></div>
              <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA 2654/343, classificação de idade), 2025.</div>
            </div>

            <div className={styles.card}>
              <h3>Onde se concentram?</h3>
              <p className={styles.ask}>Óbitos por estado, 2025 (10 maiores).</p>
              <ul className={styles.states}>
                {estados.map(([nome, v]) => (
                  <li key={nome}>
                    <span>{nome}</span>
                    <span className={styles.bar} style={{ width: ((v / maxE) * 100).toFixed(0) + "%" }}></span>
                    <span className={styles.val}>{BRL(v)}</span>
                  </li>
                ))}
              </ul>
              <table className={styles.part}>
                <tbody>
                  <tr><td>São Paulo</td><td>23,75%</td></tr>
                  <tr><td>Minas Gerais</td><td>10,66%</td></tr>
                  <tr><td>Rio de Janeiro</td><td>10,14%</td></tr>
                  <tr className={styles.tot}><td>Três estados reunidos</td><td>44,55%</td></tr>
                </tbody>
              </table>
              <a className={styles.cta} href="/observatorio/obitos-no-brasil">Mapa interativo por estado →</a>
              <p className={styles.noteMap}>Consulta por número absoluto, participação nacional e taxa por 100 mil habitantes.</p>
              <div><CsvButton header={["Estado", "Óbitos"]} rows={estadosFull} filename="obitos-por-estado-2025.csv" /></div>
              <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA 2654/343, por UF), 2025. As 27 UFs somam 1.498.176.</div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "1.2rem" }}>
            <a className={styles.cta} href="/observatorio/inventario-no-brasil">Ver análise de inventários no Brasil →</a>
          </div>
        </section>

        {/* PAINEL 2 */}
        <section className={styles.panel} id="p2">
          <div className={styles.panelHead}><span className={styles.idx}>02</span><h2>Heranças, impostos e doações</h2></div>
          <p className={styles.panelSub}>O que o Estado arrecada com heranças e doações, e como cresce a antecipação de patrimônio em vida.</p>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <h3>Quanto o Brasil arrecada de ITCMD?</h3>
              <p className={styles.ask}>Arrecadação nacional do imposto sobre heranças e doações, 2015 a 2022.</p>
              <svg id="lineItcmd" className={styles.chart} viewBox="0 0 360 240" role="img" aria-label="Arrecadação de ITCMD"></svg>
              <div className={styles.reading}><b>Leitura:</b> a arrecadação saltou 43,7% de 2020 para 2021 e bateu recorde em 2022 (R$ 13,13 bilhões), movimento ligado à antecipação de heranças antes das mudanças no imposto.</div>
              <a className={styles.cta} href="/observatorio/arrecadacao-itcmd">Ver análise completa do ITCMD →</a>
              <div><CsvButton header={["Ano", "ITCMD (R$)"]} rows={itcmd} filename="itcmd-arrecadacao-2015-2022.csv" /></div>
              <div className={styles.fonte}>Fonte: <b>CONFAZ</b> — Boletim de Arrecadação dos Tributos Estaduais (ITCD, Brasil). Dados oficiais até 2022; 2023-2025 a divulgar.</div>
            </div>

            <div className={styles.card}>
              <h3>Doações de imóveis em vida</h3>
              <p className={styles.ask}>Escrituras de doação de imóveis por ano, 2020 a 2025.</p>
              <svg id="lineDoacoes" className={styles.chart} viewBox="0 0 360 240" role="img" aria-label="Doações de imóveis por ano"></svg>
              <div className={styles.reading}><b>Leitura:</b> recorde atrás de recorde, chegando a 185.861 escrituras em 2025 (+59% em cinco anos). Muitas famílias antecipam a transmissão do patrimônio para organizar a sucessão.</div>
              <a className={styles.cta} href="/observatorio/doacoes-de-imoveis">Ver análise de doações →</a>
              <div><CsvButton header={["Ano", "Doações de imóveis"]} rows={doacoes} filename="doacoes-imoveis-2020-2025.csv" /></div>
              <div className={styles.fonte}>Fonte: <b>CNB/CF</b> (Colégio Notarial), via Central de Escrituras (CENSEC/CEP). Valor de 2022 em conferência.</div>
            </div>
          </div>

          <div className={styles.hlCards}>
            <div className={styles.hl}>
              <div className={styles.hn}>38.740</div>
              <div className={styles.ht}>Testamentos em 2025</div>
              <div className={styles.hs}>Recorde histórico, +21% em cinco anos. O testamento deixou de ser assunto só de grandes fortunas. Fonte: CNB/CF.</div>
            </div>
            <div className={styles.hl}>
              <div className={styles.hn}>+213 mil</div>
              <div className={styles.ht}>Inventários abertos em 2022</div>
              <div className={styles.hs}>Número recorde de inventários no país, segundo o relatório Cartório em Números (CNB/CF). Série anual completa em levantamento.</div>
            </div>
          </div>
        </section>

        {/* PAINEL 3 */}
        <section className={styles.panel} id="p3">
          <div className={styles.panelHead}><span className={styles.idx}>03</span><h2>Partilha e meação</h2></div>
          <p className={styles.panelSub}>O fim do casamento, por morte ou divórcio, costuma exigir divisão de bens. O regime de bens define quanto cabe ao cônjuge.</p>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <h3>Divórcios por ano no Brasil</h3>
              <p className={styles.ask}>Concedidos em 1ª instância ou por escritura, 2009 a 2025.</p>
              <div className={styles.ministrip}>
                <div className={styles.m}><div className={styles.mn}>411.372</div><div className={styles.ml}>Divórcios em 2025</div></div>
                <div className={styles.m}><div className={`${styles.mn} ${styles.down}`}>−3,95%</div><div className={styles.ml}>Variação 2024→2025</div></div>
                <div className={styles.m}><div className={`${styles.mn} ${styles.up}`}>+135,4%</div><div className={styles.ml}>Desde 2009</div></div>
              </div>
              <svg id="lineDivorcio" className={styles.chart} viewBox="0 0 360 240" role="img" aria-label="Divórcios por ano"></svg>
              <div className={styles.reading}><b>Leitura:</b> mais que o dobro desde 2009. A via extrajudicial, feita em cartório desde 2007, ajudou a ampliar o acesso ao divórcio.</div>
              <a className={styles.cta} href="/observatorio/divorcios-no-brasil">Ver análise de divórcios →</a>
              <div><CsvButton header={["Ano", "Divórcios"]} rows={divorcios} filename="divorcios-brasil-2009-2025.csv" /></div>
              <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA, tabela 1695, variável 393). Inclui judicial e extrajudicial.</div>
            </div>

            <div className={styles.card}>
              <h3>Em que regime de bens?</h3>
              <p className={styles.ask}>Divórcios por regime de bens, 2025.</p>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
                <svg id="donutRegime" className={styles.chart} viewBox="0 0 180 180" style={{ maxWidth: "170px" }} role="img" aria-label="Regime de bens"></svg>
                <div className={styles.legend} style={{ flexDirection: "column", gap: ".5rem" }}>
                  {regime.map(([nome, v, cor]) => (
                    <span key={nome} className={styles.key}><span className={styles.sw} style={{ background: cor }}></span>{nome} · {pct1((v / totR) * 100)}%</span>
                  ))}
                </div>
              </div>
              <div className={styles.reading}><b>Leitura:</b> a comunhão parcial esteve presente em 90,4% dos divórcios de 2025. Nesse regime, em regra, os bens adquiridos onerosamente durante o casamento integram o patrimônio comum, observadas as exceções legais (arts. 1.658 a 1.660 do Código Civil). Conheça a diferença entre meação e herança.</div>
              <a className={styles.cta} href="/calculadora-de-meacao">Calculadora de meação →</a>
              <div><CsvButton header={["Regime de bens", "Divórcios"]} rows={regime.map((r) => [r[0], r[1]])} filename="divorcios-regime-de-bens-2025.csv" /></div>
              <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA 1695/393, regime de bens), 2025.</div>
            </div>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <span className={styles.proto}>Protótipo</span><br />
        Observatório Inventariano · Motta Alves Sociedade de Advogados<br />
        Dados oficiais do IBGE e do CONFAZ.
      </footer>

      <div id="obs-tip" className={styles.tip}></div>
    </div>
  );
}
