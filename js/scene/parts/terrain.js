// Terrain parts: (sketch, params, palette, rnd) -> shapes, back to front.
import { G, GROUND_Y, P, TILE, backEdge, smoothPath } from "../geo.js?v=202612121501";
import { area, backdrop, rect } from "../layout.js?v=202612121501";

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
export function hills(sk, { heights = [60, 95, 70, 110, 80], color, from = 0, to = 1, firs = 0, mast = null }, pal) {
  const n = heights.length;
  const ridge = heights.map((h, i) => {
    const [x, y] = backEdge(from + ((to - from) * (i + 0.5)) / n);
    return [x, y - h];
  });
  const start = backEdge(from);
  const end = backEdge(to);
  const d = `${smoothPath([start, ...ridge, end])} L${end[0]} ${end[1]} Z`;
  const shapes = [sk.path(d, { fill: color ?? pal.hills, wash: color ?? pal.hills, gap: 6, angle: -30, washOpacity: 0.4 })];
  // Small fir silhouettes on the ridge read as forest without drawing every tree.
  const points = [start, ...ridge, end];
  for (let i = 0; i < firs; i++) {
    const f = (i + 0.5) / firs;
    const k = Math.min(points.length - 2, Math.floor(f * (points.length - 1)));
    const u = f * (points.length - 1) - k;
    const [x, y] = [points[k][0] + (points[k + 1][0] - points[k][0]) * u, points[k][1] + (points[k + 1][1] - points[k][1]) * u + 4];
    const s = 0.8 + 0.4 * ((i * 7) % 5) / 5;
    shapes.push(sk.polygon([[x - 7 * s, y], [x + 7 * s, y], [x, y - 22 * s]], { fill: pal.fir, wash: pal.fir, gap: 2.5, angle: 70, width: 1.1 }));
  }
  if (mast !== null) {
    const [x, y] = ridge[mast];
    shapes.push(sk.polygon([[x - 5, y + 4], [x + 5, y + 4], [x + 2, y - 34], [x - 2, y - 34]], { wash: pal.wall, washOpacity: 0.9, width: 1.3 }));
    shapes.push(sk.line([x, y - 34], [x, y - 52], { width: 1.4 }));
  }
  return shapes;
}

export function fields(sk, { patches }) {
  return patches.map(({ x0, x1, z0, z1, color, angle = -41 }) =>
    sk.polygon([G(x0, z0), G(x1, z0), G(x1, z1), G(x0, z1)], { fill: color, wash: color, angle, gap: 4, width: 1.1, washOpacity: 0.35 }));
}

// Catmull-Rom through the ground points: bends become curves, and the line still passes through every
// point the placement check uses.
function smoothLine(points, steps = 6) {
  if (points.length < 3) return points;
  const at = (i) => points[Math.max(0, Math.min(points.length - 1, i))];
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t
        + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t * t * t)));
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

// Both edges of a band along ground points, offset perpendicular to its direction (works for any heading).
function band(raw, width) {
  const points = smoothLine(raw);
  const edge = (side) => points.map(([x, z], i) => {
    const [ax, az] = points[Math.max(0, i - 1)];
    const [bx, bz] = points[Math.min(points.length - 1, i + 1)];
    const len = Math.hypot(bx - ax, bz - az) || 1;
    return G(x - (side * width * (bz - az)) / (2 * len), z + (side * width * (bx - ax)) / (2 * len));
  });
  return [...edge(1), ...edge(-1).reverse()];
}

