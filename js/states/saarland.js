// Saarland: the Saar loop around a wooded hill, a mine headframe.
import { base } from "./palette.js?v=202612122158";

export default {
  id: "saarland",
  name: "Saarland",
  font: "Big Shoulders Display",
  seed: 1957,
  palette: { ...base, grass: "#98B36F", hills: "#8FA972", roof: "#5B6168" },
  card: { flag: ["black", "red", "gold"], tint: "slate", stamp: ["headframe", { at: [612, 150], height: 128, color: "#5E6B78" }] },
  terrain: [
    ["hills", { heights: [58, 78, 62, 84, 66], firs: 10 }],
    ["tile"],
    ["river", { points: [[262, 0], [268, 100], [310, 196], [380, 232], [450, 204], [480, 110], [478, 0]], width: 28 }],
    ["fir", { at: [330, 120], size: 0.85 }],
    ["fir", { at: [372, 156], size: 0.95 }],
    ["fir", { at: [414, 128], size: 0.85 }],
    ["fir", { at: [370, 92], size: 0.8 }],
    ["tree", { at: [380, 34], size: 0.75 }],
    ["tree", { at: [228, 40], size: 0.7 }],
    ["fir", { at: [236, 262], size: 0.8 }],
    ["fir", { at: [668, 272], size: 0.75 }],
  ],
  buildings: [
    ["house", { at: [526, 8], w: 56, d: 38, h: 30, rise: 22, windows: 3, wall: "#B5624A" }],
    ["house", { at: [630, 10], w: 56, d: 34, h: 28, rise: 22, windows: 2, door: 1 }],
  ],
  symbol: [
    ["headframe", { at: [598, 172], height: 128, color: "#5E6B78" }],
  ],
};
