// Building parts; at = [x, z] is the front-left corner of the footprint.
import { P } from "../geo.js?v=202612121233";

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
  wall, roof, roofGap = 4, roofAngle = 70, o = 5 }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const zm = (z0 + z1) / 2;
  const wallColor = wall ?? pal.wall;
  const roofColor = roof ?? pal.roof;
  const { front } = boxFaces(x0, x1, z0, z1, h);
  const gable = [P(x1, 0, z0), P(x1, 0, z1), P(x1, h, z1), P(x1, h + rise, zm), P(x1, h, z0)];
  const roofFront = [P(x0 - o, h - 3, z0 - o), P(x1 + o, h - 3, z0 - o), P(x1 + o, h + rise, zm), P(x0 - o, h + rise, zm)];
  const shapes = [
    sk.polygon(gable, { fill: wall ? undefined : pal.wallShade, wash: wallColor, gap: 6, angle: 40 }),
    sk.polygon(front, { wash: wallColor, washOpacity: 0.7 }),
  ];
  for (let f = 0; f < floors; f++) shapes.push(...windowRow(sk, pal, x0, x1, z0, h * (0.25 + f * 0.42), windows));
  if (door) shapes.push(sk.polygon(frontRect(x0 + w * 0.12, 0, z0, 10, 17), { wash: pal.wood, washOpacity: 0.8, width: 1.2 }));
  shapes.push(sk.polygon(roofFront, { fill: roofColor, wash: roofColor, gap: roofGap, angle: roofAngle, washOpacity: 0.4 }));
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

// Shared gable-front body. rise / (w / 2) must stay below KY / KX (~59°), otherwise the left roof slope
// would overlap the gable and the simple drawing order breaks.
function gableFront(sk, pal, { x0, z0, w, d, h, rise, o = 6, wall, side, roof, roofGap = 4, roofAngle = 15 }) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const xm = (x0 + x1) / 2;
  const drop = (o * rise) / (w / 2);
  const roofColor = roof ?? pal.roof;
  return {
    x1, z1, xm,
    walls: [
      sk.polygon([P(x1, 0, z0), P(x1, 0, z1), P(x1, h, z1), P(x1, h, z0)], { fill: side ?? pal.wallShade, wash: wall ?? pal.wall, gap: 6, angle: 40 }),
      sk.polygon([P(x0, 0, z0), P(x1, 0, z0), P(x1, h, z0), P(xm, h + rise, z0), P(x0, h, z0)], { wash: wall ?? pal.wall, washOpacity: 0.8 }),
    ],
    roofs: [
      sk.polygon([P(x0 - o, h - drop, z0 - o), P(xm, h + rise, z0 - o), P(xm, h + rise, z1 + o), P(x0 - o, h - drop, z1 + o)],
        { fill: roofColor, wash: roofColor, gap: roofGap, angle: roofAngle, washOpacity: 0.4 }),
      sk.polygon([P(xm, h + rise, z0 - o), P(x1 + o, h - drop, z0 - o), P(x1 + o, h - drop, z1 + o), P(xm, h + rise, z1 + o)],
        { fill: roofColor, wash: roofColor, gap: roofGap - 0.5, angle: 70, washOpacity: 0.5 }),
    ],
  };
}

