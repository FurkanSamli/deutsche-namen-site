// Saarland: the Saar loop around a wooded hill, a mine headframe.
import { base } from "./palette.js?v=202612121233";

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
    ["river", { points: [[250, 0], [262, 110], [320, 210], [420, 245], [500, 190], [500, 100], [480, 0]], width: 30 }],
    ["fir", { at: [360, 150], size: 0.9 }],
    ["fir", { at: [400, 175], size: 1 }],
    ["fir", { at: [420, 130], size: 0.85 }],
    ["fir", { at: [380, 110], size: 0.8 }],
    ["fir", { at: [440, 190], size: 0.75 }],
    ["tree", { at: [400, 60], size: 0.8 }],
    ["tree", { at: [226, 200], size: 0.8 }],
  ],
  buildings: [
    ["house", { at: [560, 70], w: 70, d: 44, h: 34, rise: 22, windows: 3, wall: "#B5624A", roof: "#5B6168", door: true }],
    ["house", { at: [570, 0], w: 56, d: 34, h: 28, rise: 24, windows: 2, roof: "#5B6168" }],
    ["house", { at: [228, 30], w: 46, d: 36, h: 26, rise: 22, windows: 2, roof: "#5B6168" }],
  ],
  symbol: [
    ["headframe", { at: [612, 150], height: 128, color: "#5E6B78" }],
  ],
};
