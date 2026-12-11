// The result under the scene, its probability bars and the "Bisher" list.
import { reducedMotion } from "../scene/pen.js";
import { t } from "../i18n.js";
import { renderBars } from "./bars.js";

const $ = (id) => document.getElementById(id);
const WRITE_MS = 550;
const HISTORY_SIZE = 8;

export function createResults() {
  const word = $("word");
  const detail = $("detail");
  const note = $("note");
  const bars = $("bars");
  const live = $("live");
  const history = $("history");
  let current = null;

  // Screen readers get the result at once, not after the 3 s animation.
  function announce(result) {
    const { detail: text } = result.describe();
    live.textContent = [result.state, result.word].filter(Boolean).join(": ") + (text ? `. ${text}` : "");
  }

  function clear() {
    current = null;
    for (const el of [word, detail, note]) el.textContent = "";
    bars.replaceChildren();
  }

  function fillTexts(result, animateBars) {
    const d = result.describe();
    detail.textContent = d.detail ?? "";
    note.textContent = d.note ?? "";
    if (d.bars) {
      if (animateBars) renderBars(bars, d.bars, d.bars.highlight);
      else {
        renderBars(bars, d.bars, d.bars.highlight);
        for (const a of bars.getAnimations({ subtree: true })) a.finish();
      }
    } else bars.replaceChildren();
  }

  function write(result, font) {
    current = result;
    const stage = $("stage");
    if (font) stage.style.setProperty("--font-state", `"${font}"`);
    else stage.style.removeProperty("--font-state");
    word.textContent = result.word;
    fillTexts(result, true);
    if (!reducedMotion()) {
      word.animate([{ clipPath: "inset(-30% 100% -30% 0)" }, { clipPath: "inset(-30% 0% -30% 0)" }],
        { duration: WRITE_MS, easing: "ease-out" });
      for (const el of [detail, note]) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: WRITE_MS * 0.7, fill: "backwards" });
      }
    }
    addToHistory(result);
  }

  // After a language switch: same result, texts in the new language.
  function relabel() {
    history.dataset.empty = t("history.empty");
    if (current) fillTexts(current, false);
  }

  function addToHistory(result) {
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.className = "history-word";
    name.textContent = result.word;
    li.append(name);
    if (result.state) li.append(` · ${result.state}`);
    history.prepend(li);
    while (history.children.length > HISTORY_SIZE) history.lastElementChild.remove();
  }

  return { announce, clear, write, relabel };
}
