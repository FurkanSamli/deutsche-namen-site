// Bayern: Alps, onion-dome church, chalets, maypole in blue and white.

const palette = {
  grass: "#9CB86E",
  rock: "#A9A598",
  snow: "#FBF8F0",
  snowShade: "#BCCAD6",
  soil: "#B48A62",
  soilDark: "#94704F",
  wall: "#F4EEE2",
  wallShade: "#D8CCB6",
  roof: "#B5523B",
  wood: "#9A6A43",
  balcony: "#6E4528",
  flowers: "#C8433A",
  onion: "#5E8F7C",
  clock: "#E2B34A",
  window: "#6F8A96",
  tree: "#7A9A5A",
  fir: "#4F6E46",
  road: "#E4D3AE",
  blue: "#4F86C2",
  white: "#FBF8F1",
};

export default {
  id: "bayern",
  name: "Bayern",
  font: "Grenze Gotisch",
  seed: 1806,
  palette,
  card: { flag: ["white", "skyBlue", "white", "skyBlue"], tint: "blue", stamp: ["onionChurch", { at: [470, 168] }] },
  terrain: [
    ["alps", { depth: 3200, color: "#9DA8B0", peaks: [[0.13, 128], [0.37, 164], [0.6, 140], [0.8, 158]] }],
    ["alps", { depth: 3100, peaks: [[0.1, 84], [0.34, 106], [0.62, 94], [0.86, 102]] }],
    ["tile"],
    ["road", { points: [[436, 0], [446, 80], [470, 176]], width: 18 }],
    ["fir", { at: [226, 262], size: 0.9 }],
    
    ["fir", { at: [236, 222], size: 0.75 }],
    ["fir", { at: [690, 280], size: 0.75 }],
    ["bush", { at: [370, 14], size: 0.9 }],
  ],
  buildings: [
    ["chalet", { at: [236, 10], w: 68, d: 50, h: 42, rise: 16 }],
    ["onionChurch", { at: [452, 182], w: 80, d: 44, th: 100, dome: 46 }],
    ["chalet", { at: [540, 0], w: 70, d: 46, h: 40, rise: 15 }],
    ["chalet", { at: [616, 150], w: 58, d: 46, h: 36, rise: 14, balcony: false }],
  ],
  symbol: [
    ["maypole", { at: [404, 116], height: 190 }],
    ["lozengeBanner", { at: [304, 150], height: 112 }],
    ["bunting", { from: [404, 150, 116], to: [307, 108, 150], flags: 8 }],
  ],
};
