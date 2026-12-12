// Building parts; at = [x, z] is the front-left corner of the footprint.
import { G, P, smoothPath } from "../geo.js?v=202612121417";
import { around, rect, slots, solid, tag } from "../layout.js?v=202612121417";

function boxFaces(x0, x1, z0, z1, h, y0 = 0) {
  return {
    right: [P(x1, y0, z0), P(x1, y0, z1), P(x1, y0 + h, z1), P(x1, y0 + h, z0)],
    front: [P(x0, y0, z0), P(x1, y0, z0), P(x1, y0 + h, z0), P(x0, y0 + h, z0)],
  };
}

function frontRect(x, y, z, w, h) {
  return [P(x, y, z), P(x + w, y, z), P(x + w, y + h, z), P(x, y + h, z)];
}

// A door or window centred on cx (front faces are undistorted, so it stays a rectangle).
function opening(sk, cx, y, z, w, h, color, opacity = 0.8) {
  const pts = frontRect(cx - w / 2, y, z, w, h);
  return tag(sk.polygon(pts, { wash: color, washOpacity: opacity, width: 1.2 }), "opening", pts);
}

const face = (shape, pts) => tag(shape, "face", pts);

// One storey of openings in the facade slots; door = slot index of the door on the ground floor.
function storey(sk, pal, s, z, y, fh, { door = null, ww = 9, wh = 11 } = {}) {
  const w = Math.min(ww, s.w - 5);
  const h = Math.min(wh, fh * 0.5);
  return s.at.map((cx, i) => (i === door
    ? opening(sk, cx, y, z, Math.min(10, s.w - 4), Math.min(17, fh - 5), pal.wood, 0.85)
    : opening(sk, cx, y + (fh - h) * 0.55, z, w, h, pal.window)));
}

// Long side to the front: the back roof slope is then hidden for any normal pitch, so it is never drawn.
// door: slot index of the door (true = 0, false = none).
export function house(sk, { at: [x0, z0], w = 70, d = 46, h = 30, rise = 26, windows = 3, floors = 1, door = 0,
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
    face(sk.polygon(front, { wash: wallColor, washOpacity: 0.7 }), front),
  ];
  const s = slots(x0, x1, windows);
  const fh = (h - 3) / floors;
  const doorSlot = door === true ? 0 : door === false ? null : door;
  for (let f = 0; f < floors; f++) shapes.push(...storey(sk, pal, s, z0, f * fh, fh, { door: f === 0 ? doorSlot : null }));
  shapes.push(sk.polygon(roofFront, { fill: roofColor, wash: roofColor, gap: roofGap, angle: roofAngle, washOpacity: 0.4 }));
  return shapes;
}

// House with a timber barn built on to its right gable (a Hof).
export function farmhouse(sk, { at: [x0, z0], w = 58, d = 44, h = 30, rise = 26, bw = 50, bh = 26, wall, roof }, pal) {
  const bx0 = x0 + w;
  const bx1 = bx0 + bw;
  const z1 = z0 + d;
  const zm = (z0 + z1) / 2;
  const roofColor = roof ?? pal.roof;
  const brise = rise - 4;
  const front = frontRect(bx0, 0, z0, bw, bh);
  const [gx, gy] = P(bx0 + bw / 2, 0, z0);
  const gw = Math.min(13, bw * 0.28);
  const gh = Math.min(24, bh - 3);
  const gate = `M${gx - gw} ${gy} L${gx - gw} ${gy - gh * 0.55} Q${gx} ${gy - gh} ${gx + gw} ${gy - gh * 0.55} L${gx + gw} ${gy} Z`;
  return [
    ...house(sk, { at: [x0, z0], w, d, h, rise, windows: 2, door: 1, wall, roof }, pal),
    sk.polygon([P(bx1, 0, z0), P(bx1, 0, z1), P(bx1, bh, z1), P(bx1, bh + brise, zm), P(bx1, bh, z0)],
      { fill: pal.wood, wash: pal.wood, gap: 4, angle: 90, washOpacity: 0.45 }),
    face(sk.polygon(front, { fill: pal.wood, wash: pal.wood, gap: 5, angle: 90, washOpacity: 0.4 }), front),
    tag(sk.path(gate, { wash: pal.balcony ?? pal.wood, washOpacity: 0.8, width: 1.3 }), "opening",
      [[gx - gw, gy], [gx + gw, gy], [gx + gw, gy - gh], [gx - gw, gy - gh]]),
    sk.line([gx, gy], [gx, gy - gh * 0.78], { width: 1.1 }),
    sk.polygon([P(bx0 - 2, bh - 3, z0 - 4), P(bx1 + 4, bh - 3, z0 - 4), P(bx1 + 4, bh + brise, zm), P(bx0 - 2, bh + brise, zm)],
      { fill: roofColor, wash: roofColor, gap: 4, angle: 70, washOpacity: 0.4 }),
  ];
}

