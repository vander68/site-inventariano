"use client";
import { useState } from "react";
import styles from "./observatorio.module.css";
import { ufMapa } from "./data";

const BRL = (n) => n.toLocaleString("pt-BR");
const SUM = ufMapa.reduce((s, u) => s + u.obitos, 0);

const METRICS = {
  abs: { label: "Óbitos", get: (u) => u.obitos, fmt: (v) => BRL(Math.round(v)), spread: true },
  pct: { label: "% do país", get: (u) => (u.obitos / SUM) * 100, fmt: (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%" },
  taxa: { label: "Por 100 mil hab.", get: (u) => (u.obitos / u.pop) * 1e5, fmt: (v) => BRL(Math.round(v)) + " / 100 mil" },
};

// interpolação cream → ouro → ouro escuro
function hex(a, b, t) {
  const p = (i) => Math.round(parseInt(a.slice(i, i + 2), 16) + (parseInt(b.slice(i, i + 2), 16) - parseInt(a.slice(i, i + 2), 16)) * t);
  return `#${[1, 3, 5].map((i) => p(i).toString(16).padStart(2, "0")).join("")}`;
}
function scale(t) {
  return t < 0.5 ? hex("#F0E6CC", "#D9B860", t / 0.5) : hex("#D9B860", "#8a6d24", (t - 0.5) / 0.5);
}

const CELL = 46;

export default function BrazilMap() {
  const [metric, setMetric] = useState("abs");
  const [tip, setTip] = useState(null);
  const M = METRICS[metric];
  const vals = ufMapa.map(M.get);
  const min = Math.min(...vals), max = Math.max(...vals);
  const norm = (v) => {
    const t = max === min ? 0.5 : (v - min) / (max - min);
    return M.spread ? Math.sqrt(t) : t;
  };
  const cols = Math.max(...ufMapa.map((u) => u.col));
  const rows = Math.max(...ufMapa.map((u) => u.row));
  const W = cols * CELL, H = rows * CELL;

  return (
    <div>
      <div className={styles.mapToggle}>
        {Object.entries(METRICS).map(([k, m]) => (
          <button key={k} type="button" className={`${styles.mapBtn} ${metric === k ? styles.active : ""}`} onClick={() => setMetric(k)}>
            {m.label}
          </button>
        ))}
      </div>

      <div className={styles.mapWrap}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: "320px" }} role="img" aria-label="Mapa de óbitos por estado">
          {ufMapa.map((u) => {
            const v = M.get(u);
            const t = norm(v);
            const bg = scale(t);
            const x = (u.col - 1) * CELL, y = (u.row - 1) * CELL;
            return (
              <g key={u.code}
                 onMouseMove={(e) => setTip({ x: e.clientX, y: e.clientY, u, v })}
                 onMouseLeave={() => setTip(null)}
                 style={{ cursor: "pointer" }}>
                <rect x={x + 2} y={y + 2} width={CELL - 4} height={CELL - 4} rx={4} fill={bg} stroke="#fff" strokeWidth={1.5} />
                <text x={x + CELL / 2} y={y + CELL / 2 + 4} textAnchor="middle" className={styles.cellCode} fill={t > 0.55 ? "#fff" : "#0E0E0E"}>{u.code}</text>
              </g>
            );
          })}
        </svg>

        <div>
          <div className={styles.legendBar}></div>
          <div className={styles.legendRow}>
            <span>{M.fmt(min)}</span>
            <span>{M.fmt(max)}</span>
          </div>
          <p style={{ fontSize: ".74rem", color: "#6B6560", maxWidth: "180px", marginTop: ".8rem", lineHeight: 1.4 }}>
            Cartograma: cada quadrado é um estado, em posição aproximada à geografia. Passe o mouse para os números.
          </p>
        </div>
      </div>

      {tip && (
        <div style={{ position: "fixed", left: Math.min(tip.x + 12, (typeof window !== "undefined" ? window.innerWidth : 999) - 190), top: tip.y - 10, background: "#0E0E0E", color: "#fff", fontSize: ".78rem", padding: ".5rem .7rem", borderRadius: 4, pointerEvents: "none", zIndex: 50, whiteSpace: "nowrap" }}>
          <b style={{ color: "#E8C97A" }}>{tip.u.nome}</b><br />
          {BRL(tip.u.obitos)} óbitos · {((tip.u.obitos / SUM) * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%<br />
          {BRL(Math.round((tip.u.obitos / tip.u.pop) * 1e5))} por 100 mil hab.
        </div>
      )}
    </div>
  );
}
