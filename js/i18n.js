// UI texts in German and English; state names stay German (proper names, and the model's labels).
const STRINGS = {
  de: {
    dek: "Vornamen, Nachnamen und Dörfer, Buchstabe für Buchstabe generiert aus echten Namenslisten – nach Bundesland, Jahrzehnt und Geschlecht. Viele sind neu, viele gibt es wirklich.",
    "status.loading": "Modelle werden geladen …",
    "status.error": "Die Modelle konnten nicht geladen werden",
    "scene.aria": "Gezeichnete Landschaft, passend zum Bundesland des Ergebnisses",
    "tabs.aria": "Was soll erzeugt werden?",
    "tab.namen": "Namen", "tab.dorf": "Dorf", "tab.stammbaum": "Stammbaum", "tab.woher": "Woher?",
    art: "Art", "art.persons": "Vor- und Nachname", "art.first_names": "Vorname", "art.surnames": "Nachname",
    gender: "Geschlecht", "gender.random": "Zufällig", "gender.f": "weiblich", "gender.m": "männlich",
    period: "Jahrzehnt", "period.random": "Zufällig (1900er–1990er)",
    state: "Bundesland", "state.random": "Ganz Deutschland (zufällig)",
    "btn.names": "Namen generieren", "btn.village": "Dorf generieren", "btn.tree": "Stammbaum zeichnen",
    "btn.where": "Bundesland schätzen",
    "hint.dorf": "Berlin, Hamburg und Bremen fehlen hier: ihre Orte sind in GeoNames meist Stadtteile, keine Dörfer, deshalb sind die Stadtstaaten nicht im Dorfmodell.",
    "hint.namen": "Bei mehreren Namen gilt jede feste Auswahl für alle; was auf „Zufällig“ steht, wird für jeden Namen neu gezogen. So sieht man, wie vielfältig die Namen des Modells sind.",
    "hint.surnames": "Nachnamen tragen in diesen Daten kaum ein regionales Signal; das Bundesland ändert bei ihnen wenig.",
    "hint.period": "2010er und 2020er: fast nur Geburtsstatistiken von München (Bayern) und Köln (Nordrhein-Westfalen), in den 2020ern auch Bonn.",
    "city.muenchen": "München-Daten", "city.koeln": "Köln-Daten", "city.koeln_bonn": "Köln- und Bonn-Daten",
    count: "Anzahl",
    "hint.tree": "Eine erfundene Familie über drei Generationen: ein Nachname, ein Bundesland, jede Person mit einem Vornamen aus ihrem eigenen Jahrzehnt. Die Personen sind erfunden, die einzelnen Namen oft echt.",
    "task.tree": "Stammbaum",
    "tree.grand.f": "Großmutter", "tree.grand.m": "Großvater", "tree.parent.f": "Mutter", "tree.parent.m": "Vater",
    "tree.child.f": "Tochter", "tree.child.m": "Sohn",
    "tree.fallback": "Für {a} gibt es in diesen Jahrzehnten zu wenige Vornamen in den Daten; die Familie stammt deshalb aus {b}.",
    "label.where": "Woher kommt dieser Ort?", "placeholder.where": "z. B. Kleinottweiler",
    "hint.where": "Für Nachnamen findet das Modell in diesen Daten kaum ein regionales Signal (kaum besser als Raten). Deshalb gibt es hier nur Ortsnamen.",
    temperature: "Wie ausgefallen?", "temp.low": "gewöhnlich", "temp.high": "ausgefallen",
    "temp.desc": "Kleinere Werte: gewöhnlichere Namen; größere Werte: ausgefallenere Namen.",
    history: "Bisher", "history.empty": "Noch nichts erzeugt.", "history.more": "und {n} weitere",
    "card.born": "Geboren", "card.place": "Geburtsort",
    "about.title": "Was das ist",
    "about.p1": "Kleine neuronale Netze, die Buchstabe für Buchstabe Namen schreiben. Sie laufen vollständig in deinem Browser; nichts wird gesendet.",
    "about.p2": "Die Modelle geben die Verteilung der Namen in den Daten wieder; sie sagen nichts darüber, wer deutsch ist oder woher ein Name ursprünglich stammt.",
    "about.p3": "Generierte Namen sind oft neu, oft aber auch echte Namen aus den Daten: bei Temperatur 1 etwa 57 % der Vornamen, 41 % der Nachnamen und 13 % der Ortsnamen.",
    "limits.title": "Grenzen der Daten",
    "limits.1": "Ältere Vornamen stammen aus Wikidata: vor allem bekannte Personen, überwiegend Männer.",
    "limits.2": "Vornamen der 2010er und 2020er Jahre stammen fast nur aus den Geburtsstatistiken von München (Bayern) und Köln (Nordrhein-Westfalen), in den 2020ern auch Bonn; für andere Bundesländer extrapoliert das Modell.",
    "limits.3": "Ortsnamen aus GeoNames: alle bewohnten Orte vom Weiler bis zur Großstadt, dazu einige Stadtteile. Stadtstaaten (Berlin, Hamburg, Bremen) sind bei den Ortsnamen nicht enthalten: ihre Orte sind dort meist Stadtteile.",
    "limits.4": "Eine verlässliche Schätzung des Bundeslands aus Vor- oder Nachnamen gibt es nicht; deshalb bietet die Seite sie nicht an.",
    "sources.title": "Quellen und Lizenzen",
    "sources.1": 'Ortsnamen: GeoNames (<a href="https://www.geonames.org">www.geonames.org</a>), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; gefiltert auf bewohnte Orte, bereinigt, je Bundesland dedupliziert.',
    "sources.2": 'Vornamen München: Statistisches Amt München, Vornamen von Neugeborenen, <a href="https://www.govdata.de/dl-de/by-2-0">Datenlizenz Deutschland – Namensnennung – Version 2.0</a>.',
    "sources.3": "Bevölkerung der Bundesländer: © Statistisches Bundesamt (Destatis), 2025 (Stand 31.12.2024, Basis Zensus 2022).",
    "sources.4": "Außerdem: Wikidata (CC0), Stadt Köln (dl-de/zero-2-0), Bundesstadt Bonn (CC0).",
    "sources.5": "Schriften: Alegreya, Alegreya Sans, Shantell Sans, Grenze Gotisch, Big Shoulders Display, IM Fell English (SIL Open Font License). Zeichnungen mit Rough.js (MIT).",
    "sources.6": 'Code und Modelle: © 2026 Furkan Samli, <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial 1.0.0</a>.',
    // results
    "task.first_names": "Vorname", "task.surnames": "Nachname", "task.persons": "Vor- und Nachname", "task.villages": "Dorf",
    sampled: "zufällig gezogen",
    fewData: "Für diese Kombination gibt es weniger als 50 Personen (Namenseinträge) in den Daten; das Modell extrapoliert.",
    mostLikely: "Am wahrscheinlichsten",
    typicalFor: "am typischsten für",
    timesTypical: "typischer als im Durchschnitt",
    bornIn: "in",
    "err.empty": "Bitte einen Namen eingeben.",
    "err.place": "Bitte einen Ortsnamen eingeben.",
    "err.chars": "Unbekannte Zeichen:",
    "bars.where": "Wahrscheinlichkeit je Bundesland",
    "how.title": "Wie funktioniert das?",
    "pipe.title": "Eine Vorhersage, Schritt für Schritt",
    "pipe.aria": "Diagramm: die letzten 5 Zeichen von „Oberhachin“ und das Bundesland werden zu Embeddings, gehen durch 512 tanh-Einheiten und werden mit Softmax zu Wahrscheinlichkeiten für das nächste Zeichen, einmal für Bayern und einmal für Mecklenburg-Vorpommern.",
    "pipe.letters": "die letzten 5 Zeichen von „{word}…“",
    "pipe.cond": "Bedingung: Bundesland",
    "pipe.cond.value": "Bundesland: Bayern",
    "pipe.emb": "Embeddings",
    "pipe.emb.sizes": "16 Zahlen je Zeichen, 8 je Bedingung",
    "pipe.emb.tasks": "Eingabe: Vornamen 5·16 + 3·8 = 104 · Nachnamen, Orte 5·16 + 8 = 88",
    "pipe.hidden": "verborgene Schicht: 512 tanh-Einheiten",
    "pipe.softmax": "Softmax: Wahrscheinlichkeit für jedes mögliche nächste Zeichen",
    "pipe.caption": "Gleiche Zeichen, anderes Bundesland: Bayern macht weiter zu „Oberhaching“ (-ing), Mecklenburg-Vorpommern beendet den Namen („Oberhachin“, wie Schwerin oder Penzlin). Echte Werte des Ortsnamen-Modells, Temperatur\u00a01.",
    "end": "Ende",
    "how.limit": "Grenze von „Woher?“: Das Ortsnamen-Modell sieht nur den Namen – keine Karte, keine Geschichte. Es lernt regionale Muster wie -ing, -itz, -ow oder -weiler, aber jedes Bundesland hat viele Ausnahmen; eine einzelne Schätzung liegt deshalb oft daneben. Darum zeigt die Seite immer alle Wahrscheinlichkeiten.",
    "demo.title": "Selbst ausprobieren: ein Name, Zeichen für Zeichen",
    "demo.block": "Das Modell sieht immer nur die letzten 5 Zeichen (Blockgröße 5, umrandet); was davor steht, hat keinen Einfluss mehr.",
    "demo.next": "Nächstes Zeichen", "demo.auto": "Automatisch", "demo.stop": "Anhalten", "demo.reset": "Neu",
    "demo.temp": "Die Temperatur kommt vom Regler „Wie ausgefallen?“ oben (bei den Tabs Namen, Dorf und Stammbaum).",
    "demo.bars": "Die 5 wahrscheinlichsten nächsten Zeichen",
    "demo.start": "Noch kein Zeichen: Der Kontext besteht nur aus Startzeichen.",
    "demo.drawn": "Gezogen: „{c}“ mit {p}",
    "demo.done": "Fertig: {name}",
    "about.line": "Über das Projekt: Furkan Samli · <a href=\"https://github.com/FurkanSamli/deutsche-namen\">Quellcode auf GitHub</a> · Lizenz: <a href=\"https://polyformproject.org/licenses/noncommercial/1.0.0\">PolyForm Noncommercial 1.0.0</a>",
    "lang.aria": "Sprache",
  },
  en: {
    dek: "First names, surnames and villages, generated letter by letter from real name lists – by federal state, decade and gender. Many are new, many exist.",
    "status.loading": "Loading the models …",
    "status.error": "The models could not be loaded",
    "scene.aria": "Drawn landscape matching the federal state of the result",
    "tabs.aria": "What should be generated?",
    "tab.namen": "Names", "tab.dorf": "Village", "tab.stammbaum": "Family tree", "tab.woher": "Where?",
    art: "Kind", "art.persons": "First name and surname", "art.first_names": "First name", "art.surnames": "Surname",
    gender: "Gender", "gender.random": "Random", "gender.f": "female", "gender.m": "male",
    period: "Decade", "period.random": "Random (1900s–1990s)",
    state: "Federal state", "state.random": "All of Germany (random)",
    "btn.names": "Generate names", "btn.village": "Generate village", "btn.tree": "Draw a family tree",
    "btn.where": "Guess the region",
    "hint.dorf": "Berlin, Hamburg and Bremen are missing here: their places in GeoNames are mostly city districts, not villages, so the city states are not part of the village model.",
    "hint.namen": "With several names, every fixed choice applies to all of them; whatever is set to “Random” is drawn again for each name. This shows how varied the model's names are.",
    "hint.surnames": "Surnames carry almost no regional signal in this data; the state changes little for them.",
    "hint.period": "2010s and 2020s: almost only birth statistics of Munich (Bayern) and Cologne (Nordrhein-Westfalen), plus Bonn in the 2020s.",
    "city.muenchen": "Munich data", "city.koeln": "Cologne data", "city.koeln_bonn": "Cologne and Bonn data",
    count: "How many",
    "hint.tree": "A made-up family over three generations: one surname, one state, every person with a first name from their own decade. The people are made up; the single names are often real.",
    "task.tree": "Family tree",
    "tree.grand.f": "Grandmother", "tree.grand.m": "Grandfather", "tree.parent.f": "Mother", "tree.parent.m": "Father",
    "tree.child.f": "Daughter", "tree.child.m": "Son",
    "tree.fallback": "The data has too few first names for {a} in these decades, so the family comes from {b}.",
    "label.where": "Where is this place from?", "placeholder.where": "e.g. Kleinottweiler",
    "hint.where": "For surnames the model finds almost no regional signal in this data (hardly better than guessing). That is why only place names are accepted here.",
    temperature: "How unusual?", "temp.low": "common", "temp.high": "unusual",
    "temp.desc": "Lower values: more common names; higher values: more unusual names.",
    history: "So far", "history.empty": "Nothing generated yet.", "history.more": "and {n} more",
    "card.born": "Born", "card.place": "Birthplace",
    "about.title": "What this is",
    "about.p1": "Small neural networks that write names letter by letter. They run entirely in your browser; nothing is sent anywhere.",
    "about.p2": "The models reflect the distribution of names in the data; they say nothing about who is German or where a name originally comes from.",
    "about.p3": "Generated names are often new, but often also real names from the data: at temperature 1 about 57% of the first names, 41% of the surnames and 13% of the place names.",
    "limits.title": "Limits of the data",
    "limits.1": "Older first names come from Wikidata: mostly well-known people, mostly men.",
    "limits.2": "First names of the 2010s and 2020s come almost only from the birth statistics of Munich (Bayern) and Cologne (Nordrhein-Westfalen), plus Bonn in the 2020s; for other states the model extrapolates.",
    "limits.3": "Place names from GeoNames: all populated places from hamlets to large cities, plus some city districts. The city states (Berlin, Hamburg, Bremen) are not part of the place names: their places there are mostly city districts.",
    "limits.4": "There is no reliable estimate of the federal state from first names or surnames, so the site does not offer one.",
    "sources.title": "Sources and licenses",
    "sources.1": 'Place names: GeoNames (<a href="https://www.geonames.org">www.geonames.org</a>), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; filtered to populated places, cleaned, deduplicated per state.',
    "sources.2": 'First names Munich: Statistisches Amt München, Vornamen von Neugeborenen, <a href="https://www.govdata.de/dl-de/by-2-0">Datenlizenz Deutschland – Namensnennung – Version 2.0</a>.',
    "sources.3": "Population of the federal states: © Statistisches Bundesamt (Destatis), 2025 (as of 31 Dec 2024, based on the 2022 census).",
    "sources.4": "Also: Wikidata (CC0), Stadt Köln (dl-de/zero-2-0), Bundesstadt Bonn (CC0).",
    "sources.5": "Fonts: Alegreya, Alegreya Sans, Shantell Sans, Grenze Gotisch, Big Shoulders Display, IM Fell English (SIL Open Font License). Drawings with Rough.js (MIT).",
    "sources.6": 'Code and models: © 2026 Furkan Samli, <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial 1.0.0</a>.',
    "task.first_names": "First name", "task.surnames": "Surname", "task.persons": "First name and surname", "task.villages": "Village",
    sampled: "drawn at random",
    fewData: "Fewer than 50 people with this combination are recorded in the data; the model extrapolates.",
    mostLikely: "Most likely",
    typicalFor: "most typical for",
    timesTypical: "more typical than average",
    bornIn: "in",
    "err.empty": "Please enter a name.",
    "err.place": "Please enter a place name.",
    "err.chars": "Unknown characters:",
    "bars.where": "Probability per federal state",
    "how.title": "How does it work?",
    "pipe.title": "One prediction, step by step",
    "pipe.aria": "Diagram: the last 5 characters of “Oberhachin” and the state become embeddings, pass through 512 tanh units and become next-character probabilities through a softmax, once for Bayern and once for Mecklenburg-Vorpommern.",
    "pipe.letters": "the last 5 characters of “{word}…”",
    "pipe.cond": "condition: state",
    "pipe.cond.value": "state: Bayern",
    "pipe.emb": "Embeddings",
    "pipe.emb.sizes": "16 numbers per character, 8 per condition",
    "pipe.emb.tasks": "input: first names 5·16 + 3·8 = 104 · surnames, places 5·16 + 8 = 88",
    "pipe.hidden": "hidden layer: 512 tanh units",
    "pipe.softmax": "softmax: probability of each next character",
    "pipe.caption": "Same letters, different state: Bayern continues to “Oberhaching” (-ing), Mecklenburg-Vorpommern ends the name (“Oberhachin”, like Schwerin or Penzlin). Real values of the place-name model, temperature\u00a01.",
    "end": "end",
    "how.limit": "Limit of “Where?”: the place-name model only sees the name – no map, no history. It learns regional patterns such as -ing, -itz, -ow or -weiler, but every state has many exceptions, so a single guess is often wrong. That is why the site always shows all probabilities.",
    "demo.title": "Try it: one name, character by character",
    "demo.block": "The model only ever sees the last 5 characters (block size 5, outlined); anything before them no longer matters.",
    "demo.next": "Next character", "demo.auto": "Automatic", "demo.stop": "Stop", "demo.reset": "Restart",
    "demo.temp": "The temperature comes from the “How unusual?” slider above (shown with the Names, Village and Family tree tabs).",
    "demo.bars": "The 5 most likely next characters",
    "demo.start": "No character yet: the context holds only start characters.",
    "demo.drawn": "Drawn: “{c}” with {p}",
    "demo.done": "Done: {name}",
    "about.line": "About the project: Furkan Samli · <a href=\"https://github.com/FurkanSamli/deutsche-namen\">source code on GitHub</a> · license: <a href=\"https://polyformproject.org/licenses/noncommercial/1.0.0\">PolyForm Noncommercial 1.0.0</a>",
    "lang.aria": "Language",
  },
};

