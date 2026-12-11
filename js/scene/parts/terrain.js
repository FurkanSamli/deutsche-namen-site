// Terrain parts: (sketch, params, palette, rnd) -> shapes, back to front.
import { G, GROUND_Y, P, TILE, backEdge, smoothPath } from "../geo.js";

export function tile(sk, _params, pal) {
  const { x0, x1, depth, thick } = TILE;
  const down = ([x, y]) => [x, y + thick];
  const top = [G(x0, 0), G(x1, 0), G(x1, depth), G(x0, depth)];
  const shapes = [
    sk.polygon([G(x1, 0), G(x1, depth), down(G(x1, depth)), down(G(x1, 0))],
      { fill: pal.soilDark, wash: pal.soil, angle: 50, gap: 4 }),
    sk.polygon([G(x0, 0), G(x1, 0), down(G(x1, 0)), down(G(x0, 0))],
      { fill: pal.soil, wash: pal.soil, angle: -20, gap: 5 }),
    sk.polygon(top, { fill: pal.grass, wash: pal.grass, gap: 7, weight: 1.1, washOpacity: 0.45 }),
  ];
  for (const f of [0.42, 0.74]) {
    const y = GROUND_Y + thick * f;
    shapes.push(sk.curve([[x0 + 4, y], [x0 + (x1 - x0) * 0.3, y + 3], [x0 + (x1 - x0) * 0.65, y - 2], [x1 - 4, y + 1]],
      { width: 1 }));
  }
  return shapes;
}

// Hills rise from the back edge, so the backdrop belongs to the tile instead of floating behind it.
export function hills(sk, { heights = [60, 95, 70, 110, 80], color, from = 0, to = 1 }, pal) {
  const n = heights.length;
  const ridge = heights.map((h, i) => {
    const [x, y] = backEdge(from + ((to - from) * (i + 0.5)) / n);
    return [x, y - h];
  });
  const start = backEdge(from);
  const end = backEdge(to);
  const d = `${smoothPath([start, ...ridge, end])} L${end[0]} ${end[1]} Z`;
  return [sk.path(d, { fill: color ?? pal.hills, wash: color ?? pal.hills, gap: 6, angle: -30, washOpacity: 0.4 })];
}

export function fields(sk, { patches }) {
  return patches.map(({ x0, x1, z0, z1, color, angle = -41 }) =>
    sk.polygon([G(x0, z0), G(x1, z0), G(x1, z1), G(x0, z1)], { fill: color, wash: color, angle, gap: 4, width: 1.1, washOpacity: 0.35 }));
}

export function road(sk, { points, width = 22 }, pal) {
  const left = points.map(([x, z]) => G(x - width / 2, z));
  const right = points.map(([x, z]) => G(x + width / 2, z)).reverse();
  return [sk.polygon([...left, ...right], { wash: pal.road, washOpacity: 0.9, width: 1.2, rough: 0.8 })];
}

export function pond(sk, { at: [x, z], w = 70, d = 40 }, pal) {
  const [cx, cy] = P(x, 0, z);
  return [sk.ellipse(cx, cy, w, d * 0.55, { fill: pal.water, wash: pal.water, angle: 0, gap: 4 })];
}

// Jagged ridge with snow caps; peaks: [[t along the back edge, height], ...].
export function alps(sk, { peaks, color, snow, from = 0, to = 1 }, pal) {
  const at = (t, h) => { const [x, y] = backEdge(from + (to - from) * t); return [x, y - h]; };
  const ridge = [at(0, 0)];
  peaks.forEach(([t, h], i) => {
    ridge.push(at(t, h));
    const next = peaks[i + 1];
    if (next) {
      const v = (t + next[0]) / 2;
      ridge.push(at(v - 0.03, Math.min(h, next[1]) * 0.74), at(v + 0.02, Math.min(h, next[1]) * 0.66));
    }
  });
  ridge.push(at(1, 0));
  const rock = color ?? pal.rock;
  const shapes = [sk.polygon(ridge, { fill: rock, wash: rock, gap: 5, angle: 62, washOpacity: 0.5 })];
  const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  peaks.forEach((_, i) => {
    const k = 1 + i * 3; // index of the peak in ridge
    const [p, a, b] = [ridge[k], ridge[k - 1], ridge[k + 1]];
    const l = lerp(p, a, 0.3);
    const r = lerp(p, b, 0.3);
    const cap = [p, r, lerp(r, l, 0.3).map((v, j) => v + (j ? 9 : 0)), lerp(r, l, 0.55), lerp(r, l, 0.8).map((v, j) => v + (j ? 7 : 0)), l];
    shapes.push(sk.polygon(cap, { fill: pal.snowShade, wash: snow ?? pal.snow, washOpacity: 0.95, gap: 6, angle: -30, width: 1.3 }));
    shapes.push(sk.line(p, [p[0] + 12, p[1] + (b[1] - p[1]) * 0.7], { width: 1.1 }));
  });
  return shapes;
}
