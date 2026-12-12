// Shows one scene at a time in a fixed frame: the first one is drawn with the pen, later ones crossfade in.
// Redrawing on every click got tedious; erase() stays in pen.js for a later redesign.
// Requests are queued; a new one fast-forwards the running animation and outdated ones are skipped,
// so fast clicking never leaves two scenes half drawn on top of each other.
import { compose } from "./compose.js?v=202612121236";
import { crossfade, draw } from "./pen.js?v=202612121236";
import { FRAME, TILE, G } from "./geo.js?v=202612121236";

export function createStage(svgElement) {
  svgElement.setAttribute("viewBox", `${FRAME.x} ${FRAME.y} ${FRAME.w} ${FRAME.h}`);

  // One frame for every scene (same tile size). Scene data stays below FRAME.y (tools/contact.html checks
  // it); should a scene still be taller, it is scaled down about the tile's front-left corner, so the
  // tile keeps its place on the text edge.
  const fit = (root) => {
    const box = root.getBBox();
    const [ox, oy] = G(TILE.x0, 0);
    const k = Math.min(1, (oy - FRAME.y) / (oy - box.y), (FRAME.x + FRAME.w - ox) / (box.x + box.width - ox));
    if (k < 1) root.setAttribute("transform", `translate(${ox} ${oy}) scale(${k.toFixed(3)}) translate(${-ox} ${-oy})`);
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
