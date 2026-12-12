// Checks the placement rules of all 16 state scenes and the neutral one: node tools/overlap.mjs [scene id ...]
// Prints one line per broken rule (scene, part A × part B, rule) and exits 1 if there is any.
import { allScenes, NEUTRAL } from "../js/states/index.js";
import { checkScene, format } from "./overlap-check.js";

const only = process.argv.slice(2);
const scenes = [...allScenes(), NEUTRAL].filter((c) => !only.length || only.includes(c.id));
let total = 0;
for (const config of scenes) {
  let problems;
  try { problems = checkScene(config); } catch (err) { problems = [{ scene: config.id, rule: `error: ${err.message}` }]; }
  total += problems.length;
  console.log(`${problems.length ? "FAIL" : "ok  "} ${config.id}${problems.length ? ` (${problems.length})` : ""}`);
  for (const p of problems) console.log(`     ${format(p)}`);
}
console.log(total ? `${total} problems in ${scenes.length} scenes` : `all ${scenes.length} scenes pass`);
process.exit(total ? 1 : 0);
