// The result under the scene, its probability bars and the "Bisher" list.
import { reducedMotion } from "../scene/pen.js?v=202612121621";
import { t } from "../i18n.js?v=202612121621";
import { renderBars } from "./bars.js?v=202612121621";
import { renderTree } from "./tree.js?v=202612121621";

const $ = (id) => document.getElementById(id);
const WRITE_MS = 550;
const HISTORY_SIZE = 8;

export function createResults() {
  const word = $("word");
  const detail = $("detail");
  const note = $("note");
  const bars = $("bars");
  const list = $("list");
  const tree = $("tree");
  const caveat = $("caveat");
  const live = $("live");
  const history = $("history");
  let current = null;
  let currentScene = null;
  const entries = []; // the "Bisher" list as data, newest first, so a language switch can rebuild it

  // Screen readers get the result at once, not after the 3 s animation.
  function announce(result) {
    const d = result.describe();
    const parts = [[result.state, result.word].filter(Boolean).join(": "), d.detail,
      d.list?.map((row) => row.word).join(", "),
      d.tree?.persons.map((p) => `${p.role}: ${p.name}, *${p.year}`).join(". "),
      d.tree?.card.map(([k, v]) => `${k}: ${v}`).join(", ")];
    live.textContent = parts.filter(Boolean).join(". ");
  }

  function clear() {
    current = null;
    for (const el of [word, detail, note, caveat]) el.textContent = "";
    for (const el of [bars, list, tree]) el.replaceChildren();
  }

  function fillTexts(result, animateBars, scene) {
    const d = result.describe();
    detail.textContent = d.detail ?? "";
    note.textContent = d.note ?? "";
    caveat.textContent = d.caveat ?? "";
    list.replaceChildren(...(d.list ?? []).map((row) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.className = "list-word";
      name.textContent = row.word;
      li.append(name);
      if (row.meta) {
        const meta = document.createElement("span");
        meta.className = "list-meta";
        meta.textContent = row.meta;
        li.append(meta);
      }
      return li;
    }));
    if (d.tree) renderTree(tree, d.tree, scene);
    else tree.replaceChildren();
    if (d.bars) {
      if (animateBars) renderBars(bars, d.bars, d.bars.highlight);
      else {
        renderBars(bars, d.bars, d.bars.highlight);
        for (const a of bars.getAnimations({ subtree: true })) a.finish();
      }
    } else bars.replaceChildren();
  }

  function write(result, scene) {
    current = result;
    currentScene = scene;
    const { font } = scene;
    const stage = $("stage");
    if (font) stage.style.setProperty("--font-state", `"${font}"`);
    else stage.style.removeProperty("--font-state");
    word.textContent = result.word ?? "";
    fillTexts(result, true, scene);
    if (!reducedMotion()) {
      if (result.word) {
        word.animate([{ clipPath: "inset(-30% 100% -30% 0)" }, { clipPath: "inset(-30% 0% -30% 0)" }],
          { duration: WRITE_MS, easing: "ease-out" });
      }
      for (const el of [detail, note, tree, caveat]) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: WRITE_MS * 0.7, fill: "backwards" });
      }
      [...list.children].forEach((li, i) => li.animate([{ opacity: 0, transform: "translateY(0.3em)" }, { opacity: 1, transform: "none" }],
        { duration: 260, delay: i * 45, easing: "ease-out", fill: "backwards" }));
    }
    addToHistory(result);
  }

  // After a language switch: same result, texts in the new language.
  function relabel() {
    history.dataset.empty = t("history.empty");
    if (current) fillTexts(current, false, currentScene);
    renderHistory();
  }

  function renderHistory() {
    history.replaceChildren(...entries.map(({ word: text, more, state }) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.className = "history-word";
      name.textContent = text;
      li.append(name);
      if (more) li.append(` ${t("history.more").replace("{n}", more)}`);
      if (state) li.append(` · ${state}`);
      return li;
    }));
  }

  function addToHistory(result) {
    const items = result.describe().list;
    entries.unshift({ word: result.word ?? result.title ?? items[0].word, more: items ? items.length - 1 : 0, state: result.state });
    entries.length = Math.min(entries.length, HISTORY_SIZE);
    renderHistory();
  }

  return { announce, clear, write, relabel };
}
