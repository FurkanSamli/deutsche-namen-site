// Builds SVG elements and a drawing schedule (terrain, buildings, symbol, hatching, label) from a scene config.
import { sketcher, INK } from "./sketch.js?v=202612122158";
import { random } from "./geo.js?v=202612122158";
import * as terrain from "./parts/terrain.js?v=202612122158";
import * as nature from "./parts/nature.js?v=202612122158";
import * as buildings from "./parts/buildings.js?v=202612122158";
import * as symbols from "./parts/symbols.js?v=202612122158";
import * as landmarks from "./parts/landmarks.js?v=202612122158";
import { AREA_ORDER, LAYER, footprint, frontEdge } from "./layout.js?v=202612122158";

export const PARTS = { ...terrain, ...nature, ...buildings, ...symbols, ...landmarks };

export const TIMING = { terrain: 700, buildings: 650, symbol: 400, hatching: 450, label: 400 };
const PHASES = ["terrain", "buildings", "symbol"];


const NS = "http://www.w3.org/2000/svg";
function svg(name, attrs = {}) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

// Overlapping slots look like one continuous hand rather than a sequence of separate strokes.
function spread(count, start, total, overlap = 1.5) {
  if (!count) return [];
  const dur = Math.min(total, (total * overlap) / count);
  const step = count > 1 ? (total - dur) / (count - 1) : 0;
  return Array.from({ length: count }, (_, i) => [start + i * step, dur]);
}

// One scene part as a finished static drawing (no pen schedule), e.g. the stamp on a person card.
export function renderPart([name, params = {}], palette, seed = 1) {
  const fn = PARTS[name];
  if (!fn) throw new Error(`unknown scene part: ${name}`);
  const g = svg("g");
  for (const shape of fn(sketcher(seed), params, palette, random(seed))) {
    if (shape.under) g.appendChild(svg("path", { d: shape.under.d, fill: shape.under.color }));
    if (shape.wash) g.appendChild(svg("path", { d: shape.wash.d, fill: shape.wash.color, opacity: shape.wash.opacity }));
    for (const p of [...shape.fill, ...shape.outline]) {
      g.appendChild(svg("path", { d: p.d, stroke: p.stroke, "stroke-width": p.width, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }));
    }
  }
  return g;
}

// The parts of a scene with kind, footprint and shapes, in config order (which fixes the Rough.js seeds),
// each with its rank in the drawing order. tools/overlap-check.js checks exactly this list.
export function partList(config) {
  const sk = sketcher(config.seed ?? 1);
  const parts = [];
  for (const phase of PHASES) {
    for (const [name, params = {}] of config[phase] ?? []) {
      const fn = PARTS[name];
      if (!fn) throw new Error(`unknown scene part: ${name}`);
      const kind = fn.kind ?? "solid";
      const foot = footprint(fn, params);
      const depth = kind === "air" ? fn.depthOf(params) : frontEdge(foot);
      parts.push({ name, params, phase, kind, type: fn.type, foot, depth, shapes: fn(sk, params, config.palette, random(config.seed ?? 1)) });
    }
  }
  // Painter's algorithm: backdrop, tile, flat areas, then everything standing by the front edge of its footprint.
  const key = (p) => [LAYER[p.kind], p.kind === "area" ? AREA_ORDER[p.type] : LAYER[p.kind] === LAYER.solid ? -p.depth : 0];
  parts.map((p, i) => [p, i]).sort(([a, i], [b, j]) => {
    const [ka, kb] = [key(a), key(b)];
    return ka[0] - kb[0] || ka[1] - kb[1] || i - j;
  }).forEach(([p], rank) => { p.rank = rank; });
  return parts;
}

export function compose(config) {
  const root = svg("g", { class: "scene-layer" });
  const parts = partList(config);

  // DOM order is back to front (unlike drawing order): each shape's paper-colored area hides the lines behind it.
  for (const part of [...parts].sort((a, b) => a.rank - b.rank)) {
    const g = svg("g");
    part.els = part.shapes.map((shape) => {
      const e = { under: null, wash: null, fill: [], outline: [] };
      if (shape.under) e.under = g.appendChild(svg("path", { d: shape.under.d, fill: shape.under.color, stroke: "none" }));
      if (shape.wash) {
        e.wash = g.appendChild(svg("path", { d: shape.wash.d, fill: shape.wash.color, stroke: "none" }));
        e.wash.dataset.opacity = shape.wash.opacity;
      }
      const stroke = (p) => svg("path", {
        d: p.d, stroke: p.stroke, "stroke-width": p.width, fill: "none", pathLength: 1,
        "stroke-linecap": "round", "stroke-linejoin": "round",
      });
      e.fill = shape.fill.map((p) => g.appendChild(stroke(p)));
      e.outline = shape.outline.map((p) => g.appendChild(stroke(p)));
      return e;
    });
    root.appendChild(g);
  }

  const steps = [];
  let t = 0;
  for (const phase of PHASES) {
    const inPhase = parts.filter((p) => p.phase === phase);
    spread(inPhase.length, t, TIMING[phase], 1.8).forEach(([start, dur], i) => {
      const lines = inPhase[i].els.flatMap((e) => e.outline.map((el) => ({ el, e })));
      spread(lines.length, start, dur, 2.2).forEach(([s, d], j) => {
        const { el, e } = lines[j];
        if (e.under && !e.under.dataset.done) {
          e.under.dataset.done = "1";
          steps.push({ el: e.under, kind: "fade", at: s, dur: 120, to: 1 });
        }
        steps.push({ el, kind: "stroke", at: s, dur: d });
      });
      for (const e of inPhase[i].els) {
        if (e.under && !e.under.dataset.done) steps.push({ el: e.under, kind: "fade", at: start, dur: 120, to: 1 });
      }
    });
    if (inPhase.length) t += TIMING[phase];
  }
  const colored = parts.flatMap((p) => p.els);
  spread(colored.length, t, TIMING.hatching, 3).forEach(([s, d], i) => {
    const e = colored[i];
    if (e.wash) steps.push({ el: e.wash, kind: "fade", at: s, dur: d, to: Number(e.wash.dataset.opacity) });
    e.fill.forEach((el) => steps.push({ el, kind: "stroke", at: s, dur: d }));
  });
  t += TIMING.hatching;

  const label = config.label ?? (config.name ? { text: config.name } : null);
  if (label) {
    // A small plaque under the tile; long names shrink to fit (Shantell Sans is about 0.6 em per letter).
    const { text, x = 208, y = 556 } = label;
    const size = label.size ?? Math.min(28, 580 / (text.length * 0.6));
    const textEl = svg("text", { x, y, class: "scene-label", "font-size": size, fill: INK });
    textEl.textContent = text;
    root.appendChild(textEl);
    steps.push({ el: textEl, kind: "reveal", at: t, dur: TIMING.label });
    t += TIMING.label;
  }

  return { root, steps, total: t };
}