function tower(sk, pal, x0, z0, tw, th, spire, { color, door = false } = {}) {
  const x1 = x0 + tw;
  const z1 = z0 + tw;
  const { right, front } = boxFaces(x0, x1, z0, z1, th);
  const apex = P((x0 + x1) / 2, th + spire, (z0 + z1) / 2);
  const o = 3;
  const roofColor = color ?? pal.spire;
  const [cx, cy] = P(x0 + tw / 2, th * 0.78, z0);
  const r = tw * 0.21;
  const shapes = [
    sk.polygon(right, { fill: pal.wallShade ?? pal.wall, wash: pal.wall, gap: 6, angle: 40 }),
    face(sk.polygon(front, { wash: pal.wall, washOpacity: 0.7 }), front),
    tag(sk.circle(cx, cy, 2 * r, { wash: pal.window, washOpacity: 0.6, width: 1.2 }), "opening",
      [[cx - r, cy + r], [cx + r, cy + r], [cx + r, cy - r], [cx - r, cy - r]]),
    opening(sk, x0 + tw / 2, th * 0.35, z0, tw * 0.36, th * 0.16, pal.window),
  ];
  if (door) shapes.push(opening(sk, x0 + tw / 2, 0, z0, tw * 0.4, Math.min(20, th * 0.22), pal.wood, 0.85));
  shapes.push(
    sk.polygon([P(x1 + o, th, z0 - o), P(x1 + o, th, z1 + o), apex], { fill: roofColor, wash: roofColor, gap: 3.5, angle: 20 }),
    sk.polygon([P(x0 - o, th, z0 - o), P(x1 + o, th, z0 - o), apex], { fill: roofColor, wash: roofColor, gap: 4, angle: 80, washOpacity: 0.35 }),
  );
  return shapes;
}

// A low stone wall between two ground points (along x or along z), with its top.
function wallRun(sk, pal, [xa, za], [xb, zb], h = 7, t = 3) {
  const style = { fill: pal.stoneShade ?? pal.wallShade, wash: pal.stone ?? pal.wall, gap: 3, angle: 0, washOpacity: 0.75, width: 1.2 };
  if (za === zb) {
    return [
      sk.polygon([P(xa, 0, za), P(xb, 0, za), P(xb, h, za), P(xa, h, za)], style),
      sk.polygon([P(xa, h, za), P(xb, h, za), P(xb, h, za + t), P(xa, h, za + t)], { wash: pal.stone ?? pal.wall, washOpacity: 0.9, width: 1 }),
    ];
  }
  return [
    sk.polygon([P(xa + t, 0, za), P(xa + t, 0, zb), P(xa + t, h, zb), P(xa + t, h, za)], style),
    sk.polygon([P(xa, h, za), P(xa + t, h, za), P(xa + t, h, zb), P(xa, h, zb)], { wash: pal.stone ?? pal.wall, washOpacity: 0.9, width: 1 }),
  ];
}