export function halfTimbered(sk, { at: [x0, z0], w = 58, d = 50, h = 44, rise = 40, wall, roof }, pal) {
  const g = gableFront(sk, pal, { x0, z0, w, d, h, rise, o: 5, wall, roof });
  const beam = { width: 2.3, stroke: pal.timber };
  const mid = h / 2;
  const at = (x, y) => P(x, y, z0);
  const timber = [
    sk.line(at(x0, mid), at(g.x1, mid), beam),
    sk.line(at(x0, h), at(g.x1, h), beam),
    ...[0.33, 0.66].map((f) => sk.line(at(x0 + w * f, 0), at(x0 + w * f, h), beam)),
    sk.line(at(x0, mid), at(x0 + w * 0.33, h), beam),
    sk.line(at(g.x1, mid), at(x0 + w * 0.66, h), beam),
    sk.line(at(g.xm, h), at(g.xm, h + rise * 0.8), beam),
    sk.line(at(x0 + w * 0.22, h + rise * 0.45), at(g.x1 - w * 0.22, h + rise * 0.45), beam),
    sk.line(P(g.x1, mid, z0), P(g.x1, mid, g.z1), beam),
    sk.line(P(g.x1, 0, z0 + d / 2), P(g.x1, h, z0 + d / 2), beam),
  ];
  return [
    ...g.walls,
    ...timber,
    ...windowRow(sk, pal, x0, x0 + w * 0.33, z0, mid * 0.35, 1),
    sk.polygon(frontRect(x0 + w * 0.42, 0, z0, 10, 17), { wash: pal.wood, washOpacity: 0.85, width: 1.2 }),
    ...windowRow(sk, pal, x0 + w * 0.66, g.x1, z0, mid * 0.35, 1),
    ...windowRow(sk, pal, x0, g.x1, z0, mid + mid * 0.3, 3, 8, 10),
    ...g.roofs,
  ];
}

// Brick facade with a stepped gable (Hanseatic brick gothic): pointed windows, horizontal brick hatching.
export function brickGable(sk, { at: [x0, z0], w = 56, d = 44, h = 50, rise = 42, steps = 4, rows = 2 }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const xm = (x0 + x1) / 2;
  const sh = rise / (steps + 1);
  const sw = w / 2 / (steps + 1);
  const right = [];
  for (let k = 1; k <= steps; k++) right.push([x1 - (k - 1) * sw, h + k * sh], [x1 - k * sw, h + k * sh]);
  right.push([x1 - steps * sw, h + rise], [xm, h + rise]);
  const left = right.map(([x, y]) => [2 * xm - x, y]).reverse();
  const facade = [[x0, 0], [x1, 0], [x1, h], ...right, ...left.slice(1), [x0, h]].map(([x, y]) => P(x, y, z0));
  const ridge = (z) => P(xm, h + rise * 0.92, z);
  const shapes = [
    sk.polygon([P(x1, 0, z0), P(x1, 0, z1), P(x1, h, z1), P(x1, h, z0)], { fill: pal.brickShade ?? pal.brick, wash: pal.brick, gap: 3.5, angle: 0, washOpacity: 0.55 }),
    sk.polygon([ridge(z0 + 2), P(x1, h, z0 + 2), P(x1, h, z1), ridge(z1)], { fill: pal.roof, wash: pal.roof, gap: 3.5, angle: 70, washOpacity: 0.5 }),
    sk.polygon(facade, { fill: pal.brick, wash: pal.brick, gap: 4, angle: 0, washOpacity: 0.45 }),
  ];
  const ww = 8;
  for (let r = 0; r < rows; r++) {
    const y = 6 + r * (h / rows);
    for (let i = 0; i < 3; i++) {
      const x = x0 + (w * (i + 0.5)) / 3 - ww / 2;
      shapes.push(sk.polygon([P(x, y, z0), P(x + ww, y, z0), P(x + ww, y + 13, z0), P(x + ww / 2, y + 18, z0), P(x, y + 13, z0)],
        { wash: pal.window, washOpacity: 0.85, width: 1.1 }));
    }
  }
  shapes.push(sk.polygon([P(xm - 3, h + rise * 0.3, z0), P(xm + 3, h + rise * 0.3, z0), P(xm + 3, h + rise * 0.6, z0), P(xm, h + rise * 0.7, z0), P(xm - 3, h + rise * 0.6, z0)],
    { wash: pal.window, washOpacity: 0.7, width: 1 }));
  return shapes;
}

function crenels(x0, x1, y, z, n = 7, depth = 6) {
  const pts = [];
  const step = (x1 - x0) / (2 * n - 1);
  for (let i = 0; i < 2 * n - 1; i++) {
    const top = i % 2 === 0 ? y + depth : y;
    pts.push(P(x1 - i * step, top, z), P(x1 - (i + 1) * step, top, z));
  }
  return pts;
}

