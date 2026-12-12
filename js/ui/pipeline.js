// Hand-drawn diagram of one prediction: last 5 characters + conditions -> embeddings -> 512 tanh units
// -> softmax over the next character. The softmax bars are real model values, passed in by the caller
// as [{state, rows}].
import { sketcher } from "../scene/sketch.js?v=202612121506";
import { formatPercent } from "../names.js?v=202612121506";
import { t } from "../i18n.js?v=202612121506";

const NS = "http://www.w3.org/2000/svg";
const W = 440;
const H = 470;
// Same five letters, two states: Bayern continues the name, Mecklenburg-Vorpommern ends it.
export const EXAMPLE = { task: "villages", states: ["Bayern", "Mecklenburg-Vorpommern"], prefix: "feldin" };

function node(name, attrs = {}, text) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text !== undefined) el.textContent = text;
  return el;
}

export function renderPipeline(svg, cases) {
  const sk = sketcher(91);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.replaceChildren();
  const draw = (shape, cls = "") => {
    if (shape.under) svg.append(node("path", { d: shape.under.d, class: "pipe-paper" }));
    for (const p of shape.fill) svg.append(node("path", { d: p.d, class: `pipe-fill ${cls}` }));
    for (const p of shape.outline) svg.append(node("path", { d: p.d, class: `pipe-line ${cls}` }));
  };
  const box = (x, y, w, h, style = {}, cls = "") => draw(sk.polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { width: 1.5, ...style }), cls);
  const text = (x, y, value, cls = "", anchor = "start") => svg.append(node("text", { x, y, class: cls, "text-anchor": anchor }, value));
  const arrow = (x1, y1, x2, y2) => {
    draw(sk.line([x1, y1], [x2, y2], { width: 1.4, rough: 0.5 }));
    const a = Math.atan2(y2 - y1, x2 - x1);
    const head = (s) => [x2 - 8 * Math.cos(a + s), y2 - 8 * Math.sin(a + s)];
    draw(sk.lines([head(0.45), [x2, y2], head(-0.45)], { width: 1.4, rough: 0.4 }));
  };

  // 1. inputs: the greyed first letter is outside the window, so the model never sees it
  const prefix = EXAMPLE.prefix;
  const last = prefix.slice(-5);
  const seen = prefix.length - last.length;
  box(12, 12, 34, 38, { width: 1.2 }, "pipe-ghost");
  text(29, 38, prefix.slice(0, seen).toUpperCase().slice(-1), "pipe-letter pipe-ghost", "middle");
  [...last].forEach((ch, i) => {
    box(54 + i * 40, 12, 34, 38);
    text(71 + i * 40, 38, ch, "pipe-letter", "middle");
  });
  const word = prefix[0].toUpperCase() + prefix.slice(1);
  text(12, 76, t("pipe.letters").replace("{word}", word), "pipe-small");
  box(262, 12, 166, 46);
  EXAMPLE.states.forEach((state, i) => text(345, 31 + i * 19, state, "pipe-cond", "middle"));
  text(262, 76, t("pipe.cond"), "pipe-small");
  arrow(150, 86, 190, 112);
  arrow(345, 86, 300, 112);

  // 2. embeddings
  box(12, 118, 416, 78);
  text(26, 142, t("pipe.emb"), "pipe-head");
  text(26, 163, t("pipe.emb.sizes"), "pipe-text");
  text(26, 183, t("pipe.emb.tasks"), "pipe-small");
  arrow(220, 202, 220, 224);

  // 3. hidden layer: a row of units stands for all 512
  box(12, 230, 416, 62);
  text(26, 254, t("pipe.hidden"), "pipe-head");
  for (let i = 0; i < 17; i++) draw(sk.circle(32 + i * 23, 274, 11, { width: 1.1, rough: 0.6 }));
  text(420, 278, "…", "pipe-text", "end");
  arrow(220, 298, 220, 320);

  // 4. softmax, one column per state: the three most likely next characters.
  // One shared scale, so a bar means the same in both columns.
  box(12, 326, 416, 134);
  text(26, 350, t("pipe.softmax"), "pipe-head");
  draw(sk.line([220, 362], [220, 450], { width: 1, rough: 0.5 }));
  const max = Math.max(...cases.flatMap((c) => c.rows.slice(0, 3).map((r) => r.prob)));
  cases.forEach(({ state, rows }, c) => {
    const x = 12 + c * 208;
    text(x + 14, 376, state, "pipe-cond");
    rows.slice(0, 3).forEach((r, i) => {
      const y = 386 + i * 21;
      text(x + 30, y + 12, r.char === "." ? t("end") : r.char, "pipe-text", "middle");
      const w = Math.max(2, (r.prob / max) * 100);
      draw(sk.shape("rectangle", [x + 56, y + 2, w, 12], { fill: "#5E544A", gap: 3.2, angle: -50, weight: 1.1, width: 1.1, rough: 0.6, under: false }));
      text(x + 200, y + 12, formatPercent(r.prob, 1), "pipe-small", "end");
    });
  });
}
