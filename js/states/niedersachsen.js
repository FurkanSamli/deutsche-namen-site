// Niedersachsen: heath with junipers, a thatched farmhouse, a windmill, a horse.
import { base } from "./palette.js?v=202612121417";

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
    ["heath", { patches: [
      { x0: 216, x1: 400, z0: 168, z1: 294, color: base.heather, angle: -30 },
      { x0: 420, x1: 520, z0: 236, z1: 294, color: base.heatherDark, angle: 10 },
    ] }],
    ["fields", { patches: [{ x0: 640, x1: 694, z0: 214, z1: 294, color: "#D9C46E", angle: 35 }] }],
    ["road", { points: [[470, 0], [462, 80], [520, 138], [584, 150]], width: 20 }],
    ["juniper", { at: [236, 200], size: 1 }],
    ["juniper", { at: [270, 236], size: 0.85 }],
    ["juniper", { at: [300, 184], size: 0.9 }],
    ["juniper", { at: [340, 262], size: 0.8 }],
    ["juniper", { at: [452, 268], size: 0.85 }],
    ["pine", { at: [684, 100], size: 0.9 }],
    ["tree", { at: [400, 22], size: 0.75 }],
  ],
  buildings: [
    ["house", { at: [234, 10], w: 84, d: 52, h: 24, rise: 40, windows: 3, door: 1, wall: "#B5624A", roof: "#A8895A", roofGap: 2.4, roofAngle: 85, o: 8 }],
    ["windmill", { at: [610, 150], size: 1.1 }],
    ["halfTimbered", { at: [520, 10], w: 52, d: 42, h: 36, rise: 32 }],
  ],
  symbol: [
    ["horse", { at: [372, 120], size: 1.1 }],
    ["sheep", { at: [392, 250], size: 0.85 }],
  ],
};
