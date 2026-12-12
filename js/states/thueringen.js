// Thüringen: Thuringian Forest, a Wartburg-like castle on a wooded hill, half-timbered houses.
import { base } from "./palette.js?v=202612121233";

export default {
  id: "thueringen",
  name: "Thüringen",
  font: null,
  seed: 1990,
  palette: { ...base, grass: "#9CB370", hills: "#6E8A5C", fir: "#3F5E3E", moundGrass: "#7F9A5E" },
  card: { flag: ["white", "red"], tint: "fir", stamp: ["castle", { at: [500, 190], w: 128, d: 66, h: 30, elev: 0, keep: { tw: 30, th: 92, roof: "crenel" }, hall: "timber" }] },
  terrain: [
    ["hills", { heights: [76, 104, 92, 116, 88], firs: 20 }],
    ["tile"],
    ["mound", { at: [570, 150], w: 240, height: 64, depth: 260 }],
    ["road", { points: [[420, 0], [430, 70], [470, 120]], width: 18 }],
    ["fir", { at: [470, 200], size: 0.85 }],
    ["fir", { at: [690, 180], size: 0.85 }],
    ["fir", { at: [226, 240], size: 0.9 }],
    ["fir", { at: [260, 270], size: 0.8 }],
  ],
  buildings: [
    ["castle", { at: [500, 190], w: 128, d: 66, h: 30, elev: 42, keep: { tw: 30, th: 92, roof: "crenel" }, hall: "timber" }],
    ["halfTimbered", { at: [244, 80], w: 54, d: 46, h: 40, rise: 36 }],
    ["halfTimbered", { at: [312, 20], w: 56, d: 44, h: 42, rise: 38 }],
    ["house", { at: [560, 10], w: 58, d: 38, h: 30, rise: 24, windows: 2 }],
  ],
  symbol: [],
};
