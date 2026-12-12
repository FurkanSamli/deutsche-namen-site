// Baden-Württemberg: Black Forest hills, half-timbered houses, cuckoo clock.
import { base } from "./palette.js?v=202612121236";

export default {
  id: "baden-wuerttemberg",
  name: "Baden-Württemberg",
  font: "IM Fell English",
  seed: 1952,
  palette: { ...base, grass: "#93B06A", hills: "#6F8B5E", fir: "#3F5E3E", roof: "#9C4A35", wall: "#F3EBDB" },
  card: { flag: ["black", "gold"], tint: "clock", stamp: ["cuckooClock", { at: [420, 36], size: 1.15 }] },
  terrain: [
    ["hills", { heights: [78, 112, 92, 126, 96, 80], firs: 18 }],
    ["tile"],
    ["fields", { patches: [{ x0: 470, x1: 560, z0: 230, z1: 292, color: "#C9C27A", angle: 20 }] }],
    ["road", { points: [[452, 0], [440, 80], [470, 150], [520, 220]], width: 18 }],
    ["fir", { at: [226, 250], size: 0.95 }],
    ["fir", { at: [250, 275], size: 0.8 }],
    ["fir", { at: [292, 262], size: 0.9 }],
    ["fir", { at: [228, 160], size: 0.75 }],
    ["fir", { at: [640, 260], size: 0.9 }],
    ["fir", { at: [676, 230], size: 0.85 }],
    ["fir", { at: [690, 150], size: 0.75 }],
    ["bush", { at: [380, 12] }],
  ],
  buildings: [
    ["halfTimbered", { at: [252, 100], w: 56, d: 48, h: 42, rise: 38 }],
    ["halfTimbered", { at: [338, 170], w: 50, d: 44, h: 38, rise: 34 }],
    ["halfTimbered", { at: [530, 120], w: 62, d: 50, h: 46, rise: 40 }],
    ["halfTimbered", { at: [596, 30], w: 54, d: 46, h: 40, rise: 36 }],
  ],
  symbol: [
    ["cuckooClock", { at: [420, 36], size: 1.15 }],
  ],
};