function gravestone(sk, pal, x, z) {
  const [bx, by] = G(x, z);
  return sk.path(`M${bx - 3.5} ${by} L${bx - 3.5} ${by - 7} Q${bx} ${by - 12} ${bx + 3.5} ${by - 7} L${bx + 3.5} ${by} Z`,
    { wash: pal.stone ?? pal.wall, washOpacity: 0.9, width: 1 });
}

// Church with a west tower; yard = width of the churchyard around it (0 = none), walled, gate in front of the tower.
export function church(sk, { at: [x0, z0], w = 90, d = 44, h = 38, tw = 30, th = 78, spire = 56, yard = 0 }, pal) {
  const body = [
    ...house(sk, { at: [x0 + tw - 6, z0 + 4], w, d, h, rise: 28, windows: 3, door: false, roof: pal.roof }, pal),
    ...tower(sk, pal, x0, z0, tw, th, spire, { door: yard > 0 }),
  ];
  if (!yard) return body;
  const X0 = x0 - yard;
  const X1 = x0 + tw - 6 + w + yard;
  const Z0 = z0 - yard;
  const Z1 = z0 + Math.max(tw, d + 4) + yard * 0.6;
  const gate = [x0 + tw * 0.15, x0 + tw * 0.85];
  return [
    ...wallRun(sk, pal, [X0, Z1], [X1, Z1]),
    ...wallRun(sk, pal, [X0, Z0], [X0, Z1]),
    gravestone(sk, pal, X0 + yard * 0.5, z0 + 6),
    gravestone(sk, pal, X0 + yard * 0.5, z0 + 22),
    ...body,
    gravestone(sk, pal, X1 - yard * 0.5, z0 + 20),
    gravestone(sk, pal, X1 - yard * 0.5, z0 + 6),
    ...wallRun(sk, pal, [X1 - 3, Z0], [X1 - 3, Z1]),
    ...wallRun(sk, pal, [X0, Z0], [gate[0], Z0]),
    ...wallRun(sk, pal, [gate[1], Z0], [X1, Z0]),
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
  const lower = [P(x0, 0, z0), P(x1, 0, z0), P(x1, mid, z0), P(x0, mid, z0)];
  const shapes = [
    sk.polygon([P(x1, 0, z0), P(x1, 0, z1), P(x1, mid, z1), P(x1, mid, z0)], { fill: pal.wallShade, wash: pal.wall, gap: 6, angle: 40 }),
    sk.polygon([P(x1, mid, z0), P(x1, mid, z1), P(x1, h, z1), P(x1, h, z0)], { fill: pal.wood, wash: pal.wood, gap: 4, angle: 80, washOpacity: 0.45 }),
    face(sk.polygon(lower, { wash: pal.wall, washOpacity: 0.8 }), [...lower.slice(0, 2), P(x1, h, z0), P(xm, h + rise, z0), P(x0, h, z0)]),
    sk.polygon([P(x0, mid, z0), P(x1, mid, z0), P(x1, h, z0), P(xm, h + rise, z0), P(x0, h, z0)],
      { fill: pal.wood, wash: pal.wood, gap: 5, angle: 88, washOpacity: 0.4 }),
    ...storey(sk, pal, slots(x0, x1, 3), z0, 0, mid, { door: 2 }),
  ];
  if (balcony) {
    const y = mid + 2;
    shapes.push(sk.polygon(frontRect(x0 - 4, y, z0 - 3, w + 8, 9), { fill: pal.balcony, wash: pal.wood, gap: 4.5, angle: 90, weight: 1.6, washOpacity: 0.6 }));
    for (let i = 0; i < 5; i++) {
      const [fx, fy] = P(x0 + 4 + (i * (w - 8)) / 4, y + 11, z0 - 3);
      shapes.push(sk.circle(fx, fy, 6, { wash: pal.flowers, washOpacity: 0.9, width: 1 }));
    }
  }
  const up = balcony ? mid + 13 : mid + 3;
  shapes.push(...storey(sk, pal, slots(x0, x1, 2, 8), z0, up, h - up, { ww: 10, wh: 10 }));
  shapes.push(opening(sk, xm, h + rise * 0.15, z0, 8, Math.min(8, rise * 0.45), pal.window));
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
  const r = tw * 0.225;
  return [
    ...house(sk, { at: [x0 + tw - 6, z0 + 5], w, d, h, rise: 30, windows: 3, door: false }, pal),
    sk.polygon(right, { fill: pal.wallShade, wash: pal.wall, gap: 6, angle: 40 }),
    face(sk.polygon(front, { wash: pal.wall, washOpacity: 0.8 }), front),
    sk.polygon([P(x0, th, z0), P(x1, th, z0), P(x1, th, z1), P(x0, th, z1)], { wash: pal.wallShade, washOpacity: 0.6, width: 1.3 }),
    tag(sk.circle(cx, cy, 2 * r, { wash: pal.clock, washOpacity: 0.9, width: 1.3 }), "opening",
      [[cx - r, cy + r], [cx + r, cy + r], [cx + r, cy - r], [cx - r, cy - r]]),
    sk.line([cx, cy], [cx, cy - tw * 0.16], { width: 1.3 }),
    sk.line([cx, cy], [cx + tw * 0.12, cy + 2], { width: 1.3 }),
    opening(sk, x0 + tw / 2, th * 0.42, z0, tw * 0.36, th * 0.16, pal.window),
    opening(sk, x0 + tw / 2, 0, z0, tw * 0.4, 20, pal.wood, 0.85),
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
      face(sk.polygon([P(x0, 0, z0), P(x1, 0, z0), P(x1, h, z0), P(xm, h + rise, z0), P(x0, h, z0)], { wash: wall ?? pal.wall, washOpacity: 0.8 }),
        frontRect(x0, 0, z0, w, h)),
    ],
    roofs: [
      sk.polygon([P(x0 - o, h - drop, z0 - o), P(xm, h + rise, z0 - o), P(xm, h + rise, z1 + o), P(x0 - o, h - drop, z1 + o)],
        { fill: roofColor, wash: roofColor, gap: roofGap, angle: roofAngle, washOpacity: 0.4 }),
      sk.polygon([P(xm, h + rise, z0 - o), P(x1 + o, h - drop, z0 - o), P(x1 + o, h - drop, z1 + o), P(xm, h + rise, z1 + o)],
        { fill: roofColor, wash: roofColor, gap: roofGap - 0.5, angle: 70, washOpacity: 0.5 }),
    ],
  };
}

