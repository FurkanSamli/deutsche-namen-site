// Placement rules of scene parts: ground footprints, part kinds, drawing order and facade slots.
// Shared by compose.js (drawing order) and tools/overlap-check.js (the rules a scene must pass).
import { TILE } from "./geo.js?v=202612122158";

export const MARGIN = 6; // minimum ground gap between two footprints

// Footprints live on the ground plane (x, z): rects [x0, z0, x1, z1], bands (centre line + width), polygons.
export const rect = (x, z, w, d) => ({ rects: [[x, z, x + w, z + d]] });
export const around = (x, z, w, d = w) => ({ rects: [[x - w / 2, z - d / 2, x + w / 2, z + d / 2]] });

// Part kinds, set on the part functions so the defaults of a footprint stay next to the drawing code:
// backdrop = rises behind the tile; area = flat on the ground (what may stand on it is in ALLOWED);
// solid = stands on the tile; air = hangs between solids (bunting).
export function backdrop(fn) { fn.kind = "backdrop"; return fn; }
export function area(fn, type, foot) { Object.assign(fn, { kind: "area", type, foot }); return fn; }
export function solid(fn, foot, type = "thing") { Object.assign(fn, { kind: "solid", type, foot }); return fn; }
export function air(fn, depth) { Object.assign(fn, { kind: "air", depthOf: depth }); return fn; }

// Which solid types may stand on an area; everything else keeps MARGIN away from it.
export const ALLOWED = {
  water: ["bridge", "punt"],
  road: ["bridge"],
  square: ["well", "tree", "pole", "statue"],
  field: ["sheep", "cow", "horse"],
  heath: ["tree", "sheep", "horse"],
  vineyard: [],
  dike: ["sheep"],
};

export const footprint = (fn, params) => fn.foot?.(params) ?? null;

// The nearest ground z of a footprint: solids are drawn back to front by it (painter's algorithm).
// For two parts side by side in x this order can be wrong, but the checker allows no screen overlap,
// so the order never shows.
export function frontEdge(fp) {
  if (!fp) return Infinity;
  const zs = [
    ...(fp.rects ?? []).map((r) => r[1]),
    ...(fp.polys ?? []).flatMap((p) => p.map(([, z]) => z)),
    ...(fp.bands ?? []).flatMap((b) => b.points.map(([, z]) => z - b.width / 2)),
  ];
  return Math.min(...zs);
}

// Layers draw in this order; inside "solid" the order is by front edge, back first.
export const LAYER = { backdrop: 0, tile: 1, area: 2, solid: 3, air: 3 };
// Areas on top of each other (a road over a field, a bridge deck over water) keep this order.
export const AREA_ORDER = { field: 0, heath: 0, vineyard: 0, dike: 1, water: 2, road: 3, square: 4 };

export function insideTile([x0, z0, x1, z1]) {
  return x0 >= TILE.x0 && x1 <= TILE.x1 && z0 >= 0 && z1 <= TILE.depth;
}

// Doors and windows sit centred in equal slots across a facade, never closer than `edge` to a corner,
// so they can neither overlap each other nor the corner posts. Returns the slot centres and the slot width.
export function slots(x0, x1, n, edge = 5) {
  const w = (x1 - x0 - 2 * edge) / n;
  return { w, at: Array.from({ length: n }, (_, i) => x0 + edge + w * (i + 0.5)) };
}

// Marks a shape as a building's front face or as a door/window, with its screen corners, for the checker.
export const tag = (shape, role, pts) => Object.assign(shape, { role, pts });
