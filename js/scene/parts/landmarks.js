// State symbols drawn as oversized toys standing on the tile, so they read at a glance.
import { G, P, smoothPath } from "../geo.js?v=202612121506";
import { around, solid } from "../layout.js?v=202612121506";

const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

export function cuckooClock(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  const top = by - 120 * s;
  const shapes = [
    sk.line([bx, by], [bx, top + 50 * s], { width: 2.4 }),
    sk.polygon([[bx - 26 * s, top + 52 * s], [bx + 26 * s, top + 52 * s], [bx + 26 * s, top + 14 * s], [bx, top - 6 * s], [bx - 26 * s, top + 14 * s]],
      { fill: pal.wood, wash: pal.wood, gap: 4, angle: 90, washOpacity: 0.5 }),
    sk.polygon([[bx - 34 * s, top + 16 * s], [bx, top - 12 * s], [bx + 2 * s, top - 4 * s], [bx - 30 * s, top + 22 * s]], { fill: pal.roof, wash: pal.roof, gap: 2.5, angle: 40 }),
    sk.polygon([[bx + 34 * s, top + 16 * s], [bx, top - 12 * s], [bx - 2 * s, top - 4 * s], [bx + 30 * s, top + 22 * s]], { fill: pal.roof, wash: pal.roof, gap: 2.5, angle: -40 }),
    sk.circle(bx, top + 30 * s, 26 * s, { wash: pal.white, washOpacity: 0.95, width: 1.4 }),
    sk.line([bx, top + 30 * s], [bx, top + 21 * s], { width: 1.5 }),
    sk.line([bx, top + 30 * s], [bx + 7 * s, top + 33 * s], { width: 1.5 }),
    sk.polygon(box(bx - 5 * s, top + 4 * s, bx + 5 * s, top + 13 * s), { wash: pal.balcony ?? pal.wood, washOpacity: 0.9, width: 1.1 }),
    sk.circle(bx + 7 * s, top + 6 * s, 6 * s, { wash: pal.bird ?? pal.clock, washOpacity: 0.95, width: 1 }),
  ];
  for (const dx of [-10, 10]) {
    const len = dx < 0 ? 44 : 30;
    shapes.push(sk.line([bx + dx * s, top + 52 * s], [bx + dx * s, top + (52 + len) * s], { width: 1 }));
    shapes.push(sk.ellipse(bx + dx * s, top + (58 + len) * s, 8 * s, 14 * s, { fill: pal.balcony ?? pal.wood, fillStyle: "cross-hatch", wash: pal.wood, gap: 2.5, angle: 45, width: 1.1 }));
  }
  return shapes;
}

// Hessian cider jug: grey stoneware with blue painting.
export function bembel(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  const h = 66 * s;
  const body = `M${bx - 15 * s} ${by} C${bx - 34 * s} ${by - h * 0.25} ${bx - 30 * s} ${by - h * 0.7} ${bx - 12 * s} ${by - h * 0.88} L${bx - 12 * s} ${by - h} L${bx + 12 * s} ${by - h} L${bx + 12 * s} ${by - h * 0.88} C${bx + 30 * s} ${by - h * 0.7} ${bx + 34 * s} ${by - h * 0.25} ${bx + 15 * s} ${by} Z`;
  return [
    sk.curve([[bx + 12 * s, by - h * 0.86], [bx + 34 * s, by - h * 0.8], [bx + 36 * s, by - h * 0.5], [bx + 24 * s, by - h * 0.3]], { width: 3, stroke: pal.stoneware }),
    sk.path(body, { wash: pal.stoneware, washOpacity: 0.85 }),
    sk.polygon([[bx - 12 * s, by - h], [bx - 22 * s, by - h - 6 * s], [bx - 12 * s, by - h * 0.9]], { wash: pal.stoneware, washOpacity: 0.85, width: 1.2 }),
    sk.polygon([[bx - 27 * s, by - h * 0.55], [bx + 27 * s, by - h * 0.55], [bx + 25 * s, by - h * 0.32], [bx - 25 * s, by - h * 0.32]],
      { fill: pal.blue, fillStyle: "cross-hatch", gap: 6, angle: 45, weight: 1.3, outline: false, under: false }),
    sk.curve([[bx - 27 * s, by - h * 0.56], [bx, by - h * 0.6], [bx + 27 * s, by - h * 0.56]], { width: 2, stroke: pal.blue }),
    sk.curve([[bx - 25 * s, by - h * 0.31], [bx, by - h * 0.27], [bx + 25 * s, by - h * 0.31]], { width: 2, stroke: pal.blue }),
  ];
}

