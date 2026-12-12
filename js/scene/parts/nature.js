// Trees and bushes, drawn flat facing the viewer like cardboard cut-outs in a diorama.
import { G } from "../geo.js?v=202612121417";
import { around, solid } from "../layout.js?v=202612121417";

export function tree(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const h = 34 * size;
  const r = 30 * size;
  return [
    sk.line([bx, by], [bx, by - h], { width: 2 }),
    sk.ellipse(bx, by - h - r * 0.35, r * 1.15, r, { fill: pal.tree, wash: pal.tree, gap: 3.5, angle: 60 }),
  ];
}

export function fir(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  const tiers = [[0, 26, 30], [14, 21, 26], [27, 15, 22]]; // [base above trunk, half width, height]
  const points = [];
  const right = tiers.map(([b, w, h]) => [[bx + w * s, by - (8 + b) * s], [bx + w * 0.35 * s, by - (8 + b + h * 0.6) * s]]).flat();
  const left = tiers.map(([b, w, h]) => [[bx - w * s, by - (8 + b) * s], [bx - w * 0.35 * s, by - (8 + b + h * 0.6) * s]]).flat().reverse();
  points.push(...right, [bx, by - 62 * s], ...left);
  return [
    sk.line([bx, by], [bx, by - 10 * s], { width: 2 }),
    sk.polygon(points, { fill: pal.fir ?? pal.tree, wash: pal.fir ?? pal.tree, gap: 3, angle: 75 }),
  ];
}

export function bush(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  return [sk.ellipse(bx, by - 8 * size, 34 * size, 18 * size, { fill: pal.tree, wash: pal.tree, gap: 3.5, angle: 60 })];
}

// Scots pine: bare reddish trunk, a crown of flat irregular clumps.
export function pine(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  const crown = { fill: pal.fir, wash: pal.fir, gap: 2.8, angle: 15 };
  return [
    sk.line([bx, by], [bx + 3 * s, by - 44 * s], { width: 2.6, stroke: pal.trunk ?? pal.wood }),
    sk.line([bx + 2 * s, by - 34 * s], [bx - 9 * s, by - 44 * s], { width: 1.6, stroke: pal.trunk ?? pal.wood }),
    sk.ellipse(bx - 9 * s, by - 46 * s, 26 * s, 13 * s, crown),
    sk.ellipse(bx + 6 * s, by - 52 * s, 36 * s, 16 * s, crown),
    sk.ellipse(bx + 1 * s, by - 60 * s, 24 * s, 11 * s, crown),
  ];
}

export function juniper(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  return [sk.polygon([[bx - 7 * s, by], [bx + 7 * s, by], [bx + 4 * s, by - 26 * s], [bx, by - 38 * s], [bx - 4 * s, by - 26 * s]],
    { fill: pal.fir, wash: pal.fir, gap: 2.6, angle: 80 })];
}

export function appleTree(sk, { at: [x, z], size = 1 }, pal) {
  const shapes = tree(sk, { at: [x, z], size }, pal);
  const [bx, by] = G(x, z);
  const cy = by - 34 * size - 10 * size;
  for (const [dx, dy] of [[-9, -4], [6, -9], [10, 3], [-3, 6], [-12, 6]]) {
    shapes.push(sk.circle(bx + dx * size, cy + dy * size, 5 * size, { wash: pal.apple, washOpacity: 0.95, width: 1 }));
  }
  return shapes;
}

// Village linden: short trunk, broad round crown of three lobes.
export function linden(sk, { at: [x, z], size = 1 }, pal) {
  const [bx, by] = G(x, z);
  const s = size;
  const crown = { fill: pal.tree, wash: pal.tree, gap: 3.5, angle: 60 };
  return [
    sk.line([bx, by], [bx, by - 26 * s], { width: 2.6, stroke: pal.trunk ?? pal.wood }),
    sk.ellipse(bx - 13 * s, by - 34 * s, 30 * s, 24 * s, crown),
    sk.ellipse(bx + 13 * s, by - 35 * s, 30 * s, 24 * s, crown),
    sk.ellipse(bx, by - 47 * s, 40 * s, 30 * s, crown),
  ];
}

// Ground footprint: the trunk and the ground under the inner crown; the crown itself is checked on screen.
solid(tree, ({ at: [x, z], size = 1 }) => around(x, z, 22 * size, 12 * size), "tree");
solid(appleTree, ({ at: [x, z], size = 1 }) => around(x, z, 22 * size, 12 * size), "tree");
solid(linden, ({ at: [x, z], size = 1 }) => around(x, z, 24 * size, 12 * size), "tree");
solid(fir, ({ at: [x, z], size = 1 }) => around(x, z, 26 * size, 12 * size), "tree");
solid(pine, ({ at: [x, z], size = 1 }) => around(x, z, 20 * size, 10 * size), "tree");
solid(juniper, ({ at: [x, z], size = 1 }) => around(x, z, 14 * size, 8 * size), "tree");
solid(bush, ({ at: [x, z], size = 1 }) => around(x, z, 34 * size, 12 * size), "tree");
