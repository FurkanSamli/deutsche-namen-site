// Hessen: low hills, half-timbered village, apple trees, a Bembel jug.
import { base } from "./palette.js?v=202612121621";

export default {
  id: "hessen",
  name: "Hessen",
  font: "IM Fell English",
  seed: 1946,
  palette: { ...base, grass: "#A1BA74", hills: "#AFC48A" },
  card: { flag: ["red", "white"], tint: "apple", stamp: ["bembel", { at: [455, 28], size: 1.25 }] },
  terrain: [
    ["hills", { heights: [42, 58, 48, 64, 52, 44] }],
    ["tile"],
    ["fields", { patches: [
      { x0: 216, x1: 330, z0: 228, z1: 294, color: "#D9C46E", angle: -25 },
      { x0: 600, x1: 694, z0: 210, z1: 294, color: "#B4C784", angle: 25 },
    ] }],
    ["road", { points: [[470, 0], [462, 70], [436, 140], [452, 200]], width: 20 }],
    ["appleTree", { at: [372, 268], size: 0.8 }],
    ["appleTree", { at: [664, 120], size: 0.85 }],
    ["appleTree", { at: [606, 148], size: 0.75 }],
  ],
  buildings: [
    ["halfTimbered", { at: [248, 10], w: 56, d: 46, h: 40, rise: 36 }],
    ["halfTimbered", { at: [540, 8], w: 60, d: 48, h: 42, rise: 38 }],
    ["halfTimbered", { at: [426, 208], w: 52, d: 44, h: 38, rise: 32 }],
    ["halfTimbered", { at: [518, 226], w: 50, d: 42, h: 36, rise: 30 }],
  ],
  symbol: [
    ["bembel", { at: [376, 40], size: 1.2 }],
  ],
};
