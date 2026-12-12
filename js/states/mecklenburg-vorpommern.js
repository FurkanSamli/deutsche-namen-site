// Mecklenburg-Vorpommern: chalk cliffs over the Baltic, brick gothic gables and church.
import { base } from "./palette.js?v=202612121506";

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
    ["road", { points: [[210, 104], [330, 108], [420, 104], [470, 112]], width: 18 }],
    ["tree", { at: [684, 40], size: 0.8 }],
    ["tree", { at: [240, 170], size: 0.75 }],
  ],
  buildings: [
    ["brickRow", { at: [232, 10], d: 44, gables: [
      { w: 50, h: 46, rise: 38, steps: 4, rows: 2, door: 1 },
      { w: 50, h: 52, rise: 40, steps: 4, rows: 2 },
      { w: 50, h: 44, rise: 36, steps: 3, rows: 2, door: 1 },
    ] }],
    ["church", { at: [480, 126], w: 100, d: 46, h: 44, tw: 34, th: 110, spire: 62 }],
  ],
  symbol: [
    ["pennant", { at: [430, 30], colors: ["#3D6FB3", "#FBF8F1", "#E8C547", "#FBF8F1", "#B8432F"], size: 0.95 }],
  ],
};
