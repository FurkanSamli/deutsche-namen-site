// The only importer of vendor/model/api.js: maps its results to {word, state, describe()}.
// describe() builds the texts in the current language, so a language switch can re-render them.
import {
  RANDOM, generateNames, generateProfile, load, options, titleCase, whereFrom,
} from "../vendor/model/api.js";
import { locale, periodLabel, t } from "./i18n.js";

export { RANDOM };

export const loadModels = () => load("vendor/model/models/");
export const menuOptions = () => options();

// One name is shown like a village, with the state it was drawn for. A list (5 or 10 with the same
// conditions) shows the model's variety; its scene is the chosen state, and neutral for a random state,
// because the list then mixes states.
export function nameList(task, conditions, count, temperature) {
  const results = generateNames(task, conditions, count, temperature);
  const person = task !== "surnames";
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
        head.push(chosen ? c.state : `${c.state} (${t("sampled")})`);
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
      head.push(chosen ?? t("state.random"));
      const list = results.map(({ name, conditions: c }) => {
        const meta = [];
        if (person && !fixed("gender")) meta.push(t(`gender.${c.gender}`));
        if (person && !fixed("period")) meta.push(periodLabel(c.period));
        if (!chosen) meta.push(c.state);
        return { word: name, meta: meta.join(" · ") };
      });
      return { detail: head.join(" · "), list, note: results.every((r) => r.enoughData) ? null : t("fewData") };
    },
  };
}

export function oneVillage(conditions, temperature) {
  const [result] = generateNames("villages", conditions, 1, temperature);
  const { state } = result.conditions;
  return {
    word: result.name,
    state,
    describe: () => ({ detail: `${t("task.villages")} · ${conditions.state === RANDOM ? `${state} (${t("sampled")})` : state}` }),
  };
}

export function oneProfile(temperature) {
  const p = generateProfile(temperature);
  return {
    word: `${p.firstName} ${p.surname}`,
    state: p.state,
    describe: () => ({
      card: [
        [t("card.born"), `*${p.birthYear}`],
        [t("card.place"), p.birthplace],
        [t("state"), p.state],
        [t("gender"), t(`gender.${p.gender}`)],
      ],
    }),
  };
}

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
    }),
  };
}

export const formatPercent = (p) => `${(p * 100).toLocaleString(locale(), { maximumFractionDigits: p < 0.1 ? 1 : 0 })} %`;
export const formatRatio = (x) => (x < 0.1 ? `< ${(0.1).toLocaleString(locale())}×`
  : `${x.toLocaleString(locale(), { maximumFractionDigits: x < 10 ? 1 : 0 })}×`);
