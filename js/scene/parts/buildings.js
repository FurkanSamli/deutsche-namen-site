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
