// UI texts in German and English; state names stay German (proper names, and the model's labels).
const STRINGS = {
  de: {
    dek: "Erfundene Vornamen, Nachnamen und Dörfer, gelernt aus echten Namenslisten – nach Bundesland, Jahrzehnt und Geschlecht.",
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
    "btn.where": "Herkunft schätzen",
    "hint.dorf": "Berlin, Hamburg und Bremen fehlen hier: ihre Orte sind Stadtteile.",
    "hint.namen": "Mehrere Namen auf einmal haben dieselben Bedingungen: so sieht man, wie vielfältig das Modell schreibt.",
    count: "Anzahl",
    "hint.tree": "Eine erfundene Familie über drei Generationen: ein Nachname, ein Bundesland, jede Person mit Vornamen aus ihrem eigenen Jahrzehnt.",
    "task.tree": "Stammbaum",
    "tree.grand.f": "Großmutter", "tree.grand.m": "Großvater", "tree.parent.f": "Mutter", "tree.parent.m": "Vater",
    "tree.child.f": "Tochter", "tree.child.m": "Sohn",
    "tree.fallback": "Für {a} gibt es in diesen Jahrzehnten zu wenige Vornamen in den Daten; die Familie stammt deshalb aus {b}.",
    "label.where": "Woher kommt dieser Ort?", "placeholder.where": "z. B. Kleinottweiler",
    "hint.where": "Familiennamen sind in Deutschland weit verbreitet; keine verlässliche Regionsschätzung. Deshalb gibt es hier nur Ortsnamen.",
    temperature: "Wie ausgefallen?", "temp.low": "gewöhnlich", "temp.high": "ausgefallen",
    history: "Bisher", "history.empty": "Noch nichts erzeugt.", "history.more": "und {n} weitere",
    "card.born": "Geboren", "card.place": "Geburtsort",
    "about.title": "Was das ist",
    "about.p1": "Kleine neuronale Netze, die Buchstabe für Buchstabe neue Namen schreiben. Sie laufen vollständig in deinem Browser; nichts wird gesendet.",
    "about.p2": "Die Modelle geben die Verteilung der Namen in den Daten wieder; sie sagen nichts darüber, wer deutsch ist oder woher ein Name ursprünglich stammt.",
    "about.p3": "Generierte Namen sind fiktiv; manche gibt es trotzdem wirklich.",
    "limits.title": "Grenzen der Daten",
    "limits.1": "Ältere Vornamen stammen aus Wikidata: vor allem bekannte Personen, überwiegend Männer.",
    "limits.2": "Vornamen der 2010er und 2020er Jahre stammen nur aus den Geburtsstatistiken von München, Köln und Bonn.",
    "limits.3": "Ortsnamen aus GeoNames: Dörfer, Weiler, Kleinstädte und einige Stadtteile. Stadtstaaten (Berlin, Hamburg, Bremen) sind bei den Ortsnamen nicht enthalten: ihre Orte sind Stadtteile.",
    "limits.4": "Für ein Bundesland aus Vor- oder Nachnamen gibt es keine verlässliche Schätzung; deshalb bietet die Seite sie nicht an.",
    "sources.title": "Quellen und Lizenzen",
    "sources.1": 'Ortsnamen: GeoNames (<a href="https://www.geonames.org">www.geonames.org</a>), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; gefiltert auf bewohnte Orte, bereinigt, je Bundesland dedupliziert.',
    "sources.2": 'Vornamen München: Statistisches Amt München, Vornamen von Neugeborenen, <a href="https://www.govdata.de/dl-de/by-2-0">Datenlizenz Deutschland – Namensnennung – Version 2.0</a>.',
    "sources.3": "Bevölkerung der Bundesländer: © Statistisches Bundesamt (Destatis), 2025 (Stand 31.12.2024, Basis Zensus 2022).",
    "sources.4": "Außerdem: Wikidata (CC0), Stadt Köln (dl-de/zero-2-0), Bundesstadt Bonn (CC0).",
    "sources.5": "Schriften: Alegreya, Alegreya Sans, Shantell Sans, Grenze Gotisch (SIL Open Font License). Zeichnungen mit Rough.js (MIT).",
    "sources.6": 'Code und Modelle: © 2026 Furkan Samli, <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial 1.0.0</a>.',
    // results
    "task.first_names": "Vorname", "task.surnames": "Nachname", "task.persons": "Vor- und Nachname", "task.villages": "Dorf",
    sampled: "zufällig gezogen",
    fewData: "Für diese Kombination gibt es weniger als 50 Namen in den Daten; das Modell extrapoliert.",
    mostLikely: "Am wahrscheinlichsten",
    typicalFor: "am typischsten für",
    timesTypical: "typischer als im Durchschnitt",
    bornIn: "in",
    "err.empty": "Bitte einen Namen eingeben.",
    "err.chars": "Unbekannte Zeichen:",
    "bars.where": "Wahrscheinlichkeit je Bundesland",
    "how.title": "Wie funktioniert das?",
    "how.p1": "Ein kleines Programm hat Zehntausende echter Namen gelesen: Vornamen, Nachnamen und Ortsnamen aus ganz Deutschland, jeweils mit Bundesland, Jahrzehnt und Geschlecht.",
    "how.p2": "Dabei hat es gelernt, wie wahrscheinlich jeder Buchstabe nach den letzten Buchstaben ist, und zwar je nach Bundesland: in Bayern enden zum Beispiel viele Orte auf „-ing“.",
    "how.p3": "Für einen neuen Namen zieht es Buchstabe für Buchstabe, wie aus einem Beutel, in dem wahrscheinliche Buchstaben öfter vorkommen. Kommt das Zeichen „Ende“, ist der Name fertig.",
    "how.p4": "Deshalb klingen die Namen echt, sind aber meist erfunden. Alles läuft in deinem Browser.",
    "how.data": "Daten",
    "how.data.body": "<ul><li>Vornamen: 14.111 verschiedene Namen von 319.575 Personen aus Wikidata (CC0) und 472.608 Neugeborenen aus München (dl-de/by-2-0), Köln (dl-de/zero-2-0) und Bonn (CC0).</li><li>Nachnamen: 63.083 verschiedene Namen von 322.520 Personen aus Wikidata.</li><li>Ortsnamen: 68.366 Paare aus Name und Bundesland (61.497 verschiedene Namen) aus GeoNames (CC BY 4.0), 13 Bundesländer ohne die Stadtstaaten.</li><li>Bevölkerung der Bundesländer: Destatis (Stand 31.12.2024).</li><li>Jeder Name liegt in genau einem Teil der Daten: 80 % Training, 10 % Validierung, 10 % Test. Die Testnamen hat das Modell nie gesehen.</li></ul>",
    "how.model": "Modell",
    "how.model.body": "<ul><li>Ein Modell je Aufgabe (Vornamen, Nachnamen, Ortsnamen), nach Karpathys <i>makemore</i> und Bengio et al. (2003).</li><li>Eingabe: die letzten 5 Zeichen (je ein Vektor mit 16 Zahlen) und die Bedingungen Geschlecht, Jahrzehnt und Bundesland (je 8 Zahlen).</li><li>Ein mehrschichtiges Perzeptron (MLP) mit 512 tanh-Einheiten macht daraus eine Wahrscheinlichkeit für jedes mögliche nächste Zeichen. 65.000–97.000 Parameter je Modell.</li><li>Temperatur („Wie ausgefallen?“): die Werte werden vor dem Ziehen durch die Temperatur geteilt. Unter 1 werden wahrscheinliche Buchstaben noch wahrscheinlicher (gewöhnliche Namen), über 1 kommen seltene öfter dran (ausgefallene Namen). Die Seite erlaubt 0,5 bis 1,2.</li></ul>",
    "how.eval": "Training und Bewertung",
    "how.eval.body": "<ul><li>Training mit AdamW; Einstellungen nur auf den Validierungsnamen gewählt, der Test lief einmal am Ende. Alle Zahlen hier sind Testwerte.</li><li>Gegen ein Bigramm (zählt nur Buchstabenpaare) ist das MLP um 0,35–0,74 Nats pro Zeichen besser; bei Ortsnamen 1,630 statt 2,368 (kleiner ist besser).</li><li>Echtheit: ein Klassifikator soll echte von erzeugten Namen unterscheiden. Bei Ortsnamen schafft er kaum mehr als Raten: AUC 0,56 (0,5 = nicht unterscheidbar; Bigramm: 0,95).</li><li>Neuheit: 87,3 % der erzeugten Ortsnamen, 57,5 % der Nachnamen und 41,9 % der Vornamen gibt es in den Daten nicht.</li><li>Menschliche Bewertung: 36 von 50 erzeugten Ortsnamen (72 %) wirkten plausibel. Nur eine bewertende Person und eine frühere Modellversion.</li><li>Die Seite nutzt dieselben Modelle, neu trainiert auf allen Daten.</li></ul>",
    "how.where": "„Woher?“",
    "how.where.body": "<ul><li>Satz von Bayes: P(Land | Name) ∝ P(Name | Land) · P(Land). Den ersten Faktor liefert das Ortsnamen-Modell selbst, der zweite ist der Anteil des Landes an allen Ortsnamen.</li><li>Auf Testnamen ist das wahrscheinlichste Land in 44,6 % der Fälle richtig (immer „Bayern“: 26,2 %), unter den ersten drei in 71,9 %.</li><li>„Am typischsten für“ ist das Land mit dem größten Verhältnis P(Land | Name) / P(Land). So haben auch kleine Länder wie das Saarland eine Chance.</li><li>Warum nur Ortsnamen? Nachnamen tragen in diesen Daten kaum regionale Information (16,4 % richtig, immer dasselbe Land: 15,3 %). Bei Vornamen würde die Schätzung vor allem zeigen, woher die Daten stammen (München, Köln, Bonn).</li></ul>",
    "how.more": "Alles im Detail: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/README.md\">Projektbeschreibung mit allen Ergebnissen</a> · Notebooks: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/01_data.ipynb\">01 Daten</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/02_models.ipynb\">02 Modelle</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/03_samples_quality.ipynb\">03 Namen und Qualität</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/04_reverse_and_inside.ipynb\">04 Rückwärts und Innenleben</a>.",
    "about.line": "Über das Projekt: Furkan Samli · <a href=\"https://github.com/FurkanSamli/deutsche-namen-site\">Quellcode auf GitHub</a> · Lizenz: <a href=\"https://polyformproject.org/licenses/noncommercial/1.0.0\">PolyForm Noncommercial 1.0.0</a>",
    "lang.aria": "Sprache",
  },
  en: {
    dek: "Made-up first names, surnames and villages, learned from real name lists – by federal state, decade and gender.",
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
    "hint.dorf": "Berlin, Hamburg and Bremen are missing here: their places are city districts.",
    "hint.namen": "Several names at once share the same conditions: this shows how varied the model writes.",
    count: "How many",
    "hint.tree": "A made-up family over three generations: one surname, one state, every person with a first name from their own decade.",
    "task.tree": "Family tree",
    "tree.grand.f": "Grandmother", "tree.grand.m": "Grandfather", "tree.parent.f": "Mother", "tree.parent.m": "Father",
    "tree.child.f": "Daughter", "tree.child.m": "Son",
    "tree.fallback": "The data has too few first names for {a} in these decades, so the family comes from {b}.",
    "label.where": "Where is this place from?", "placeholder.where": "e.g. Kleinottweiler",
    "hint.where": "Surnames are spread all over Germany; there is no reliable regional estimate for them. That is why only place names are accepted here.",
    temperature: "How unusual?", "temp.low": "common", "temp.high": "unusual",
    history: "So far", "history.empty": "Nothing generated yet.", "history.more": "and {n} more",
    "card.born": "Born", "card.place": "Birthplace",
    "about.title": "What this is",
    "about.p1": "Small neural networks that write new names letter by letter. They run entirely in your browser; nothing is sent anywhere.",
    "about.p2": "The models reflect the distribution of names in the data; they say nothing about who is German or where a name originally comes from.",
    "about.p3": "Generated names are fictional; some of them exist anyway.",
    "limits.title": "Limits of the data",
    "limits.1": "Older first names come from Wikidata: mostly well-known people, mostly men.",
    "limits.2": "First names of the 2010s and 2020s come only from the birth statistics of Munich, Cologne and Bonn.",
    "limits.3": "Place names from GeoNames: villages, hamlets, small towns and some city districts. The city states (Berlin, Hamburg, Bremen) are not part of the place names: their places are city districts.",
    "limits.4": "There is no reliable estimate of the federal state from first names or surnames, so the site does not offer one.",
    "sources.title": "Sources and licenses",
    "sources.1": 'Place names: GeoNames (<a href="https://www.geonames.org">www.geonames.org</a>), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; filtered to populated places, cleaned, deduplicated per state.',
    "sources.2": 'First names Munich: Statistisches Amt München, Vornamen von Neugeborenen, <a href="https://www.govdata.de/dl-de/by-2-0">Datenlizenz Deutschland – Namensnennung – Version 2.0</a>.',
    "sources.3": "Population of the federal states: © Statistisches Bundesamt (Destatis), 2025 (as of 31 Dec 2024, based on the 2022 census).",
    "sources.4": "Also: Wikidata (CC0), Stadt Köln (dl-de/zero-2-0), Bundesstadt Bonn (CC0).",
    "sources.5": "Fonts: Alegreya, Alegreya Sans, Shantell Sans, Grenze Gotisch (SIL Open Font License). Drawings with Rough.js (MIT).",
    "sources.6": 'Code and models: © 2026 Furkan Samli, <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial 1.0.0</a>.',
    "task.first_names": "First name", "task.surnames": "Surname", "task.persons": "First name and surname", "task.villages": "Village",
    sampled: "drawn at random",
    fewData: "There are fewer than 50 names for this combination in the data; the model extrapolates.",
    mostLikely: "Most likely",
    typicalFor: "most typical for",
    timesTypical: "more typical than average",
    bornIn: "in",
    "err.empty": "Please enter a name.",
    "err.chars": "Unknown characters:",
    "bars.where": "Probability per federal state",
    "how.title": "How does it work?",
    "how.p1": "A small program has read tens of thousands of real names: first names, surnames and place names from all over Germany, each with its federal state, decade and gender.",
    "how.p2": "From them it learned how likely each letter is after the last few letters, depending on the state: in Bayern, for example, many places end in “-ing”.",
    "how.p3": "To make a new name it draws one letter at a time, as if from a bag in which likely letters appear more often. When the “end” sign comes up, the name is done.",
    "how.p4": "That is why the names sound real but are mostly made up. Everything runs in your browser.",
    "how.data": "Data",
    "how.data.body": "<ul><li>First names: 14,111 distinct names of 319,575 people from Wikidata (CC0) and 472,608 newborns from Munich (dl-de/by-2-0), Cologne (dl-de/zero-2-0) and Bonn (CC0).</li><li>Surnames: 63,083 distinct names of 322,520 people from Wikidata.</li><li>Place names: 68,366 pairs of name and state (61,497 distinct names) from GeoNames (CC BY 4.0), 13 states without the city states.</li><li>Population of the states: Destatis (as of 31 Dec 2024).</li><li>Every name is in exactly one part of the data: 80% training, 10% validation, 10% test. The model never saw the test names.</li></ul>",
    "how.model": "Model",
    "how.model.body": "<ul><li>One model per task (first names, surnames, place names), after Karpathy's <i>makemore</i> and Bengio et al. (2003).</li><li>Input: the last 5 characters (a vector of 16 numbers each) and the conditions gender, decade and state (8 numbers each).</li><li>A multilayer perceptron (MLP) with 512 tanh units turns them into a probability for every possible next character. 65,000–97,000 parameters per model.</li><li>Temperature (“How unusual?”): the scores are divided by the temperature before drawing. Below 1, likely letters become even likelier (common names); above 1, rare ones come up more often (unusual names). The site allows 0.5 to 1.2.</li></ul>",
    "how.eval": "Training and evaluation",
    "how.eval.body": "<ul><li>Trained with AdamW; settings chosen on the validation names only, the test ran once at the end. All numbers here are test values.</li><li>Against a bigram (which only counts letter pairs) the MLP is better by 0.35–0.74 nats per character; for place names 1.630 instead of 2.368 (lower is better).</li><li>Realism: a classifier tries to tell real from generated names. For place names it does little better than guessing: AUC 0.56 (0.5 = indistinguishable; bigram: 0.95).</li><li>Novelty: 87.3% of the generated place names, 57.5% of the surnames and 41.9% of the first names are not in the data.</li><li>Human evaluation: 36 of 50 generated place names (72%) looked plausible. Only one rater and an earlier model version.</li><li>The site uses the same models, retrained on all data.</li></ul>",
    "how.where": "“Where?”",
    "how.where.body": "<ul><li>Bayes' rule: P(state | name) ∝ P(name | state) · P(state). The first factor comes from the place-name model itself, the second is the state's share of all place names.</li><li>On test names the most likely state is right 44.6% of the time (always “Bayern”: 26.2%), and among the top three 71.9%.</li><li>“Most typical for” is the state with the largest ratio P(state | name) / P(state), which gives small states such as Saarland a chance too.</li><li>Why only place names? Surnames carry almost no regional information in this data (16.4% right, always the same state: 15.3%). For first names the estimate would mostly show where the data come from (Munich, Cologne, Bonn).</li></ul>",
    "how.more": "All the details: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/README.md\">project description with all results</a> · notebooks: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/01_data.ipynb\">01 data</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/02_models.ipynb\">02 models</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/03_samples_quality.ipynb\">03 samples and quality</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.0/notebooks/04_reverse_and_inside.ipynb\">04 reverse and inside the model</a>.",
    "about.line": "About the project: Furkan Samli · <a href=\"https://github.com/FurkanSamli/deutsche-namen-site\">source code on GitHub</a> · license: <a href=\"https://polyformproject.org/licenses/noncommercial/1.0.0\">PolyForm Noncommercial 1.0.0</a>",
    "lang.aria": "Language",
  },
};

