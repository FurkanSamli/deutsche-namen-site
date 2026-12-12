// Entry point: first scene, model loading, form wiring.
import { createStage } from "./scene/stage.js?v=202612122158";
import { reducedMotion } from "./scene/pen.js?v=202612122158";
import { NEUTRAL, sceneFor } from "./states/index.js?v=202612122158";
import { familyTree, loadModels, menuOptions, nameList, nextLetterRows, placeOrigin } from "./names.js?v=202612122158";
import { EXAMPLE, renderPipeline } from "./ui/pipeline.js?v=202612122158";
import { setupDemo } from "./ui/demo.js?v=202612122158";
import { relabelPeriods, setupForms, setupTabs, setupTrain } from "./ui/forms.js?v=202612122158";
import { apply, errorText, onLangChange, setLang, t } from "./i18n.js?v=202612122158";
import { createResults } from "./ui/results.js?v=202612122158";

const sceneSvg = document.getElementById("scene");
const stage = createStage(sceneSvg);
const results = createResults();
const status = document.getElementById("status");

setupTrain();
setupTabs((tab) => { document.getElementById("temperature-field").hidden = tab === "woher"; });
apply();
results.relabel();
for (const button of document.querySelectorAll("[data-lang]")) button.addEventListener("click", () => setLang(button.dataset.lang));
// The diagram's bars are real model values, so it is drawn once the models are loaded.
let modelsReady = false;
let demo = null;
const drawPipeline = () => {
  if (!modelsReady) return;
  const cases = EXAMPLE.states.map((state) => ({ state, rows: nextLetterRows(EXAMPLE.task, { state }, EXAMPLE.prefix, 1) }));
  renderPipeline(document.getElementById("pipeline"), cases);
};
// The drawing has no text, so its accessible name carries the state it shows.
let sceneState = null;
let whereError = null; // api.js message of the last failed "Woher?" input, re-translated on a language switch
function labelScene(state) {
  sceneState = state;
  sceneSvg.setAttribute("aria-label", state ? `${t("scene.aria")}: ${state}` : t("scene.aria"));
}

onLangChange(() => {
  labelScene(sceneState);
  if (whereError) document.getElementById("woher-error").textContent = errorText(whereError);
  relabelPeriods();
  results.relabel();
  drawPipeline();
  demo?.relabel();
});

// ?land=Bayern opens a state scene directly (shareable, and used for screenshots).
const land = new URLSearchParams(location.search).get("land");
const landScene = land ? sceneFor(land) : NEUTRAL;
stage.show(landScene);
if (landScene !== NEUTRAL) {
  labelScene(land);
  document.getElementById("live").textContent = `${t("state")}: ${land}`;
}

// One column (same breakpoint as layout.css): the button is below the scene, so the result
// would appear off screen.
const oneColumn = matchMedia("(max-width: 900px)");
function revealStage() {
  const stageEl = document.getElementById("stage");
  if (oneColumn.matches && stageEl.getBoundingClientRect().top < 0) {
    stageEl.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  }
}

// The word is written only after the scene, so the state is recognized first.
async function present(compute) {
  const result = compute();
  results.announce(result);
  results.clear();
  revealStage();
  const scene = sceneFor(result.state);
  labelScene(scene === NEUTRAL ? null : result.state);
  const drawn = await stage.show(scene);
  if (drawn) {
    results.write(result, scene);
    // the Stammbaum's card is the result; on phones it lies below the fold
    document.querySelector(".id-card")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
  }
}

function onRequest(kind, values) {
  if (kind === "names") present(() => nameList(values.task, values.conditions, values.count, values.temperature));
  if (kind === "village") present(() => nameList("villages", values.conditions, values.count, values.temperature));
  if (kind === "tree") present(() => familyTree(values.state, values.temperature));
  if (kind === "where") {
    values.error.textContent = "";
    whereError = null;
    try {
      const result = placeOrigin(values.text);
      present(() => result);
    } catch (error) {
      whereError = error.message;
      values.error.textContent = errorText(whereError);
    }
  }
}

try {
  await loadModels();
  setupForms(menuOptions(), onRequest);
  modelsReady = true;
  drawPipeline();
  demo = setupDemo(menuOptions());
  status.removeAttribute("data-i18n");
  status.textContent = "";
  document.body.dataset.ready = "true";
} catch (error) {
  status.removeAttribute("data-i18n");
  status.textContent = `${t("status.error")} (${error.message}).`;
}
