// Shows one scene at a time and switches scenes (erase, then draw).
// Requests are queued; a new one fast-forwards the running animation and outdated ones are skipped,
// so fast clicking never leaves two scenes half drawn on top of each other.
import { compose } from "./compose.js";
import { draw, erase } from "./pen.js";
import { CORE, HEIGHT, WIDTH } from "./geo.js";

export function createStage(svgElement) {
  // Crop to the core on narrow screens instead of shrinking the whole scene to unreadable strokes.
  const narrow = matchMedia("(max-width: 600px)");
  const fit = () => svgElement.setAttribute("viewBox", narrow.matches
    ? `${CORE.x} ${CORE.y} ${CORE.w} ${CORE.h}` : `0 0 ${WIDTH} ${HEIGHT}`);
  fit();
  narrow.addEventListener("change", fit);

  let shown = null; // {id, root}
  let running = null; // the animation that is playing now
  let latest = 0; // number of the newest request
  let queue = Promise.resolve();

  async function play(animation) {
    running = animation;
    await animation.finished;
    running = null;
  }

  async function switchTo(config, request) {
    if (shown?.id === config.id) return request === latest;
    if (shown) {
      const old = shown;
      shown = null;
      await play(erase(old.root));
    }
    if (request !== latest) return false;
    const { root, steps } = compose(config);
    svgElement.appendChild(root);
    shown = { id: config.id, root };
    svgElement.dataset.scene = config.id;
    await play(draw(steps));
    return request === latest;
  }

  // Resolves true when the scene is drawn and no newer request came in.
  function show(config) {
    const request = ++latest;
    running?.finish();
    queue = queue.then(() => (request === latest ? switchTo(config, request) : false));
    return queue;
  }

  return { show };
}
