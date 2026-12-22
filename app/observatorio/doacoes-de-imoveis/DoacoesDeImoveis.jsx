"use client";
import { useEffect, useRef } from "react";
import styles from "../observatorio.module.css";
import { doacoes } from "../data";
import { BRL, fMil, makeTip, lineChart } from "../charts";
import CsvButton from "../CsvButton";

export default function DoacoesDeImoveis() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tip = makeTip(root.querySelector("#obs-tip"));
    lineChart(root.querySelector("#doChart"), doacoes, { yfmt: fMil, tfmt: BRL }, tip);
  }, []);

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
          <span className={styles.tag}>Observatório · Planejamento sucessório</span>
          <h1 className={styles.h1}>Doações de imóveis no Brasil:<br />antecipar a herança em vida</h1>
          <p className={styles.by}>Quantas famílias transmitem o patrimônio ainda em vida — e o que a lei diz sobre isso.</p>
        </div>
      </header>

      <div className={styles.wrap}>
        <p className={styles.breadcrumb}>
          <a href="/">Início</a> › <a href="/observatorio">Observatório</a> › Doações de imóveis
        </p>

        <p className={styles.lead}>
          Cada vez mais famílias <b>doam imóveis em vida</b> para organizar a sucessão. Em 2025 foram
          <b> 185.861 escrituras de doação</b> de imóveis no país — recorde, com alta de cerca de
          <b> 59% em cinco anos</b>. Doar em vida pode simplificar o futuro inventário, mas tem regras.
        </p>

        <div className={styles.statGrid}>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>185.861</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Doações de imóveis em 2025</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>+59%</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Em cinco anos</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>Recorde</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Maior patamar da série</div>
          </div>
        </div>

        <section className={styles.panel} style={{ paddingTop: "1rem" }}>
          <div className={styles.card}>
            <h3>Doações de imóveis por ano (2020–2025)</h3>
            <p className={styles.ask}>Escrituras de doação registradas. Passe o mouse para ver cada ano.</p>
            <svg id="doChart" className={styles.chart} viewBox="0 0 720 300" role="img" aria-label="Doações de imóveis por ano"></svg>
            <div className={styles.reading}><b>Leitura:</b> recorde atrás de recorde. A doação em vida virou ferramenta comum de planejamento sucessório, para reduzir conflitos e organizar a transmissão do patrimônio.</div>
            <div><CsvButton header={["Ano", "Doações de imóveis"]} rows={doacoes} filename="doacoes-imoveis-2020-2025.csv" /></div>
            <div className={styles.fonte}>Fonte: <b>CNB/CF</b> (Colégio Notarial do Brasil), via Central de Escrituras e Procurações (CENSEC/CEP). Valor de 2022 em conferência.</div>
          </div>

          <h2 className={styles.secTitle}>Doar em vida: o que você precisa saber</h2>
          <p className={styles.p}>
            A doação de pais para filhos é tratada pela lei como <b>adiantamento da herança</b>: o
            <b> art. 544 do Código Civil</b> diz que a doação de ascendente a descendente (ou entre
            cônjuges) importa adiantamento do que caberia por herança. Por isso, em regra, o valor doado
            deve ser levado à <b>colação</b> no futuro inventário, para igualar a parte dos herdeiros.
          </p>
          <p className={styles.p}>
            Também é preciso respeitar a <b>legítima</b> — a metade do patrimônio reservada aos herdeiros
            necessários (descendentes, ascendentes e cônjuge). É comum doar o imóvel com <b>reserva de
            usufruto</b>, assim o doador continua morando nele ou recebendo seus frutos enquanto viver.
            E atenção: a doação também gera <b>ITCMD</b>.
          </p>
          <div className={styles.ministrip} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            <a className="m" href="/calculadora-de-itcmd" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de ITCMD →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Imposto sobre a doação</div>
            </a>
            <a className="m" href="/calculadora-de-heranca" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de Herança →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Divisão entre herdeiros</div>
            </a>
          </div>

          <h2 className={styles.secTitle}>Perguntas frequentes</h2>
          <div className={styles.faq}>
            <details>
              <summary>Por que doar um imóvel em vida?</summary>
              <div className="ans">Para <b>organizar a sucessão</b>, reduzir conflitos e, muitas vezes, simplificar o futuro inventário. É uma decisão de planejamento que precisa respeitar as regras da herança.</div>
            </details>
            <details>
              <summary>A doação paga imposto?</summary>
              <div className="ans">Sim. A doação gera <b>ITCMD</b>, o mesmo imposto estadual da herança, com alíquota que varia por estado. Veja a <a href="/calculadora-de-itcmd">calculadora de ITCMD</a>.</div>
            </details>
            <details>
              <summary>Doar para um filho é adiantar a herança?</summary>
              <div className="ans">Sim. Pelo <b>art. 544 do Código Civil</b>, a doação de pais para filhos é adiantamento da herança e, em regra, deve ser levada à <b>colação</b> no inventário, para igualar a parte dos herdeiros.</div>
            </details>
            <details>
              <summary>Posso doar e continuar morando no imóvel?</summary>
              <div className="ans">Sim. É comum doar com <b>reserva de usufruto</b>: a propriedade passa ao donatário, mas o doador mantém o direito de usar o imóvel ou receber seus frutos enquanto viver.</div>
            </details>
          </div>

          <div style={{ textAlign: "center", margin: "2rem 0 1rem" }}>
            <p className={styles.p} style={{ margin: "0 auto .8rem", maxWidth: "560px" }}>
              Pensando em doar um imóvel ou planejar a sucessão da família? Fale com o escritório Motta Alves.
            </p>
            <a className={styles.cta} href="/#contato">Falar com um advogado →</a>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <span className={styles.proto}>Observatório</span><br />
        Inventariano · Motta Alves Sociedade de Advogados<br />
        Dados do Colégio Notarial do Brasil (CNB/CF), via CENSEC/CEP.
      </footer>

      <div id="obs-tip" className={styles.tip}></div>
    </div>
  );
}
