// Scene coordinates and the oblique projection of the diorama tile (x right, y up, z into the picture).

// Drawings use a 1000 × 620 space, shown through FRAME: cropped to the tile, so the tile's left corner
// lines up with the page text; the label sits under the tile.
// Every scene is shown in this one frame, so all 16 have the same size on the page: the top is the
// highest point any scene may reach (mountains, towers), the bottom leaves room for the label.
export const FRAME = { x: 206, y: 150, w: 600, h: 420 };

export const KX = 0.3;
export const KY = 0.5;
export const GROUND_Y = 470; // screen y of the front edge of the tile (z = 0, y = 0)

export const TILE = { x0: 210, x1: 700, depth: 300, thick: 52 };

// Cabinet-style oblique projection instead of true isometry: front faces stay undistorted
// rectangles, so a building needs few strokes and the pen animation stays readable.
export function P(x, y, z) {
  return [x + KX * z, GROUND_Y - y - KY * z];
}

export const G = (x, z) => P(x, 0, z);

export function backEdge(t) {
  return G(TILE.x0 + t * (TILE.x1 - TILE.x0), TILE.depth);
}

// Seeded, so a scene looks the same on every visit.
export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pathOf(points, closed = true) {
  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return closed ? `${d} Z` : d;
}

// Catmull-Rom through the points, as cubic Bézier segments.
export function smoothPath(points, closed = false) {
  const n = points.length;
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1.map((v) => v.toFixed(1)).join(" ")} ${c2.map((v) => v.toFixed(1)).join(" ")} ${p2.map((v) => v.toFixed(1)).join(" ")}`;
  }
  return closed ? `${d} Z` : d;
}
