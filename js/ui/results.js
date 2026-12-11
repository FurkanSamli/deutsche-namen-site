// The result under the scene, its probability rows and the "Bisher" list.
import { reducedMotion } from "../scene/pen.js";
import { formatPercent, formatRatio } from "../names.js";

const $ = (id) => document.getElementById(id);
const WRITE_MS = 550;
const HISTORY_SIZE = 8;

export function createResults() {
  const word = $("word");
  const detail = $("detail");
  const note = $("note");
  const rows = $("rows");
  const live = $("live");
  const history = $("history");

  // Screen readers get the result at once, not after the 3 s animation.
  function announce(result) {
    live.textContent = [result.state, result.word].filter(Boolean).join(": ") + (result.detail ? `. ${result.detail}` : "");
  }

  function clear() {
    for (const el of [word, detail, note]) el.textContent = "";
    rows.replaceChildren();
  }

  function write(result, font) {
    const stage = $("stage");
    if (font) stage.style.setProperty("--font-state", `"${font}"`);
    else stage.style.removeProperty("--font-state");
    word.textContent = result.word;
    detail.textContent = result.detail ?? "";
    note.textContent = result.note ?? "";
    rows.replaceChildren(...(result.rows ?? []).map(rowItem));
    if (!reducedMotion()) {
      word.animate([{ clipPath: "inset(-30% 100% -30% 0)" }, { clipPath: "inset(-30% 0% -30% 0)" }],
        { duration: WRITE_MS, easing: "ease-out" });
      for (const el of [detail, note, rows]) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: WRITE_MS * 0.7, fill: "backwards" });
      }
    }
    addToHistory(result);
  }

  function rowItem({ label, prob, ratio }) {
    const li = document.createElement("li");
    li.textContent = `${label}: ${formatPercent(prob)}${ratio === undefined ? "" : ` (${formatRatio(ratio)} typischer als im Durchschnitt)`}`;
    return li;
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

  return { announce, clear, write };
}
