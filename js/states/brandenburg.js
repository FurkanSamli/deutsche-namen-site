// Brandenburg: pine forest and lakes, a Spreewald canal with a punt.
import { base } from "./palette.js?v=202612121236";

export default {
  id: "brandenburg",
  name: "Brandenburg",
  font: null,
  seed: 1990,
  palette: { ...base, grass: "#A9B97A", fir: "#4E6B43", trunk: "#9A5E3C" },
  card: { flag: ["red", "white"], tint: "fir", stamp: ["punt", { at: [440, 100], length: 96 }] },
  terrain: [
    ["tile"],
    ["river", { points: [[205, 96], [340, 106], [520, 90], [705, 104]], width: 34 }],
    ["pond", { at: [600, 228], w: 120, d: 70 }],
    ["pond", { at: [290, 236], w: 84, d: 52 }],
    ["pine", { at: [236, 170], size: 1.4 }],
    ["pine", { at: [370, 200], size: 1.54 }],
    ["pine", { at: [410, 262], size: 1.33 }],
    ["pine", { at: [470, 190], size: 1.4 }],
    ["pine", { at: [520, 265], size: 1.26 }],
    ["pine", { at: [680, 170], size: 1.4 }],
    ["pine", { at: [690, 270], size: 1.26 }],
    ["pine", { at: [240, 280], size: 1.19 }],
    ["pine", { at: [670, 30], size: 1.26 }],
    ["pine", { at: [320, 160], size: 1.3 }],
    ["pine", { at: [600, 165], size: 1.35 }],
    ["pine", { at: [560, 290], size: 1.2 }],
  ],
  buildings: [
    ["house", { at: [250, 12], w: 60, d: 38, h: 26, rise: 30, windows: 2, wall: "#8A6A4A", roof: "#A8895A", roofGap: 2.4, roofAngle: 85 }],
    ["house", { at: [540, 136], w: 58, d: 38, h: 26, rise: 28, windows: 2, wall: "#8A6A4A" }],
  ],
  symbol: [
    ["punt", { at: [440, 100], length: 96 }],
  ],
};
