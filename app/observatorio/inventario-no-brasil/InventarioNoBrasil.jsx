"use client";
import { useEffect, useRef } from "react";
import styles from "../observatorio.module.css";
import { inventarios } from "../data";
import { makeTip, barYears } from "../charts";
import CsvButton from "../CsvButton";

export default function InventarioNoBrasil() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tip = makeTip(root.querySelector("#obs-tip"));
    barYears(root.querySelector("#invChart"), inventarios, { unit: "escrituras" }, tip);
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
          <span className={styles.tag}>Observatório · Inventário e sucessões</span>
          <h1 className={styles.h1}>Inventário no Brasil: a ascensão<br />da via extrajudicial</h1>
          <p className={styles.by}>Quantos inventários são feitos em cartório, quanto o número cresceu e o que mudou na lei para acelerar a partilha.</p>
        </div>
      </header>

      <div className={styles.wrap}>
        <p className={styles.breadcrumb}>
          <a href="/">Início</a> › <a href="/observatorio">Observatório</a> › Inventário no Brasil
        </p>

        <p className={styles.lead}>
          O inventário é o procedimento que transfere o patrimônio de quem faleceu aos herdeiros.
          Desde a <b>Lei 11.441/2007</b>, ele pode ser feito diretamente em cartório, por escritura
          pública, quando os herdeiros são capazes e estão de acordo. Em 2025, o país registrou
          <b> 261.602 escrituras de inventário</b> — o maior número da série histórica.
        </p>

        <div className={styles.statGrid}>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>261.602</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Escrituras em 2025 (recorde)</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>+49,7%</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>De 2020 a 2024</div>
          </div>
          <div className="m" style={{ background: "#fff", padding: "1rem", textAlign: "center" }}>
            <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "1.5rem" }}>2007</div>
            <div style={{ fontSize: ".72rem", textTransform: "uppercase", color: "#6B6560", marginTop: ".2rem" }}>Início da via extrajudicial</div>
          </div>
        </div>

        <section className={styles.panel} style={{ paddingTop: "1rem" }}>
          <div className={styles.card}>
            <h3>Escrituras de inventário extrajudicial</h3>
            <p className={styles.ask}>Anos com dado publicado pelo CNB/CF. Os anos de 2020 e 2024 (marcados com ≈) são arredondados pela própria fonte. Passe o mouse para ver cada valor.</p>
            <svg id="invChart" className={styles.chart} viewBox="0 0 720 300" role="img" aria-label="Escrituras de inventário extrajudicial"></svg>
            <div className={styles.reading}><b>Leitura:</b> partindo de 38.467 escrituras no primeiro ano da lei (2007), o volume chegou a 261.602 em 2025. O salto recente acompanha a digitalização dos cartórios (plataforma e-Notariado, de 2020) e a simplificação das regras.</div>
            <div>
              <CsvButton
                header={["Ano", "Escrituras de inventário", "Observação"]}
                rows={inventarios.map((d) => [d[0], d[1], d[2] ? "valor arredondado pela fonte" : "valor exato"])}
                filename="inventarios-extrajudiciais-cnb.csv"
              />
            </div>
            <div className={styles.fonte}>Fonte: <b>Colégio Notarial do Brasil – Conselho Federal (CNB/CF)</b>. Valores de 2020 e 2024 informados em milhares (165 mil e 247 mil); 2007 e 2025 são números fechados.</div>
          </div>

          <div className={styles.card}>
            <h3>Testamentos também em recorde</h3>
            <p className={styles.ask}>Dado do mesmo período, do Colégio Notarial do Brasil.</p>
            <div className={styles.bigNum} style={{ textAlign: "center", padding: "1rem 0" }}>
              <div className={styles.secTitle} style={{ margin: 0, color: "#C9A84C", fontSize: "2.2rem" }}>38.740</div>
              <div style={{ fontSize: ".85rem", color: "#6B6560" }}>testamentos registrados em 2025 — recorde histórico</div>
            </div>
            <div className={styles.reading}><b>Leitura:</b> os testamentos cresceram cerca de <b>21% em cinco anos</b> e <b>1,7%</b> frente a 2024. O testamento público é a modalidade mais usada. O movimento reflete o avanço do <b>planejamento sucessório</b> — organizar em vida a divisão do patrimônio para reduzir conflitos e custos no inventário.</div>
            <div className={styles.fonte}>Fonte: <b>Colégio Notarial do Brasil</b> (Cartórios de Notas do Brasil), 2025. Percentuais de crescimento informados pela fonte (base 2020 e 2024).</div>
          </div>

          <h2 className={styles.secTitle}>Inventário extrajudicial x judicial</h2>
          <p className={styles.p}>
            O <b>inventário extrajudicial</b> é feito em cartório, por escritura pública (Lei 11.441/2007,
            art. 610, §1º, do CPC). É mais rápido e barato, mas exige três condições: todos os herdeiros
            <b> maiores e capazes</b>, <b>consenso</b> sobre a partilha e a presença de <b>advogado</b>.
            O <b>inventário judicial</b> é obrigatório quando há herdeiro menor ou incapaz, testamento (salvo
            autorização), ou desacordo entre os herdeiros.
          </p>
          <p className={styles.p}>
            A <b>Resolução CNJ 571/2024</b> ampliou o alcance da via extrajudicial: passou a permitir o
            inventário em cartório mesmo com <b>herdeiros menores ou incapazes</b> (com manifestação favorável
            do Ministério Público) e com <b>testamento</b> (havendo autorização do juízo e todos representados
            por advogado). Em 2026, o CNJ também dispensou o <b>recolhimento prévio do ITCMD</b> como condição
            para lavrar a escritura — embora o imposto continue devido conforme as regras de cada estado.
          </p>

          <h2 className={styles.secTitle}>Prazo, custo e primeiros passos</h2>
          <p className={styles.p}>
            O inventário deve ser aberto em até <b>60 dias</b> do falecimento (art. 611 do CPC); o atraso pode
            gerar multa sobre o ITCMD, conforme a lei estadual. Os custos principais são o <b>ITCMD</b>
            (2% a 8% do valor, conforme o estado), as <b>custas do cartório</b> e os <b>honorários advocatícios</b>.
            Na via extrajudicial, a economia costuma ser expressiva frente ao processo judicial.
          </p>
          <div className={styles.ministrip} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            <a className="m" href="/custos-de-inventario" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Custos de Inventário →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Imposto, cartório e honorários</div>
            </a>
            <a className="m" href="/calculadora-de-itcmd" style={{ background: "#fff", padding: ".9rem", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontWeight: 700, color: "#9a7b2e" }}>Calculadora de ITCMD →</div>
              <div style={{ fontSize: ".72rem", color: "#6B6560", marginTop: ".2rem" }}>Estime o imposto do seu caso</div>
            </a>
          </div>

          <h2 className={styles.secTitle}>Perguntas frequentes</h2>
          <div className={styles.faq}>
            <details>
              <summary>Posso fazer o inventário em cartório?</summary>
              <div className="ans">Sim, se todos os herdeiros forem <b>maiores e capazes</b> e estiverem <b>de acordo</b> com a partilha, com a presença de um <b>advogado</b>. Desde a Resolução CNJ 571/2024, é possível mesmo com herdeiro menor/incapaz (com aval do Ministério Público) ou com testamento (com autorização do juízo).</div>
            </details>
            <details>
              <summary>Qual é o prazo para abrir o inventário?</summary>
              <div className="ans">Em regra, <b>60 dias</b> a contar do falecimento (art. 611 do CPC). O atraso pode gerar <b>multa sobre o ITCMD</b>, conforme a legislação de cada estado.</div>
            </details>
            <details>
              <summary>Inventário extrajudicial é mais barato que o judicial?</summary>
              <div className="ans">Em geral, sim: é mais rápido e tem custo menor. Veja a composição em <a href="/custos-de-inventario">Custos de Inventário</a> e estime o imposto na <a href="/calculadora-de-itcmd">calculadora de ITCMD</a>.</div>
            </details>
            <details>
              <summary>Preciso pagar o ITCMD antes de fazer o inventário?</summary>
              <div className="ans">Em 2026, o CNJ dispensou o <b>recolhimento prévio</b> do ITCMD como condição para lavrar a escritura, mas o <b>imposto continua devido</b> segundo as regras de cada estado. Confirme sempre a exigência no estado competente.</div>
            </details>
          </div>

          <div style={{ textAlign: "center", margin: "2rem 0 1rem" }}>
            <p className={styles.p} style={{ margin: "0 auto .8rem", maxWidth: "560px" }}>
              Precisa abrir ou concluir um inventário? O escritório Motta Alves conduz o processo nas vias extrajudicial e judicial.
            </p>
            <a className={styles.cta} href="/#contato">Falar com um advogado →</a>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <span className={styles.proto}>Observatório</span><br />
        Inventariano · Motta Alves Sociedade de Advogados<br />
        Dados do Colégio Notarial do Brasil (CNB/CF).
      </footer>

      <div id="obs-tip" className={styles.tip}></div>
    </div>
  );
}