const known = (value) => Object.hasOwn(STRINGS, value ?? "");
const stored = () => { try { return localStorage.getItem("lang"); } catch { return null; } };
// ?lang= wins over the stored choice, but only if it names a known language: ?lang=fr keeps a stored "en".
let lang = [new URLSearchParams(location.search).get("lang"), stored(), "de"].find(known);
const listeners = [];

export const getLang = () => lang;
export const t = (key) => STRINGS[lang][key] ?? STRINGS.de[key] ?? key;
export const locale = () => (lang === "en" ? "en-GB" : "de-DE");

// "1950er" -> "1950s", "vor 1900" -> "before 1900", "2010er–2020er" -> "2010s–2020s".
export function periodLabel(period) {
  if (lang === "de") return period;
  return period.replace("vor 1900", "before 1900").replaceAll(/(\d{4})er/g, "$1s");
}

// api.js throws German messages; only the two known ones are translated. The only input is the place
// name of "Woher?", so the empty-input message names a place.
export function errorText(message) {
  if (message === STRINGS.de["err.empty"]) return t("err.place");
  if (lang === "de") return message;
  if (message.startsWith(STRINGS.de["err.chars"])) return message.replace(STRINGS.de["err.chars"], t("err.chars"));
  return message;
}

export function onLangChange(fn) { listeners.push(fn); }

export function setLang(next) {
  if (!known(next) || next === lang) return;
  lang = next;
  try { localStorage.setItem("lang", lang); } catch { /* private mode */ }
  // keep a shared link in the language that is shown (and drop a stale ?lang=)
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(history.state, "", url);
  apply();
  listeners.forEach((fn) => fn(lang));
}

// Fill every element marked with data-i18n (text), data-i18n-html, data-i18n-placeholder or data-i18n-aria,
// and show the data-only-lang blocks of the current language.
export function apply(root = document) {
  document.documentElement.lang = lang;
  for (const el of root.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll("[data-i18n-html]")) el.innerHTML = t(el.dataset.i18nHtml);
  for (const el of root.querySelectorAll("[data-i18n-placeholder]")) el.placeholder = t(el.dataset.i18nPlaceholder);
  for (const el of root.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
  for (const el of root.querySelectorAll("[data-lang]")) el.setAttribute("aria-pressed", el.dataset.lang === lang);
  // long texts (the methods section) exist once per language in the HTML; only one is shown
  for (const el of root.querySelectorAll("[data-only-lang]")) el.hidden = el.dataset.onlyLang !== lang;
}
