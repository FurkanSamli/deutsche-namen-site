// The only importer of vendor/model/api.js: maps its results to {word, detail, state, note, rows}.
import {
  RANDOM, generateNames, generateProfile, load, options, periodOf, titleCase, whereFrom,
} from "../vendor/model/api.js";

export { RANDOM };

export const loadModels = () => load("vendor/model/models/");
export const menuOptions = () => options();

const TASK_LABEL = { first_names: "Vorname", surnames: "Nachname", persons: "Vor- und Nachname", villages: "Dorf" };
const GENDER_LABEL = { f: "weiblich", m: "männlich" };

export const NOTE_FEW_DATA = "Für diese Kombination gibt es weniger als 50 Namen in den Daten; das Modell extrapoliert.";

const stateText = (state, random) => (random ? `${state} (zufällig gezogen)` : state);

// One name per click, because the scene can show only one state.
export function oneName(task, conditions, temperature) {
  const [result] = generateNames(task, conditions, 1, temperature);
  const c = result.conditions;
  const parts = [TASK_LABEL[task]];
  if (task === "first_names" || task === "persons") parts.push(GENDER_LABEL[c.gender], c.period);
  parts.push(stateText(c.state, conditions.state === RANDOM));
  return {
    word: result.name,
    detail: parts.join(" · "),
    state: c.state,
    note: result.enoughData ? null : NOTE_FEW_DATA,
  };
}

export function oneProfile(temperature) {
  const p = generateProfile(temperature);
  const place = p.birthplace === p.state ? p.state : `${p.birthplace} (${p.state})`;
  return {
    word: `${p.firstName} ${p.surname}`,
    detail: `${GENDER_LABEL[p.gender]} · *${p.birthYear} in ${place}`,
    state: p.state,
    note: null,
  };
}

// The scene shows the most likely state; the bars show all of them.
export function placeOrigin(text) {
  const r = whereFrom(text);
  const top = r.posterior[0];
  return {
    word: titleCase(r.name),
    detail: `Am wahrscheinlichsten: ${top.state} · am typischsten für ${r.typical.state} (${formatRatio(r.typical.ratio)} typischer als im Durchschnitt)`,
    state: top.state,
    note: null,
    rows: r.posterior.map((row) => ({ label: row.state, prob: row.prob, ratio: row.ratio })),
  };
}

export function birthPeriod(text) {
  const r = periodOf(text);
  const top = r.posterior.reduce((a, b) => (b.prob > a.prob ? b : a));
  return {
    word: titleCase(r.name),
    detail: `Am wahrscheinlichsten: ${top.period}`,
    state: null,
    note: null,
    rows: r.posterior.map((row) => ({ label: row.period, prob: row.prob })),
  };
}

export const formatPercent = (p) => `${(p * 100).toLocaleString("de-DE", { maximumFractionDigits: p < 0.1 ? 1 : 0 })} %`;
export const formatRatio = (x) => `${x.toLocaleString("de-DE", { maximumFractionDigits: x < 10 ? 1 : 0 })}×`;
