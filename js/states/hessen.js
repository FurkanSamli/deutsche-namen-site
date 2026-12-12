// Hessen: low hills, half-timbered village, apple trees, a Bembel jug.
import { base } from "./palette.js?v=202612121236";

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
      { x0: 220, x1: 320, z0: 220, z1: 292, color: "#D9C46E", angle: -25 },
      { x0: 600, x1: 692, z0: 200, z1: 292, color: "#B4C784", angle: 25 },
    ] }],
    ["road", { points: [[470, 0], [462, 70], [430, 140], [450, 220], [470, 300]], width: 20 }],
    ["appleTree", { at: [236, 40], size: 0.85 }],
    ["appleTree", { at: [290, 190], size: 0.8 }],
    ["appleTree", { at: [660, 140], size: 0.85 }],
    ["appleTree", { at: [610, 250], size: 0.75 }],
    ["appleTree", { at: [360, 250], size: 0.7 }],
  ],
  buildings: [
    ["halfTimbered", { at: [262, 92], w: 54, d: 46, h: 40, rise: 36 }],
    ["halfTimbered", { at: [340, 30], w: 60, d: 48, h: 44, rise: 40 }],
    ["halfTimbered", { at: [500, 160], w: 52, d: 44, h: 40, rise: 36 }],
    ["halfTimbered", { at: [560, 50], w: 60, d: 48, h: 44, rise: 40 }],
  ],
  symbol: [
    ["bembel", { at: [455, 28], size: 1.25 }],
  ],
};
