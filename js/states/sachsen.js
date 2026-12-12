// Sachsen: Elbe sandstone towers above the river, a nutcracker.
import { base } from "./palette.js?v=202612121233";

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
    ["river", { points: [[205, 218], [360, 236], [540, 220], [705, 236]], width: 50 }],
    ["fir", { at: [690, 150], size: 0.8 }],
    ["fir", { at: [300, 280], size: 0.8 }],
    ["fir", { at: [600, 285], size: 0.85 }],
    ["tree", { at: [236, 160], size: 0.8 }],
  ],
  buildings: [
    ["house", { at: [250, 60], w: 62, d: 42, h: 36, rise: 26, windows: 3, floors: 2 }],
    ["house", { at: [520, 110], w: 70, d: 44, h: 38, rise: 26, windows: 3, floors: 2, wall: "#E6CFC0" }],
    ["house", { at: [580, 20], w: 58, d: 40, h: 34, rise: 24, windows: 2 }],
  ],
  symbol: [
    ["nutcracker", { at: [420, 52], size: 1.15 }],
  ],
};
