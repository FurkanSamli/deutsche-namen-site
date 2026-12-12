// Plays a drawing schedule (pen animation) and erases scenes.
// pathLength="1" lets one dash pattern draw every line, whatever its real length.
// Final styles are set inline first and animations only use fill "backwards", so finishing or
// cancelling an animation always leaves the finished drawing.

const HIDDEN = { stroke: { strokeDashoffset: 1 }, fade: { opacity: 0 }, reveal: { clipPath: "inset(-20% 100% -20% 0)" } };
const SHOWN = { stroke: { strokeDashoffset: 0 }, fade: null, reveal: { clipPath: "inset(-20% 0% -20% 0)" } };

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function finalStyle(step) {
  if (step.kind === "stroke") step.el.style.strokeDasharray = "1 2";
  if (step.kind === "fade") return { opacity: step.to };
  return SHOWN[step.kind];
}

export function draw(steps, { instant = reducedMotion() } = {}) {
  const animations = [];
  for (const step of steps) {
    const end = finalStyle(step);
    Object.assign(step.el.style, end);
    if (instant) continue;
    animations.push(step.el.animate([HIDDEN[step.kind], end],
      { delay: step.at, duration: step.dur, easing: "ease-in-out", fill: "backwards" }));
  }
  return group(animations);
}

export function erase(root, { instant = reducedMotion(), duration = 480 } = {}) {
  if (instant) {
    root.remove();
    return group([]);
  }
  const animations = [];
  for (const el of root.querySelectorAll("path, text")) {
    const isLine = el.getAttribute("pathLength") === "1";
    const keyframes = isLine ? [{ strokeDashoffset: 0 }, { strokeDashoffset: -1 }] : [{ opacity: el.style.opacity || 1 }, { opacity: 0 }];
    animations.push(el.animate(keyframes, { duration: duration * (0.6 + 0.4 * Math.random()), easing: "ease-in", fill: "forwards" }));
  }
  const g = group(animations);
  g.finished.then(() => root.remove());
  return g;
}

export function crossfade(oldRoot, newRoot, { instant = reducedMotion(), duration = 300 } = {}) {
  if (instant) {
    oldRoot.remove();
    return group([]);
  }
  const options = { duration, easing: "ease-in-out" };
  const g = group([newRoot.animate([{ opacity: 0 }, { opacity: 1 }], options),
    oldRoot.animate([{ opacity: 1 }, { opacity: 0 }], { ...options, fill: "forwards" })]);
  g.finished.then(() => oldRoot.remove());
  return g;
}

function group(animations) {
  return {
    finished: Promise.all(animations.map((a) => a.finished.catch(() => {}))),
    finish: () => animations.forEach((a) => { try { a.finish(); } catch { /* already done */ } }),
  };
}