// Wine tavern sign: a post with a bunch of grapes and a leaf.
export function grapes(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  const arm = by - 96 * s;
  const cx = bx + 26 * s;
  const shapes = [
    sk.line([bx, by], [bx, arm - 6 * s], { width: 2.4 }),
    sk.line([bx - 3 * s, arm], [bx + 40 * s, arm], { width: 2 }),
    sk.line([cx, arm], [cx, arm + 8 * s], { width: 1.4 }),
    sk.polygon([[cx, arm + 6 * s], [cx + 16 * s, arm + 2 * s], [cx + 22 * s, arm + 12 * s], [cx + 12 * s, arm + 16 * s], [cx + 4 * s, arm + 13 * s]],
      { fill: pal.vine, wash: pal.vine, gap: 2.5, angle: 60, width: 1.1 }),
  ];
  const rows = [4, 3, 3, 2, 1];
  rows.forEach((n, r) => {
    for (let i = 0; i < n; i++) {
      const gx = cx + (i - (n - 1) / 2) * 9 * s;
      const gy = arm + (14 + r * 8) * s;
      shapes.push(sk.circle(gx, gy, 9 * s, { fill: pal.grape, wash: pal.grape, gap: 2, angle: 45, washOpacity: 0.7, width: 1 }));
    }
  });
  return shapes;
}

// Erzgebirge nutcracker figure.
export function nutcracker(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  const u = (v) => v * s;
  return [
    sk.ellipse(bx, by, u(46), u(12), { wash: pal.plinth ?? pal.fir, washOpacity: 0.8, width: 1.2 }),
    sk.polygon(box(bx - u(11), by - u(36), bx - u(2), by - u(4)), { wash: pal.white, washOpacity: 0.9, width: 1.2 }),
    sk.polygon(box(bx + u(2), by - u(36), bx + u(11), by - u(4)), { wash: pal.white, washOpacity: 0.9, width: 1.2 }),
    sk.polygon(box(bx - u(13), by - u(12), bx - u(1), by - u(2)), { fill: pal.ink, wash: pal.ink, gap: 2, angle: 45, width: 1.1 }),
    sk.polygon(box(bx + u(1), by - u(12), bx + u(13), by - u(2)), { fill: pal.ink, wash: pal.ink, gap: 2, angle: 45, width: 1.1 }),
    sk.polygon(box(bx - u(15), by - u(78), bx + u(15), by - u(34)), { fill: pal.red, wash: pal.red, gap: 3.5, angle: 60, washOpacity: 0.6 }),
    sk.polygon(box(bx - u(15), by - u(44), bx + u(15), by - u(38)), { wash: pal.ink, washOpacity: 0.85, width: 1.1 }),
    sk.polygon(box(bx - u(22), by - u(76), bx - u(15), by - u(46)), { fill: pal.red, wash: pal.red, gap: 3, angle: 60, washOpacity: 0.6, width: 1.2 }),
    sk.polygon(box(bx + u(15), by - u(76), bx + u(22), by - u(46)), { fill: pal.red, wash: pal.red, gap: 3, angle: 60, washOpacity: 0.6, width: 1.2 }),
    sk.polygon(box(bx - u(12), by - u(100), bx + u(12), by - u(78)), { wash: pal.skin, washOpacity: 0.9 }),
    sk.polygon([[bx - u(12), by - u(86)], [bx + u(12), by - u(86)], [bx + u(10), by - u(76)], [bx, by - u(70)], [bx - u(10), by - u(76)]], { wash: pal.white, washOpacity: 0.95, width: 1.2 }),
    sk.line([bx - u(6), by - u(84)], [bx + u(6), by - u(84)], { width: 1.6 }),
    sk.circle(bx - u(5), by - u(93), u(3), { wash: pal.ink, washOpacity: 1, width: 1 }),
    sk.circle(bx + u(5), by - u(93), u(3), { wash: pal.ink, washOpacity: 1, width: 1 }),
    sk.polygon(box(bx - u(13), by - u(124), bx + u(13), by - u(100)), { fill: pal.ink, wash: pal.ink, gap: 2.5, angle: 70, washOpacity: 0.7 }),
    sk.polygon(box(bx - u(13), by - u(106), bx + u(13), by - u(101)), { wash: pal.gold, washOpacity: 0.95, width: 1.1 }),
  ];
}

