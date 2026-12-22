"use client";
import { useEffect, useRef } from "react";
import styles from "../observatorio.module.css";
import { divorcios, regime } from "../data";
import { BRL, fMil, pct1, makeTip, lineChart, donut } from "../charts";
import CsvButton from "../CsvButton";

export default function DivorciosNoBrasil() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tip = makeTip(root.querySelector("#obs-tip"));
    const totReg = regime.reduce((s, x) => s + x[1], 0);
    lineChart(root.querySelector("#dvChart"), divorcios, { yfmt: fMil, tfmt: BRL }, tip);
    donut(root.querySelector("#dvDonut"), regime, { center: pct1(regime[0][1] / totReg * 100) + "%", sub: "comunhão parcial" }, tip);
  }, []);

  const totR = regime.reduce((s, x) => s + x[1], 0);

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
          <span className={styles.tag}>Observatório · Partilha e meação</span>
          <h1 className={styles.h1}>Divórcios no Brasil:<br />partilha, meação e regime de bens</h1>
          <p className={styles.by}>Quantos casamentos terminam por ano, em que regime de bens, e a diferença entre meação e herança.</p>
        </div>
      </header>

      <div className={styles.wrap}>
        <p className={styles.breadcrumb}>
          <a href="/">Início</a> › <a href="/observatorio">Observatório</a> › Divórcios no Brasil
        </p>

        <p className={styles.lead}>
          Em 2025, o Brasil registrou <b>411.372 divórcios</b> — mais que o dobro de 2009. Seja por
          divórcio, seja por falecimento, o fim do casamento costuma exigir a <b>divisão dos bens</b>,
          e o <b>regime de bens</b> define quanto cabe a cada cônjuge.
        </p>

        <div className={styles.statGrid}>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>411.372</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Divórcios em 2025</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>90,4%</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Em comunhão parcial</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>+135,4%</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Desde 2009</div>
          </div>
        </div>

        <section className={styles.panel} style={{ paddingTop: "1rem" }}>
          <div className={styles.card}>
            <h3>Divórcios por ano (2009–2025)</h3>
            <p className={styles.ask}>Concedidos em 1ª instância ou por escritura. Passe o mouse para ver cada ano.</p>
            <svg id="dvChart" className={styles.chart} viewBox="0 0 720 300" role="img" aria-label="Divórcios por ano"></svg>
            <div className={styles.reading}><b>Leitura:</b> mais que o dobro desde 2009. A via extrajudicial, feita em cartório desde 2007, ampliou o acesso ao divórcio consensual.</div>
            <div><CsvButton header={["Ano", "Divórcios"]} rows={divorcios} filename="divorcios-brasil-2009-2025.csv" /></div>
            <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA, tabela 1695, variável 393). Inclui judicial e extrajudicial.</div>
          </div>

          <div className={styles.card}>
            <h3>Em que regime de bens?</h3>
            <p className={styles.ask}>Divórcios por regime de bens, 2025.</p>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <svg id="dvDonut" className={styles.chart} viewBox="0 0 180 180" style={{ maxWidth: "170px" }} role="img" aria-label="Regime de bens"></svg>
              <div className={styles.legend} style={{ flexDirection: "column", gap: ".5rem" }}>
                {regime.map(([nome, v, cor]) => (
                  <span key={nome} className={styles.key}><span className={styles.sw} style={{ background: cor }}></span>{nome} · {pct1((v / totR) * 100)}%</span>
                ))}
              </div>
            </div>
            <div><CsvButton header={["Regime de bens", "Divórcios"]} rows={regime.map((r) => [r[0], r[1]])} filename="divorcios-regime-de-bens-2025.csv" /></div>
            <div className={styles.fonte}>Fonte: <b>IBGE</b> (SIDRA 1695/393, regime de bens), 2025.</div>
          </div>

          <h2 className={styles.secTitle}>Meação e herança não são a mesma coisa</h2>
          <p className={styles.p}>
            A <b>meação</b> é a metade do <b>patrimônio comum</b> que já pertence ao cônjuge por causa do
            regime de bens — ela não é herança, é a parte dele. Só o que sobra (a parte do falecido, ou os
            bens particulares) é que entra na <b>herança</b> e vai à partilha entre os herdeiros.
          </p>
          <p className={styles.p}>
            O regime define o que é comum. Na <b>comunhão parcial</b> — o regime da grande maioria —, em
            regra entram na meação os bens adquiridos onerosamente durante o casamento, observadas as
            exceções legais (arts. 1.658 a 1.660 do Código Civil). Quando o fim do casamento é consensual,
            sem filhos menores ou incapazes, o <b>divórcio extrajudicial</b> em cartório é possível desde a
            Lei 11.441/2007.
          </p>
          <div className={styles.ministrip} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            <a className="m" href="/calculadora-de-meacao" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de Meação →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>A parte do cônjuge por regime</div>
            </a>
            <a className="m" href="/calculadora-de-partilha" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de Partilha →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Distribuição do patrimônio</div>
            </a>
          </div>

          <h2 className={styles.secTitle}>Perguntas frequentes</h2>
          <div className={styles.faq}>
            <details>
              <summary>Qual a diferença entre meação e herança?</summary>
              <div className="ans">A <b>meação</b> é a metade do patrimônio comum que já pertence ao cônjuge pelo regime de bens — não é herança. A <b>herança</b> é a parte do falecido, dividida entre os herdeiros.</div>
            </details>
            <details>
              <summary>O que é comunhão parcial de bens?</summary>
              <div className="ans">É o regime em que, em regra, os bens adquiridos onerosamente <b>durante o casamento</b> são comuns ao casal, observadas as exceções legais (arts. 1.658 a 1.660 do Código Civil). É o regime mais comum no Brasil.</div>
            </details>
            <details>
              <summary>O divórcio pode ser feito em cartório?</summary>
              <div className="ans">Sim, o <b>divórcio extrajudicial</b> é possível desde a Lei 11.441/2007 quando é consensual e não há filhos menores ou incapazes. Havendo conflito ou filhos menores, segue pela via judicial.</div>
            </details>
            <details>
              <summary>Como os bens são divididos no divórcio?</summary>
              <div className="ans">Primeiro separa-se a <b>meação</b> conforme o regime de bens; o que é comum é dividido entre os cônjuges. Faça uma estimativa na <a href="/calculadora-de-meacao">calculadora de meação</a>.</div>
            </details>
          </div>

          <div style={{ textAlign: "center", margin: "2rem 0 1rem" }}>
            <p className={styles.p} style={{ margin: "0 auto .8rem", maxWidth: "560px" }}>
              Dúvidas sobre partilha, meação ou divórcio? Fale com o escritório Motta Alves.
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
