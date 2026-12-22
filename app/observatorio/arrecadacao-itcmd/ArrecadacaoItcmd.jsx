"use client";
import { useEffect, useRef } from "react";
import styles from "../observatorio.module.css";
import { itcmd } from "../data";
import { vBi, fBi, makeTip, lineChart } from "../charts";
import CsvButton from "../CsvButton";

export default function ArrecadacaoItcmd() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tip = makeTip(root.querySelector("#obs-tip"));
    lineChart(root.querySelector("#itChart"), itcmd, { yfmt: fBi, tfmt: vBi }, tip);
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
          <span className={styles.tag}>Observatório · Heranças e impostos</span>
          <h1 className={styles.h1}>ITCMD no Brasil: a arrecadação<br />do imposto sobre heranças</h1>
          <p className={styles.by}>Quanto os estados arrecadam com herança e doação, segundo o CONFAZ, e o que isso muda no seu inventário.</p>
        </div>
      </header>

      <div className={styles.wrap}>
        <p className={styles.breadcrumb}>
          <a href="/">Início</a> › <a href="/observatorio">Observatório</a> › Arrecadação de ITCMD
        </p>

        <p className={styles.lead}>
          O <b>ITCMD</b> (Imposto sobre Transmissão Causa Mortis e Doação) é o tributo estadual que
          incide sobre heranças e doações. Em 2022, a arrecadação nacional bateu recorde:
          <b> R$ 13,13 bilhões</b>. Quem recebe uma herança precisa pagá-lo para concluir o inventário.
        </p>

        <div className={styles.statGrid}>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>R$ 13,13 bi</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Arrecadado em 2022 (recorde)</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>+43,7%</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Salto de 2020 para 2021</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>2% a 8%</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Alíquotas conforme o estado</div>
          </div>
        </div>

        <section className={styles.panel} style={{ paddingTop: "1rem" }}>
          <div className={styles.card}>
            <h3>Arrecadação nacional de ITCMD (2015–2022)</h3>
            <p className={styles.ask}>Valores em reais. Passe o mouse para ver cada ano.</p>
            <svg id="itChart" className={styles.chart} viewBox="0 0 720 300" role="img" aria-label="Arrecadação de ITCMD"></svg>
            <div className={styles.reading}><b>Leitura:</b> a arrecadação saltou 43,7% de 2020 para 2021 e bateu recorde em 2022. O movimento é atribuído à antecipação de heranças e doações antes de mudanças na tributação.</div>
            <div><CsvButton header={["Ano", "ITCMD (R$)"]} rows={itcmd} filename="itcmd-arrecadacao-2015-2022.csv" /></div>
            <div className={styles.fonte}>Fonte: <b>CONFAZ</b> — Boletim de Arrecadação dos Tributos Estaduais (ITCD, Brasil). Dados oficiais até 2022; anos seguintes a divulgar.</div>
          </div>

          <h2 className={styles.secTitle}>O que é e como funciona o ITCMD</h2>
          <p className={styles.p}>
            O ITCMD é um imposto <b>estadual</b> (art. 155, I, da Constituição) que incide em duas situações:
            na <b>transmissão por herança</b> (causa mortis) e na <b>doação</b> de bens. É o estado onde
            tramita o inventário (para imóveis, o estado onde fica o bem) que define a alíquota, hoje entre
            <b> 2% e 8%</b> — teto fixado pelo Senado Federal.
          </p>
          <p className={styles.p}>
            Sem o pagamento (ou o reconhecimento de isenção) do ITCMD, o inventário <b>não se conclui</b> e
            os bens não são transferidos aos herdeiros. A <b>reforma tributária (EC 132/2023)</b> determinou
            que o imposto passe a ser <b>progressivo</b> em todos os estados, variando conforme o valor
            transmitido — uma razão a mais para planejar a sucessão.
          </p>
          <div className={styles.ministrip} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            <a className="m" href="/calculadora-de-itcmd" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de ITCMD →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Estime o imposto do seu caso</div>
            </a>
            <a className="m" href="/custos-de-inventario" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Custos de Inventário →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Imposto, cartório e honorários</div>
            </a>
          </div>

          <h2 className={styles.secTitle}>Perguntas frequentes</h2>
          <div className={styles.faq}>
            <details>
              <summary>O que é o ITCMD?</summary>
              <div className="ans">É o imposto estadual que incide sobre a <b>transmissão de bens por herança</b> (causa mortis) e por <b>doação</b>. Faz parte dos custos para concluir um inventário.</div>
            </details>
            <details>
              <summary>Qual é a alíquota do ITCMD?</summary>
              <div className="ans">Varia conforme o estado, dentro do teto de <b>8%</b> fixado pelo Senado — na prática, em geral entre <b>2% e 8%</b>. Faça uma estimativa na <a href="/calculadora-de-itcmd">calculadora de ITCMD</a>.</div>
            </details>
            <details>
              <summary>Quem paga o imposto, o espólio ou os herdeiros?</summary>
              <div className="ans">O ITCMD recai sobre a transmissão da herança e, na prática, é suportado pelos <b>herdeiros</b> (ou pelo donatário, no caso de doação). O recolhimento é condição para encerrar o inventário.</div>
            </details>
            <details>
              <summary>Existe isenção de ITCMD?</summary>
              <div className="ans">Sim, mas as regras <b>variam de estado para estado</b> (por exemplo, faixas de valor para imóvel residencial). É preciso verificar a legislação do estado competente.</div>
            </details>
          </div>

          <div style={{ textAlign: "center", margin: "2rem 0 1rem" }}>
            <p className={styles.p} style={{ margin: "0 auto .8rem", maxWidth: "560px" }}>
              Quer saber quanto seu inventário vai custar de ITCMD? Fale com o escritório Motta Alves.
            </p>
            <a className={styles.cta} href="/#contato">Falar com um advogado →</a>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <span className={styles.proto}>Observatório</span><br />
        Inventariano · Motta Alves Sociedade de Advogados<br />
        Dados oficiais do CONFAZ — Boletim de Arrecadação dos Tributos Estaduais.
      </footer>

      <div id="obs-tip" className={styles.tip}></div>
    </div>
  );
}