// Castle on raised ground (elev): crenellated front wall, keep, and a hall behind the wall.
export function castle(sk, { at: [x0, z0], w = 120, d = 70, h = 34, elev = 0, keep = { tw: 30, th: 96, roof: "pointed" }, hall = "stone" }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const e = elev;
  const stone = { fill: pal.stoneShade ?? pal.wallShade, wash: pal.stone ?? pal.wall, gap: 5, angle: 40 };
  const shapes = [];
  // keep (back left)
  const kx = x0 + 12;
  const kz = z0 + d * 0.4;
  const { tw, th } = keep;
  const k = boxFaces(kx, kx + tw, kz, kz + tw, th, e);
  shapes.push(sk.polygon(k.right, stone), sk.polygon(k.front, { ...stone, fill: undefined, washOpacity: 0.8 }));
  shapes.push(sk.polygon(frontRect(kx + tw * 0.35, e + th * 0.6, kz, tw * 0.3, 14), { wash: pal.window, washOpacity: 0.85, width: 1.1 }));
  if (keep.roof === "pointed") {
    const apex = P(kx + tw / 2, e + th + 46, kz + tw / 2);
    shapes.push(sk.polygon([P(kx + tw + 3, e + th, kz - 3), P(kx + tw + 3, e + th, kz + tw + 3), apex], { fill: pal.spire ?? pal.roof, wash: pal.spire ?? pal.roof, gap: 3.5, angle: 20 }));
    shapes.push(sk.polygon([P(kx - 3, e + th, kz - 3), P(kx + tw + 3, e + th, kz - 3), apex], { fill: pal.spire ?? pal.roof, wash: pal.spire ?? pal.roof, gap: 4, angle: 80, washOpacity: 0.35 }));
  } else {
    shapes.push(sk.polygon([P(kx, e + th, kz), P(kx + tw, e + th, kz), P(kx + tw, e + th, kz + tw), P(kx, e + th, kz + tw)], { wash: pal.stoneShade ?? pal.wallShade, width: 1.2 }));
    shapes.push(sk.polygon([P(kx, e + th, kz), ...crenels(kx, kx + tw, e + th, kz, 3, 7).reverse(), P(kx + tw, e + th, kz)], { wash: pal.stone ?? pal.wall, width: 1.2 }));
  }
  // hall (back right)
  const hx = x0 + tw + 30;
  const hz = z0 + d * 0.45;
  const hw = w * 0.5;
  const hh = h + 30;
  const hb = boxFaces(hx, hx + hw, hz, hz + d * 0.4, hh, e);
  const hallWall = hall === "timber" ? { wash: pal.wall, washOpacity: 0.85 } : { ...stone, fill: undefined, washOpacity: 0.8 };
  shapes.push(sk.polygon(hb.right, stone), sk.polygon(hb.front, hallWall));
  if (hall === "timber") {
    const beam = { width: 2, stroke: pal.timber };
    for (const f of [0.25, 0.5, 0.75]) shapes.push(sk.line(P(hx + hw * f, e + hh * 0.5, hz), P(hx + hw * f, e + hh, hz), beam));
    shapes.push(sk.line(P(hx, e + hh * 0.5, hz), P(hx + hw, e + hh * 0.5, hz), beam));
    shapes.push(sk.line(P(hx, e + hh * 0.5, hz), P(hx + hw * 0.25, e + hh, hz), beam), sk.line(P(hx + hw, e + hh * 0.5, hz), P(hx + hw * 0.75, e + hh, hz), beam));
  }
  shapes.push(...windowRow(sk, pal, hx, hx + hw, hz, e + hh * 0.62, 3, 7, 9));
  const zm = hz + d * 0.2;
  shapes.push(sk.polygon([P(hx - 3, e + hh - 2, hz - 3), P(hx + hw + 3, e + hh - 2, hz - 3), P(hx + hw + 3, e + hh + 22, zm), P(hx - 3, e + hh + 22, zm)],
    { fill: pal.roof, wash: pal.roof, gap: 4, angle: 70, washOpacity: 0.45 }));
  // front wall with crenels and a gate
  const fw = boxFaces(x0, x1, z0, z1, h, e);
  shapes.push(sk.polygon(fw.right, stone));
  shapes.push(sk.polygon([P(x0, e, z0), P(x1, e, z0), ...crenels(x0, x1, e + h, z0, 8), P(x0, e, z0)].filter(Boolean), { ...stone, fill: undefined, washOpacity: 0.85 }));
  const gx = x0 + w * 0.45;
  shapes.push(sk.path(`M${P(gx, e, z0).join(" ")} L${P(gx, e + 16, z0).join(" ")} Q${P(gx + 9, e + 25, z0).join(" ")} ${P(gx + 18, e + 16, z0).join(" ")} L${P(gx + 18, e, z0).join(" ")} Z`,
    { wash: pal.wood, washOpacity: 0.85, width: 1.2 }));
  return shapes;
}

