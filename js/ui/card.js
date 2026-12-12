// The person card (child in the Stammbaum), styled per state from its scene config:
// card.flag = flag stripes (names from palette.js flag), card.tint = palette key for the light hachure,
// card.stamp = a scene part drawn small in the corner; the name uses the state's display font.
import { sketcher } from "../scene/sketch.js?v=202612121417";
import { renderPart } from "../scene/compose.js?v=202612121417";
import { base, flag } from "../states/palette.js?v=202612121417";

const NS = "http://www.w3.org/2000/svg";
const TINT_OPACITY = 0.22; // light enough that ink-soft text stays above WCAG AA (tools/contrast.mjs)
const NAME_PX = { max: 36, oneLine: 25, min: 19 };

function svgEl(name, attrs = {}) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function addPaths(svg, shape, attrs = {}) {
  for (const p of [...shape.fill, ...shape.outline]) {
    svg.append(svgEl("path", { d: p.d, stroke: p.stroke, "stroke-width": p.width, fill: "none", "vector-effect": "non-scaling-stroke", ...attrs }));
  }
}

export const tintOf = (scene) => (scene.palette ?? base)[scene.card?.tint] ?? base.road;

// Background (tint hachure and a rough ink border) in a 100 × 100 box stretched over the card.
function background(scene, seed) {
  const sk = sketcher(seed);
  const svg = svgEl("svg", { class: "id-bg", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true" });
  const box = [[1, 1], [99, 1.2], [99, 99], [1.2, 99]];
  addPaths(svg, sk.polygon(box, { fill: tintOf(scene), gap: 2.2, angle: -41, weight: 0.9, outline: false, rough: 0.4 }), { opacity: TINT_OPACITY });
  addPaths(svg, sk.polygon(box, { width: 1.6, rough: 0.5 }));
  return svg;
}

// The flag colors go where there is no text: a solid band along the top (stripes stacked) and a
// narrow stripe down the left edge (the same colors, top to bottom). Both get a rough ink outline,
// so white stripes stay visible on paper. dir "h": band, "v": edge stripe.
function flagStrip(scene, seed, dir) {
  const colors = (scene.card?.flag ?? []).map((name) => flag[name]);
  const sk = sketcher(seed);
  const [w, h] = dir === "h" ? [100, 30] : [10, 100];
  const svg = svgEl("svg", { class: dir === "h" ? "id-band" : "id-edge", viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: "none", "aria-hidden": "true" });
  const step = h / Math.max(1, colors.length);
  colors.forEach((color, i) => {
    const pts = [[0, i * step], [w, i * step], [w, (i + 1) * step], [0, (i + 1) * step]];
    for (const p of sk.polygon(pts, { fill: color, fillStyle: "solid", outline: false, rough: 0.3 }).fill) {
      svg.append(svgEl("path", { d: p.d, fill: color, stroke: "none" }));
    }
  });
  addPaths(svg, sk.polygon([[0, 0], [w, 0], [w, h], [0, h]], { width: 1.4, rough: 0.4 }));
  return svg;
}

function stamp(scene, seed) {
  const svg = svgEl("svg", { class: "id-stamp", "aria-hidden": "true", preserveAspectRatio: "xMidYMid meet" });
  if (scene.card?.stamp) svg.append(renderPart(scene.card.stamp, scene.palette ?? base, seed));
  return svg;
}

// Largest font size at which the name fits the card: on one line if it can stay large, otherwise
// wrapped between words (each word is an inline-block, so it never breaks inside a word).
function fitName(el) {
  const width = el.clientWidth;
  if (!width) return;
  let size = NAME_PX.max;
  el.style.whiteSpace = "nowrap";
  el.style.fontSize = `${size}px`;
  while (el.scrollWidth > width && size > NAME_PX.oneLine) el.style.fontSize = `${--size}px`;
  if (el.scrollWidth <= width) return;
  el.style.whiteSpace = "normal";
  const widest = () => Math.max(...[...el.children].map((w) => w.getBoundingClientRect().width));
  while (widest() > width && size > NAME_PX.min) el.style.fontSize = `${--size}px`;
}

function fitStamp(svg) {
  const g = svg.firstElementChild;
  if (!g || svg.dataset.fitted) return;
  const b = g.getBBox();
  if (!b.width) return;
  const pad = 4;
  svg.setAttribute("viewBox", `${b.x - pad} ${b.y - pad} ${b.width + 2 * pad} ${b.height + 2 * pad}`);
  svg.dataset.fitted = "1";
}

// fields: [[label, value], ...] in reading order, laid out in two columns.
export function renderCard({ role, name, fields, scene }) {
  const seed = (scene.seed ?? 1) + 17;
  const card = document.createElement("div");
  card.className = "id-card";
  if (scene.font) card.style.setProperty("--font-state", `"${scene.font}"`);
  const roleEl = document.createElement("span");
  roleEl.className = "person-role";
  roleEl.textContent = role;
  const nameEl = document.createElement("p");
  nameEl.className = "id-name";
  name.split(" ").forEach((word, i) => {
    if (i) nameEl.append(" ");
    const w = document.createElement("span");
    w.textContent = word;
    nameEl.append(w);
  });
  const dl = document.createElement("dl");
  dl.className = "id-fields";
  for (const [key, value] of fields) {
    const group = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = key;
    const dd = document.createElement("dd");
    dd.textContent = value;
    group.append(dt, dd);
    dl.append(group);
  }
  const stampEl = stamp(scene, seed + 2);
  card.append(background(scene, seed), flagStrip(scene, seed + 1, "h"), flagStrip(scene, seed + 3, "v"), stampEl, roleEl, nameEl, dl);
  // fit once the card is in the page (and again when its width changes)
  new ResizeObserver(() => {
    fitStamp(stampEl);
    fitName(nameEl);
  }).observe(card);
  return card;
}
