// Symbol parts. Flag colors only, never official coats of arms.
import { G } from "../geo.js";

// Ortstafel with blank lines: a name on it would compete with the generated word.
export function ortsschild(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const w = 64 * size;
  const h = 34 * size;
  const top = by - 58 * size;
  return [
    sk.line([bx - w * 0.32, by], [bx - w * 0.32, top + h], { width: 2.2 }),
    sk.line([bx + w * 0.32, by], [bx + w * 0.32, top + h], { width: 2.2 }),
    sk.polygon([[bx - w / 2, top], [bx + w / 2, top], [bx + w / 2, top + h], [bx - w / 2, top + h]],
      { fill: pal.sign, wash: pal.sign, washOpacity: 0.9, gap: 3, angle: 0 }),
    sk.polygon([[bx - w / 2 + 4, top + 4], [bx + w / 2 - 4, top + 4], [bx + w / 2 - 4, top + h - 4], [bx - w / 2 + 4, top + h - 4]],
      { width: 1.2, under: false }),
    sk.line([bx - w * 0.3, top + h * 0.45], [bx + w * 0.3, top + h * 0.45], { width: 2.4 }),
    sk.line([bx - w * 0.18, top + h * 0.7], [bx + w * 0.18, top + h * 0.7], { width: 1.4 }),
  ];
}

export function pennant(sk, { at: [x, z], colors, size = 1 }) {
  const [bx, by] = G(x, z);
  const pole = 92 * size;
  const w = 46 * size;
  const sh = (28 * size) / colors.length;
  const top = by - pole;
  const shapes = [sk.line([bx, by], [bx, top - 4], { width: 2.2 })];
  colors.forEach((color, i) => {
    const y = top + i * sh;
    const wave = (t) => Math.sin(t * Math.PI) * 3 * size;
    shapes.push(sk.polygon([[bx, y], [bx + w, y + wave(1)], [bx + w, y + sh + wave(1)], [bx, y + sh]],
      { fill: color, wash: color, washOpacity: 0.85, gap: 2.2, angle: 0, width: 1.2 }));
  });
  return shapes;
}
