// "Selbst ausprobieren": builds a name one character at a time, showing the model's next-character
// distribution (top 5) before each draw. Temperature comes from the page's slider.
import { displayPrefix, formatPercent, nextLetterRows } from "../names.js?v=202612121506";
import { reducedMotion } from "../scene/pen.js?v=202612121506";
import { renderBars } from "./bars.js?v=202612121506";
import { periodLabel, t } from "../i18n.js?v=202612121506";

const $ = (id) => document.getElementById(id);
const BLOCK = 5; // the models' context length
const MAX_LEN = 30;
const STEP_MS = 700;

export function setupDemo(opts) {
  const task = $("demo-task");
  const state = $("demo-state");
  const gender = $("demo-gender");
  const period = $("demo-period");
  const next = $("demo-next");
  const auto = $("demo-auto");
  let prefix = "";
  let done = false;
  let rows = [];
  let lastDraw = null; // {char, prob}
  let timer = null;

  for (const p of opts.periods) period.add(new Option(periodLabel(p), p));
  period.value = "1950er";

  const conditions = () => (task.value === "first_names"
    ? { gender: gender.value, period: period.value, state: state.value }
    : { state: state.value });
  const temperature = () => Number($("temperature").value);
  const charLabel = (ch) => (ch === "." ? t("end") : ch === " " ? "␣" : ch);

  function fillStates() {
    const list = task.value === "villages" ? opts.villageStates : opts.states;
    const keep = state.value || "Bayern";
    state.replaceChildren(...list.map((s) => new Option(s, s)));
    state.value = list.includes(keep) ? keep : list[0];
    for (const el of document.querySelectorAll("[data-demo-person]")) el.hidden = task.value !== "first_names";
  }

  function render() {
    const shown = displayPrefix(prefix);
    $("demo-letters").replaceChildren(...[...shown].map((ch, i) => {
      const li = document.createElement("li");
      li.textContent = ch === " " ? " " : ch;
      if (i >= shown.length - BLOCK) li.className = "in-context";
      return li;
    }));
    if (done) $("demo-drawn").textContent = t("demo.done").replace("{name}", shown);
    else if (lastDraw) {
      $("demo-drawn").textContent = t("demo.drawn").replace("{c}", charLabel(lastDraw.char)).replace("{p}", formatPercent(lastDraw.prob));
    } else $("demo-drawn").textContent = t("demo.start");
    if (done) $("demo-bars").replaceChildren();
    else renderBars($("demo-bars"), { title: t("demo.bars"), rows: rows.slice(0, 5).map((r) => ({ label: charLabel(r.char), prob: r.prob })) });
    next.disabled = done;
    auto.disabled = done && !timer;
    auto.textContent = t(timer ? "demo.stop" : "demo.auto");
  }

  function refresh() {
    if (!done) rows = nextLetterRows(task.value, conditions(), prefix, temperature());
    render();
  }

  function step() {
    // draw from the full distribution, as the generator does
    let u = Math.random();
    let pickRow = rows[rows.length - 1];
    for (const r of rows) {
      u -= r.prob;
      if (u < 0) { pickRow = r; break; }
    }
    lastDraw = pickRow;
    if (pickRow.char === "." || prefix.length >= MAX_LEN) done = true;
    else prefix += pickRow.char;
    if (done) stop();
    refresh();
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function reset() {
    stop();
    prefix = "";
    done = false;
    lastDraw = null;
    refresh();
  }

  next.addEventListener("click", step);
  auto.addEventListener("click", () => {
    if (timer) { stop(); render(); return; }
    if (done) reset();
    timer = setInterval(step, STEP_MS);
    step();
  });
  $("demo-reset").addEventListener("click", reset);
  task.addEventListener("change", () => { fillStates(); reset(); });
  for (const el of [state, gender, period]) el.addEventListener("change", reset);
  $("temperature").addEventListener("input", refresh);

  fillStates();
  for (const b of [next, auto, $("demo-reset")]) b.disabled = false;
  auto.hidden = reducedMotion(); // no autoplay with reduced motion; "Nächstes Zeichen" still steps
  reset();
  return {
    relabel() {
      for (const o of period.options) o.text = periodLabel(o.value);
      render();
    },
  };
}