// Fachwerk: posts on the slot borders, so every door and window sits in its own panel; short braces
// below the upper windows and in the gable instead of long diagonals that would cross the windows.
export function halfTimbered(sk, { at: [x0, z0], w = 58, d = 50, h = 44, rise = 40, wall, roof }, pal) {
  const g = gableFront(sk, pal, { x0, z0, w, d, h, rise, o: 5, wall, roof });
  const beam = { width: 2.3, stroke: pal.timber };
  const mid = h / 2;
  const s = slots(x0, g.x1, 3, 0);
  const at = (x, y) => P(x, y, z0);
  const uh = Math.min(10, mid - 8);
  const sill = mid + (mid - uh) / 2;
  const timber = [
    sk.line(at(x0, mid), at(g.x1, mid), beam),
    sk.line(at(x0, h), at(g.x1, h), beam),
    ...[1, 2].map((k) => sk.line(at(x0 + (w * k) / 3, 0), at(x0 + (w * k) / 3, h), beam)),
    sk.line(at(x0, mid), at(s.at[0] - 4, sill), beam),
    sk.line(at(g.x1, mid), at(s.at[2] + 4, sill), beam),
    sk.line(at(g.xm, h), at(g.xm, h + rise * 0.8), beam),
    sk.line(at(x0 + w * 0.22, h + rise * 0.45), at(g.x1 - w * 0.22, h + rise * 0.45), beam),
    sk.line(at(g.xm, h + rise * 0.2), at(g.xm - w * 0.17, h), beam),
    sk.line(at(g.xm, h + rise * 0.2), at(g.xm + w * 0.17, h), beam),
    sk.line(P(g.x1, mid, z0), P(g.x1, mid, g.z1), beam),
    sk.line(P(g.x1, 0, z0 + d / 2), P(g.x1, h, z0 + d / 2), beam),
  ];
  return [
    ...g.walls,
    ...timber,
    ...storey(sk, pal, s, z0, 0, mid, { door: 1, ww: 9, wh: 11 }),
    ...s.at.map((cx) => opening(sk, cx, sill, z0, 8, uh, pal.window)),
    ...g.roofs,
  ];
}