// A standing horse in side view, facing left.
export function horse(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const p = (dx, dy) => [bx + dx * size, by + dy * size];
  const coat = { fill: pal.horse, wash: pal.horse, gap: 3, angle: 50, washOpacity: 0.6 };
  const dark = pal.horseDark ?? pal.ink;
  const leg = { width: 3.4 * size, stroke: dark };
  return [
    sk.line(p(-17, -28), p(-19, 0), leg),
    sk.line(p(-9, -28), p(-8, 0), leg),
    sk.line(p(15, -28), p(13, 0), leg),
    sk.line(p(22, -28), p(24, 0), leg),
    sk.curve([p(26, -44), p(34, -34), p(31, -18)], { width: 3.2, stroke: dark }),
    sk.ellipse(...p(3, -40), 54 * size, 28 * size, coat),
    sk.polygon([p(-14, -50), p(-20, -64), p(-26, -74), p(-18, -78), p(-6, -56)], coat),
    sk.polygon([p(-18, -78), p(-28, -76), p(-42, -62), p(-39, -56), p(-30, -60), p(-20, -66)], coat),
    sk.polygon([p(-21, -77), p(-19, -86), p(-15, -77)], coat),
    sk.curve([p(-6, -54), p(-12, -66), p(-17, -78)], { width: 3, stroke: dark }),
    sk.circle(...p(-29, -68), 2.6 * size, { wash: dark, washOpacity: 1, width: 0.8 }),
  ];
}

export function sheep(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const u = (v) => v * size;
  const cy = by - u(14);
  const fleece = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const r = i % 2 ? 0.86 : 1.05;
    return [bx + Math.cos(a) * u(17) * r, cy + Math.sin(a) * u(10) * r];
  });
  return [
    ...[-9, -4, 5, 10].map((dx) => sk.line([bx + u(dx), cy + u(6)], [bx + u(dx), by], { width: 2 })),
    sk.path(smoothPath(fleece, true), { fill: pal.wool ?? "#D8D2C4", wash: pal.white, gap: 3.5, angle: 30, washOpacity: 0.95, width: 1.3 }),
    sk.ellipse(bx - u(18), cy - u(2), u(10), u(8), { wash: pal.ink, washOpacity: 0.85, width: 1.1 }),
  ];
}

// Spreewald punt: a long flat boat with a pole, on the canal.
export function punt(sk, { at: [x, z], length = 96 }, pal) {
  const [bx, by] = G(x, z);
  const L = length;
  return [
    sk.line([bx + L * 0.28, by - 4], [bx + L * 0.42, by - 78], { width: 2 }),
    sk.polygon([[bx - L / 2, by - 8], [bx + L / 2, by - 8], [bx + L / 2 - 8, by], [bx - L / 2 + 8, by]], { fill: pal.wood, wash: pal.wood, gap: 3, angle: 0, washOpacity: 0.7 }),
    sk.polygon(box(bx - L * 0.2, by - 14, bx - L * 0.05, by - 8), { wash: pal.basket ?? pal.wood, washOpacity: 0.9, width: 1 }),
    sk.circle(bx + L * 0.08, by - 12, 8, { wash: pal.cucumber ?? pal.fir, washOpacity: 0.9, width: 1 }),
  ];
}

// The Bremen Town Musicians as a bronze statue: donkey, dog, cat, rooster. Only the donkey is hatched,
// so the four outlines stay readable at small sizes.
export function musicians(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const base = by - 12 * size;
  const p = (dx, dy) => [bx + dx * size, base + dy * size];
  const solid = { wash: pal.bronzeLight, washOpacity: 0.85, width: 1.4 };
  const donkey = { fill: pal.bronze, wash: pal.bronzeLight, gap: 3.6, angle: 50, washOpacity: 0.8, width: 1.5 };
  const leg = { width: 3.4 * size, stroke: pal.bronze };
  return [
    sk.polygon([p(-34, 0), p(36, 0), p(36, 12), p(-34, 12)], { wash: pal.stone, washOpacity: 0.9, width: 1.3 }),
    ...[-18, -10, 14, 22].map((dx) => sk.line(p(dx, -24), p(dx, 0), leg)),
    sk.curve([p(32, -36), p(38, -26), p(36, -14)], { width: 2.6, stroke: pal.bronze }),
    sk.ellipse(...p(4, -34), 60 * size, 24 * size, donkey),
    sk.polygon([p(-16, -40), p(-28, -58), p(-20, -63), p(-8, -44)], donkey),
    sk.polygon([p(-28, -58), p(-44, -50), p(-46, -43), p(-39, -41), p(-24, -51)], donkey),
    sk.polygon([p(-27, -60), p(-31, -80), p(-24, -61)], donkey),
    sk.polygon([p(-23, -62), p(-21, -81), p(-18, -63)], donkey),
    sk.ellipse(...p(6, -53), 32 * size, 13 * size, solid),
    sk.circle(...p(-13, -58), 14 * size, solid),
    sk.polygon([p(-19, -60), p(-27, -57), p(-19, -54)], solid),
    sk.polygon([p(-12, -64), p(-7, -70), p(-7, -62)], solid),
    sk.ellipse(...p(9, -66), 20 * size, 11 * size, solid),
    sk.circle(...p(0, -73), 10 * size, solid),
    sk.polygon([p(-4, -76), p(-3, -82), p(0, -77)], solid),
    sk.polygon([p(1, -77), p(4, -82), p(5, -76)], solid),
    sk.ellipse(...p(12, -81), 15 * size, 11 * size, solid),
    sk.circle(...p(6, -89), 8 * size, solid),
    sk.polygon([p(3, -93), p(5, -98), p(8, -93)], { wash: pal.red, washOpacity: 0.9, width: 1 }),
    sk.polygon([p(2, -89), p(-3, -88), p(2, -87)], solid),
    sk.polygon([p(17, -82), p(25, -95), p(27, -86), p(20, -78)], solid),
  ];
}

