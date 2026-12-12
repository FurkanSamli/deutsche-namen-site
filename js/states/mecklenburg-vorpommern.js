// Mecklenburg-Vorpommern: chalk cliffs over the Baltic, brick gothic gables and church.
import { base } from "./palette.js?v=202612121233";

export default {
  id: "mecklenburg-vorpommern",
  name: "Mecklenburg-Vorpommern",
  font: null,
  seed: 1990,
  palette: { ...base, grass: "#A0B879", wall: "#C46F55", wallShade: "#9C5641", roof: "#8E4A38", spire: "#4E6B5E" },
  card: { flag: ["blue", "white", "yellow", "white", "red"], tint: "brick", stamp: ["church", { at: [480, 130], w: 100, d: 46, h: 44, tw: 34, th: 110, spire: 62 }] },
  terrain: [
    ["cliffs", { height: 78, from: 0.32 }],
    ["tile"],
    ["sea", { z0: 222, waves: 6 }],
    ["tree", { at: [680, 150], size: 0.8 }],
    ["tree", { at: [232, 180], size: 0.75 }],
  ],
  buildings: [
    ["brickGable", { at: [236, 50], w: 50, d: 44, h: 46, rise: 38, steps: 4, rows: 2 }],
    ["brickGable", { at: [288, 50], w: 50, d: 44, h: 52, rise: 40, steps: 4, rows: 2 }],
    ["brickGable", { at: [340, 50], w: 50, d: 44, h: 44, rise: 36, steps: 3, rows: 2 }],
    ["church", { at: [480, 130], w: 100, d: 46, h: 44, tw: 34, th: 110, spire: 62 }],
  ],
  symbol: [
    ["pennant", { at: [664, 28], colors: ["#3D6FB3", "#FBF8F1", "#E8C547", "#FBF8F1", "#B8432F"], size: 0.95 }],
  ],
};
