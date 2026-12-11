// Tabs and forms; menus come from api.js options().
const $ = (id) => document.getElementById(id);

// WAI-ARIA tabs pattern (arrow keys move between tabs).
function setupTabs(onChange) {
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
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });
}

const fill = (select, values) => values.forEach((v) => select.add(new Option(v, v)));

export function setupForms(opts, onRequest) {
  fill($("namen-jahrzehnt"), opts.periods);
  fill($("namen-land"), opts.states);
  fill($("dorf-land"), opts.villageStates);

  const art = $("namen-art");
  const personFields = document.querySelectorAll("[data-person]");
  const syncArt = () => personFields.forEach((f) => { f.hidden = art.value === "surnames"; });
  art.addEventListener("change", syncArt);
  syncArt();

  setupTabs((tab) => { $("temperature-field").hidden = tab === "woher" || tab === "wann"; });

  const temperature = () => Number($("temperature").value);
  const on = (id, handler) => $(id).addEventListener("submit", (event) => {
    event.preventDefault();
    handler(new FormData(event.target));
  });

  on("panel-namen", (f) => onRequest("names", {
    task: f.get("task"), temperature: temperature(),
    conditions: { gender: f.get("gender"), period: f.get("period"), state: f.get("state") },
  }));
  on("panel-dorf", (f) => onRequest("names", { task: "villages", temperature: temperature(), conditions: { state: f.get("state") } }));
  on("panel-profil", () => onRequest("profile", { temperature: temperature() }));
  on("panel-woher", (f) => onRequest("where", { text: f.get("place"), error: $("woher-error") }));
  on("panel-wann", (f) => onRequest("period", { text: f.get("first"), error: $("wann-error") }));

  for (const button of document.querySelectorAll(".go")) button.disabled = false;
}
