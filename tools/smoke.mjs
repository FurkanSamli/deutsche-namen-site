// Node check of the vendored model and the scene registry: node tools/smoke.mjs
// Uses init() instead of load(): load() needs fetch over HTTP and document.baseURI.
import { readFileSync } from "node:fs";
import {
  RANDOM, generateNames, generateProfile, init, options, periodOf, whereFrom,
} from "../vendor/model/api.js";
import { sceneFor } from "../js/states/index.js";

const read = (name) => JSON.parse(readFileSync(new URL(`../vendor/model/models/${name}.json`, import.meta.url)));
init({ first_names: read("first_names"), surnames: read("surnames"), villages: read("villages"), meta: read("meta") });

let failed = 0;
function check(label, ok, detail = "") {
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${detail ? `: ${detail}` : ""}`);
  if (!ok) failed++;
}

const opts = options();
check("options", opts.states.length === 16 && opts.villageStates.length === 13,
  `${opts.states.length} states, ${opts.villageStates.length} village states`);

const states = new Set();
for (const task of ["first_names", "surnames", "persons", "villages"]) {
  for (const state of [RANDOM, "Bayern"]) {
    const rows = generateNames(task, { state }, 5, 1);
    rows.forEach((r) => states.add(r.conditions.state));
    check(`generateNames ${task} ${state}`, rows.length === 5 && rows.every((r) => r.name.length > 0),
      rows.map((r) => `${r.name} (${r.conditions.state})`).join(", "));
  }
}

const profile = generateProfile(1);
states.add(profile.state);
check("generateProfile", profile.text.length > 0, profile.text);

const where = whereFrom("Kleinottweiler");
const total = where.posterior.reduce((s, r) => s + r.prob, 0);
states.add(where.posterior[0].state);
check("whereFrom", Math.abs(total - 1) < 1e-6,
  `top ${where.posterior[0].state} ${(where.posterior[0].prob * 100).toFixed(1)} %, typical ${where.typical.state}`);

const period = periodOf("Gertrud");
const top = period.posterior.reduce((a, b) => (b.prob > a.prob ? b : a));
check("periodOf", period.posterior.length === 13, `top ${top.period} ${(top.prob * 100).toFixed(1)} %`);

try { whereFrom("Ort42"); check("whereFrom error", false); } catch (e) { check("whereFrom error", true, e.message); }

for (const s of opts.states) check(`scene ${s}`, Boolean(sceneFor(s)), sceneFor(s).id);

console.log(failed ? `${failed} failed` : "all ok");
process.exit(failed ? 1 : 0);
