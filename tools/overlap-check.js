// Placement rules for one scene: footprints, areas, paths, facade openings and overlaps on screen.
// Pure JavaScript (own rasterizer), so tools/overlap.mjs runs it in Node and tools/contact.html in the browser.
import { partList } from "../js/scene/compose.js?v=202612121417";
import { ALLOWED, MARGIN, insideTile } from "../js/scene/layout.js?v=202612121417";
import { TILE } from "../js/scene/geo.js?v=202612121417";

const W = 1000;
const H = 620;
const TOLERANCE = 12; // shared screen cells allowed between two parts (wobble of the hand-drawn outlines)
const POLES = ["pole"];

const label = (p) => `${p.name}${p.params.at ? `@${p.params.at.join(",")}` : ""}`;

// ---- ground geometry ----
const gap = (a, b) => Math.max(b[0] - a[2], a[0] - b[2], b[1] - a[3], a[1] - b[3]);

function distToSegment([px, pz], [ax, az], [bx, bz]) {
  const [dx, dz] = [bx - ax, bz - az];
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(px - ax - t * dx, pz - az - t * dz);
}

function inPolygon([x, z], poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

// Ground distance from a point to an area footprint (0 inside).
function areaDistance(pt, fp) {
  let best = Infinity;
  for (const r of fp.rects ?? []) best = Math.min(best, Math.max(0, r[0] - pt[0], pt[0] - r[2], r[1] - pt[1], pt[1] - r[3]));
  for (const poly of fp.polys ?? []) {
    if (inPolygon(pt, poly)) return 0;
    for (let i = 0; i < poly.length; i++) best = Math.min(best, distToSegment(pt, poly[i], poly[(i + 1) % poly.length]));
  }
  for (const { points, width } of fp.bands ?? []) {
    for (let i = 0; i + 1 < points.length; i++) best = Math.min(best, Math.max(0, distToSegment(pt, points[i], points[i + 1]) - width / 2));
  }
  return best;
}

function rectTouchesArea(r, fp, margin) {
  for (let x = r[0]; x <= r[2] + 0.01; x += Math.min(3, r[2] - r[0] || 3)) {
    for (let z = r[1]; z <= r[3] + 0.01; z += Math.min(3, r[3] - r[1] || 3)) {
      if (areaDistance([x, z], fp) < margin) return true;
    }
  }
  return false;
}

const onEdge = ([x, z]) => x <= TILE.x0 + 2 || x >= TILE.x1 - 2 || z <= 2 || z >= TILE.depth - 2;

// ---- screen raster ----
function parsePath(d) {
  const tokens = d.match(/[MLCQZmlcqz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [];
  const subpaths = [];
  let cur = null;
  let pos = [0, 0];
  let cmd = null;
  let i = 0;
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === "M") { pos = [num(), num()]; cur = [pos]; subpaths.push(cur); cmd = "L"; }
    else if (cmd === "L") { pos = [num(), num()]; cur.push(pos); }
    else if (cmd === "C" || cmd === "Q") {
      const pts = cmd === "C" ? [[num(), num()], [num(), num()], [num(), num()]] : [[num(), num()], [num(), num()]];
      const p0 = pos;
      for (let k = 1; k <= 8; k++) {
        const t = k / 8;
        const u = 1 - t;
        const q = cmd === "C"
          ? [0, 1].map((a) => u * u * u * p0[a] + 3 * u * u * t * pts[0][a] + 3 * u * t * t * pts[1][a] + t * t * t * pts[2][a])
          : [0, 1].map((a) => u * u * p0[a] + 2 * u * t * pts[0][a] + t * t * pts[1][a]);
        cur.push(q);
      }
      pos = pts[pts.length - 1];
    } else if (cmd === "Z" || cmd === "z") { if (cur) cur.push(cur[0]); cmd = null; }
    else throw new Error(`path command ${cmd} not supported`);
  }
  return subpaths;
}

class Mask {
  constructor() { this.cells = new Uint8Array(W * H); this.box = [W, H, -1, -1]; }
  set(x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    this.cells[y * W + x] = 1;
    const b = this.box;
    if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y;
  }
  // Nonzero fill of closed outlines, sampled at cell centres.
  fill(subpaths) {
    const edges = subpaths.flatMap((pts) => pts.slice(1).map((p, k) => [pts[k], p]));
    const ys = subpaths.flat().map((p) => p[1]);
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(H - 1, Math.ceil(Math.max(...ys))); y++) {
      const yc = y + 0.5;
      const hits = [];
      for (const [[ax, ay], [bx, by]] of edges) {
        if ((ay <= yc) !== (by <= yc)) hits.push([ax + ((yc - ay) * (bx - ax)) / (by - ay), by > ay ? 1 : -1]);
      }
      hits.sort((a, b) => a[0] - b[0]);
      let wind = 0;
      for (let k = 0; k < hits.length - 1; k++) {
        wind += hits[k][1];
        if (wind !== 0) for (let x = Math.ceil(hits[k][0] - 0.5); x <= Math.floor(hits[k + 1][0] - 0.5); x++) this.set(x, y);
      }
    }
  }
  stroke(subpaths, width) {
    const r = width / 2 + 0.25;
    for (const pts of subpaths) {
      for (let k = 0; k + 1 < pts.length; k++) {
        const [a, b] = [pts[k], pts[k + 1]];
        for (let y = Math.floor(Math.min(a[1], b[1]) - r); y <= Math.ceil(Math.max(a[1], b[1]) + r); y++) {
          for (let x = Math.floor(Math.min(a[0], b[0]) - r); x <= Math.ceil(Math.max(a[0], b[0]) + r); x++) {
            if (distToSegment([x + 0.5, y + 0.5], a, b) <= r) this.set(x, y);
          }
        }
      }
    }
  }
  count(other, limit = Infinity) {
    const [a, b] = [this.box, other.box];
    let n = 0;
    for (let y = Math.max(a[1], b[1]); y <= Math.min(a[3], b[3]); y++) {
      for (let x = Math.max(a[0], b[0]); x <= Math.min(a[2], b[2]); x++) {
        if (this.cells[y * W + x] && other.cells[y * W + x] && ++n > limit) return n;
      }
    }
    return n;
  }
}

