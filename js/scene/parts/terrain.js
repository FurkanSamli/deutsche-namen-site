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
