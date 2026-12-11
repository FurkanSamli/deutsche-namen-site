// Trees and bushes, drawn flat facing the viewer like cardboard cut-outs in a diorama.
import { G } from "../geo.js";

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
