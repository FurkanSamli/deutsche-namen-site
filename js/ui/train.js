// Draws the tabs as a hand-drawn high-speed train: a power car with a nose at each end, wagons between.
import { sketcher } from "../scene/sketch.js?v=202612121233";

const NS = "http://www.w3.org/2000/svg";
const RED = "#B8432F";
const WHITE = "#FBF8F1";

function svgOf(viewBox, cls, stretch) {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("class", cls);
  svg.setAttribute("aria-hidden", "true");
  if (stretch) svg.setAttribute("preserveAspectRatio", "none");
  return svg;
}

function addShape(svg, shape, { stretch } = {}) {
  const add = (d, attrs) => {
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", d);
    for (const [k, v] of Object.entries(attrs)) path.setAttribute(k, v);
    // the body is stretched to the button's width; keep the pen width constant
    if (stretch) path.setAttribute("vector-effect", "non-scaling-stroke");
    svg.append(path);
  };
  if (shape.under) add(shape.under.d, { fill: shape.under.color === "#F3EDE0" ? WHITE : shape.under.color });
  if (shape.wash) add(shape.wash.d, { fill: shape.wash.color, opacity: shape.wash.opacity });
  for (const p of shape.fill) add(p.d, { fill: "none", stroke: p.stroke, "stroke-width": p.width, class: "train-fill" });
  for (const p of shape.outline) add(p.d, { fill: "none", stroke: "currentColor", "stroke-width": p.width, class: "train-line" });
}

// Car body in a 100 × 50 box (stretched); nose: "left", "right" or null.
function body(seed, nose) {
  const sk = sketcher(seed);
  const svg = svgOf("0 0 100 50", "wagon-body", true);
  const left = nose === "left" ? [[3, 46], [3, 37], [8, 20], [24, 4]] : [[3, 46], [3, 4]];
  const right = nose === "right" ? [[76, 4], [92, 20], [97, 37], [97, 46]] : [[97, 4], [97, 46]];
  addShape(svg, sk.polygon([...left, ...right], { width: 1.6 }), { stretch: true });
  // red stripe along the lower body (stops where the nose slopes)
  const x0 = nose === "left" ? 4 : 3;
  const x1 = nose === "right" ? 96 : 97;
  addShape(svg, sk.polygon([[x0, 36], [x1, 36], [x1, 41], [x0, 41]], { fill: RED, gap: 1.2, angle: 0, weight: 1.6, outline: false }), { stretch: true });
  // window band; the nose gets a windscreen instead
  const wx0 = nose === "left" ? 26 : 8;
  const wx1 = nose === "right" ? 74 : 92;
  addShape(svg, sk.line([wx0, 12], [wx1, 12], { width: 1, rough: 0.4 }), { stretch: true });
  if (nose === "left") addShape(svg, sk.polygon([[9, 18], [20, 8], [20, 18]], { width: 1.2, fill: "#5E544A", gap: 1.6 }), { stretch: true });
  if (nose === "right") addShape(svg, sk.polygon([[80, 8], [91, 18], [80, 18]], { width: 1.2, fill: "#5E544A", gap: 1.6 }), { stretch: true });
  return svg;
}

// A bogie with two wheels, drawn at a fixed size so the wheels stay round.
function bogie(seed) {
  const sk = sketcher(seed);
  const svg = svgOf("0 0 30 12", "wagon-bogie");
  addShape(svg, sk.circle(8, 6, 9.5, { width: 1.4 }));
  addShape(svg, sk.circle(22, 6, 9.5, { width: 1.4 }));
  return svg;
}

// Pantograph on the roof: raised on the active car (CSS shows it only there).
function pantograph(seed) {
  const sk = sketcher(seed);
  const svg = svgOf("0 0 30 16", "wagon-panto");
  addShape(svg, sk.lines([[6, 15], [15, 3], [24, 15]], { width: 1.4 }));
  addShape(svg, sk.line([9, 2], [21, 2], { width: 1.6 }));
  return svg;
}

export function drawTrain(tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  tabs.forEach((tab, i) => {
    const nose = i === 0 ? "left" : i === tabs.length - 1 ? "right" : null;
    tab.classList.add("wagon");
    if (nose) tab.classList.add(`wagon-nose-${nose}`);
    const front = bogie(60 + i * 3);
    const back = bogie(61 + i * 3);
    front.classList.add("bogie-a");
    back.classList.add("bogie-b");
    tab.prepend(pantograph(80 + i), body(50 + i, nose), front, back);
  });
}
