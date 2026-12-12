// Bremen: the Town Musicians, gabled brick houses, the Weser.
import { base } from "./palette.js?v=202612121501";

export default {
  id: "bremen",
  name: "Bremen",
  font: "IM Fell English",
  seed: 1990,
  palette: { ...base, grass: "#A3B879", roof: "#4E6B5E" },
  card: { flag: ["red", "white", "red", "white", "red", "white"], tint: "brick", stamp: ["musicians", { at: [440, 40], size: 1.75 }] },
  terrain: [
    ["tile"],
    ["river", { points: [[210, 244], [400, 260], [700, 246]], width: 44 }],
    ["square", { at: [350, 8], w: 170, d: 110 }],
    ["tree", { at: [236, 40], size: 0.8 }],
    ["bush", { at: [672, 30], size: 0.9 }],
  ],
  buildings: [
    ["brickRow", { at: [236, 132], d: 44, gables: [
      { w: 50, h: 50, rise: 40, steps: 4, rows: 2, door: 1 },
      { w: 50, h: 56, rise: 42, steps: 4, rows: 2 },
    ] }],
    ["brickRow", { at: [544, 132], d: 46, gables: [
      { w: 56, h: 54, rise: 40, steps: 4, rows: 2, door: 1 },
      { w: 52, h: 48, rise: 38, steps: 3, rows: 2 },
    ] }],
  ],
  symbol: [
    ["musicians", { at: [446, 56], size: 1.4 }],
  ],
};
