// UI texts in German and English; state names stay German (proper names, and the model's labels).
const STRINGS = {
  de: {
    dek: "Erfundene Vornamen, Nachnamen und Dörfer, gelernt aus echten Namenslisten – nach Bundesland, Jahrzehnt und Geschlecht.",
    "status.loading": "Modelle werden geladen …",
    "status.error": "Die Modelle konnten nicht geladen werden",
    "scene.aria": "Gezeichnete Landschaft, passend zum Bundesland des Ergebnisses",
    "tabs.aria": "Was soll erzeugt werden?",
    "tab.namen": "Namen", "tab.dorf": "Dorf", "tab.profil": "Profil", "tab.woher": "Woher?", "tab.wann": "Wann?",
    art: "Art", "art.persons": "Vor- und Nachname", "art.first_names": "Vorname", "art.surnames": "Nachname",
    gender: "Geschlecht", "gender.random": "Zufällig", "gender.f": "weiblich", "gender.m": "männlich",
    period: "Jahrzehnt", "period.random": "Zufällig (1900er–1990er)",
    state: "Bundesland", "state.random": "Ganz Deutschland (zufällig)",
    "btn.names": "Namen generieren", "btn.village": "Dorf generieren", "btn.profile": "Profil generieren",
    "btn.where": "Herkunft schätzen", "btn.period": "Jahrzehnt schätzen",
    "hint.dorf": "Berlin, Hamburg und Bremen fehlen hier: ihre Orte sind Stadtteile.",
    "hint.profil": "Eine erfundene Person: Geschlecht, Jahrzehnt und Bundesland werden gezogen, dazu Vorname, Nachname, Geburtsjahr und ein Dorf aus demselben Bundesland.",
    "label.where": "Woher kommt dieser Ort?", "placeholder.where": "z. B. Kleinottweiler",
    "hint.where": "Familiennamen sind in Deutschland weit verbreitet; keine verlässliche Regionsschätzung. Deshalb gibt es hier nur Ortsnamen.",
    "label.wann": "Wann wurdest du geboren?", "placeholder.wann": "Vorname, z. B. Gertrud",
    "hint.wann": "Eine grobe Schätzung aus dem Vornamen: viele Namen waren über Jahrzehnte beliebt, und neuere Jahrzehnte kennt das Modell nur aus München, Köln und Bonn.",
    temperature: "Wie ausgefallen?", "temp.low": "gewöhnlich", "temp.high": "ausgefallen",
    history: "Bisher", "history.empty": "Noch nichts erzeugt.",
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
    "sources.6": 'Code und Modelle: © 2026 Furkan Fatih Samli, <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial 1.0.0</a>.',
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
    "bars.wann": "Wahrscheinlichkeit je Jahrzehnt",
    "lang.aria": "Sprache",
  },
  en: {
    dek: "Made-up first names, surnames and villages, learned from real name lists – by federal state, decade and gender.",
    "status.loading": "Loading the models …",
    "status.error": "The models could not be loaded",
    "scene.aria": "Drawn landscape matching the federal state of the result",
    "tabs.aria": "What should be generated?",
    "tab.namen": "Names", "tab.dorf": "Village", "tab.profil": "Profile", "tab.woher": "Where?", "tab.wann": "When?",
    art: "Kind", "art.persons": "First name and surname", "art.first_names": "First name", "art.surnames": "Surname",
    gender: "Gender", "gender.random": "Random", "gender.f": "female", "gender.m": "male",
    period: "Decade", "period.random": "Random (1900s–1990s)",
    state: "Federal state", "state.random": "All of Germany (random)",
    "btn.names": "Generate names", "btn.village": "Generate village", "btn.profile": "Generate profile",
    "btn.where": "Guess the region", "btn.period": "Guess the decade",
    "hint.dorf": "Berlin, Hamburg and Bremen are missing here: their places are city districts.",
    "hint.profil": "A made-up person: gender, decade and federal state are drawn at random, plus first name, surname, year of birth and a village from the same state.",
    "label.where": "Where is this place from?", "placeholder.where": "e.g. Kleinottweiler",
    "hint.where": "Surnames are spread all over Germany; there is no reliable regional estimate for them. That is why only place names are accepted here.",
    "label.wann": "When were you born?", "placeholder.wann": "First name, e.g. Gertrud",
    "hint.wann": "A rough guess from the first name: many names were popular for decades, and the model knows recent decades only from Munich, Cologne and Bonn.",
    temperature: "How unusual?", "temp.low": "common", "temp.high": "unusual",
    history: "So far", "history.empty": "Nothing generated yet.",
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
    "sources.6": 'Code and models: © 2026 Furkan Fatih Samli, <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial 1.0.0</a>.',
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
    "bars.wann": "Probability per decade",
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
