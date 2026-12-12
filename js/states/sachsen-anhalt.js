// Sachsen-Anhalt: the Harz with the Brocken and its mast, a twin-towered cathedral, half-timbered houses.
import { base } from "./palette.js?v=202612121621";

export default {
  id: "sachsen-anhalt",
  name: "Sachsen-Anhalt",
  font: null,
  seed: 1990,
  palette: { ...base, grass: "#A0B676", hills: "#7E9466", fir: "#456445", wall: "#E9DFCB" },
  card: { flag: ["yellow", "black"], tint: "hills", stamp: ["cathedral", { at: [420, 150], w: 104, d: 48, h: 50, tw: 26, th: 122, spire: 62 }] },
  terrain: [
    ["hills", { heights: [52, 70, 90, 112, 76], firs: 14, mast: 3 }],
    ["tile"],
    ["road", { points: [[350, 0], [362, 80], [410, 130], [440, 154]], width: 18 }],
    ["fir", { at: [670, 250], size: 0.9 }],
    ["fir", { at: [684, 196], size: 0.8 }],
    ["tree", { at: [690, 110], size: 0.8 }],

  ],
  buildings: [
    ["halfTimbered", { at: [236, 10], w: 52, d: 44, h: 40, rise: 34 }],
    ["halfTimbered", { at: [250, 216], w: 50, d: 40, h: 38, rise: 32 }],
    ["cathedral", { at: [420, 166], w: 100, d: 48, h: 50, tw: 26, th: 118, spire: 58 }],
    ["house", { at: [556, 8], w: 64, d: 40, h: 34, rise: 24, windows: 3, floors: 2, door: 1 }],
  ],
  symbol: [],
};