// A cow in side view, facing left: white with brown patches.
export function cow(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const p = (dx, dy) => [bx + dx * size, by + dy * size];
  const leg = { width: 2.6 * size, stroke: pal.ink };
  const patch = { wash: pal.horse, washOpacity: 0.85, width: 0.9 };
  return [
    ...[-12, -6, 9, 14].map((dx) => sk.line(p(dx, -12), p(dx, 0), leg)),
    sk.curve([p(18, -22), p(22, -14), p(21, -8)], { width: 1.4 }),
    sk.polygon([p(-16, -26), p(18, -26), p(19, -12), p(-16, -11)], { wash: pal.white, washOpacity: 0.95, width: 1.4 }),
    sk.ellipse(...p(4, -20), 12 * size, 8 * size, patch),
    sk.ellipse(...p(-8, -15), 8 * size, 5 * size, patch),
    sk.polygon([p(-16, -26), p(-27, -24), p(-29, -16), p(-22, -14), p(-16, -18)], { wash: pal.white, washOpacity: 0.95, width: 1.3 }),
    sk.line(p(-21, -26), p(-23, -30), { width: 1.4 }),
    sk.line(p(-25, -26), p(-28, -29), { width: 1.4 }),
    sk.circle(...p(-24, -21), 2.2 * size, { wash: pal.ink, washOpacity: 1, width: 0.8 }),
  ];
}

// Round stone well with a small roof on two posts and a bucket on the rope.
export function well(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const u = (v) => v * size;
  const stone = { fill: pal.stoneShade ?? pal.wallShade, wash: pal.stone ?? pal.wall, gap: 3.5, angle: 0, washOpacity: 0.8, width: 1.3 };
  return [
    sk.path(`M${bx - u(14)} ${by - u(16)} L${bx - u(14)} ${by} Q${bx} ${by + u(6)} ${bx + u(14)} ${by} L${bx + u(14)} ${by - u(16)} Z`, stone),
    sk.ellipse(bx, by - u(16), u(28), u(9), { wash: pal.water, washOpacity: 0.7, width: 1.3 }),
    sk.line([bx - u(12), by - u(16)], [bx - u(12), by - u(44)], { width: 2.2, stroke: pal.wood }),
    sk.line([bx + u(12), by - u(16)], [bx + u(12), by - u(44)], { width: 2.2, stroke: pal.wood }),
    sk.line([bx - u(12), by - u(38)], [bx + u(12), by - u(38)], { width: 1.6, stroke: pal.wood }),
    sk.line([bx + u(2), by - u(38)], [bx + u(2), by - u(28)], { width: 1 }),
    sk.polygon([[bx - u(2), by - u(28)], [bx + u(6), by - u(28)], [bx + u(5), by - u(22)], [bx - u(1), by - u(22)]], { wash: pal.wood, washOpacity: 0.85, width: 1 }),
    sk.polygon([[bx - u(19), by - u(42)], [bx, by - u(56)], [bx + u(19), by - u(42)]], { fill: pal.roof, wash: pal.roof, gap: 3, angle: 70, washOpacity: 0.5 }),
  ];
}

