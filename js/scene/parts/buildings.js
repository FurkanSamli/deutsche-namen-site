// Building parts; at = [x, z] is the front-left corner of the footprint.
import { P } from "../geo.js";

function boxFaces(x0, x1, z0, z1, h, y0 = 0) {
  return {
    right: [P(x1, y0, z0), P(x1, y0, z1), P(x1, y0 + h, z1), P(x1, y0 + h, z0)],
    front: [P(x0, y0, z0), P(x1, y0, z0), P(x1, y0 + h, z0), P(x0, y0 + h, z0)],
  };
}

function frontRect(x, y, z, w, h) {
  return [P(x, y, z), P(x + w, y, z), P(x + w, y + h, z), P(x, y + h, z)];
}

function windowRow(sk, pal, x0, x1, z, y, count, w = 9, h = 11) {
  const gap = (x1 - x0 - count * w) / (count + 1);
  return Array.from({ length: count }, (_, i) =>
    sk.polygon(frontRect(x0 + gap + i * (w + gap), y, z, w, h), { wash: pal.window, washOpacity: 0.8, width: 1.2 }));
}

// Long side to the front: the back roof slope is then hidden for any normal pitch, so it is never drawn.
export function house(sk, { at: [x0, z0], w = 70, d = 46, h = 30, rise = 26, windows = 3, floors = 1, door = true,
  wall, roof }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const zm = (z0 + z1) / 2;
  const o = 5; // roof overhang
  const wallColor = wall ?? pal.wall;
  const roofColor = roof ?? pal.roof;
  const { front } = boxFaces(x0, x1, z0, z1, h);
  const gable = [P(x1, 0, z0), P(x1, 0, z1), P(x1, h, z1), P(x1, h + rise, zm), P(x1, h, z0)];
  const roofFront = [P(x0 - o, h - 3, z0 - o), P(x1 + o, h - 3, z0 - o), P(x1 + o, h + rise, zm), P(x0 - o, h + rise, zm)];
  const shapes = [
    sk.polygon(gable, { fill: pal.wallShade ?? wallColor, wash: wallColor, gap: 6, angle: 40 }),
    sk.polygon(front, { wash: wallColor, washOpacity: 0.7 }),
  ];
  for (let f = 0; f < floors; f++) shapes.push(...windowRow(sk, pal, x0, x1, z0, h * (0.25 + f * 0.42), windows));
  if (door) shapes.push(sk.polygon(frontRect(x0 + w * 0.12, 0, z0, 10, 17), { wash: pal.wood, washOpacity: 0.8, width: 1.2 }));
  shapes.push(sk.polygon(roofFront, { fill: roofColor, wash: roofColor, gap: 4, angle: 70, washOpacity: 0.4 }));
  return shapes;
}

function tower(sk, pal, x0, z0, tw, th, spire, color) {
  const x1 = x0 + tw;
  const z1 = z0 + tw;
  const { right, front } = boxFaces(x0, x1, z0, z1, th);
  const apex = P((x0 + x1) / 2, th + spire, (z0 + z1) / 2);
  const o = 3;
  const roofColor = color ?? pal.spire;
  const [cx, cy] = P(x0 + tw / 2, th * 0.78, z0);
  return [
    sk.polygon(right, { fill: pal.wallShade ?? pal.wall, wash: pal.wall, gap: 6, angle: 40 }),
    sk.polygon(front, { wash: pal.wall, washOpacity: 0.7 }),
    sk.circle(cx, cy, tw * 0.42, { wash: pal.window, washOpacity: 0.6, width: 1.2 }),
    sk.polygon(frontRect(x0 + tw * 0.3, th * 0.35, z0, tw * 0.4, th * 0.18), { wash: pal.window, washOpacity: 0.8, width: 1.2 }),
    sk.polygon([P(x1 + o, th, z0 - o), P(x1 + o, th, z1 + o), apex], { fill: roofColor, wash: roofColor, gap: 3.5, angle: 20 }),
    sk.polygon([P(x0 - o, th, z0 - o), P(x1 + o, th, z0 - o), apex], { fill: roofColor, wash: roofColor, gap: 4, angle: 80, washOpacity: 0.35 }),
  ];
}

export function church(sk, { at: [x0, z0], w = 90, d = 44, h = 38, tw = 30, th = 78, spire = 56 }, pal) {
  return [
    ...house(sk, { at: [x0 + tw - 6, z0 + 4], w, d, h, rise: 28, windows: 3, door: false, roof: pal.roof }, pal),
    ...tower(sk, pal, x0, z0, tw, th, spire),
  ];
}

