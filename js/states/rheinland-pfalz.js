// Rheinland-Pfalz: vineyards above the Rhine, a castle with a path to its gate, a wine tavern sign with grapes.
import { base } from "./palette.js?v=202612121417";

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
    ["vineyard", { x0: 222, x1: 470, z0: 168, z1: 292, rows: 8 }],
    ["river", { points: [[210, 96], [330, 104], [480, 98], [700, 84]], width: 44 }],
    ["road", { points: [[700, 150], [650, 158], [604, 194]], width: 16 }],
    ["tree", { at: [440, 22], size: 0.8 }],
    ["bush", { at: [500, 30], size: 0.8 }],
  ],
  buildings: [
    ["castle", { at: [548, 196], w: 104, d: 56, h: 28, keep: { tw: 26, th: 80, roof: "pointed" } }],
    ["house", { at: [236, 8], w: 52, d: 36, h: 28, rise: 24, windows: 2, roof: "#5B6168" }],
    ["house", { at: [318, 8], w: 50, d: 34, h: 26, rise: 22, windows: 2, door: 1, roof: "#5B6168" }],
    ["house", { at: [540, 8], w: 60, d: 36, h: 30, rise: 24, windows: 3, roof: "#5B6168" }],
  ],
  symbol: [
    ["grapes", { at: [480, 146], size: 1 }],
  ],
};
