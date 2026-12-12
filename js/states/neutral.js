// Neutral scene: a German village without a state, for the start and for results without a Bundesland.
// Layout in three depth bands so nothing hides anything: low parts (garden, sheep, square) between the house rows,
// the church and the fields at the back, where only the hills are behind them.
import { base, flag } from "./palette.js?v=202612121506";

export const palette = {
  ...base,
  grass: "#9DB574",
  hills: "#B3C48A",
  wall: "#EEDFC2",
  wallShade: "#CDB792",
  roof: "#B8593F",
  wood: "#7E5638",
  fir: "#56744B",
  fieldYellow: "#E0C268",
  fieldGreen: "#AFC27F",
  fieldBrown: "#C29A6E",
  meadow: "#A9C07E",
};

const roofDark = "#8E4A38";

export default {
  id: "neutral",
  name: null,
  font: null, // the default display font
  seed: 49,
  palette,
  terrain: [
    ["hills", { heights: [55, 88, 62, 100, 72, 50], firs: 16 }],
    ["tile"],
    ["fields", { patches: [
      { x0: 216, x1: 270, z0: 236, z1: 296, color: palette.fieldYellow, angle: -25 },
      { x0: 342, x1: 402, z0: 236, z1: 296, color: palette.fieldGreen, angle: 30 },
      { x0: 646, x1: 698, z0: 150, z1: 296, color: palette.fieldBrown, angle: 5 },
      { x0: 646, x1: 698, z0: 6, z1: 56, color: palette.meadow, angle: 60 },
    ] }],
    ["river", { points: [[628, 300], [622, 220], [640, 150], [618, 80], [626, 0]], width: 20 }],
    ["road", { points: [[210, 72], [330, 74], [460, 70], [600, 72], [700, 74]], width: 20 }],
    ["square", { at: [380, 56], w: 92, d: 80 }],
    ["road", { points: [[432, 136], [436, 190], [434, 244]], width: 12 }],
    ["linden", { at: [392, 118], size: 0.88 }],
  ],
  buildings: [
    ["garden", { at: [216, 8], w: 50, d: 40 }],
    ["house", { at: [290, 6], w: 46, d: 34, h: 24, rise: 20, windows: 2 }],
    ["halfTimbered", { at: [358, 6], w: 40, d: 34, h: 28, rise: 22 }],
    ["house", { at: [490, 6], w: 52, d: 34, h: 24, rise: 20, windows: 3, door: 1, roof: roofDark }],
    ["farmhouse", { at: [244, 140], w: 52, d: 36, h: 24, rise: 20, bw: 46, bh: 20 }],
    ["house", { at: [540, 128], w: 52, d: 34, h: 24, rise: 20, windows: 2, wall: "#F1E6CF" }],
    ["halfTimbered", { at: [278, 252], w: 40, d: 34, h: 28, rise: 24 }],
    ["house", { at: [544, 250], w: 46, d: 32, h: 22, rise: 20, windows: 2, roof: roofDark }],
    ["church", { at: [420, 254], w: 70, d: 36, h: 32, tw: 28, th: 70, spire: 50, yard: 10 }],
    ["bridge", { at: [596, 63], length: 46, width: 18 }],
    ["well", { at: [440, 104], size: 0.9 }],
  ],
  symbol: [
    ["ortsschild", { at: [575, 52], size: 0.6 }],
    ["pennant", { at: [242, 208], colors: [flag.black, flag.red, flag.gold], size: 0.95 }],
    ["sheep", { at: [680, 26], size: 0.9 }],
    ["cow", { at: [676, 176], size: 1 }],
    ["cow", { at: [670, 252], size: 0.95 }],
  ],
  label: null,
};