// Twin west towers with spires and a long nave (Magdeburg-like).
export function cathedral(sk, { at: [x0, z0], w = 100, d = 48, h = 52, tw = 26, th = 124, spire = 64 }, pal) {
  const nave = house(sk, { at: [x0 + 2 * tw + 2, z0 + 6], w, d, h, rise: 36, windows: 4, door: false }, pal);
  const [px, py] = P(x0 + tw + 1, 0, z0);
  return [
    ...nave,
    ...tower(sk, pal, x0 + tw + 4, z0, tw, th, spire),
    ...tower(sk, pal, x0, z0, tw, th, spire),
    sk.polygon([[px - 8, py - 44], [px + 12, py - 44], [px + 2, py - 64]], { wash: pal.wall, washOpacity: 0.8, width: 1.2 }),
  ];
}

export function windmill(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = P(x, 0, z);
  const s = size;
  const top = by - 74 * s;
  const shapes = [
    sk.polygon([[bx - 19 * s, by], [bx + 19 * s, by], [bx + 11 * s, top], [bx - 11 * s, top]], { fill: pal.wallShade, wash: pal.wall, gap: 6, angle: 40, washOpacity: 0.85 }),
    sk.polygon([[bx - 5 * s, by], [bx + 5 * s, by], [bx + 5 * s, by - 14 * s], [bx - 5 * s, by - 14 * s]], { wash: pal.wood, washOpacity: 0.85, width: 1.1 }),
    sk.circle(bx, by - 42 * s, 7 * s, { wash: pal.window, washOpacity: 0.8, width: 1 }),
    sk.path(`M${bx - 14 * s} ${top} Q${bx} ${top - 26 * s} ${bx + 14 * s} ${top} Z`, { fill: pal.roof, wash: pal.roof, gap: 3, angle: 70 }),
  ];
  const hub = [bx, top - 6 * s];
  for (const a of [20, 110, 200, 290]) {
    const r = (a * Math.PI) / 180;
    const [ux, uy] = [Math.cos(r), Math.sin(r)];
    const [vx, vy] = [-uy, ux];
    const p = (along, across) => [hub[0] + ux * along * s + vx * across * s, hub[1] + uy * along * s + vy * across * s];
    shapes.push(sk.line(hub, p(62, 0), { width: 1.6 }));
    shapes.push(sk.polygon([p(14, 2), p(62, 2), p(62, 12), p(14, 12)], { fill: pal.sail ?? pal.wood, fillStyle: "cross-hatch", gap: 4, angle: a, weight: 0.9, width: 1.1, under: false }));
  }
  shapes.push(sk.circle(hub[0], hub[1], 6 * s, { wash: pal.wood, washOpacity: 0.9, width: 1.2 }));
  return shapes;
}

