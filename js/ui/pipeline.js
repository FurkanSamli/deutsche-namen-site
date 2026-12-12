// Hand-drawn diagram of one prediction: last 5 characters + conditions -> embeddings -> 512 tanh units
// -> softmax over the next character. The softmax bars are real model values, passed in by the caller.
import { sketcher } from "../scene/sketch.js?v=202612121506";
import { formatPercent } from "../names.js?v=202612121506";
import { t } from "../i18n.js?v=202612121506";

const NS = "http://www.w3.org/2000/svg";
const W = 440;
const H = 452;
export const EXAMPLE = { task: "villages", conditions: { state: "Bayern" }, prefix: "feldin" };

function node(name, attrs = {}, text) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text !== undefined) el.textContent = text;
  return el;
}

export function renderPipeline(svg, rows) {
  const sk = sketcher(91);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.replaceChildren();
  const draw = (shape, cls = "") => {
    if (shape.under) svg.append(node("path", { d: shape.under.d, class: "pipe-paper" }));
    for (const p of shape.fill) svg.append(node("path", { d: p.d, class: `pipe-fill ${cls}` }));
    for (const p of shape.outline) svg.append(node("path", { d: p.d, class: `pipe-line ${cls}` }));
  };
  const box = (x, y, w, h, style = {}) => draw(sk.polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { width: 1.5, ...style }));
  const text = (x, y, value, cls = "", anchor = "start") => svg.append(node("text", { x, y, class: cls, "text-anchor": anchor }, value));
  const arrow = (x1, y1, x2, y2) => {
    draw(sk.line([x1, y1], [x2, y2], { width: 1.4, rough: 0.5 }));
    const a = Math.atan2(y2 - y1, x2 - x1);
    const head = (s) => [x2 - 8 * Math.cos(a + s), y2 - 8 * Math.sin(a + s)];
    draw(sk.lines([head(0.45), [x2, y2], head(-0.45)], { width: 1.4, rough: 0.4 }));
  };

  // 1. inputs: the last 5 characters and the condition
  const last = EXAMPLE.prefix.slice(-5);
  [...last].forEach((ch, i) => {
    box(12 + i * 42, 12, 36, 38);
    text(30 + i * 42, 38, ch, "pipe-letter", "middle");
  });
  text(12, 70, t("pipe.letters"), "pipe-small");
  box(250, 12, 178, 38);
  text(339, 37, t("pipe.cond.value"), "pipe-text", "middle");
  text(250, 70, t("pipe.cond"), "pipe-small");
  arrow(110, 80, 160, 106);
  arrow(339, 80, 290, 106);

  // 2. embeddings
  box(12, 112, 416, 78);
  text(26, 136, t("pipe.emb"), "pipe-head");
  text(26, 157, t("pipe.emb.sizes"), "pipe-text");
  text(26, 177, t("pipe.emb.tasks"), "pipe-small");
  arrow(220, 196, 220, 218);

  // 3. hidden layer: a row of units stands for all 512
  box(12, 224, 416, 62);
  text(26, 248, t("pipe.hidden"), "pipe-head");
  for (let i = 0; i < 17; i++) draw(sk.circle(32 + i * 23, 268, 11, { width: 1.1, rough: 0.6 }));
  text(420, 272, "…", "pipe-text", "end");
  arrow(220, 292, 220, 314);

  // 4. softmax: the four most likely next characters
  box(12, 320, 416, 122);
  text(26, 344, t("pipe.softmax"), "pipe-head");
  const top = rows.slice(0, 4);
  const max = Math.max(...top.map((r) => r.prob));
  top.forEach((r, i) => {
    const y = 356 + i * 21;
    text(40, y + 12, r.char === "." ? t("end") : r.char, "pipe-text", "middle");
    const w = Math.max(2, (r.prob / max) * 250);
    draw(sk.shape("rectangle", [76, y + 2, w, 12], { fill: "#5E544A", gap: 3.2, angle: -50, weight: 1.1, width: 1.1, rough: 0.6, under: false }));
    text(412, y + 12, formatPercent(r.prob), "pipe-small", "end");
  });
}
