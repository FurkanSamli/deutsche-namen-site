// WCAG contrast of the person card's text on every state's card: node tools/contrast.mjs
// Worst case = a pixel on a tint hachure stroke (tint at TINT_OPACITY over paper). Fails below AA (4.5).
import { allScenes } from "../js/states/index.js";
import { base } from "../js/states/palette.js";

const TINT_OPACITY = 0.22; // as in js/ui/card.js
const PAPER = "#F3EDE0";
const TEXT = { ink: "#2B2620", "ink-soft": "#5E544A" };

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => rgb(a).map((v, i) => v * (1 - t) + rgb(b)[i] * t);
const lum = (c) => {
  const [r, g, b] = c.map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

let fail = 0;
for (const scene of allScenes()) {
  const tint = (scene.palette ?? base)[scene.card.tint];
  const bg = mix(PAPER, tint, TINT_OPACITY);
  const cells = Object.entries(TEXT).map(([name, color]) => {
    const r = ratio(rgb(color), bg);
    if (r < 4.5) fail++;
    return `${name} ${r.toFixed(2)}`;
  });
  console.log(`${scene.name.padEnd(24)} tint ${scene.card.tint.padEnd(10)} ${cells.join("  ")}`);
}
console.log(fail ? `FAILED: ${fail} below 4.5` : "all >= 4.5 (WCAG AA)");
process.exit(fail ? 1 : 0);