const stored = () => { try { return localStorage.getItem("lang"); } catch { return null; } };
let lang = new URLSearchParams(location.search).get("lang") ?? stored() ?? "de";
if (!STRINGS[lang]) lang = "de";
const listeners = [];

export const getLang = () => lang;
export const t = (key) => STRINGS[lang][key] ?? STRINGS.de[key] ?? key;
export const locale = () => (lang === "en" ? "en-GB" : "de-DE");

// "1950er" -> "1950s", "vor 1900" -> "before 1900", "2010er–2020er" -> "2010s–2020s".
export function periodLabel(period) {
  if (lang === "de") return period;
  return period.replace("vor 1900", "before 1900").replaceAll(/(\d{4})er/g, "$1s");
}

// api.js throws German messages; only the two known ones are translated.
export function errorText(message) {
  if (lang === "de") return message;
  if (message === STRINGS.de["err.empty"]) return t("err.empty");
  if (message.startsWith(STRINGS.de["err.chars"])) return message.replace(STRINGS.de["err.chars"], t("err.chars"));
  return message;
}

export function onLangChange(fn) { listeners.push(fn); }

export function setLang(next) {
  if (!STRINGS[next] || next === lang) return;
  lang = next;
  try { localStorage.setItem("lang", lang); } catch { /* private mode */ }
  apply();
  listeners.forEach((fn) => fn(lang));
}

// Fill every element marked with data-i18n (text), data-i18n-html, data-i18n-placeholder or data-i18n-aria.
export function apply(root = document) {
  document.documentElement.lang = lang;
  for (const el of root.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll("[data-i18n-html]")) el.innerHTML = t(el.dataset.i18nHtml);
  for (const el of root.querySelectorAll("[data-i18n-placeholder]")) el.placeholder = t(el.dataset.i18nPlaceholder);
  for (const el of root.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
  for (const el of root.querySelectorAll("[data-lang]")) el.setAttribute("aria-pressed", el.dataset.lang === lang);
}