// Brick facade with a stepped gable (Hanseatic brick gothic): pointed windows, horizontal brick hatching.
export function brickGable(sk, { at: [x0, z0], w = 56, d = 44, h = 50, rise = 42, steps = 4, rows = 2, door = null }, pal) {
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
    face(sk.polygon(facade, { fill: pal.brick, wash: pal.brick, gap: 4, angle: 0, washOpacity: 0.45 }), frontRect(x0, 0, z0, w, h)),
  ];
  const s = slots(x0, x1, 3, 4);
  const band = h / rows;
  const wh = Math.min(18, band - 7);
  const ww = Math.min(8, s.w - 6);
  for (let r = 0; r < rows; r++) {
    const y = r * band + (band - wh) * 0.5;
    s.at.forEach((cx, i) => {
      const isDoor = r === 0 && i === door;
      const top = isDoor ? Math.min(band - 3, 20) : wh;
      const by = isDoor ? 0 : y;
      const dw = isDoor ? Math.min(10, s.w - 4) : ww;
      const pts = [P(cx - dw / 2, by, z0), P(cx + dw / 2, by, z0), P(cx + dw / 2, by + top * 0.72, z0), P(cx, by + top, z0), P(cx - dw / 2, by + top * 0.72, z0)];
      shapes.push(tag(sk.polygon(pts, { wash: isDoor ? pal.wood : pal.window, washOpacity: 0.85, width: 1.1 }), "opening", pts));
    });
  }
  shapes.push(sk.polygon([P(xm - 3, h + rise * 0.3, z0), P(xm + 3, h + rise * 0.3, z0), P(xm + 3, h + rise * 0.6, z0), P(xm, h + rise * 0.7, z0), P(xm - 3, h + rise * 0.6, z0)],
    { wash: pal.window, washOpacity: 0.7, width: 1 }));
  return shapes;
}

