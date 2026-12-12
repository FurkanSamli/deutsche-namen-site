// Tabs and forms; menus come from api.js options().
import { periodLabel } from "../i18n.js?v=202612121621";
import { drawTrain } from "./train.js?v=202612121621";

const $ = (id) => document.getElementById(id);

// WAI-ARIA tabs pattern (arrow keys, Home and End move between tabs). Wired before the models load, so
// the tabs work even while (or if) loading fails; only the generate buttons wait for the models.
export function setupTabs(onChange) {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    }
    onChange(tab.id.replace("tab-", ""));
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      const target = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      const next = tabs[(target + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });
}

const fill = (select, values, label = (v) => v) => values.forEach((v) => select.add(new Option(label(v), v)));

// Option values stay the model's labels; only the visible period text changes with the language.
export function relabelPeriods() {
  for (const option of $("namen-jahrzehnt").options) if (option.value !== "random") option.text = periodLabel(option.value);
}

// The train is drawn before the models load (and before main.js applies the texts), so nothing jumps.
export function setupTrain() {
  drawTrain(document.querySelector('[role="tablist"]'));
}

export function setupForms(opts, onRequest) {
  fill($("namen-jahrzehnt"), opts.periods, periodLabel);
  fill($("namen-land"), opts.states);
  fill($("dorf-land"), opts.villageStates);
  fill($("stammbaum-land"), opts.states);

  const art = $("namen-art");
  const personFields = document.querySelectorAll("[data-person]");
  const period = $("namen-jahrzehnt");
  // 2010er/2020er come almost only from three city registers: say so when such a decade is chosen.
  const syncPeriod = () => { $("period-hint").hidden = art.value === "surnames" || !["2010er", "2020er"].includes(period.value); };
  const syncArt = () => {
    personFields.forEach((f) => { f.hidden = art.value === "surnames"; });
    document.querySelector("[data-surname-hint]").hidden = art.value !== "surnames";
    syncPeriod();
  };
  art.addEventListener("change", syncArt);
  period.addEventListener("change", syncPeriod);
  syncArt();

  const temperature = () => Number($("temperature").value);
  const on = (id, handler) => $(id).addEventListener("submit", (event) => {
    event.preventDefault();
    handler(new FormData(event.target));
  });

  on("panel-namen", (f) => onRequest("names", {
    task: f.get("task"), count: Number(f.get("count")), temperature: temperature(),
    conditions: { gender: f.get("gender"), period: f.get("period"), state: f.get("state") },
  }));
  on("panel-dorf", (f) => onRequest("village", { count: Number(f.get("count")), temperature: temperature(), conditions: { state: f.get("state") } }));
  on("panel-stammbaum", (f) => onRequest("tree", { temperature: temperature(), state: f.get("state") }));
  on("panel-woher", (f) => onRequest("where", { text: f.get("place"), error: $("woher-error") }));

  for (const button of document.querySelectorAll(".go")) button.disabled = false;
}