// Kitchen garden behind a picket fence: rows of cabbages, a gate gap in the front fence.
export function garden(sk, { at: [x0, z0], w = 70, d = 40, rows = 3 }, pal) {
  const x1 = x0 + w;
  const z1 = z0 + d;
  const shapes = [];
  const fence = (a, b, n) => {
    const out = [sk.line(P(a[0], 7, a[1]), P(b[0], 7, b[1]), { width: 1.2, stroke: pal.wood })];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const fx = a[0] + (b[0] - a[0]) * t;
      const fz = a[1] + (b[1] - a[1]) * t;
      out.push(sk.line(P(fx, 0, fz), P(fx, 10, fz), { width: 1.4, stroke: pal.wood }));
    }
    return out;
  };
  shapes.push(sk.polygon([G(x0, z0), G(x1, z0), G(x1, z1), G(x0, z1)], { wash: pal.soil, washOpacity: 0.45, width: 1, under: false }));
  shapes.push(...fence([x0, z1], [x1, z1], Math.round(w / 9)), ...fence([x0, z0], [x0, z1], Math.round(d / 9)));
  for (let r = 0; r < rows; r++) {
    const z = z1 - ((r + 0.7) * d) / (rows + 0.4);
    for (let i = 0; i < Math.floor((w - 14) / 12); i++) {
      const [cx, cy] = G(x0 + 10 + i * 12, z);
      shapes.push(sk.circle(cx, cy - 3, 7, { fill: pal.vine ?? pal.tree, wash: pal.tree, gap: 2.2, angle: 50, washOpacity: 0.8, width: 1 }));
    }
  }
  shapes.push(...fence([x1, z0], [x1, z1], Math.round(d / 9)));
  shapes.push(...fence([x0, z0], [x0 + w * 0.45, z0], Math.round((w * 0.45) / 9)), ...fence([x0 + w * 0.65, z0], [x1, z0], Math.round((w * 0.35) / 9)));
  return shapes;
}

// Small wooden footbridge across a stream that runs front to back; the road crosses it along x.
export function bridge(sk, { at: [x0, z0], length = 60, width = 18, rise = 7 }, pal) {
  const x1 = x0 + length;
  const z1 = z0 + width;
  const arch = (t) => rise * Math.sin(Math.PI * t);
  const n = 8;
  const along = (z, dy = 0) => Array.from({ length: n + 1 }, (_, i) => P(x0 + (length * i) / n, arch(i / n) + dy, z));
  const wood = { fill: pal.wood, wash: pal.wood, gap: 3, angle: 90, washOpacity: 0.55, width: 1.3 };
  const shapes = [
    sk.polygon([...along(z0), ...along(z1).reverse()], { wash: pal.road, washOpacity: 0.9, width: 1.2 }),
    sk.polygon([...along(z0, 0), ...along(z0, -4).reverse()], wood),
  ];
  for (const z of [z1, z0]) {
    const rail = along(z, 9);
    shapes.push(sk.curve(rail, { width: 1.5, stroke: pal.wood }));
    for (let i = 0; i <= n; i += 2) shapes.push(sk.line(along(z)[i], rail[i], { width: 1.6, stroke: pal.wood }));
  }
  return shapes;
}

// Footprints (js/scene/layout.js).
solid(cuckooClock, ({ at: [x, z] }) => around(x, z, 10, 10), "pole");
solid(bembel, ({ at: [x, z], size = 1 }) => around(x, z, 60 * size, 16 * size));
solid(grapes, ({ at: [x, z] }) => around(x, z, 8, 8), "pole");
solid(nutcracker, ({ at: [x, z], size = 1 }) => around(x, z, 46 * size, 12 * size));
solid(horse, ({ at: [x, z], size = 1 }) => around(x, z, 66 * size, 14 * size), "horse");
solid(sheep, ({ at: [x, z], size = 1 }) => around(x, z, 36 * size, 10 * size), "sheep");
solid(cow, ({ at: [x, z], size = 1 }) => around(x, z, 46 * size, 10 * size), "cow");
solid(punt, ({ at: [x, z], length = 96 }) => around(x, z, length, 12), "punt");
solid(musicians, ({ at: [x, z], size = 1 }) => around(x, z, 72 * size, 14 * size), "statue");
solid(well, ({ at: [x, z], size = 1 }) => around(x, z, 30 * size, 14 * size), "well");
solid(garden, ({ at: [x, z], w = 70, d = 40 }) => ({ rects: [[x, z, x + w, z + d]] }), "garden");
solid(bridge, ({ at: [x, z], length = 60, width = 18 }) => ({ rects: [[x, z, x + length, z + width]] }), "bridge");
