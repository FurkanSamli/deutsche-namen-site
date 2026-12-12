// Baden-Württemberg: Black Forest hills, half-timbered houses, cuckoo clock.
import { base } from "./palette.js?v=202612121621";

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
    ["fields", { patches: [{ x0: 560, x1: 640, z0: 236, z1: 294, color: "#C9C27A", angle: 20 }] }],
    ["road", { points: [[452, 0], [446, 80], [470, 150], [486, 204]], width: 18 }],
    ["fir", { at: [228, 250], size: 0.95 }],
    ["fir", { at: [262, 280], size: 0.8 }],
    ["fir", { at: [236, 196], size: 0.75 }],
    ["fir", { at: [664, 250], size: 0.9 }],
    ["fir", { at: [688, 210], size: 0.8 }],
    ["fir", { at: [680, 124], size: 0.85 }],
    ["fir", { at: [646, 162], size: 0.75 }],
    ["bush", { at: [330, 16], size: 0.9 }],
  ],
  buildings: [
    ["halfTimbered", { at: [236, 10], w: 54, d: 44, h: 40, rise: 34 }],
    ["halfTimbered", { at: [552, 8], w: 56, d: 46, h: 42, rise: 36 }],
    ["halfTimbered", { at: [462, 212], w: 52, d: 42, h: 38, rise: 32 }],
  ],
  symbol: [
    ["cuckooClock", { at: [392, 64], size: 1.1 }],
  ],
};
