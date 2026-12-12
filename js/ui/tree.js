// The Stammbaum result: grandparents, parent and the child's index card, joined by hand-drawn lines.
import { sketcher } from "../scene/sketch.js";

const NS = "http://www.w3.org/2000/svg";
let seed = 300;

// Connector lines in a 100 × 24 box stretched to the tree's width (non-scaling strokes keep the pen width).
function link(segments) {
  const sk = sketcher(seed++);
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "tree-link");
  svg.setAttribute("viewBox", "0 0 100 24");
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

export function renderTree(container, { persons, card }) {
  const [grandma, grandpa, parent, child] = persons;
  const elders = el("div", "tree-elders");
  elders.append(person(grandma), person(grandpa));
  const childBox = el("div", "person tree-child");
  const dl = el("dl", "result-card");
  for (const [key, value] of card) dl.append(el("dt", "", key), el("dd", "", value));
  childBox.append(el("span", "person-role", child.role), el("span", "person-name", child.name), dl);
  container.replaceChildren(
    elders,
    link([[[25, 0], [25, 12]], [[75, 0], [75, 12]], [[25, 12], [75, 12]], [[50, 12], [50, 24]]]),
    person(parent, "tree-parent"),
    link([[[50, 0], [50, 24]]]),
    childBox,
  );
}
