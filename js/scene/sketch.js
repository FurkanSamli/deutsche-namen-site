// Hand-drawn shapes from Rough.js, split into the layers the pen draws at different times:
// under (paper area that hides lines behind), wash (light tint), fill (hatching), outline (ink).
import rough from "../../vendor/rough/rough.esm.js?v=202612121501";

export const INK = "#2B2620";
export const PAPER = "#F3EDE0";

const generator = rough.generator();

const BASE = {
  stroke: INK,
  strokeWidth: 1.6,
  roughness: 1,
  bowing: 0.7,
  curveStepCount: 12,
};

const visible = (drawable) => generator.toPaths(drawable).filter((p) => p.stroke !== "none" || p.fill !== "none");

export function sketcher(seed) {
  let count = 0;

  function shape(kind, args, style = {}) {
    // Rough.js is random by default; a fixed seed per shape keeps the wobble identical on every visit.
    const s = seed * 997 + ++count;
    const out = { outline: [], fill: [], under: null, wash: null };
    const closed = !["line", "linearPath"].includes(kind) && style.under !== false;
    if (style.outline !== false) {
      const o = { ...BASE, seed: s, strokeWidth: style.width ?? BASE.strokeWidth, roughness: style.rough ?? BASE.roughness };
      if (style.stroke) o.stroke = style.stroke;
      out.outline = visible(generator[kind](...args, o)).map((p) => ({ d: p.d, stroke: p.stroke, width: p.strokeWidth }));
    }
    if (style.fill) {
      const o = {
        ...BASE, seed: s + 7, stroke: "none", fill: style.fill, fillStyle: style.fillStyle ?? "hachure",
        hachureGap: style.gap ?? 5, hachureAngle: style.angle ?? -41, fillWeight: style.weight ?? 1.3,
        roughness: style.rough ?? BASE.roughness,
      };
      out.fill = visible(generator[kind](...args, o)).map((p) => ({ d: p.d, stroke: p.stroke, width: p.strokeWidth }));
    }
    if (closed) out.under = solid(kind, args, PAPER, s);
    if (style.wash) out.wash = { ...solid(kind, args, style.wash, s), opacity: style.washOpacity ?? 0.55 };
    return out;
  }

  function solid(kind, args, color, s) {
    const p = visible(generator[kind](...args, { ...BASE, seed: s, roughness: 0.3, stroke: "none", fill: color, fillStyle: "solid" }))
      .find((x) => x.fill !== "none");
    return p ? { d: p.d, color } : null;
  }

  return {
    shape,
    polygon: (points, style) => shape("polygon", [points], style),
    path: (d, style) => shape("path", [d], style),
    line: (a, b, style) => shape("line", [a[0], a[1], b[0], b[1]], { ...style, under: false }),
    lines: (points, style) => shape("linearPath", [points], { ...style, under: false }),
    curve: (points, style) => shape("curve", [points], { ...style, under: false }),
    ellipse: (cx, cy, w, h, style) => shape("ellipse", [cx, cy, w, h], style),
    circle: (cx, cy, d, style) => shape("circle", [cx, cy, d], style),
  };
}
