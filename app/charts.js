// Inline SVG charts, drawn from the data in data.js. No libraries, no network.
// Every mark carries a <title> so hovering a point or bar names its value.

const NS = "http://www.w3.org/2000/svg";

function el(name, attrs) {
  const node = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function niceMax(value) {
  if (value <= 0) return 1;
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return step * power;
}

export function lineChart({ labels, values, unit, color = "#14356b", height = 240 }) {
  const width = 720;
  const pad = { top: 16, right: 16, bottom: 34, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values) * 1.08);
  const span = max - min || 1;
  const x = (i) => pad.left + (plotW * i) / Math.max(1, values.length - 1);
  const y = (v) => pad.top + plotH - ((v - min) / span) * plotH;

  const svg = el("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": `Line chart, ${unit}` });
  svg.classList.add("chart");

  for (let g = 0; g <= 4; g += 1) {
    const gv = min + (span * g) / 4;
    const gy = y(gv);
    svg.append(el("line", { x1: pad.left, x2: width - pad.right, y1: gy, y2: gy, class: "grid" }));
    const t = el("text", { x: pad.left - 8, y: gy + 4, "text-anchor": "end", class: "axis" });
    t.textContent = formatTick(gv);
    svg.append(t);
  }

  const area = values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  svg.append(el("path", { d: `${area} L${x(values.length - 1).toFixed(1)},${y(min).toFixed(1)} L${x(0).toFixed(1)},${y(min).toFixed(1)} Z`, fill: color, opacity: "0.12" }));
  svg.append(el("path", { d: area, fill: "none", stroke: color, "stroke-width": "2.5", "stroke-linejoin": "round" }));

  values.forEach((v, i) => {
    const dot = el("circle", { cx: x(i), cy: y(v), r: "3.5", fill: color });
    const title = el("title", {});
    title.textContent = `${labels[i]}: ${v} ${unit}`;
    dot.append(title);
    svg.append(dot);
    if (i % 2 === 0 || i === values.length - 1) {
      const t = el("text", { x: x(i), y: height - 10, "text-anchor": "middle", class: "axis" });
      t.textContent = labels[i];
      svg.append(t);
    }
  });
  return svg;
}

export function barChart({ labels, values, unit, color = "#2e7d6b", height = 240 }) {
  const width = 720;
  const pad = { top: 16, right: 16, bottom: 44, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...values) * 1.12);
  const slot = plotW / values.length;
  const barW = Math.min(56, slot * 0.62);
  const y = (v) => pad.top + plotH - (v / max) * plotH;

  const svg = el("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": `Bar chart, ${unit}` });
  svg.classList.add("chart");

  for (let g = 0; g <= 4; g += 1) {
    const gv = (max * g) / 4;
    const gy = y(gv);
    svg.append(el("line", { x1: pad.left, x2: width - pad.right, y1: gy, y2: gy, class: "grid" }));
    const t = el("text", { x: pad.left - 8, y: gy + 4, "text-anchor": "end", class: "axis" });
    t.textContent = formatTick(gv);
    svg.append(t);
  }

  values.forEach((v, i) => {
    const bx = pad.left + slot * i + (slot - barW) / 2;
    const rect = el("rect", { x: bx, y: y(v), width: barW, height: Math.max(1, pad.top + plotH - y(v)), rx: "3", fill: color });
    const title = el("title", {});
    title.textContent = `${labels[i]}: ${v} ${unit}`;
    rect.append(title);
    svg.append(rect);
    const val = el("text", { x: bx + barW / 2, y: y(v) - 5, "text-anchor": "middle", class: "bar-value" });
    val.textContent = formatTick(v);
    svg.append(val);
    const lab = el("text", { x: bx + barW / 2, y: height - 24, "text-anchor": "middle", class: "axis" });
    lab.textContent = shortLabel(labels[i]);
    svg.append(lab);
  });
  return svg;
}

export function donutChart({ slices, unit }) {
  const size = 240;
  const r = 92;
  const inner = 56;
  const cx = size / 2;
  const cy = size / 2;
  const total = slices.reduce((sum, s) => sum + s.share, 0) || 1;
  const colors = ["#14356b", "#2e7d6b", "#f2b33d", "#7fb3e8", "#c75146", "#8a6fc9"];

  const svg = el("svg", { viewBox: `0 0 ${size} ${size}`, role: "img", "aria-label": `Donut chart, ${unit}` });
  svg.classList.add("chart", "donut");

  let angle = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const sweep = (slice.share / total) * Math.PI * 2;
    const start = angle;
    const end = angle + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (a, rad) => `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
    const d = `M${p(start, r)} A${r},${r} 0 ${large} 1 ${p(end, r)} L${p(end, inner)} A${inner},${inner} 0 ${large} 0 ${p(start, inner)} Z`;
    const path = el("path", { d, fill: colors[i % colors.length] });
    const title = el("title", {});
    title.textContent = `${slice.label}: ${slice.share}%`;
    path.append(title);
    svg.append(path);
    angle = end;
  });
  return { svg, colors };
}

export function sparkline(values, color = "#14356b") {
  const width = 120;
  const height = 36;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map((v, i) => `${((width - 4) * i) / Math.max(1, values.length - 1) + 2},${height - 3 - ((v - min) / span) * (height - 6)}`).join(" ");
  const svg = el("svg", { viewBox: `0 0 ${width} ${height}`, "aria-hidden": "true" });
  svg.classList.add("spark");
  svg.append(el("polyline", { points, fill: "none", stroke: color, "stroke-width": "2", "stroke-linejoin": "round" }));
  return svg;
}

function formatTick(value) {
  if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1);
}

function shortLabel(label) {
  const text = String(label);
  return text.length > 14 ? `${text.slice(0, 13)}…` : text;
}
