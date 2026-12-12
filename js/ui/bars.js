// Probability bars for "Woher?", hatched with Rough.js like the scenes.
// One series, so one hue and no legend; bar length is proportional to the probability from a common zero
// (scaled to the largest bar so small states stay visible), and every value is also written as text.
import { sketcher } from "../scene/sketch.js?v=202612121417";
import { draw } from "../scene/pen.js?v=202612121417";
import { formatPercent, formatRatio } from "../names.js?v=202612121417";
import { t } from "../i18n.js?v=202612121417";

const NS = "http://www.w3.org/2000/svg";
const BAR_W = 200;
const BAR_H = 12;

export function renderBars(container, { title, rows }, highlight = null) {
  const sk = sketcher(7);
  const max = Math.max(...rows.map((r) => r.prob));
  const steps = [];
  const heading = document.createElement("p");
  heading.className = "bars-title";
  heading.textContent = title;
  const list = document.createElement("ol");
  list.className = "bars";
  rows.forEach((row, i) => {
    const li = document.createElement("li");
    if (row.label === highlight) li.className = "is-typical";
    const label = document.createElement("span");
    label.className = "bar-label";
    label.textContent = row.label;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${BAR_W} ${BAR_H}`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("bar");
    const w = Math.max(1.5, (row.prob / max) * (BAR_W - 2));
    const shape = sk.shape("rectangle", [1, 1.5, w, BAR_H - 3],
      { fill: "#5E544A", gap: 3.2, angle: -50, weight: 1.1, width: 1.1, rough: 0.6, under: false });
    // Draw the bars one after another, like the pen in the scene.
    for (const p of [...shape.outline, ...shape.fill]) {
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", p.d);
      path.setAttribute("stroke", p.stroke);
      path.setAttribute("stroke-width", p.width);
      path.setAttribute("fill", "none");
      path.setAttribute("pathLength", "1");
      path.setAttribute("vector-effect", "non-scaling-stroke");
      svg.appendChild(path);
      steps.push({ el: path, kind: "stroke", at: 80 + i * 45, dur: 260 });
    }
    const value = document.createElement("span");
    value.className = "bar-value";
    value.textContent = formatPercent(row.prob) + (row.ratio === undefined ? "" : ` · ${formatRatio(row.ratio)}`);
    li.title = row.ratio === undefined ? `${row.label}: ${formatPercent(row.prob)}`
      : `${row.label}: ${formatPercent(row.prob)}, ${formatRatio(row.ratio)} ${t("timesTypical")}`;
    li.append(label, svg, value);
    list.appendChild(li);
  });
  container.replaceChildren(heading, list);
  draw(steps);
}
