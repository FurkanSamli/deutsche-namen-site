// Sachsen: Elbe sandstone towers above the river, a nutcracker.
import { base } from "./palette.js?v=202612121501";

export default {
  id: "sachsen",
  name: "Sachsen",
  font: null,
  seed: 1990,
  palette: { ...base, grass: "#A2B877", wall: "#EAD9A8", wallShade: "#C9B47E", sandstoneShade: "#B89A6A" },
  card: { flag: ["white", "green"], tint: "sandstone", stamp: ["nutcracker", { at: [420, 52], size: 1.15 }] },
  terrain: [
    ["rocks", { columns: [[0.05, 104, 58], [0.15, 142, 62], [0.26, 118, 54], [0.58, 128, 60], [0.7, 156, 66], [0.82, 132, 58], [0.93, 98, 50]] }],
    ["tile"],
    ["river", { points: [[210, 218], [360, 236], [540, 220], [700, 236]], width: 50 }],
    ["fir", { at: [682, 80], size: 0.8 }],
    ["fir", { at: [232, 284], size: 0.8 }],
    ["fir", { at: [600, 286], size: 0.85 }],
    ["tree", { at: [234, 158], size: 0.75 }],
  ],
  buildings: [
    ["house", { at: [244, 8], w: 62, d: 40, h: 36, rise: 26, windows: 3, floors: 2 }],
    ["house", { at: [548, 8], w: 70, d: 42, h: 38, rise: 26, windows: 3, floors: 2, door: 1, wall: "#E6CFC0" }],
    ["house", { at: [300, 150], w: 56, d: 34, h: 30, rise: 22, windows: 2 }],
  ],
  symbol: [
    ["nutcracker", { at: [454, 54], size: 1.15 }],
  ],
};