// Mine headframe: two lattice posts, a slanted strut and two rope wheels on top.
export function headframe(sk, { at: [x, z], height = 130, color }, pal) {
  const [bx, by] = P(x, 0, z);
  const steel = color ?? pal.steel;
  const top = by - height;
  const post = (x0, x1) => sk.polygon([[x0 - 2.5, by], [x0 + 2.5, by], [x1 + 2.5, top], [x1 - 2.5, top]], { fill: steel, wash: steel, gap: 2.5, angle: 0, washOpacity: 0.6, width: 1.3 });
  const shapes = [post(bx - 18, bx - 10), post(bx + 18, bx + 10)];
  for (let k = 1; k <= 4; k++) {
    const y = by - (height * k) / 5;
    const f = k / 5;
    const l = bx - 18 + 8 * f;
    const r = bx + 18 - 8 * f;
    shapes.push(sk.line([l, y], [r, y], { width: 1.4, stroke: steel }));
    if (k < 5) shapes.push(sk.line([l, y], [bx + 18 - 8 * ((k + 1) / 5), by - (height * (k + 1)) / 5], { width: 1, stroke: steel }));
  }
  shapes.push(sk.polygon([[bx + 54, by], [bx + 60, by], [bx + 14, top + 6], [bx + 10, top + 2]], { fill: steel, wash: steel, gap: 2.5, angle: 0, washOpacity: 0.6, width: 1.3 }));
  shapes.push(sk.line([bx - 16, top], [bx + 16, top], { width: 2.4 }));
  shapes.push(sk.circle(bx - 7, top - 11, 22, { width: 1.6 }), sk.circle(bx + 9, top - 11, 22, { width: 1.6 }));
  shapes.push(sk.circle(bx - 7, top - 11, 4, { wash: steel, washOpacity: 0.9, width: 1 }), sk.circle(bx + 9, top - 11, 4, { wash: steel, washOpacity: 0.9, width: 1 }));
  return shapes;
}

export function lighthouse(sk, { at: [x, z], height = 150, bands = 5 }, pal) {
  const [bx, by] = P(x, 0, z);
  const top = by - height;
  const wAt = (y) => 16 - (6 * (by - y)) / height;
  const shapes = [];
  for (let i = 0; i < bands; i++) {
    const y0 = by - (height * i) / bands;
    const y1 = by - (height * (i + 1)) / bands;
    const red = i % 2 === 0;
    shapes.push(sk.polygon([[bx - wAt(y0), y0], [bx + wAt(y0), y0], [bx + wAt(y1), y1], [bx - wAt(y1), y1]],
      { fill: red ? pal.red : undefined, wash: red ? pal.red : pal.white, washOpacity: 0.85, gap: 3, angle: 10, width: 1.4 }));
  }
  shapes.push(sk.polygon([[bx - 16, top], [bx + 16, top], [bx + 16, top - 5], [bx - 16, top - 5]], { wash: pal.ink ?? "#2B2620", washOpacity: 0.8, width: 1.2 }));
  shapes.push(sk.polygon([[bx - 8, top - 5], [bx + 8, top - 5], [bx + 8, top - 22], [bx - 8, top - 22]], { wash: pal.light, washOpacity: 0.95, width: 1.2 }));
  shapes.push(sk.path(`M${bx - 11} ${top - 22} Q${bx} ${top - 38} ${bx + 11} ${top - 22} Z`, { fill: pal.red, wash: pal.red, gap: 2.5, angle: 70 }));
  shapes.push(sk.polygon([[bx - 4, by], [bx + 4, by], [bx + 4, by - 13], [bx - 4, by - 13]], { wash: pal.wood, washOpacity: 0.85, width: 1 }));
  return shapes;
}

export function tvTower(sk, { at: [x, z], height = 300 }, pal) {
  const [bx, by] = P(x, 0, z);
  const y = (f) => by - height * f;
  const shapes = [
    sk.polygon([[bx - 10, by], [bx + 10, by], [bx + 4, y(0.66)], [bx - 4, y(0.66)]], { fill: pal.concreteShade, wash: pal.concrete, gap: 4, angle: 80, washOpacity: 0.7 }),
    sk.polygon([[bx - 3, y(0.74)], [bx + 3, y(0.74)], [bx + 2, y(0.84)], [bx - 2, y(0.84)]], { wash: pal.concrete, washOpacity: 0.8, width: 1.3 }),
    sk.circle(bx, y(0.705), 48, { fill: pal.sphere, wash: pal.concrete, gap: 3.5, angle: 50, washOpacity: 0.8 }),
    sk.polygon([[bx - 24, y(0.7)], [bx + 24, y(0.7)], [bx + 23, y(0.69)], [bx - 23, y(0.69)]], { wash: pal.window, washOpacity: 0.8, width: 1 }),
  ];
  for (let i = 0; i < 4; i++) {
    const y0 = y(0.84 + i * 0.04);
    shapes.push(sk.polygon([[bx - 1.6, y0], [bx + 1.6, y0], [bx + 1.4, y0 - height * 0.04], [bx - 1.4, y0 - height * 0.04]],
      { wash: i % 2 ? pal.white : pal.red, washOpacity: 0.95, width: 1 }));
  }
  return shapes;
}

