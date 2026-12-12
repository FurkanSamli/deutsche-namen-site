// The only importer of vendor/model/api.js: maps its results to {word, state, describe()}.
// describe() builds the texts in the current language, so a language switch can re-render them.
import {
  CITY_STATES, RANDOM, generateNames, load, nextLetters, options, titleCase, whereFrom,
} from "../vendor/model/api.js?v=202612121621";
import { locale, periodLabel, t } from "./i18n.js?v=202612121621";

export { RANDOM };

export const loadModels = () => load("vendor/model/models/");
export const menuOptions = () => options();

// Names and villages. One result is shown big, with the state it was drawn for. A list (5 or 10 with
// the same conditions) shows the model's variety; its scene is the chosen state, and neutral for a random state,
// because the list then mixes states.
// Random gender, decade or state should never land in a cell with fewer than 50 real first names (the
// rule generateProfile uses). api.js only reports this per result (enoughData), so such a draw is
// repeated; if no draw succeeds, the user's own fixed choices cause the gap and the warning is right.
const RETRIES = 30;
function supportedName(task, conditions, temperature) {
  const anyRandom = ["gender", "period", "state"].some((key) => conditions[key] === RANDOM);
  let result;
  for (let i = 0; i < RETRIES; i++) {
    [result] = generateNames(task, conditions, 1, temperature);
    if (result.enoughData || !anyRandom) break;
  }
  return result;
}

// First names of the 2010er and 2020er come almost only from city birth registers (München; Köln, and
// from 2021 Bonn), so such a result names the city data next to the state instead of implying all of Bayern/NRW.
const CITY_DATA = {
  "2010er|Bayern": "city.muenchen", "2020er|Bayern": "city.muenchen",
  "2010er|Nordrhein-Westfalen": "city.koeln", "2020er|Nordrhein-Westfalen": "city.koeln_bonn",
};
const cityData = (period, state) => CITY_DATA[`${period}|${state}`];
const stateText = (state, notes) => (notes.some(Boolean) ? `${state} (${notes.filter(Boolean).join(", ")})` : state);

export function nameList(task, conditions, count, temperature) {
  const person = task === "first_names" || task === "persons";
  const source = (c) => (person && cityData(c.period, c.state) ? t(cityData(c.period, c.state)) : null);
  const results = Array.from({ length: count }, () => (person ? supportedName(task, conditions, temperature)
    : generateNames(task, conditions, 1, temperature)[0]));
  const fixed = (key) => conditions[key] !== RANDOM;
  const chosen = fixed("state") ? conditions.state : null;
  if (count === 1) {
    const [{ name, conditions: c, enoughData }] = results;
    return {
      word: name,
      state: c.state,
      describe: () => {
        const head = [t(`task.${task}`)];
        if (person) head.push(t(`gender.${c.gender}`), periodLabel(c.period));
        head.push(stateText(c.state, [source(c), !chosen && t("sampled")]));
        return { detail: head.join(" · "), note: enoughData ? null : t("fewData") };
      },
    };
  }
  return {
    word: null,
    state: chosen,
    describe: () => {
      const head = [t(`task.${task}`)];
      if (person && fixed("gender")) head.push(t(`gender.${conditions.gender}`));
      if (person && fixed("period")) head.push(periodLabel(conditions.period));
      // with a fixed decade and state the data note belongs to the heading, otherwise to each row
      const headSource = person && fixed("period") && chosen ? source({ period: conditions.period, state: chosen }) : null;
      head.push(chosen ? stateText(chosen, [headSource]) : t("state.random"));
      const list = results.map(({ name, conditions: c }) => {
        const meta = [];
        if (person && !fixed("gender")) meta.push(t(`gender.${c.gender}`));
        if (person && !fixed("period")) meta.push(periodLabel(c.period));
        if (!chosen) meta.push(stateText(c.state, [source(c)]));
        else if (!headSource && source(c)) meta.push(source(c));
        return { word: name, meta: meta.join(" · ") };
      });
      return { detail: head.join(" · "), list, note: results.every((r) => r.enoughData) ? null : t("fewData") };
    },
  };
}

// ---------- Stammbaum ----------
// Grandparents (one m, one f, at most 8 years apart) born in the 1900er/1910er, a parent in the 1930er/40er, a child in the
// 1950er/60er, all with one surname in one state. A decade combination counts only if every first name
// cell has at least 50 real names (enoughData); otherwise the other decades are tried, then another
// state drawn by population, for the whole family at once.
const GENERATIONS = [["1900er", "1910er"], ["1900er", "1910er"], ["1930er", "1940er"], ["1950er", "1960er"]];
const GAP = [20, 40]; // years between a parent's and a child's birth
const COUPLE_GAP = 8; // at most this many years between the grandparents
const MAX_STATES = 16; // all states: the large ones always have enough data
const ROLES = ["grand", "grand", "parent", "child"];
const pick = (items) => items[Math.floor(Math.random() * items.length)];
const shuffle = (items) => items.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

