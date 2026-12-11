// Bundesland name (as api.js returns it) -> scene config; unknown states get the neutral scene.
import neutral from "./neutral.js";

const scenes = {};

export const NEUTRAL = neutral;

export function sceneFor(state) {
  return (state && scenes[state]) || neutral;
}
