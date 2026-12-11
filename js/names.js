// The only importer of vendor/model/api.js: maps its results to {word, state, describe()}.
// describe() builds the texts in the current language, so a language switch can re-render them.
import {
  RANDOM, generateNames, generateProfile, load, options, periodOf, titleCase, whereFrom,
} from "../vendor/model/api.js";
import { locale, periodLabel, t } from "./i18n.js";

export { RANDOM };

export const loadModels = () => load("vendor/model/models/");
export const menuOptions = () => options();

const stateText = (state, random) => (random ? `${state} (${t("sampled")})` : state);

// One name per click, because the scene can show only one state.
export function oneName(task, conditions, temperature) {
  const [result] = generateNames(task, conditions, 1, temperature);
  const c = result.conditions;
  return {
    word: result.name,
    state: c.state,
    describe: () => {
      const parts = [t(`task.${task}`)];
      if (task === "first_names" || task === "persons") parts.push(t(`gender.${c.gender}`), periodLabel(c.period));
      parts.push(stateText(c.state, conditions.state === RANDOM));
      return { detail: parts.join(" · "), note: result.enoughData ? null : t("fewData") };
    },
  };
}

export function oneProfile(temperature) {
  const p = generateProfile(temperature);
  const place = p.birthplace === p.state ? p.state : `${p.birthplace} (${p.state})`;
  return {
    word: `${p.firstName} ${p.surname}`,
    state: p.state,
    describe: () => ({ detail: `${t(`gender.${p.gender}`)} · *${p.birthYear} ${t("bornIn")} ${place}` }),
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

export function birthPeriod(text) {
  const r = periodOf(text);
  const top = r.posterior.reduce((a, b) => (b.prob > a.prob ? b : a));
  return {
    word: titleCase(r.name),
    state: null,
    describe: () => ({
      detail: `${t("mostLikely")}: ${periodLabel(top.period)}`,
      bars: { title: t("bars.wann"), rows: r.posterior.map((row) => ({ label: periodLabel(row.period), prob: row.prob })) },
    }),
  };
}

export const formatPercent = (p) => `${(p * 100).toLocaleString(locale(), { maximumFractionDigits: p < 0.1 ? 1 : 0 })} %`;
export const formatRatio = (x) => (x < 0.1 ? `< ${(0.1).toLocaleString(locale())}×`
  : `${x.toLocaleString(locale(), { maximumFractionDigits: x < 10 ? 1 : 0 })}×`);
