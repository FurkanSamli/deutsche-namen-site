// Sachsen-Anhalt: the Harz with the Brocken and its mast, a twin-towered cathedral, half-timbered houses.
import { base } from "./palette.js?v=202612121236";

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
    ["road", { points: [[330, 0], [340, 80], [400, 130]], width: 18 }],
    ["fir", { at: [230, 250], size: 0.9 }],
    ["fir", { at: [262, 276], size: 0.8 }],
    ["fir", { at: [670, 250], size: 0.9 }],
    ["tree", { at: [688, 120], size: 0.8 }],
  ],
  buildings: [
    ["halfTimbered", { at: [236, 70], w: 52, d: 44, h: 40, rise: 36 }],
    ["halfTimbered", { at: [250, 0], w: 50, d: 40, h: 38, rise: 34 }],
    ["cathedral", { at: [420, 150], w: 104, d: 48, h: 50, tw: 26, th: 122, spire: 62 }],
    ["house", { at: [560, 30], w: 64, d: 42, h: 34, rise: 26, windows: 3, floors: 2 }],
  ],
  symbol: [],
};
