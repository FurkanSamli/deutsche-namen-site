// Rheinland-Pfalz: vineyards above the Rhine, a castle on a hill, a wine tavern sign with grapes.
import { base } from "./palette.js?v=202612121236";

export default {
  id: "rheinland-pfalz",
  name: "Rheinland-Pfalz",
  font: "IM Fell English",
  seed: 1947,
  palette: { ...base, grass: "#A3B872", hills: "#A9B97F", roof: "#5B6168", moundGrass: "#7F9A5E" },
  card: { flag: ["black", "red", "gold"], tint: "grape", stamp: ["grapes", { at: [410, 14], size: 1.1 }] },
  terrain: [
    ["hills", { heights: [90, 120, 100, 128, 96] }],
    ["tile"],
    ["vineyard", { x0: 222, x1: 450, z0: 175, z1: 292, rows: 8 }],
    ["mound", { at: [600, 150], w: 230, height: 62, depth: 260 }],
    ["river", { points: [[205, 70], [330, 86], [480, 78], [705, 58]], width: 46 }],
    ["tree", { at: [470, 230], size: 0.7 }],
    ["tree", { at: [690, 140], size: 0.75 }],
  ],
  buildings: [
    ["castle", { at: [530, 190], w: 116, d: 64, h: 30, elev: 40, keep: { tw: 28, th: 86, roof: "pointed" } }],
    ["house", { at: [262, 16], w: 52, d: 36, h: 28, rise: 26, windows: 2, roof: "#5B6168" }],
    ["house", { at: [520, 10], w: 60, d: 36, h: 30, rise: 26, windows: 3, roof: "#5B6168" }],
  ],
  symbol: [
    ["grapes", { at: [410, 14], size: 1.1 }],
  ],
};
