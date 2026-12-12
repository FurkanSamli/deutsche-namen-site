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
    ["river", { points: [[210, 34], [400, 44], [700, 28]], width: 36 }],
    ["tree", { at: [270, 104], size: 0.65 }],
    ["tree", { at: [420, 96], size: 0.6 }],
    ["tree", { at: [660, 100], size: 0.65 }],
  ],
  buildings: [
    ["apartment", { at: [236, 190], w: 66, d: 40, h: 96, floors: 6, cols: 4, door: 1 }],
    ["apartment", { at: [318, 200], w: 56, d: 40, h: 70, floors: 4, cols: 3, wall: "#D9C9A8", door: 1 }],
    ["apartment", { at: [610, 200], w: 70, d: 44, h: 84, floors: 5, cols: 4, wall: "#E6D3C4", door: 2 }],
    ["apartment", { at: [548, 112], w: 56, d: 40, h: 56, floors: 3, cols: 3, door: 1 }],
  ],
  symbol: [
    ["tvTower", { at: [470, 160], height: 232 }],
  ],
};
