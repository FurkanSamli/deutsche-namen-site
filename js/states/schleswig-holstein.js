// Schleswig-Holstein: dike and sea, thatched houses, a lighthouse and sheep.
import { base } from "./palette.js?v=202612121501";

export default {
  id: "schleswig-holstein",
  name: "Schleswig-Holstein",
  font: null,
  seed: 1946,
  palette: { ...base, grass: "#9FBA78", dike: "#93B06E" },
  card: { flag: ["blue", "white", "red"], tint: "water", stamp: ["lighthouse", { at: [640, 196], height: 150 }] },
  terrain: [
    ["tile"],
    ["sea", { z0: 206, waves: 7 }],
    ["dike", { z: 170, height: 22, width: 30 }],
    ["road", { points: [[210, 96], [400, 100], [560, 94], [700, 98]], width: 18 }],
    ["tree", { at: [404, 30], size: 0.75 }],
    ["bush", { at: [600, 30], size: 0.8 }],
  ],
  buildings: [
    ["house", { at: [248, 10], w: 82, d: 50, h: 24, rise: 40, windows: 3, door: 1, wall: "#B5624A", roof: "#A8895A", roofGap: 2.4, roofAngle: 85, o: 8 }],
    ["house", { at: [470, 10], w: 72, d: 48, h: 22, rise: 38, windows: 2, wall: "#F1E6CF", roof: "#A8895A", roofGap: 2.4, roofAngle: 85, o: 8 }],
    ["lighthouse", { at: [648, 124], height: 150 }],
  ],
  symbol: [
    ["sheep", { at: [300, 184], size: 1.05 }],
    ["sheep", { at: [372, 190], size: 0.95 }],
    ["sheep", { at: [446, 182], size: 1 }],
  ],
};
