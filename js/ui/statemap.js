// State picker: a hand-drawn tile map of Germany (one square per state) as a native radio group.
import { sketcher } from "../scene/sketch.js";

// [column, row, abbreviation] on a 5 × 5 grid; rough geography, every state the same size.
const TILES = {
  "Schleswig-Holstein": [2, 0, "SH"], "Mecklenburg-Vorpommern": [3, 0, "MV"],
  Bremen: [1, 1, "HB"], Hamburg: [2, 1, "HH"], Brandenburg: [3, 1, "BB"], Berlin: [4, 1, "BE"],
  "Nordrhein-Westfalen": [0, 2, "NW"], Niedersachsen: [1, 2, "NI"], "Sachsen-Anhalt": [2, 2, "ST"], Sachsen: [3, 2, "SN"],
  "Rheinland-Pfalz": [0, 3, "RP"], Hessen: [1, 3, "HE"], "Thüringen": [2, 3, "TH"],
  Saarland: [0, 4, "SL"], "Baden-Württemberg": [1, 4, "BW"], Bayern: [2, 4, "BY"],
};
const NS = "http://www.w3.org/2000/svg";
let seed = 40;

// A sketchy box (outline and a hachure fill that CSS shows for the checked square) in a 100 × 100 box.
function box(width = 100, height = 100) {
  const sk = sketcher(seed++);
  const pts = [[4, 4], [width - 4, 5], [width - 5, height - 4], [5, height - 5]];
  const shape = sk.polygon(pts, { fill: "#2B2620", gap: 7, weight: 1.6, angle: -41 });
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  const add = (p, cls) => {
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", p.d);
    path.setAttribute("class", cls);
    path.setAttribute("vector-effect", "non-scaling-stroke");
    svg.append(path);
  };
  if (shape.under) add(shape.under, "tile-paper");
  shape.fill.forEach((p) => add(p, "tile-fill"));
  shape.outline.forEach((p) => add(p, "tile-line"));
  return svg;
}

function option(name, value, text, label) {
  const el = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = name;
  input.value = value;
  if (label) input.setAttribute("aria-label", label);
  const span = document.createElement("span");
  span.textContent = text;
  el.append(input, span);
  return { el, input, span };
}

// Replaces container (an empty element) with the map; every state is selectable until restrict() is
// called with the states the model knows (the others stay drawn, but disabled).
export function createStateMap(container, { name, legendKey = "state", randomKey = "state.random" }) {
  const fieldset = document.createElement("fieldset");
  fieldset.className = "statemap";
  const legend = document.createElement("legend");
  legend.dataset.i18n = legendKey;
  fieldset.append(legend);
  const grid = document.createElement("div");
  grid.className = "statemap-grid";

  // DOM order = reading order of the map, which is the order of the arrow keys.
  const ordered = Object.entries(TILES).sort(([, a], [, b]) => a[1] - b[1] || a[0] - b[0]);
  for (const [state, [col, row, abbr]] of ordered) {
    const { el, input } = option(name, state, abbr, state);
    el.className = "tile";
    el.title = state;
    el.style.gridArea = `${row + 1} / ${col + 1}`;
    el.prepend(box());
    grid.append(el);
  }
  // "Ganz Deutschland" fills the empty corner in the south-east.
  const random = option(name, "random", "");
  random.span.dataset.i18n = randomKey;
  random.el.className = "tile tile-random";
  random.el.style.gridArea = "4 / 4 / 6 / 6";
  random.input.checked = true;
  random.el.prepend(box(200, 100));
  grid.append(random.el);
  fieldset.append(grid);

  const chosen = document.createElement("p");
  chosen.className = "statemap-chosen";
  chosen.setAttribute("aria-hidden", "true"); // the radio itself is announced
  const update = () => {
    const value = fieldset.querySelector("input:checked")?.value;
    chosen.textContent = value === "random" ? "" : value;
  };
  fieldset.addEventListener("change", update);
  fieldset.append(chosen);
  container.replaceWith(fieldset);
  update();

  function restrict(states) {
    for (const input of grid.querySelectorAll("input")) {
      const off = input.value !== "random" && !states.includes(input.value);
      input.disabled = off;
      input.closest("label").classList.toggle("is-off", off);
    }
  }
  return { fieldset, restrict };
}