// What a part covers on screen: its paper areas, or the tint of shapes without one, plus every ink outline.
function silhouette(part) {
  const m = new Mask();
  for (const s of part.shapes) {
    const area = s.under ?? s.wash;
    if (area) m.fill(parsePath(area.d));
    for (const o of s.outline) m.stroke(parsePath(o.d), o.width);
  }
  return m;
}

function polygonMask(pts) {
  const m = new Mask();
  m.fill([[...pts, pts[0]]]);
  return m;
}

const bbox = (pts) => [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))];

// ---- the rules ----
export function checkScene(config) {
  const parts = partList(config);
  const problems = [];
  const report = (a, b, rule) => problems.push({ scene: config.id, a: a && label(a), b: b && label(b), rule });
  const standing = parts.filter((p) => p.kind === "solid");
  const areas = parts.filter((p) => p.kind === "area");

  // 1. footprints: inside the tile, apart from each other, off paths and water unless allowed there
  for (const p of standing) for (const r of p.foot.rects) if (!insideTile(r)) report(p, null, "footprint outside the tile");
  standing.forEach((a, i) => standing.slice(i + 1).forEach((b) => {
    const close = a.foot.rects.some((ra) => b.foot.rects.some((rb) => gap(ra, rb) < MARGIN));
    if (close) report(a, b, `footprints closer than ${MARGIN}`);
  }));
  // A path may run up to the building it leads to.
  const leadsTo = (a, p) => a.type === "road" && p.type === "building"
    && a.foot.bands.some((b) => [b.points[0], b.points[b.points.length - 1]].some((e) => areaDistance(e, p.foot) <= 14));
  for (const p of standing) {
    for (const a of areas) {
      if ((ALLOWED[a.type] ?? []).includes(p.type) || leadsTo(a, p)) continue;
      if (p.foot.rects.some((r) => rectTouchesArea(r, a.foot, MARGIN))) report(p, a, `stands on ${a.type}`);
    }
  }

  // 2. paths and rivers connect things; roads cross water only on a bridge
  const water = areas.filter((a) => a.type === "water");
  const buildings = standing.filter((p) => p.type === "building");
  const bridges = standing.filter((p) => p.type === "bridge");
  const squares = areas.filter((a) => a.type === "square");
  for (const a of areas) {
    for (const band of a.foot.bands ?? []) {
      const ends = [band.points[0], band.points[band.points.length - 1]];
      for (const end of ends) {
        const near = (list, d) => list.some((p) => areaDistance(end, p.foot) <= d);
        const ok = a.type === "road"
          ? onEdge(end) || near(buildings, 14) || near(squares, 2) || near(bridges, 4)
          : onEdge(end) || water.some((w) => w !== a && areaDistance(end, w.foot) === 0);
        if (!ok) report(a, null, `${a.type} ends nowhere at ${end.map(Math.round).join(",")}`);
      }
      if (a.type !== "road") continue;
      for (let i = 0; i + 1 < band.points.length; i++) {
        const [p, q] = [band.points[i], band.points[i + 1]];
        const steps = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3);
        for (let k = 0; k <= steps; k++) {
          const pt = [p[0] + ((q[0] - p[0]) * k) / steps, p[1] + ((q[1] - p[1]) * k) / steps];
          const wet = water.find((w) => areaDistance(pt, w.foot) === 0);
          if (wet && !bridges.some((b) => areaDistance(pt, b.foot) <= 2)) {
            report(a, wet, "road crosses water without a bridge");
            k = steps; i = band.points.length;
          }
        }
      }
    }
  }

  // 3. doors and windows: inside their facade, clear of its corners, never on top of each other
  for (const p of standing) {
    const faces = p.shapes.filter((s) => s.role === "face").map((s) => bbox(s.pts));
    const openings = p.shapes.filter((s) => s.role === "opening").map((s) => bbox(s.pts));
    for (const o of openings) {
      const [cx, cy] = [(o[0] + o[2]) / 2, (o[1] + o[3]) / 2];
      const f = faces.find((r) => cx >= r[0] && cx <= r[2] && cy >= r[1] && cy <= r[3]);
      if (!f) report(p, null, "opening outside its facade");
      else if (o[0] < f[0] + 2 || o[2] > f[2] - 2 || o[3] > f[3] + 0.5 || o[1] < f[1] + 1) report(p, null, "opening touches a facade corner");
    }
    openings.forEach((a, i) => openings.slice(i + 1).forEach((b) => {
      if (a[0] < b[2] + 1 && b[0] < a[2] + 1 && a[1] < b[3] + 1 && b[1] < a[3] + 1) report(p, null, "openings overlap");
    }));
  }

  // 4. on screen: nothing covers anything else; a front face (doors, windows) never
  const drawn = parts.filter((p) => p.kind === "solid" || p.kind === "air").sort((a, b) => a.rank - b.rank);
  const masks = new Map(drawn.map((p) => [p, silhouette(p)]));
  const exempt = (a, b) => (a.type === "tree" && b.type === "tree")
    || (a.kind === "air" && POLES.includes(b.type)) || (b.kind === "air" && POLES.includes(a.type));
  drawn.forEach((back, i) => drawn.slice(i + 1).forEach((front) => {
    if (exempt(back, front)) return;
    const shared = masks.get(back).count(masks.get(front), 400);
    if (shared <= TOLERANCE) return;
    const faces = back.shapes.filter((s) => s.role === "face");
    const onFace = faces.some((s) => polygonMask(s.pts).count(masks.get(front)) > TOLERANCE);
    report(front, back, onFace ? "covers the front face of" : `overlaps on screen (${shared >= 400 ? "400+" : shared} cells)`);
  }));

  return problems;
}

export const format = (p) => `${p.scene}: ${p.a ?? ""}${p.b ? ` × ${p.b}` : ""} — ${p.rule}`;