// Birth years for decades [grandma, grandpa, parent, child], or null if no years fit the gaps.
function birthYears(decades) {
  const start = decades.map((d) => Number(d.slice(0, 4)));
  for (let tries = 0; tries < 200; tries++) {
    const y = start.map((s) => s + Math.floor(Math.random() * 10));
    const ok = (older, younger) => younger - older >= GAP[0] && younger - older <= GAP[1];
    if (Math.abs(y[0] - y[1]) <= COUPLE_GAP && ok(Math.max(y[0], y[1]), y[2]) && ok(y[2], y[3])) return y;
  }
  return null;
}

function familyIn(state, genders, temperature) {
  const names = new Map(); // "gender|period" -> generated first name with its enoughData flag
  const firstName = (gender, period) => {
    const key = `${gender}|${period}`;
    if (!names.has(key)) names.set(key, generateNames("first_names", { gender, period, state }, 1, temperature)[0]);
    return names.get(key);
  };
  const combos = shuffle(GENERATIONS[0].flatMap((a) => GENERATIONS[1].flatMap((b) => GENERATIONS[2]
    .flatMap((c) => GENERATIONS[3].map((d) => [a, b, c, d])))));
  for (const decades of combos) {
    if (!decades.every((period, i) => firstName(genders[i], period).enoughData)) continue;
    const years = birthYears(decades);
    if (years) return decades.map((period, i) => ({ gender: genders[i], period, year: years[i], first: firstName(genders[i], period).name }));
  }
  return null;
}

export function familyTree(stateChoice, temperature) {
  const genders = ["f", "m", pick(["f", "m"]), pick(["f", "m"])];
  const tried = new Set();
  let state = stateChoice;
  let people = null;
  while (!people && tried.size < MAX_STATES) {
    if (state === RANDOM || tried.has(state)) {
      // generateNames draws the state of a random surname by population
      do state = generateNames("surnames", { state: RANDOM }, 1)[0].conditions.state; while (tried.has(state));
    }
    tried.add(state);
    people = familyIn(state, genders, temperature);
  }
  if (!people) throw new Error("no family");
  const fallback = state !== stateChoice && stateChoice !== RANDOM;
  const [surname] = generateNames("surnames", { state }, 1, temperature).map((r) => r.name);
  const isCity = CITY_STATES.includes(state);
  const birthplace = isCity ? state : generateNames("villages", { state }, 1, temperature)[0].name;
  const persons = people.map((p) => ({ ...p, name: `${p.first} ${surname}` }));
  const child = persons[3];
  return {
    word: null,
    state,
    title: child.name,
    describe: () => ({
      detail: `${t("task.tree")} · ${surname} · ${stateChoice === RANDOM ? `${state} (${t("sampled")})` : state}`,
      note: fallback ? t("tree.fallback").replace("{a}", stateChoice).replace("{b}", state) : null,
      tree: {
        persons: persons.map((p, i) => ({ role: t(`tree.${ROLES[i]}.${p.gender}`), name: p.name, year: p.year })),
        card: [
          [t("card.born"), `*${child.year}`],
          [t("card.place"), birthplace],
          [t("state"), state],
          [t("gender"), t(`gender.${child.gender}`)],
        ],
      },
    }),
  };
}

// A prefix as it is shown: capitalized like a finished name ("groß b" -> "Groß B").
export const displayPrefix = (prefix) => titleCase(prefix);

// Next-character probabilities after a prefix ([{char, prob}], most likely first; "." = the end).
export const nextLetterRows = (task, conditions, prefix, temperature) => nextLetters(task, conditions, prefix, temperature);

// The scene shows the most likely state; the bars show all of them.
export function placeOrigin(text) {
  const r = whereFrom(text);
  const top = r.posterior[0];
  return {
    word: titleCase(r.name),
    state: top.state,
    describe: () => ({
      detail: `${t("mostLikely")}: ${top.state} · ${t("typicalFor")} ${r.typical.state} (${formatRatio(r.typical.ratio)} ${t("timesTypical")})`,
      bars: { title: t("bars.where"), highlight: r.typical.state, rows: r.posterior.map((row) => ({ label: row.state, prob: row.prob, ratio: row.ratio })) },
      caveat: t("how.limit"),
    }),
  };
}

export const formatPercent = (p, digits) => `${(p * 100).toLocaleString(locale(), digits === undefined
  ? { maximumFractionDigits: p < 0.1 ? 1 : 0 } : { minimumFractionDigits: digits, maximumFractionDigits: digits })} %`;
export const formatRatio = (x) => (x < 0.1 ? `< ${(0.1).toLocaleString(locale())}×`
  : `${x.toLocaleString(locale(), { maximumFractionDigits: x < 10 ? 1 : 0 })}×`);