// Gable to the front with a shallow roof. The roof pitch stays below ~59° (KY/KX), so the left slope
// never overlaps the front gable and can simply be drawn after it.
export function chalet(sk, { at: [x0, z0], w = 70, d = 56, h = 44, rise = 17, balcony = true }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const xm = (x0 + x1) / 2;
  const o = 8;
  const drop = (o * rise) / (w / 2);
  const mid = h * 0.5;
  const shapes = [
    sk.polygon([P(x1, 0, z0), P(x1, 0, z1), P(x1, mid, z1), P(x1, mid, z0)], { fill: pal.wallShade, wash: pal.wall, gap: 6, angle: 40 }),
    sk.polygon([P(x1, mid, z0), P(x1, mid, z1), P(x1, h, z1), P(x1, h, z0)], { fill: pal.wood, wash: pal.wood, gap: 4, angle: 80, washOpacity: 0.45 }),
    sk.polygon([P(x0, 0, z0), P(x1, 0, z0), P(x1, mid, z0), P(x0, mid, z0)], { wash: pal.wall, washOpacity: 0.8 }),
    sk.polygon([P(x0, mid, z0), P(x1, mid, z0), P(x1, h, z0), P(xm, h + rise, z0), P(x0, h, z0)],
      { fill: pal.wood, wash: pal.wood, gap: 5, angle: 88, washOpacity: 0.4 }),
    ...windowRow(sk, pal, x0, x1 - w * 0.25, z0, mid * 0.35, 2),
    sk.polygon(frontRect(x1 - w * 0.22, 0, z0, 11, 18), { wash: pal.wood, washOpacity: 0.85, width: 1.2 }),
    ...windowRow(sk, pal, x0, x1, z0, mid + (h - mid) * 0.38, 2, 10, 10),
    sk.polygon(frontRect(xm - 4, h + rise * 0.2, z0, 8, 8), { wash: pal.window, washOpacity: 0.8, width: 1.1 }),
  ];
  if (balcony) {
    const y = mid + 2;
    shapes.push(sk.polygon(frontRect(x0 - 4, y, z0 - 3, w + 8, 9), { fill: pal.balcony, wash: pal.wood, gap: 4.5, angle: 90, weight: 1.6, washOpacity: 0.6 }));
    for (let i = 0; i < 5; i++) {
      const [fx, fy] = P(x0 + 4 + (i * (w - 8)) / 4, y + 11, z0 - 3);
      shapes.push(sk.circle(fx, fy, 6, { wash: pal.flowers, washOpacity: 0.9, width: 1 }));
    }
  }
  shapes.push(
    sk.polygon([P(x0 - o, h - drop, z0 - o), P(xm, h + rise, z0 - o), P(xm, h + rise, z1 + o), P(x0 - o, h - drop, z1 + o)],
      { fill: pal.roof, wash: pal.roof, gap: 4, angle: 15, washOpacity: 0.4 }),
    sk.polygon([P(xm, h + rise, z0 - o), P(x1 + o, h - drop, z0 - o), P(x1 + o, h - drop, z1 + o), P(xm, h + rise, z1 + o)],
      { fill: pal.roof, wash: pal.roof, gap: 3.5, angle: 70, washOpacity: 0.5 }),
  );
  return shapes;
}

// The dome is drawn flat (a silhouette facing the viewer) on the tower's visible top face.
function onion(sk, pal, cx, base, w, h) {
  const d = [
    `M${cx - w * 0.42} ${base}`,
    `C${cx - w * 0.78} ${base - h * 0.3} ${cx - w * 0.5} ${base - h * 0.62} ${cx - w * 0.06} ${base - h * 0.8}`,
    `L${cx} ${base - h}`,
    `L${cx + w * 0.06} ${base - h * 0.8}`,
    `C${cx + w * 0.5} ${base - h * 0.62} ${cx + w * 0.78} ${base - h * 0.3} ${cx + w * 0.42} ${base}`,
    "Z",
  ].join(" ");
  return [
    sk.path(d, { fill: pal.onion, wash: pal.onion, gap: 3.2, angle: 70, washOpacity: 0.55 }),
    sk.line([cx, base - h], [cx, base - h - 14], { width: 1.6 }),
    sk.line([cx - 5, base - h - 9], [cx + 5, base - h - 9], { width: 1.4 }),
  ];
}

export function onionChurch(sk, { at: [x0, z0], w = 92, d = 46, h = 40, tw = 30, th = 104, dome = 50 }, pal) {
  const x1 = x0 + tw;
  const z1 = z0 + tw;
  const { right, front } = boxFaces(x0, x1, z0, z1, th);
  const [cx, cy] = P(x0 + tw / 2, th * 0.8, z0);
  const [ox, oy] = P(x0 + tw / 2, th, z0 + tw / 2);
  return [
    ...house(sk, { at: [x0 + tw - 6, z0 + 5], w, d, h, rise: 30, windows: 3, door: false }, pal),
    sk.polygon(right, { fill: pal.wallShade, wash: pal.wall, gap: 6, angle: 40 }),
    sk.polygon(front, { wash: pal.wall, washOpacity: 0.8 }),
    sk.polygon([P(x0, th, z0), P(x1, th, z0), P(x1, th, z1), P(x0, th, z1)], { wash: pal.wallShade, washOpacity: 0.6, width: 1.3 }),
    sk.circle(cx, cy, tw * 0.45, { wash: pal.clock, washOpacity: 0.9, width: 1.3 }),
    sk.line([cx, cy], [cx, cy - tw * 0.16], { width: 1.3 }),
    sk.line([cx, cy], [cx + tw * 0.12, cy + 2], { width: 1.3 }),
    sk.polygon(frontRect(x0 + tw * 0.32, th * 0.42, z0, tw * 0.36, th * 0.16), { wash: pal.window, washOpacity: 0.8, width: 1.2 }),
    sk.polygon(frontRect(x0 + tw * 0.3, 0, z0, tw * 0.4, 20), { wash: pal.wood, washOpacity: 0.85, width: 1.2 }),
    ...onion(sk, pal, ox, oy + 2, tw * 1.15, dome),
  ];
}
