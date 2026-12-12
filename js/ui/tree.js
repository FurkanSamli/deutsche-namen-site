// The Stammbaum result: grandparents, parent and the child's person card, joined by hand-drawn lines;
// left to right on wide screens (so the card fits on the first screen), top to bottom on phones.
import { sketcher } from "../scene/sketch.js?v=202612121501";
import { renderCard } from "./card.js?v=202612121501";

const NS = "http://www.w3.org/2000/svg";
let seed = 300;

// Connector lines stretched to their slot (non-scaling strokes keep the pen width).
// "v": a 100 × 24 box between rows; "h": a 24 × 100 box between columns.
function link(dir, segments) {
  const sk = sketcher(seed++);
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", `tree-link tree-link-${dir}`);
  svg.setAttribute("viewBox", dir === "v" ? "0 0 100 24" : "0 0 24 100");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  for (const [a, b] of segments) {
    for (const p of sk.line(a, b, { rough: 0.6, width: 1.5 }).outline) {
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", p.d);
      path.setAttribute("vector-effect", "non-scaling-stroke");
      svg.append(path);
    }
  }
  return svg;
}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function person({ role, name, year }, cls = "") {
  const box = el("div", `person ${cls}`);
  box.append(el("span", "person-role", role), el("span", "person-name", name), el("span", "person-year", `*${year}`));
  return box;
}

export function renderTree(container, { persons, card }, scene) {
  const [grandma, grandpa, parent, child] = persons;
  const elders = el("div", "tree-elders");
  elders.append(person(grandma), person(grandpa));
  container.replaceChildren(
    elders,
    link("h", [[[0, 25], [12, 25]], [[0, 75], [12, 75]], [[12, 25], [12, 75]], [[12, 50], [24, 50]]]),
    link("v", [[[25, 0], [25, 12]], [[75, 0], [75, 12]], [[25, 12], [75, 12]], [[50, 12], [50, 24]]]),
    person(parent, "tree-parent"),
    link("h", [[[0, 50], [24, 50]]]),
    link("v", [[[50, 0], [50, 24]]]),
    renderCard({ role: child.role, name: child.name, fields: card, scene }),
  );
}
