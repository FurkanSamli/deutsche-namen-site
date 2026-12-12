// Symbol parts. Flag colors only, never official coats of arms.
import { G, P } from "../geo.js?v=202612121621";
import { air, around, solid } from "../layout.js?v=202612121621";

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

// The spiral stripes are one Rough.js hachure fill with wide gaps on the narrow pole.
export function maypole(sk, { at: [x, z], height = 210, stripe }, pal) {
  const [bx, by] = G(x, z);
  const top = by - height;
  const blue = stripe ?? pal.blue;
  const shapes = [
    sk.polygon([[bx - 4, by], [bx + 4, by], [bx + 2.5, top], [bx - 2.5, top]],
      { fill: blue, wash: pal.white, washOpacity: 0.9, gap: 10, angle: 35, weight: 3.4, width: 1.3 }),
    sk.polygon([[bx - 13, top + 6], [bx + 13, top + 6], [bx, top - 26]], { fill: pal.fir, wash: pal.fir, gap: 3, angle: 75 }),
    sk.ellipse(bx, top + 34, 40, 10, { fill: pal.fir, gap: 2.5, angle: 0, weight: 2, under: false }),
  ];
  [[0.36, -1], [0.5, 1], [0.64, -1]].forEach(([f, side]) => {
    const y = by - height * f;
    shapes.push(sk.line([bx - 24, y], [bx + 24, y], { width: 1.5 }));
    const sx = bx + side * 24 - (side < 0 ? 0 : 14);
    shapes.push(sk.polygon([[sx, y + 3], [sx + 14, y + 3], [sx + 14, y + 15], [sx, y + 15]],
      { fill: blue, wash: pal.white, washOpacity: 0.9, gap: 3, angle: 45, width: 1.1 }));
  });
  return shapes;
}

// A string of small flags between two 3D points [x, y, z], sagging in the middle.
export function bunting(sk, { from, to, flags = 9, colors }, pal) {
  const a = P(...from);
  const b = P(...to);
  const sag = 18;
  const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(Math.PI * t) * sag];
  const shapes = [sk.curve([a, at(0.25), at(0.5), at(0.75), b], { width: 1.2 })];
  const palette = colors ?? [pal.blue, pal.white];
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const [fx, fy] = at(t);
    const color = palette[i % palette.length];
    shapes.push(sk.polygon([[fx - 5, fy], [fx + 5, fy + 1], [fx, fy + 12]],
      { fill: color === pal.white ? undefined : color, wash: color, washOpacity: 0.9, gap: 2.4, angle: 0, width: 1.1 }));
  }
  return shapes;
}

// Hanging banner with the lozenge pattern of the Bavarian flag (cross-hatching at 45° gives the diamonds).
export function lozengeBanner(sk, { at: [x, z], height = 120 }, pal) {
  const [bx, by] = G(x, z);
  const top = by - height;
  const w = 20;
  return [
    sk.line([bx, by], [bx, top - 6], { width: 2.2 }),
    sk.line([bx - 2, top], [bx + w + 6, top], { width: 1.8 }),
    sk.polygon([[bx + 3, top + 2], [bx + w + 3, top + 2], [bx + w + 3, top + 60], [bx + w / 2 + 3, top + 52], [bx + 3, top + 60]],
      { fill: pal.blue, fillStyle: "cross-hatch", wash: pal.white, washOpacity: 0.95, gap: 5, angle: 45, weight: 1.6, width: 1.2 }),
  ];
}

// Footprints: poles are thin; flags and bunting hang in the air and are checked on screen.
solid(ortsschild, ({ at: [x, z], size = 1 }) => around(x, z, 44 * size, 4));
solid(pennant, ({ at: [x, z] }) => around(x, z, 6, 6), "pole");
solid(maypole, ({ at: [x, z] }) => around(x, z, 10, 10), "pole");
solid(lozengeBanner, ({ at: [x, z] }) => around(x, z, 6, 6), "pole");
air(bunting, ({ from, to }) => Math.min(from[2], to[2]));
