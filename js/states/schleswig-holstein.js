// Schleswig-Holstein: dike and sea, thatched houses, a lighthouse and sheep.
import { base } from "./palette.js?v=202612121233";

export default {
  id: "schleswig-holstein",
  name: "Schleswig-Holstein",
  font: null,
  seed: 1946,
  palette: { ...base, grass: "#9FBA78", dike: "#93B06E" },
  card: { flag: ["blue", "white", "red"], tint: "water", stamp: ["lighthouse", { at: [640, 196], height: 150 }] },
  terrain: [
    ["tile"],
    ["sea", { z0: 210, waves: 7 }],
    ["dike", { z: 178, height: 22, width: 30 }],
    ["tree", { at: [236, 120], size: 0.75 }],
    ["tree", { at: [470, 120], size: 0.7 }],
    ["bush", { at: [400, 20] }],
  ],
  buildings: [
    ["house", { at: [250, 50], w: 82, d: 50, h: 24, rise: 40, windows: 3, wall: "#B5624A", roof: "#A8895A", roofGap: 2.4, roofAngle: 85, o: 8 }],
    ["house", { at: [520, 40], w: 72, d: 48, h: 22, rise: 38, windows: 2, wall: "#F1E6CF", roof: "#A8895A", roofGap: 2.4, roofAngle: 85, o: 8 }],
  ],
  symbol: [
    ["lighthouse", { at: [640, 196], height: 150 }],
    ["sheep", { at: [330, 186], size: 1.1 }],
    ["sheep", { at: [392, 194], size: 1 }],
    ["sheep", { at: [460, 184], size: 1.05 }],
  ],
};