// Terrace of stepped gables wall to wall (one building, one footprint), drawn left to right so each
// facade hides the side wall of its left neighbour. gables: [{ w, h, rise, steps, rows, door }, ...]
export function brickRow(sk, { at: [x0, z0], d = 44, gables }, pal) {
  let x = x0;
  return gables.flatMap((g) => {
    const shapes = brickGable(sk, { at: [x, z0], d, ...g }, pal);
    x += g.w ?? 56;
    return shapes;
  });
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

// The castle hill is a solid body standing on the tile: the outline of its base and its flat top together,
// rounded, so its foot is a straight line on the ground instead of a free-floating triangle.
function hillBody(sk, pal, [bx0, bz0, bx1, bz1], [px0, pz0, px1, pz1], height) {
  const lower = [[bx0, bz0], [bx1, bz0], [bx1, bz1]].map(([x, z]) => P(x, 0, z));
  const top = [[px1, pz1], [px0, pz1], [px0, pz0], [px1, pz0]].map(([x, z]) => P(x, height, z));
  const hull = convexHull([...lower, ...top, P(bx0, 0, bz1)]);
  const [fl, fr] = [P(bx0, 0, bz0), P(bx1, 0, bz0)];
  // Points along the foot keep the smoothed outline flat where it meets the ground.
  const foot = [0.2, 0.4, 0.6, 0.8].map((t) => [fl[0] + (fr[0] - fl[0]) * t, fl[1]]);
  const i = hull.findIndex(([x, y]) => x === fl[0] && y === fl[1]);
  const ring = [...hull.slice(i), ...hull.slice(0, i)];
  const outline = [ring[0], ...foot, ...ring.slice(1)];
  const plateau = [P(px0, height, pz0), P(px1, height, pz0), P(px1, height, pz1), P(px0, height, pz1)];
  const shapes = [
    sk.path(smoothPath(outline, true), { fill: pal.moundGrass ?? pal.grass, wash: pal.moundGrass ?? pal.grass, gap: 5, angle: 75, washOpacity: 0.6 }),
    sk.polygon(plateau, { wash: pal.grass, washOpacity: 0.45, width: 1.1 }),
  ];
  // Hachures from the rim down the slopes, as on old maps: they make the hill read as a body.
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const slope = (top, foot, n) => {
    for (let i = 1; i < n; i++) {
      const [a, b] = [lerp(top[0], top[1], i / n), lerp(foot[0], foot[1], i / n)];
      shapes.push(sk.line(lerp(a, b, 0.12), lerp(a, b, 0.7 + 0.15 * (i % 2)), { width: 1.1, stroke: pal.ink }));
    }
  };
  slope([P(px0, height, pz0), P(px1, height, pz0)], [P(bx0, 0, bz0), P(bx1, 0, bz0)], 9);
  slope([P(px1, height, pz0), P(px1, height, pz1)], [P(bx1, 0, bz0), P(bx1, 0, bz1)], 4);
  return shapes;
}

function convexHull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const out = [];
    for (const q of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], q) <= 0) out.pop();
      out.push(q);
    }
    out.pop();
    return out;
  };
  return [...half(p), ...half(p.reverse())];
}

