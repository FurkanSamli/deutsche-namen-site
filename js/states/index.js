// Bundesland name (as api.js returns it) -> scene config; unknown states get the neutral scene.
import neutral from "./neutral.js";
import bayern from "./bayern.js";

const scenes = {
  Bayern: bayern,
};

export const NEUTRAL = neutral;

export function sceneFor(state) {
  return (state && scenes[state]) || neutral;
}