export function road(sk, { points, width = 22 }, pal) {
  return [sk.polygon(band(points, width), { wash: pal.road, washOpacity: 0.9, width: 1.2, rough: 0.8 })];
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

// Any water area on the tile, given by ground points [[x, z], ...].
export function water(sk, { points }, pal) {
  const shapes = [sk.polygon(points.map(([x, z]) => G(x, z)), { fill: pal.water, wash: pal.water, gap: 4.5, angle: 0, washOpacity: 0.55 })];
  return shapes;
}

export function river(sk, { points, width = 34 }, pal) {
  return [sk.polygon(band(points, width), { fill: pal.water, wash: pal.water, gap: 4, angle: 0, washOpacity: 0.6 })];
}

// Sea over the back of the tile (z from z0 to the back edge), with a few wave marks.
export function sea(sk, { z0 = 200, waves = 6 }, pal) {
  const { x0, x1, depth } = TILE;
  const shapes = [sk.polygon([G(x0, z0), G(x1, z0), G(x1, depth), G(x0, depth)], { fill: pal.water, wash: pal.water, gap: 5, angle: 0, washOpacity: 0.6 })];
  for (let i = 0; i < waves; i++) {
    const [wx, wy] = G(x0 + 40 + ((x1 - x0 - 80) * (i + 0.5)) / waves, z0 + ((i * 37) % (depth - z0 - 20)) + 12);
    shapes.push(sk.curve([[wx - 9, wy], [wx - 4, wy - 3], [wx + 1, wy], [wx + 6, wy - 3], [wx + 10, wy]], { width: 1.2, stroke: pal.waterLine }));
  }
  return shapes;
}

// A grassy dike across the tile at depth z: only its front slope and crest are visible.
export function dike(sk, { z = 190, height = 22, width = 26 }, pal) {
  const { x0, x1 } = TILE;
  return [sk.polygon([G(x0, z), G(x1, z), P(x1, height, z + width), P(x0, height, z + width)],
    { fill: pal.dike ?? pal.grass, wash: pal.dike ?? pal.grass, gap: 4, angle: 80, washOpacity: 0.5 })];
}

// Chalk cliffs rising from the back edge: jagged white faces with cracks and a green top.
export function cliffs(sk, { height = 80, from = 0.3, to = 1, n = 9 }, pal) {
  const jag = [0.86, 1, 0.78, 0.94, 0.7, 0.98, 0.82, 0.9, 0.74, 0.88];
  const top = Array.from({ length: n + 1 }, (_, i) => {
    const [x, y] = backEdge(from + ((to - from) * i) / n);
    const edge = i === 0 || i === n ? 0.35 : 1;
    return [x, y - height * jag[i % jag.length] * edge];
  });
  const shapes = [sk.polygon([...top, backEdge(to), backEdge(from)], { fill: pal.chalkShade, wash: pal.chalk, gap: 6, angle: 84, washOpacity: 0.9 })];
  const cap = [...top, ...top.slice().reverse().map(([x, y]) => [x, y + 8])];
  shapes.push(sk.polygon(cap, { fill: pal.tree, wash: pal.tree, gap: 2.6, angle: 30, width: 1.2 }));
  for (let i = 1; i < n; i++) {
    const [x, y] = top[i];
    const [, by] = backEdge(from + ((to - from) * i) / n);
    shapes.push(sk.line([x + 2, y + 12], [x + 6, y + (by - y) * (0.5 + 0.3 * (i % 2))], { width: 1.1 }));
  }
  for (let i = 0; i < 4; i++) {
    const [x, y] = top[1 + i * 2];
    shapes.push(sk.circle(x - 4, y - 5, 16, { fill: pal.tree, wash: pal.tree, gap: 2.5, angle: 60, width: 1.1 }));
  }
  return shapes;
}

// Sandstone towers rising from the back edge, with uneven sides; columns: [[t, height, width], ...].
export function rocks(sk, { columns }, pal) {
  const shapes = [];
  columns.forEach(([t, h, w], i) => {
    const [x, y] = backEdge(t);
    const k = i % 2 ? 1 : -1;
    const outline = [
      [x - w / 2, y], [x - w / 2 + 4, y - h * 0.32], [x - w / 2 + 1, y - h * 0.55], [x - w / 2 + 8, y - h * 0.8],
      [x - w * 0.2, y - h], [x + w * 0.15 * k, y - h - 5], [x + w * 0.38, y - h * 0.9], [x + w / 2 - 6, y - h * 0.62],
      [x + w / 2 - 1, y - h * 0.35], [x + w / 2, y],
    ];
    shapes.push(sk.path(`${smoothPath(outline)} Z`, { fill: pal.sandstoneShade ?? pal.sandstone, wash: pal.sandstone, gap: 4.5, angle: 82, washOpacity: 0.55 }));
    for (let j = 1; j <= 3; j++) {
      const yy = y - (h * j) / 4.2;
      shapes.push(sk.line([x - w / 2 + 6, yy], [x + w / 2 - 9, yy + 3 * k], { width: 1 }));
    }
    shapes.push(sk.ellipse(x - w * 0.05, y - h - 4, w * 0.6, 12, { fill: pal.fir, wash: pal.fir, gap: 2.5, angle: 60, width: 1.1 }));
  });
  return shapes;
}

// Rows of vines on a ground patch.
export function vineyard(sk, { x0, x1, z0, z1, rows = 7 }, pal) {
  const shapes = [sk.polygon([G(x0, z0), G(x1, z0), G(x1, z1), G(x0, z1)], { wash: pal.vineGround, washOpacity: 0.6, width: 1.1 })];
  for (let i = 0; i < rows; i++) {
    const z = z0 + ((z1 - z0) * (i + 0.5)) / rows;
    shapes.push(sk.line(G(x0 + 6, z), G(x1 - 6, z), { width: 2.6, stroke: pal.vine, rough: 1.4 }));
  }
  return shapes;
}

// Heath: drawn like fields, but junipers and sheep belong on it (see ALLOWED in layout.js).
export function heath(sk, params, pal) {
  return fields(sk, params, pal);
}

// Paved village square: light cobble cross-hatching.
export function square(sk, { at: [x, z], w = 90, d = 60 }, pal) {
  return [sk.polygon([G(x, z), G(x + w, z), G(x + w, z + d), G(x, z + d)],
    { fill: pal.stoneShade ?? pal.road, fillStyle: "cross-hatch", wash: pal.road, washOpacity: 0.85, gap: 7, angle: 20, weight: 0.8, width: 1.2 })];
}

// Footprints and kinds (js/scene/layout.js).
tile.kind = "tile";
[hills, alps, cliffs, rocks].forEach(backdrop);
area(fields, "field", ({ patches }) => ({ rects: patches.map((p) => [p.x0, p.z0, p.x1, p.z1]) }));
area(heath, "heath", ({ patches }) => ({ rects: patches.map((p) => [p.x0, p.z0, p.x1, p.z1]) }));
area(vineyard, "vineyard", ({ x0, x1, z0, z1 }) => ({ rects: [[x0, z0, x1, z1]] }));
area(road, "road", ({ points, width = 22 }) => ({ bands: [{ points, width }] }));
area(river, "water", ({ points, width = 34 }) => ({ bands: [{ points, width }] }));
area(water, "water", ({ points }) => ({ polys: [points] }));
area(pond, "water", ({ at: [x, z], w = 70, d = 40 }) => ({
  polys: [Array.from({ length: 16 }, (_, i) => [x + (w / 2) * Math.cos((i * Math.PI) / 8), z + 0.55 * d * Math.sin((i * Math.PI) / 8)])],
}));
area(sea, "water", ({ z0 = 200 }) => ({ rects: [[TILE.x0, z0, TILE.x1, TILE.depth]] }));
area(dike, "dike", ({ z = 190, width = 26 }) => ({ rects: [[TILE.x0, z, TILE.x1, z + width]] }));
area(square, "square", ({ at: [x, z], w = 90, d = 60 }) => rect(x, z, w, d));