// Block of flats with a flat roof and a window grid.
export function apartment(sk, { at: [x0, z0], w = 64, d = 40, h = 84, floors = 5, cols = 4, wall }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const { right, front } = boxFaces(x0, x1, z0, z1, h);
  const color = wall ?? pal.wall;
  const shapes = [
    sk.polygon(right, { fill: pal.wallShade, wash: color, gap: 6, angle: 40 }),
    sk.polygon(front, { wash: color, washOpacity: 0.8 }),
    sk.polygon([P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1)], { wash: pal.wallShade, washOpacity: 0.7, width: 1.3 }),
  ];
  for (let f = 0; f < floors; f++) shapes.push(...windowRow(sk, pal, x0, x1, z0, 8 + (f * (h - 10)) / floors, cols, 7, 9));
  return shapes;
}

// Harbor gantry crane: two legs, a long boom reaching over the water, a hook.
export function crane(sk, { at: [x, z], height = 140, reach = 90, color }, pal) {
  const steel = color ?? pal.crane;
  const [ax, ay] = P(x, 0, z);
  const [bx, by] = P(x + 44, 0, z);
  const top = ay - height;
  const line = { width: 2.2, stroke: steel };
  const shapes = [
    sk.line([ax, ay], [ax + 6, top], line),
    sk.line([bx, by], [bx - 6, top], line),
    sk.line([ax + 3, ay - height * 0.45], [bx - 3, by - height * 0.45], { width: 1.6, stroke: steel }),
    sk.polygon([[ax - reach * 0.55, top - 6], [bx + reach * 0.45, top - 6], [bx + reach * 0.45, top + 2], [ax - reach * 0.55, top + 2]],
      { fill: steel, wash: steel, gap: 2.5, angle: 60, washOpacity: 0.6, width: 1.3 }),
    sk.line([ax + 22, top - 6], [ax + 22, top - 40], line),
    sk.line([ax + 22, top - 40], [ax - reach * 0.55, top - 6], { width: 1.2, stroke: steel }),
    sk.line([ax + 22, top - 40], [bx + reach * 0.45, top - 6], { width: 1.2, stroke: steel }),
    sk.line([ax - reach * 0.3, top + 2], [ax - reach * 0.3, top + height * 0.45], { width: 1 }),
    sk.polygon([[ax - reach * 0.3 - 9, top + height * 0.45], [ax - reach * 0.3 + 9, top + height * 0.45], [ax - reach * 0.3 + 9, top + height * 0.45 + 9], [ax - reach * 0.3 - 9, top + height * 0.45 + 9]],
      { wash: pal.containerA, washOpacity: 0.9, width: 1.1 }),
  ];
  return shapes;
}

// Stacks of shipping containers; stacks: [[color, color, ...], ...] from bottom to top, left to right.
export function containers(sk, { at: [x0, z0], stacks, w = 34, d = 16, h = 13 }, _pal) {
  const shapes = [];
  stacks.forEach((stack, i) => {
    const x = x0 + i * (w + 3);
    stack.forEach((color, level) => {
      const y0 = level * h;
      const { right, front } = boxFaces(x, x + w, z0, z0 + d, h, y0);
      shapes.push(
        sk.polygon(right, { fill: color, wash: color, gap: 3, angle: 90, washOpacity: 0.6, width: 1.2 }),
        sk.polygon(front, { fill: color, wash: color, gap: 3.5, angle: 90, washOpacity: 0.45, width: 1.2 }),
        sk.polygon([P(x, y0 + h, z0), P(x + w, y0 + h, z0), P(x + w, y0 + h, z0 + d), P(x, y0 + h, z0 + d)], { wash: color, washOpacity: 0.7, width: 1.1 }),
      );
    });
  });
  return shapes;
}
