// The result under the scene, its probability bars and the "Bisher" list.
import { reducedMotion } from "../scene/pen.js";
import { t } from "../i18n.js";
import { renderBars } from "./bars.js";
import { renderTree } from "./tree.js";

const $ = (id) => document.getElementById(id);
const WRITE_MS = 550;
const HISTORY_SIZE = 8;

export function createResults() {
  const word = $("word");
  const detail = $("detail");
  const note = $("note");
  const bars = $("bars");
  const list = $("list");
  const card = $("card");
  const tree = $("tree");
  const caveat = $("caveat");
  const live = $("live");
  const history = $("history");
  let current = null;

  // Screen readers get the result at once, not after the 3 s animation.
  function announce(result) {
    const d = result.describe();
    const parts = [[result.state, result.word].filter(Boolean).join(": "), d.detail,
      d.list?.map((row) => row.word).join(", "), d.card?.map(([k, v]) => `${k}: ${v}`).join(", "),
      d.tree?.persons.map((p) => `${p.role}: ${p.name}, *${p.year}`).join(". "),
      d.tree?.card.map(([k, v]) => `${k}: ${v}`).join(", ")];
    live.textContent = parts.filter(Boolean).join(". ");
  }

  function clear() {
    current = null;
    for (const el of [word, detail, note, caveat]) el.textContent = "";
    for (const el of [bars, list, card, tree]) el.replaceChildren();
  }

  function fillTexts(result, animateBars) {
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
    card.replaceChildren(...(d.card ?? []).flatMap(([key, value]) => {
      const dt = document.createElement("dt");
      dt.textContent = key;
      const dd = document.createElement("dd");
      dd.textContent = value;
      return [dt, dd];
    }));
    $("result").classList.toggle("is-card", Boolean(d.card));
    if (d.tree) renderTree(tree, d.tree);
    else tree.replaceChildren();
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
    word.textContent = result.word ?? "";
    fillTexts(result, true);
    if (!reducedMotion()) {
      if (result.word) {
        word.animate([{ clipPath: "inset(-30% 100% -30% 0)" }, { clipPath: "inset(-30% 0% -30% 0)" }],
          { duration: WRITE_MS, easing: "ease-out" });
      }
      for (const el of [detail, note, card, tree, caveat]) {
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
    if (current) fillTexts(current, false);
  }

  function addToHistory(result) {
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.className = "history-word";
    const items = result.describe().list;
    name.textContent = result.word ?? result.title ?? items[0].word;
    li.append(name);
    if (items) li.append(` ${t("history.more").replace("{n}", items.length - 1)}`);
    if (result.state) li.append(` · ${result.state}`);
    history.prepend(li);
    while (history.children.length > HISTORY_SIZE) history.lastElementChild.remove();
  }

  return { announce, clear, write, relabel };
}