// Castle: crenellated front wall, keep, and a hall behind the wall; hill = {pad, height} puts it on a hill
// with a path up to the gate (elev raises it without a hill, for the card stamp).
export function castle(sk, { at: [x0, z0], w = 120, d = 70, h = 34, elev = 0, keep = { tw: 30, th: 96, roof: "pointed" }, hall = "stone", hill = null }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const e = hill ? hill.height : elev;
  const stone = { fill: pal.stoneShade ?? pal.wallShade, wash: pal.stone ?? pal.wall, gap: 5, angle: 40 };
  const shapes = [];
  const gx = x0 + w * 0.45;
  if (hill) {
    const { pad = 26 } = hill;
    const base = [x0 - pad, z0 - pad, x1 + pad * 0.6, z1 + pad * 0.3];
    shapes.push(...hillBody(sk, pal, base, [x0 - 6, z0 - 8, x1 + 6, z1 + 2], e));
    const climb = [0, 0.25, 0.5, 0.75, 1].map((t, k) => {
      const z = base[1] + (z0 - 8 - base[1]) * t;
      const x = gx + 9 + (k % 2 ? -1 : 1) * (k === 0 || k === 4 ? 0 : 16);
      return [x, e * t, z];
    });
    const left = climb.map(([x, y, z]) => P(x - 5, y, z));
    const right = climb.map(([x, y, z]) => P(x + 5, y, z)).reverse();
    shapes.push(sk.path(`${smoothPath(left)} ${smoothPath(right).replace(/^M/, "L")} Z`, { wash: pal.road, washOpacity: 0.9, width: 1.1 }));
  }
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
  shapes.push(sk.polygon(hb.right, stone), face(sk.polygon(hb.front, hallWall), hb.front));
  if (hall === "timber") {
    const beam = { width: 2, stroke: pal.timber };
    for (const f of [0.25, 0.5, 0.75]) shapes.push(sk.line(P(hx + hw * f, e + hh * 0.5, hz), P(hx + hw * f, e + hh, hz), beam));
    shapes.push(sk.line(P(hx, e + hh * 0.5, hz), P(hx + hw, e + hh * 0.5, hz), beam));
  }
  const hs = slots(hx, hx + hw, 4, 3);
  shapes.push(...hs.at.map((cx) => opening(sk, cx, e + hh * 0.62, hz, 6, 9, pal.window)));
  const zm = hz + d * 0.2;
  shapes.push(sk.polygon([P(hx - 3, e + hh - 2, hz - 3), P(hx + hw + 3, e + hh - 2, hz - 3), P(hx + hw + 3, e + hh + 22, zm), P(hx - 3, e + hh + 22, zm)],
    { fill: pal.roof, wash: pal.roof, gap: 4, angle: 70, washOpacity: 0.45 }));
  // front wall with crenels and a gate
  const fw = boxFaces(x0, x1, z0, z1, h, e);
  shapes.push(sk.polygon(fw.right, stone));
  const wallPts = [P(x0, e, z0), P(x1, e, z0), ...crenels(x0, x1, e + h, z0, 8), P(x0, e, z0)];
  shapes.push(face(sk.polygon(wallPts, { ...stone, fill: undefined, washOpacity: 0.85 }), frontRect(x0, e, z0, w, h)));
  const gatePts = frontRect(gx, e, z0, 18, 25);
  shapes.push(tag(sk.path(`M${P(gx, e, z0).join(" ")} L${P(gx, e + 16, z0).join(" ")} Q${P(gx + 9, e + 25, z0).join(" ")} ${P(gx + 18, e + 16, z0).join(" ")} L${P(gx + 18, e, z0).join(" ")} Z`,
    { wash: pal.wood, washOpacity: 0.85, width: 1.2 }), "opening", gatePts));
  return shapes;
}

// Twin west towers with spires and a long nave (Magdeburg-like).
export function cathedral(sk, { at: [x0, z0], w = 100, d = 48, h = 52, tw = 26, th = 124, spire = 64 }, pal) {
  const nave = house(sk, { at: [x0 + 2 * tw + 2, z0 + 6], w, d, h, rise: 36, windows: 4, door: false }, pal);
  return [
    ...nave,
    ...tower(sk, pal, x0 + tw + 4, z0, tw, th, spire, { door: true }),
    ...tower(sk, pal, x0, z0, tw, th, spire, { door: true }),
  ];
}

