// Thüringen: Thuringian Forest, a Wartburg-like castle on a wooded hill, half-timbered houses.
import { base } from "./palette.js?v=202612121417";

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
    ["road", { points: [[440, 0], [446, 70], [486, 128], [530, 166]], width: 18 }],
    ["fir", { at: [232, 226], size: 0.85 }],
    ["fir", { at: [262, 270], size: 0.8 }],
    ["fir", { at: [296, 236], size: 0.75 }],
    ["fir", { at: [600, 60], size: 0.8 }],
    ["fir", { at: [420, 262], size: 0.8 }],
  ],
  buildings: [
    ["castle", { at: [526, 200], w: 110, d: 56, h: 28, keep: { tw: 28, th: 78, roof: "crenel" }, hall: "timber", hill: { pad: 24, height: 52 } }],
    ["halfTimbered", { at: [236, 10], w: 50, d: 40, h: 36, rise: 30 }],
    ["halfTimbered", { at: [318, 10], w: 52, d: 40, h: 38, rise: 32 }],
    ["house", { at: [520, 10], w: 58, d: 36, h: 28, rise: 22, windows: 3 }],
    ["halfTimbered", { at: [334, 206], w: 48, d: 38, h: 34, rise: 28 }],
  ],
  symbol: [],
};
