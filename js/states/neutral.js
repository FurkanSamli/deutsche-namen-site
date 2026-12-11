// Neutral scene: a German village without a state, for the start and for results without a Bundesland.

export const palette = {
  grass: "#9DB574",
  hills: "#B3C48A",
  soil: "#B48A62",
  soilDark: "#94704F",
  wall: "#EEDFC2",
  wallShade: "#CDB792",
  roof: "#B8593F",
  spire: "#5F7174",
  wood: "#7E5638",
  window: "#6F8A96",
  tree: "#78985A",
  fir: "#56744B",
  road: "#E4D3AE",
  water: "#7FA6B4",
  sign: "#EDC23A",
  fieldYellow: "#E0C268",
  fieldGreen: "#AFC27F",
  fieldBrown: "#C29A6E",
};

export default {
  id: "neutral",
  name: null,
  font: null, // the default display font
  seed: 49,
  palette,
  terrain: [
    ["hills", { heights: [55, 88, 62, 100, 72, 50] }],
    ["tile"],
    ["fields", { patches: [
      { x0: 220, x1: 330, z0: 200, z1: 292, color: palette.fieldYellow, angle: -25 },
      { x0: 330, x1: 420, z0: 220, z1: 292, color: palette.fieldGreen, angle: 30 },
      { x0: 600, x1: 692, z0: 205, z1: 292, color: palette.fieldBrown, angle: 5 },
    ] }],
    ["road", { points: [[450, 0], [445, 60], [418, 120], [440, 190], [480, 300]] }],
    ["tree", { at: [236, 40], size: 0.9 }],
    ["tree", { at: [282, 170], size: 0.8 }],
    ["fir", { at: [560, 250], size: 0.8 }],
    ["fir", { at: [585, 262], size: 0.7 }],
    ["tree", { at: [672, 150], size: 0.85 }],
    ["bush", { at: [395, 20] }],
  ],
  buildings: [
    ["house", { at: [262, 92], w: 58, d: 42, h: 28, rise: 24, windows: 2 }],
    ["house", { at: [318, 34], w: 72, d: 44, h: 32, rise: 26, windows: 3 }],
    ["church", { at: [478, 150] }],
    ["house", { at: [492, 40], w: 66, d: 46, h: 30, rise: 26, windows: 3, floors: 1 }],
    ["house", { at: [606, 82], w: 54, d: 40, h: 34, rise: 24, windows: 2 }],
  ],
  symbol: [
    ["ortsschild", { at: [420, 8], size: 0.95 }],
    ["pennant", { at: [662, 40], colors: ["#2B2620", "#B8432F", "#E2B34A"], size: 0.9 }],
  ],
  label: null,
};
