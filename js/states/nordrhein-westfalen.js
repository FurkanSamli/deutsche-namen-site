// Nordrhein-Westfalen: the Rhine, a colliery headframe, brick halls and row houses.
import { base } from "./palette.js?v=202612121236";

export default {
  id: "nordrhein-westfalen",
  name: "Nordrhein-Westfalen",
  font: "Big Shoulders Display",
  seed: 1946,
  palette: { ...base, grass: "#A0B676", roof: "#6A4A3E" },
  card: { flag: ["green", "white", "red"], tint: "steel", stamp: ["headframe", { at: [470, 140], height: 160 }] },
  terrain: [
    ["tile"],
    ["river", { points: [[205, 240], [350, 258], [520, 236], [705, 250]], width: 48 }],
    ["road", { points: [[300, 0], [306, 80], [330, 200]], width: 18 }],
    ["tree", { at: [234, 190], size: 0.8 }],
    ["tree", { at: [680, 60], size: 0.8 }],
    ["tree", { at: [650, 180], size: 0.75 }],
  ],
  buildings: [
    ["house", { at: [222, 86], w: 64, d: 38, h: 30, rise: 20, windows: 3, wall: "#B5624A", floors: 2 }],
    ["house", { at: [222, 20], w: 64, d: 38, h: 30, rise: 20, windows: 3, wall: "#B5624A", floors: 2 }],
    ["brickGable", { at: [540, 110], w: 74, d: 56, h: 50, rise: 30, steps: 3, rows: 2 }],
    ["brickGable", { at: [372, 30], w: 54, d: 40, h: 36, rise: 26, steps: 3, rows: 1 }],
  ],
  symbol: [
    ["headframe", { at: [470, 140], height: 160 }],
  ],
};
