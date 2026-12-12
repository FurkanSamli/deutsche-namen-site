// Shows one scene at a time: the first one is drawn with the pen, later ones crossfade in.
// Redrawing on every click got tedious; erase() stays in pen.js for a later redesign.
// Requests are queued; a new one fast-forwards the running animation and outdated ones are skipped,
// so fast clicking never leaves two scenes half drawn on top of each other.
import { compose } from "./compose.js";
import { crossfade, draw } from "./pen.js";
import { VIEW } from "./geo.js";

export function createStage(svgElement) {
  // Crop the empty sky above each scene, so the scene starts on the same line as the controls.
  const fit = (root) => {
    let top = VIEW.y + VIEW.h;
    for (const path of root.querySelectorAll('path[pathLength="1"]')) top = Math.min(top, path.getBBox().y);
    const y = Math.max(VIEW.y, Math.floor(top) - 6);
    svgElement.setAttribute("viewBox", `${VIEW.x} ${y} ${VIEW.w} ${VIEW.y + VIEW.h - y}`);
  };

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
    const old = shown;
    const { root, steps } = compose(config);
    svgElement.appendChild(root);
    shown = { id: config.id, root };
    svgElement.dataset.scene = config.id;
    fit(root);
    if (old) {
      draw(steps, { instant: true });
      await play(crossfade(old.root, root));
    } else await play(draw(steps));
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
