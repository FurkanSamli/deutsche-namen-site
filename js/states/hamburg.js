// Hamburg: harbor basin, container cranes, containers and brick warehouses.
import { base } from "./palette.js?v=202612121501";

export default {
  id: "hamburg",
  name: "Hamburg",
  font: "Big Shoulders Display",
  seed: 1990,
  palette: { ...base, grass: "#A3B879", roof: "#4E6B5E" },
  card: { flag: ["red", "white", "red"], tint: "water", stamp: ["crane", { at: [480, 104], height: 140, reach: 96 }] },
  terrain: [
    ["tile"],
    ["water", { points: [[210, 0], [700, 0], [700, 92], [210, 92]] }],
  ],
  buildings: [
    ["brickRow", { at: [240, 214], d: 46, gables: [
      { w: 52, h: 62, rise: 34, steps: 3, rows: 3, door: 1 },
      { w: 52, h: 66, rise: 36, steps: 3, rows: 3 },
      { w: 52, h: 60, rise: 32, steps: 3, rows: 3, door: 1 },
    ] }],
    ["containers", { at: [236, 112], stacks: [["#4F86C2", "#B8432F"], ["#6D8B3E"], ["#E2B34A", "#4F86C2", "#B8432F"], ["#B8432F", "#6D8B3E"]] }],
  ],
  symbol: [
    ["crane", { at: [500, 104], height: 140, reach: 64 }],
    ["crane", { at: [612, 108], height: 120, reach: 84, color: "#4F86C2" }],
  ],
};