export function windmill(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = P(x, 0, z);
  const s = size;
  const top = by - 74 * s;
  const body = [[bx - 19 * s, by], [bx + 19 * s, by], [bx + 11 * s, top], [bx - 11 * s, top]];
  const doorPts = [[bx - 5 * s, by], [bx + 5 * s, by], [bx + 5 * s, by - 14 * s], [bx - 5 * s, by - 14 * s]];
  const r = 3.5 * s;
  const shapes = [
    face(sk.polygon(body, { fill: pal.wallShade, wash: pal.wall, gap: 6, angle: 40, washOpacity: 0.85 }), body),
    tag(sk.polygon(doorPts, { wash: pal.wood, washOpacity: 0.85, width: 1.1 }), "opening", doorPts),
    tag(sk.circle(bx, by - 42 * s, 2 * r, { wash: pal.window, washOpacity: 0.8, width: 1 }), "opening",
      [[bx - r, by - 42 * s + r], [bx + r, by - 42 * s + r], [bx + r, by - 42 * s - r], [bx - r, by - 42 * s - r]]),
    sk.path(`M${bx - 14 * s} ${top} Q${bx} ${top - 26 * s} ${bx + 14 * s} ${top} Z`, { fill: pal.roof, wash: pal.roof, gap: 3, angle: 70 }),
  ];
  const hub = [bx, top - 6 * s];
  for (const a of [20, 110, 200, 290]) {
    const rad = (a * Math.PI) / 180;
    const [ux, uy] = [Math.cos(rad), Math.sin(rad)];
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

// Block of flats with a flat roof and a window grid; door = ground-floor slot of the entrance.
export function apartment(sk, { at: [x0, z0], w = 64, d = 40, h = 84, floors = 5, cols = 4, wall, door = null }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const { right, front } = boxFaces(x0, x1, z0, z1, h);
  const color = wall ?? pal.wall;
  const shapes = [
    sk.polygon(right, { fill: pal.wallShade, wash: color, gap: 6, angle: 40 }),
    face(sk.polygon(front, { wash: color, washOpacity: 0.8 }), front),
    sk.polygon([P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1)], { wash: pal.wallShade, washOpacity: 0.7, width: 1.3 }),
  ];
  const s = slots(x0, x1, cols, 4);
  const fh = (h - 4) / floors;
  for (let f = 0; f < floors; f++) shapes.push(...storey(sk, pal, s, z0, f * fh, fh, { door: f === 0 ? door : null, ww: 7, wh: 9 }));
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

// Footprints (js/scene/layout.js); roofs and towers overhang them in the air and are checked on screen.
const B = "building";
solid(house, ({ at: [x, z], w = 70, d = 46 }) => rect(x, z, w, d), B);
solid(farmhouse, ({ at: [x, z], w = 58, d = 44, bw = 50 }) => rect(x, z, w + bw, d), B);
solid(church, ({ at: [x, z], w = 90, d = 44, tw = 30, yard = 0 }) =>
  rect(x - yard, z - yard, tw - 6 + w + 2 * yard, Math.max(tw, d + 4) + 1.6 * yard), B);
solid(chalet, ({ at: [x, z], w = 70, d = 56 }) => rect(x, z, w, d), B);
solid(onionChurch, ({ at: [x, z], w = 92, d = 46, tw = 30 }) => rect(x, z, tw - 6 + w, Math.max(tw, d + 5)), B);
solid(halfTimbered, ({ at: [x, z], w = 58, d = 50 }) => rect(x, z, w, d), B);
solid(brickGable, ({ at: [x, z], w = 56, d = 44 }) => rect(x, z, w, d), B);
solid(brickRow, ({ at: [x, z], d = 44, gables }) => rect(x, z, gables.reduce((sum, g) => sum + (g.w ?? 56), 0), d), B);
solid(castle, ({ at: [x, z], w = 120, d = 70, hill }) => (hill
  ? rect(x - (hill.pad ?? 26), z - (hill.pad ?? 26), w + 1.6 * (hill.pad ?? 26), d + 1.3 * (hill.pad ?? 26))
  : rect(x, z, w, d)), B);
solid(cathedral, ({ at: [x, z], w = 100, d = 48, tw = 26 }) => rect(x, z, 2 * tw + 2 + w, Math.max(tw, d + 6)), B);
solid(windmill, ({ at: [x, z], size = 1 }) => around(x, z + 12 * size, 40 * size, 24 * size), B);
solid(headframe, ({ at: [x, z] }) => rect(x - 22, z, 84, 14));
solid(lighthouse, ({ at: [x, z] }) => around(x, z + 10, 34, 20), B);
solid(tvTower, ({ at: [x, z] }) => around(x, z + 8, 24, 16));
solid(apartment, ({ at: [x, z], w = 64, d = 40 }) => rect(x, z, w, d), B);
solid(crane, ({ at: [x, z] }) => rect(x - 3, z - 3, 50, 8));
solid(containers, ({ at: [x, z], stacks, w = 34, d = 16 }) => rect(x, z, stacks.length * (w + 3) - 3, d));
