// Berlin: the TV tower above blocks of flats and the Spree.
import { base } from "./palette.js?v=202612121236";

export default {
  id: "berlin",
  name: "Berlin",
  font: "Big Shoulders Display",
  seed: 1990,
  palette: { ...base, grass: "#A3B879", wall: "#E8DCC6", wallShade: "#C3B497" },
  card: { flag: ["red", "white", "red"], tint: "sphere", stamp: ["tvTower", { at: [500, 170], height: 232 }] },
  terrain: [
    ["tile"],
    ["river", { points: [[205, 64], [400, 76], [705, 56]], width: 38 }],
    ["tree", { at: [236, 150], size: 0.8 }],
    ["tree", { at: [430, 250], size: 0.75 }],
    ["tree", { at: [680, 130], size: 0.8 }],
    ["tree", { at: [300, 20], size: 0.7 }],
  ],
  buildings: [
    ["apartment", { at: [236, 170], w: 66, d: 40, h: 96, floors: 6, cols: 4 }],
    ["apartment", { at: [316, 120], w: 56, d: 40, h: 70, floors: 4, cols: 3, wall: "#D9C9A8" }],
    ["apartment", { at: [600, 200], w: 70, d: 44, h: 84, floors: 5, cols: 4, wall: "#E6D3C4" }],
    ["apartment", { at: [610, 110], w: 60, d: 40, h: 56, floors: 3, cols: 3 }],
  ],
  symbol: [
    ["tvTower", { at: [500, 170], height: 232 }],
  ],
};
