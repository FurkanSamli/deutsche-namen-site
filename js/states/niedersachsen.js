// Niedersachsen: heath with junipers, a thatched farmhouse, a windmill, a horse.
import { base } from "./palette.js?v=202612121236";

export default {
  id: "niedersachsen",
  name: "Niedersachsen",
  font: "IM Fell English",
  seed: 1946,
  palette: { ...base, grass: "#A6B678", hills: "#B9A3B4" },
  card: { flag: ["black", "red", "gold"], tint: "heather", stamp: ["horse", { at: [420, 56], size: 1.25 }] },
  terrain: [
    ["hills", { heights: [40, 56, 46, 52, 44] }],
    ["tile"],
    ["fields", { patches: [
      { x0: 220, x1: 380, z0: 175, z1: 292, color: base.heather, angle: -30 },
      { x0: 560, x1: 692, z0: 205, z1: 292, color: base.heather, angle: 35 },
      { x0: 420, x1: 520, z0: 240, z1: 292, color: base.heatherDark, angle: 10 },
    ] }],
    ["road", { points: [[470, 0], [455, 90], [480, 170], [520, 300]], width: 20 }],
    ["juniper", { at: [250, 210], size: 1 }],
    ["juniper", { at: [300, 240], size: 0.85 }],
    ["juniper", { at: [345, 200], size: 0.9 }],
    ["juniper", { at: [600, 250], size: 0.9 }],
    ["juniper", { at: [650, 230], size: 1 }],
    ["pine", { at: [690, 120], size: 0.9 }],
    ["tree", { at: [232, 40], size: 0.8 }],
  ],
  buildings: [
    ["house", { at: [250, 70], w: 84, d: 52, h: 24, rise: 42, windows: 3, wall: "#B5624A", roof: "#A8895A", roofGap: 2.4, roofAngle: 85, o: 8 }],
    ["windmill", { at: [610, 150], size: 1.15 }],
    ["halfTimbered", { at: [530, 30], w: 52, d: 44, h: 36, rise: 34 }],
  ],
  symbol: [
    ["horse", { at: [420, 56], size: 1.25 }],
  ],
};
