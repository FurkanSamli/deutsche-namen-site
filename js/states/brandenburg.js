// Brandenburg: pine forest and lakes, a Spreewald canal with a punt.
import { base } from "./palette.js?v=202612121501";

export default {
  id: "brandenburg",
  name: "Brandenburg",
  font: null,
  seed: 1990,
  palette: { ...base, grass: "#A9B97A", fir: "#4E6B43", trunk: "#9A5E3C" },
  card: { flag: ["red", "white"], tint: "fir", stamp: ["punt", { at: [440, 100], length: 96 }] },
  terrain: [
    ["tile"],
    ["river", { points: [[210, 98], [340, 108], [520, 92], [700, 104]], width: 34 }],
    ["pond", { at: [610, 236], w: 110, d: 64 }],
    ["pond", { at: [300, 246], w: 80, d: 48 }],
    ["pine", { at: [236, 170], size: 1.3 }],
    ["pine", { at: [300, 160], size: 1.2 }],
    ["pine", { at: [360, 196], size: 1.4 }],
    ["pine", { at: [240, 280], size: 1.1 }],
    ["pine", { at: [400, 262], size: 1.3 }],
    ["pine", { at: [520, 268], size: 1.25 }],
    ["pine", { at: [540, 180], size: 1.35 }],
    ["pine", { at: [600, 158], size: 1.2 }],
    ["pine", { at: [680, 170], size: 1.3 }],
    ["pine", { at: [684, 284], size: 1.1 }],
    ["pine", { at: [380, 30], size: 1.1 }],
  ],
  buildings: [
    ["house", { at: [244, 10], w: 60, d: 38, h: 26, rise: 30, windows: 2, wall: "#8A6A4A", roof: "#A8895A", roofGap: 2.4, roofAngle: 85 }],
    ["house", { at: [560, 10], w: 58, d: 38, h: 26, rise: 28, windows: 2, door: 1, wall: "#8A6A4A" }],
  ],
  symbol: [
    ["punt", { at: [450, 98], length: 96 }],
  ],
};
