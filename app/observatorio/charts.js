// Gráficos SVG desenhados em JS puro (sem dependência externa), compartilhados
// entre a página principal do Observatório e as páginas temáticas.

export const BRL = (n) => n.toLocaleString("pt-BR");
export const fMi = (v) => (v / 1e6).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " mi";
export const fMil = (v) => Math.round(v / 1e3).toLocaleString("pt-BR") + " mil";
export const fBi = (v) => "R$ " + (v / 1e9).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " bi";
export const vBi = (n) => "R$ " + (n / 1e9).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " bi";
export const pct1 = (x) => x.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
};
const txt = (x, y, s, o = {}) => {
  const t = el("text", Object.assign(
    { x, y, "font-size": o.fs || 10, fill: o.fill || "#6B6560", "text-anchor": o.a || "middle" },
    o.fw ? { "font-weight": o.fw } : {}
  ));
  t.textContent = s;
  return t;
};

// Tooltip helper bound to a fixed-position element present in the DOM.
export function makeTip(tipEl) {
  return {
    show(e, html) {
      if (!tipEl) return;
      tipEl.innerHTML = html;
      tipEl.style.opacity = 1;
      tipEl.style.left = Math.min(e.clientX + 12, window.innerWidth - 180) + "px";
      tipEl.style.top = e.clientY - 10 + "px";
    },
    hide() { if (tipEl) tipEl.style.opacity = 0; },
  };
}

export function lineChart(svg, data, { highlight = [], yfmt = fMi, tfmt = BRL, lastLabel = true } = {}, tip) {
  if (!svg) return;
  svg.innerHTML = "";
  const W = +svg.viewBox.baseVal.width, H = +svg.viewBox.baseVal.height;
  const m = { t: 22, r: 16, b: 30, l: 56 };
  const xs = data.map((d) => d[0]), ys = data.map((d) => d[1]);
  const minY = Math.min(...ys) * 0.94, maxY = Math.max(...ys) * 1.08;
  const X = (i) => m.l + (W - m.l - m.r) * i / (data.length - 1);
  const Y = (v) => H - m.b - (H - m.t - m.b) * (v - minY) / (maxY - minY);
  for (let g = 0; g <= 4; g++) {
    const v = minY + (maxY - minY) * g / 4, y = Y(v);
    svg.appendChild(el("line", { x1: m.l, y1: y, x2: W - m.r, y2: y, stroke: "#E7DECB", "stroke-width": 1 }));
    svg.appendChild(txt(m.l - 7, y + 4, yfmt(v), { fs: 11, a: "end" }));
  }
  highlight.forEach(([a, b]) => {
    const i = xs.indexOf(a), j = xs.indexOf(b);
    if (i < 0 || j < 0) return;
    svg.appendChild(el("rect", { x: X(i), y: m.t, width: X(j) - X(i), height: H - m.t - m.b, fill: "rgba(185,74,72,.08)" }));
  });
  let d = "";
  data.forEach((p, i) => { d += (i ? "L" : "M") + X(i) + " " + Y(p[1]); });
  svg.appendChild(el("path", { d, fill: "none", stroke: "#C9A84C", "stroke-width": 2.4, "stroke-linejoin": "round" }));
  const step = Math.ceil(data.length / 8);
  let lastLab = 0;
  data.forEach((p, i) => { if (i % step === 0) { svg.appendChild(txt(X(i), H - 10, p[0], { fs: 11 })); lastLab = i; } });
  if (data.length - 1 - lastLab >= 2) svg.appendChild(txt(X(data.length - 1), H - 10, data[data.length - 1][0], { fs: 11 }));
  data.forEach((p, i) => {
    const hl = highlight.some(([a, b]) => p[0] >= a && p[0] <= b);
    svg.appendChild(el("circle", { cx: X(i), cy: Y(p[1]), r: 3.2, fill: hl ? "#b94a48" : "#C9A84C", stroke: "#fff", "stroke-width": 1.2 }));
    const hit = el("circle", { cx: X(i), cy: Y(p[1]), r: 12, fill: "transparent", style: "cursor:pointer" });
    hit.addEventListener("mousemove", (e) => tip && tip.show(e, `<b>${p[0]}</b> · ${tfmt(p[1])}`));
    hit.addEventListener("mouseleave", () => tip && tip.hide());
    svg.appendChild(hit);
  });
  if (lastLabel) {
    const li = data.length - 1, lv = data[li][1];
    svg.appendChild(el("circle", { cx: X(li), cy: Y(lv), r: 4.4, fill: "#C9A84C", stroke: "#fff", "stroke-width": 1.5 }));
    svg.appendChild(txt(X(li) - 4, Y(lv) - 9, tfmt(lv), { fs: 11, fw: 700, fill: "#0E0E0E", a: "end" }));
  }
}

