// Bremen: the Town Musicians, gabled brick houses, the Weser.
import { base } from "./palette.js?v=202612121233";

export default {
  id: "bremen",
  name: "Bremen",
  font: "IM Fell English",
  seed: 1990,
  palette: { ...base, grass: "#A3B879", roof: "#4E6B5E" },
  card: { flag: ["red", "white", "red", "white", "red", "white"], tint: "brick", stamp: ["musicians", { at: [440, 40], size: 1.75 }] },
  terrain: [
    ["tile"],
    ["river", { points: [[205, 236], [400, 254], [705, 238]], width: 46 }],
    ["road", { points: [[380, 0], [372, 70], [400, 150]], width: 24 }],
    ["tree", { at: [236, 40], size: 0.8 }],
    ["tree", { at: [680, 60], size: 0.8 }],
  ],
  buildings: [
    ["brickGable", { at: [240, 110], w: 50, d: 44, h: 50, rise: 40, steps: 4, rows: 2 }],
    ["brickGable", { at: [292, 110], w: 50, d: 44, h: 56, rise: 42, steps: 4, rows: 2 }],
    ["brickGable", { at: [520, 120], w: 56, d: 46, h: 54, rise: 40, steps: 4, rows: 2 }],
    ["brickGable", { at: [578, 120], w: 52, d: 46, h: 48, rise: 38, steps: 3, rows: 2 }],
  ],
  symbol: [
    ["musicians", { at: [440, 40], size: 1.75 }],
  ],
};
