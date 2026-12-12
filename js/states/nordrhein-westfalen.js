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
    ["river", { points: [[210, 250], [350, 266], [520, 244], [700, 258]], width: 44 }],
    ["road", { points: [[420, 0], [428, 70], [500, 118], [552, 138]], width: 18 }],
    ["tree", { at: [680, 50], size: 0.8 }],
    ["tree", { at: [404, 196], size: 0.75 }],
  ],
  buildings: [
    ["house", { at: [222, 8], w: 60, d: 36, h: 32, rise: 18, windows: 3, wall: "#B5624A", floors: 2 }],
    ["house", { at: [306, 8], w: 60, d: 36, h: 32, rise: 18, windows: 3, wall: "#B5624A", floors: 2, door: 2 }],
    ["house", { at: [318, 140], w: 58, d: 36, h: 32, rise: 18, windows: 3, wall: "#B5624A", floors: 2 }],
    ["house", { at: [228, 140], w: 62, d: 36, h: 32, rise: 18, windows: 3, wall: "#B5624A", floors: 2, door: 1 }],
    ["brickGable", { at: [560, 134], w: 74, d: 54, h: 50, rise: 30, steps: 3, rows: 2, door: 1 }],
  ],
  symbol: [
    ["headframe", { at: [462, 150], height: 160 }],
  ],
};
