"use client";
import { useEffect, useRef } from "react";
import styles from "../observatorio.module.css";
import { obitos, idade, estadosFull, ufMapa } from "../data";
import { BRL, fMi, makeTip, lineChart, barChart } from "../charts";
import BrazilMap from "../BrazilMap";
import CsvButton from "../CsvButton";

const NAC = obitos[obitos.length - 1][1]; // óbitos nacionais 2025
const pct = (v) => (v / NAC * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ObitosNoBrasil() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const byId = (id) => root.querySelector("#" + id);
    const tip = makeTip(root.querySelector("#obs-tip"));
    lineChart(byId("obObitos"), obitos, { highlight: [[2020, 2021]], yfmt: fMi, tfmt: BRL }, tip);
    barChart(byId("obIdade"), idade, tip);
  }, []);

  const maxE = estadosFull[0][1];

  return (
    <div className={styles.obsRoot} ref={ref}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <a href="/" className={styles.brand}>Inventariano</a>
          <a href="/observatorio">← Observatório</a>
        </div>
      </nav>

      <header className={styles.top}>
        <div className={styles.topInner}>
          <span className={styles.tag}>Observatório · Mortalidade e sucessões</span>
          <h1 className={styles.h1}>Óbitos no Brasil: o que os números<br />dizem sobre inventários</h1>
          <p className={styles.by}>Dados oficiais do IBGE (Registro Civil), com o contexto jurídico de quem abre uma sucessão.</p>
        </div>
      </header>

      <div className={styles.wrap}>
        <p className={styles.breadcrumb}>
          <a href="/">Início</a> › <a href="/observatorio">Observatório</a> › Óbitos no Brasil
        </p>

        <p className={styles.lead}>
          Em 2025, o Brasil registrou <b>{BRL(NAC)} óbitos</b>. Cada falecimento abre, em regra, uma
          sucessão: o patrimônio deixado precisa ser inventariado e partilhado entre os herdeiros.
          Entender a escala e o perfil desses números ajuda famílias e advogados a se organizarem.
        </p>

        <div className={styles.statGrid}>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>{BRL(NAC)}</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Óbitos em 2025</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>4.106</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Por dia, em média</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>+51,4%</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Desde 2003</div>
          </div>
        </div>

        <section className={styles.panel} style={{ paddingTop: "1rem" }}>
          <div className={styles.card}>
            <h3>Evolução dos óbitos (2003–2025)</h3>
            <p className={styles.ask}>Óbitos registrados por ano. Passe o mouse para ver cada valor.</p>
            <svg id="obObitos" className={styles.chart} viewBox="0 0 720 300" role="img" aria-label="Evolução dos óbitos no Brasil"></svg>
            <div className={styles.reading}><b>Leitura:</b> o pico de 2021 (1.781.370) reflete a pandemia de covid-19. Fora desse período, a curva sobe de forma gradual, acompanhando o envelhecimento da população — e, com ela, o número de inventários.</div>
            <div><CsvButton header={["Ano", "Óbitos"]} rows={obitos} filename="obitos-brasil-2003-2025.csv" /></div>
            <div className={styles.fonte}>Fonte: <b>IBGE — Estatísticas do Registro Civil</b> (SIDRA, tabela 2654, variável 343). <a href="https://apisidra.ibge.gov.br/values/t/2654/n1/all/v/343/p/all" target="_blank" rel="noopener noreferrer">Ver dados</a></div>
          </div>

          <h2 className={styles.secTitle}>Em que idade as pessoas falecem</h2>
          <div className={styles.card}>
            <p className={styles.ask}>Óbitos por faixa etária, 2025.</p>
            <svg id="obIdade" className={styles.chart} viewBox="0 0 360 250" role="img" aria-label="Óbitos por faixa etária"></svg>
            <div style={{ textAlign: "center", marginTop: ".7rem" }}>
              <span className={styles.big}>1.087.133</span>
              <span className={styles.bigL}>falecimentos de pessoas com <b>60 anos ou mais</b> (72,6% do total)</span>
            </div>
            <div className={styles.reading}><b>Leitura:</b> a maior parte dos óbitos ocorre na terceira idade. Isso reforça a importância de organizar documentos, conhecer o patrimônio da família e conversar sobre planejamento sucessório enquanto é possível.</div>
            <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA 2654/343, classificação de idade), 2025.</div>
          </div>

          <h2 className={styles.secTitle}>Óbitos por estado (2025)</h2>
          <div className={styles.card}>
            <h3>Mapa interativo</h3>
            <p className={styles.ask}>Escolha a métrica. Em número absoluto, por participação no país ou pela taxa por 100 mil habitantes.</p>
            <BrazilMap />
            <div className={styles.reading}><b>Leitura:</b> em número absoluto, os óbitos se concentram nos estados mais populosos (SP, MG, RJ). Já a <b>taxa por 100 mil habitantes</b> conta outra história: ela é mais alta onde a população é mais envelhecida, como no Rio de Janeiro e no Rio Grande do Sul.</div>
            <div>
              <CsvButton
                header={["UF", "Estado", "Óbitos 2025", "População 2026", "Óbitos por 100 mil hab."]}
                rows={ufMapa.map((u) => [u.code, u.nome, u.obitos, u.pop, (u.obitos / u.pop * 1e5).toFixed(1).replace(".", ",")])}
                filename="obitos-por-estado-e-taxa-2025.csv"
              />
            </div>
            <div className={styles.fonte}>Fontes: <b>IBGE</b> — óbitos (SIDRA 2654/343, 2025) e população residente estimada (SIDRA 6579/9324, 2026). Layout do cartograma: geofacet (br_states_grid1).</div>
          </div>

          <div className={styles.card}>
            <h3>Ranking completo</h3>
            <p className={styles.ask}>As 27 unidades da federação, em ordem decrescente. O percentual é a participação no total nacional.</p>
            <ul className={styles.statesWide}>
              {estadosFull.map(([nome, v], i) => (
                <li key={nome}>
                  <span className={styles.rk}>{i + 1}º</span>
                  <span>{nome}</span>
                  <span className={styles.bar} style={{ width: ((v / maxE) * 100).toFixed(0) + "%" }}></span>
                  <span className={styles.val}>{BRL(v)}</span>
                </li>
              ))}
            </ul>
            <div className={styles.reading}><b>Leitura:</b> São Paulo concentra {pct(estadosFull[0][1])}% dos óbitos do país; somados, São Paulo, Minas Gerais e Rio de Janeiro respondem por cerca de 44,6%.</div>
            <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA 2654/343, por UF), 2025. As 27 UFs somam 1.498.176 (a diferença para o total nacional é o local de ocorrência ignorado).</div>
          </div>

          <h2 className={styles.secTitle}>O que fazer quando alguém falece</h2>
          <p className={styles.p}>
            Com o falecimento abre-se a <b>sucessão</b>, e o patrimônio deixado precisa ser transferido
            aos herdeiros por meio do <b>inventário</b>. Pelo <b>art. 611 do Código de Processo Civil</b>,
            o inventário deve ser instaurado em até <b>2 meses</b> contados do falecimento e concluído nos
            <b> 12 meses</b> seguintes — prazos que o juiz pode prorrogar.
          </p>
          <p className={styles.p}>
            O inventário pode ser <b>extrajudicial</b> (feito em cartório, por escritura pública) quando todos
            os herdeiros são maiores, capazes e estão de acordo. Havendo herdeiro incapaz ou conflito, segue
            pela <b>via judicial</b>. Em ambos os casos incide o <b>ITCMD</b>, imposto estadual sobre a
            transmissão por herança, com alíquota que varia de estado para estado (em geral de 2% a 8%).
            Vários estados cobram <b>multa sobre o ITCMD</b> quando o inventário é aberto fora do prazo
            (em São Paulo, por exemplo, isso está previsto na Lei estadual 10.705/2000).
          </p>
          <p className={styles.p}>
            Enquanto o inventário não é concluído, os bens ficam <b>bloqueados</b>: não é possível vender,
            transferir ou regularizar imóveis da herança. Por isso, abrir o processo cedo evita multa e
            destrava o patrimônio da família.
          </p>
          <div className={styles.ministrip} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <a className="m" href="/calculadora-de-itcmd" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de ITCMD →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Estime o imposto da herança</div>
            </a>
            <a className="m" href="/calculadora-de-heranca" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de Herança →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Divisão entre herdeiros</div>
            </a>
            <a className="m" href="/custos-de-inventario" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Custos de Inventário →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Estimativa de despesas</div>
            </a>
          </div>

          <h2 className={styles.secTitle}>Perguntas frequentes</h2>
          <div className={styles.faq}>
            <details>
              <summary>Qual é o prazo para abrir o inventário?</summary>
              <div className="ans">Pelo art. 611 do CPC, o inventário deve ser instaurado em até <b>2 meses</b> a contar do falecimento e concluído em até <b>12 meses</b>. Além disso, muitos estados cobram <b>multa sobre o ITCMD</b> quando o processo é aberto fora do prazo previsto na lei estadual.</div>
            </details>
            <details>
              <summary>O inventário pode ser feito em cartório?</summary>
              <div className="ans">Sim. O <b>inventário extrajudicial</b>, em cartório, é possível quando todos os herdeiros são maiores, capazes e estão de acordo com a partilha. Havendo <b>herdeiro incapaz</b> ou <b>conflito</b> entre as partes, o inventário corre pela via judicial.</div>
            </details>
            <details>
              <summary>Quanto se paga de imposto na herança?</summary>
              <div className="ans">Incide o <b>ITCMD</b>, imposto estadual sobre a transmissão por herança. A alíquota varia conforme o estado, em geral entre <b>2% e 8%</b> sobre o valor dos bens. Você pode fazer uma estimativa na <a href="/calculadora-de-itcmd">calculadora de ITCMD</a>.</div>
            </details>
            <details>
              <summary>O que acontece se a família não fizer o inventário?</summary>
              <div className="ans">Os bens ficam <b>bloqueados</b>: não é possível vender, transferir ou regularizar imóveis da herança. Além disso, pode haver <b>multa</b> sobre o ITCMD pelo atraso. Por isso vale a pena iniciar o processo o quanto antes.</div>
            </details>
          </div>

          <div style={{ textAlign: "center", margin: "2rem 0 1rem" }}>
            <p className={styles.p} style={{ margin: "0 auto .8rem", maxWidth: "560px" }}>
              Precisa abrir ou destravar um inventário? Fale com o escritório Motta Alves e entenda os
              próximos passos do seu caso.
            </p>
            <a className={styles.cta} href="/#contato">Falar com um advogado →</a>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <span className={styles.proto}>Observatório</span><br />
        Inventariano · Motta Alves Sociedade de Advogados<br />
        Dados oficiais do IBGE — Estatísticas do Registro Civil.
      </footer>

      <div id="obs-tip" className={styles.tip}></div>
    </div>
  );
}