export function barChart(svg, data, tip) {
  if (!svg) return;
  svg.innerHTML = "";
  const W = +svg.viewBox.baseVal.width, H = +svg.viewBox.baseVal.height;
  const m = { t: 22, r: 8, b: 26, l: 8 };
  const maxV = Math.max(...data.map((d) => d[1]));
  const bw = (W - m.l - m.r) / data.length;
  data.forEach((d, i) => {
    const h = (H - m.t - m.b) * d[1] / maxV, x = m.l + i * bw + bw * 0.16, y = H - m.b - h;
    const is60 = d[0] === "60-74" || d[0] === "75+";
    const r = el("rect", { x, y, width: bw * 0.68, height: h, fill: is60 ? "#C9A84C" : "#d8cba3", rx: 2, style: "cursor:pointer" });
    r.addEventListener("mousemove", (e) => tip && tip.show(e, `<b>${d[0]} anos</b> · ${BRL(d[1])}`));
    r.addEventListener("mouseleave", () => tip && tip.hide());
    svg.appendChild(r);
    const lbl = d[1] >= 1000 ? Math.round(d[1] / 1000) + "k" : d[1];
    svg.appendChild(txt(x + bw * 0.34, y - 5, lbl, { fs: 10, fw: 700, fill: is60 ? "#9a7b2e" : "#6B6560" }));
    svg.appendChild(txt(x + bw * 0.34, H - 10, d[0], { fs: 10 }));
  });
}

// Barras categóricas por ano (eixo não é escala de tempo contínua — serve para
// comparar anos específicos). data: [rótulo, valor, marcaOpcional?]. A marca (ex.: "≈")
// sinaliza valor arredondado/estimado. A última barra é destacada.
export function barYears(svg, data, { unit = "" } = {}, tip) {
  if (!svg) return;
  svg.innerHTML = "";
  const W = +svg.viewBox.baseVal.width, H = +svg.viewBox.baseVal.height;
  const m = { t: 26, r: 8, b: 26, l: 8 };
  const maxV = Math.max(...data.map((d) => d[1]));
  const bw = (W - m.l - m.r) / data.length;
  data.forEach((d, i) => {
    const mark = d[2] || "";
    const h = (H - m.t - m.b) * d[1] / maxV, x = m.l + i * bw + bw * 0.16, y = H - m.b - h;
    const last = i === data.length - 1;
    const r = el("rect", { x, y, width: bw * 0.68, height: h, fill: last ? "#C9A84C" : "#d8cba3", rx: 2, style: "cursor:pointer" });
    r.addEventListener("mousemove", (e) => tip && tip.show(e, `<b>${d[0]}</b> · ${mark}${BRL(d[1])}${unit ? " " + unit : ""}`));
    r.addEventListener("mouseleave", () => tip && tip.hide());
    svg.appendChild(r);
    const lbl = mark + (d[1] >= 1000 ? Math.round(d[1] / 1000) + "k" : d[1]);
    svg.appendChild(txt(x + bw * 0.34, y - 6, lbl, { fs: 10, fw: 700, fill: last ? "#9a7b2e" : "#6B6560" }));
    svg.appendChild(txt(x + bw * 0.34, H - 10, d[0], { fs: 10 }));
  });
}

export function donut(svg, data, { center = "", sub = "" } = {}, tip) {
  if (!svg) return;
  svg.innerHTML = "";
  const cx = 90, cy = 90, r = 66, rin = 40;
  const total = data.reduce((s, d) => s + d[1], 0);
  let ang = -Math.PI / 2;
  data.forEach((d) => {
    const a2 = ang + 2 * Math.PI * d[1] / total;
    const x1 = cx + r * Math.cos(ang), y1 = cy + r * Math.sin(ang), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const xi2 = cx + rin * Math.cos(a2), yi2 = cy + rin * Math.sin(a2), xi1 = cx + rin * Math.cos(ang), yi1 = cy + rin * Math.sin(ang);
    const large = a2 - ang > Math.PI ? 1 : 0;
    const path = el("path", { d: `M${x1} ${y1}A${r} ${r} 0 ${large} 1 ${x2} ${y2}L${xi2} ${yi2}A${rin} ${rin} 0 ${large} 0 ${xi1} ${yi1}Z`, fill: d[2], stroke: "#fff", "stroke-width": 1.5, style: "cursor:pointer" });
    const pct = pct1(d[1] / total * 100);
    path.addEventListener("mousemove", (e) => tip && tip.show(e, `<b>${d[0]}</b> · ${BRL(d[1])} (${pct}%)`));
    path.addEventListener("mouseleave", () => tip && tip.hide());
    svg.appendChild(path);
    ang = a2;
  });
  if (center) svg.appendChild(txt(cx, cy - 1, center, { fs: 19, fw: 900, fill: "#0E0E0E" }));
  if (sub) svg.appendChild(txt(cx, cy + 14, sub, { fs: 9 }));
}
