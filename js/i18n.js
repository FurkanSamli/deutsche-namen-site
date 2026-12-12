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
    "hint.dorf": "Berlin, Hamburg und Bremen sind Stadtstaaten mit kaum Dörfern; im Dorfmodell gehören sie zu Brandenburg, Schleswig-Holstein und Niedersachsen.",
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
    "how.p1": "Drei neuronale Netze, je eines für Vornamen, Nachnamen und Ortsnamen, haben aus echten Namenslisten gelernt, welches Zeichen auf die vorherigen folgt – abhängig von Bundesland, Jahrzehnt und Geschlecht.",
    "how.p2": "Ein neuer Name entsteht Zeichen für Zeichen: Das Modell berechnet für jedes mögliche nächste Zeichen eine Wahrscheinlichkeit, zieht eines und hängt es an. Kommt das Ende-Zeichen, ist der Name fertig. Alles läuft in deinem Browser.",
    "how.p3": "Die Seite nutzt die gewählten Modelle, neu trainiert auf Training, Validierung und Test zusammen (gleiche Einstellungen und Schrittzahl); die Qualitätszahlen (NLL, Trefferquote, AUC) stammen aus dem Testlauf der Modelle, die die Testnamen nie gesehen haben.",
    "pipe.title": "Eine Vorhersage, Schritt für Schritt",
    "pipe.aria": "Diagramm: die letzten 5 Zeichen und die Bedingungen werden zu Embeddings, gehen durch 512 tanh-Einheiten und werden mit Softmax zu Wahrscheinlichkeiten für das nächste Zeichen.",
    "pipe.letters": "letzte 5 Zeichen",
    "pipe.cond": "Bedingungen",
    "pipe.cond.value": "Bundesland: Bayern",
    "pipe.emb": "Embeddings",
    "pipe.emb.sizes": "16 Zahlen je Zeichen, 8 je Bedingung",
    "pipe.emb.tasks": "Eingabe: Vornamen 5·16 + 3·8 = 104 · Nachnamen, Orte 5·16 + 8 = 88",
    "pipe.hidden": "verborgene Schicht: 512 tanh-Einheiten",
    "pipe.softmax": "Softmax: Wahrscheinlichkeit je nächstem Zeichen",
    "pipe.caption": "Echte Werte des Ortsnamen-Modells für „…eldin“ in Bayern (Temperatur 1).",
    "end": "Ende",
    "how.limit": "Grenze von „Woher?“: Das Ortsnamen-Modell sieht nur den Namen – keine Karte, keine Geschichte. Es lernt regionale Muster wie -ing, -itz, -ow oder -weiler, aber jedes Bundesland hat viele Ausnahmen; eine einzelne Schätzung liegt deshalb oft daneben. Darum zeigt die Seite immer alle Wahrscheinlichkeiten.",
    "how.terms": "Begriffe",
    "demo.title": "Selbst ausprobieren: ein Name, Zeichen für Zeichen",
    "demo.block": "Das Modell sieht immer nur die letzten 5 Zeichen (Blockgröße 5, umrandet); was davor steht, hat keinen Einfluss mehr.",
    "demo.next": "Nächstes Zeichen", "demo.auto": "Automatisch", "demo.stop": "Anhalten", "demo.reset": "Neu",
    "demo.temp": "Die Temperatur kommt vom Regler „Wie ausgefallen?“ oben.",
    "demo.bars": "Die 5 wahrscheinlichsten nächsten Zeichen",
    "demo.start": "Noch kein Zeichen: Der Kontext besteht nur aus Startzeichen.",
    "demo.drawn": "Gezogen: „{c}“ mit {p}",
    "demo.done": "Fertig: {name}",
    "term.lm": "Zeichenbasiertes Sprachmodell", "term.lm.d": "Sagt das nächste Zeichen eines Namens vorher; ein Name ist eine Folge von Zeichen mit einem Ende-Zeichen.",
    "term.mlp": "MLP mit 5 Zeichen Kontext", "term.mlp.d": "Ein mehrschichtiges Perzeptron (nach Bengio et al. 2003 und Karpathys makemore), das nur die letzten 5 Zeichen sieht (Blockgröße 5).",
    "term.emb": "Embeddings", "term.emb.d": "Gelernte Zahlenvektoren: 16 Zahlen je Zeichen, 8 je Bedingung; ähnlich verwendete Zeichen bekommen ähnliche Vektoren.",
    "term.tanh": "512 tanh-Einheiten", "term.tanh.d": "Die verborgene Schicht: jede Einheit bildet eine gewichtete Summe der Eingabe und staucht sie mit tanh auf −1 bis 1.",
    "term.softmax": "Softmax", "term.softmax.d": "Macht aus den Ausgabewerten (Logits) Wahrscheinlichkeiten, die zusammen 1 ergeben – eine je möglichem nächsten Zeichen.",
    "term.cond": "Konditionierung", "term.cond.d": "Bundesland, Jahrzehnt und Geschlecht gehen als eigene Embeddings in jede Vorhersage ein; so schreibt dasselbe Modell je nach Bedingung anders.",
    "term.nll": "Negative Log-Likelihood", "term.nll.d": "Trainingsziel und Maß: −log der Wahrscheinlichkeit für das echte nächste Zeichen, in Nats pro Zeichen; kleiner ist besser (Ortsnamen: 1,630, bestes Bigramm 2,368).",
    "term.temp": "Temperatursampling", "term.temp.d": "Die Logits werden vor der Softmax durch die Temperatur geteilt: unter 1 gewöhnlichere, über 1 ausgefallenere Namen (Regler: 0,5–1,2).",
    "term.bayes": "Bayes für „Woher?“", "term.bayes.d": "P(Land | Name) ∝ P(Name | Land) · P(Land): Likelihood des Ortsnamen-Modells mal Anteil des Landes an allen Orten.",
    "how.data": "Daten",
    "how.data.body": "<ul><li>Vornamen: 14.111 verschiedene Namen von 319.575 Personen aus Wikidata (CC0) und 472.608 Neugeborenen aus München (dl-de/by-2-0), Köln (dl-de/zero-2-0) und Bonn (CC0).</li><li>Nachnamen: 63.083 verschiedene Namen von 322.520 Personen aus Wikidata.</li><li>Ortsnamen: 68.366 Paare aus Name und Bundesland (61.497 verschiedene Namen) aus GeoNames (CC BY 4.0), 13 Bundesländer ohne die Stadtstaaten.</li><li>Bevölkerung der Bundesländer: Destatis (Stand 31.12.2024).</li><li>Jeder Name liegt in genau einem Teil der Daten: 80 % Training, 10 % Validierung, 10 % Test. Die Testnamen hat das Modell nie gesehen.</li></ul>",
    "how.eval": "Training und Bewertung",
    "how.eval.body": "<ul><li>Training mit AdamW; Einstellungen nur auf den Validierungsnamen gewählt, der Test lief einmal am Ende. Alle Zahlen hier sind Testwerte.</li><li>Gegen ein Bigramm (zählt nur Buchstabenpaare) ist das MLP um 0,35–0,74 Nats pro Zeichen besser; bei Ortsnamen 1,630 statt 2,368 (kleiner ist besser).</li><li>Echtheit: ein Klassifikator soll echte von erzeugten Namen unterscheiden. Bei Ortsnamen schafft er kaum mehr als Raten: AUC 0,56 (0,5 = nicht unterscheidbar; Bigramm: 0,95).</li><li>Neuheit: 87,3 % der erzeugten Ortsnamen, 57,5 % der Nachnamen und 41,9 % der Vornamen gibt es in den Daten nicht.</li><li>Menschliche Bewertung: 36 von 50 erzeugten Ortsnamen (72 %) wirkten plausibel. Nur eine bewertende Person und eine frühere Modellversion.</li></ul>",
    "how.where": "„Woher?“",
    "how.where.body": "<ul><li><b>Grenze:</b> Das Ortsnamen-Modell sieht nur den Namen – keine Karte, keine Geschichte. Es lernt regionale Muster wie -ing, -itz, -ow oder -weiler, aber jedes Bundesland hat viele Ausnahmen; eine einzelne Schätzung liegt deshalb oft daneben. Darum zeigt die Seite alle Wahrscheinlichkeiten.</li><li>Satz von Bayes: P(Land | Name) ∝ P(Name | Land) · P(Land). Den ersten Faktor liefert das Ortsnamen-Modell selbst, der zweite ist der Anteil des Landes an allen Ortsnamen.</li><li>Auf Testnamen ist das wahrscheinlichste Land in 44,6 % der Fälle richtig (immer „Bayern“: 26,2 %), unter den ersten drei in 71,9 %.</li><li>„Am typischsten für“ ist das Land mit dem größten Verhältnis P(Land | Name) / P(Land). So haben auch kleine Länder wie das Saarland eine Chance.</li><li>Warum nur Ortsnamen? Nachnamen tragen in diesen Daten kaum regionale Information (16,4 % richtig, immer dasselbe Land: 15,3 %). Bei Vornamen würde die Schätzung vor allem zeigen, woher die Daten stammen (München, Köln, Bonn).</li></ul>",
    "how.more": "Alles im Detail: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/README.md\">Projektbeschreibung mit allen Ergebnissen</a> · Notebooks: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/01_data.ipynb\">01 Daten</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/02_models.ipynb\">02 Modelle</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/03_samples_quality.ipynb\">03 Namen und Qualität</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/04_reverse_and_inside.ipynb\">04 Rückwärts und Innenleben</a>.",
    "about.line": "Über das Projekt: Furkan Samli · <a href=\"https://github.com/FurkanSamli/deutsche-namen\">Quellcode auf GitHub</a> · Lizenz: <a href=\"https://polyformproject.org/licenses/noncommercial/1.0.0\">PolyForm Noncommercial 1.0.0</a>",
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
    "hint.dorf": "Berlin, Hamburg and Bremen are city states with hardly any villages; in the village model they belong to Brandenburg, Schleswig-Holstein and Niedersachsen.",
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
    "how.p1": "Three neural networks, one each for first names, surnames and place names, learned from real name lists which character follows the previous ones – depending on federal state, decade and gender.",
    "how.p2": "A new name is built one character at a time: the model computes a probability for every possible next character, draws one and appends it. When the end character comes up, the name is done. Everything runs in your browser.",
    "how.p3": "The site uses the chosen models retrained on training, validation and test data together (same settings and number of steps); the quality figures (NLL, accuracy, AUC) come from the test run of the models that never saw the test names.",
    "pipe.title": "One prediction, step by step",
    "pipe.aria": "Diagram: the last 5 characters and the conditions become embeddings, pass through 512 tanh units and become next-character probabilities through a softmax.",
    "pipe.letters": "last 5 characters",
    "pipe.cond": "conditions",
    "pipe.cond.value": "state: Bayern",
    "pipe.emb": "Embeddings",
    "pipe.emb.sizes": "16 numbers per character, 8 per condition",
    "pipe.emb.tasks": "input: first names 5·16 + 3·8 = 104 · surnames, places 5·16 + 8 = 88",
    "pipe.hidden": "hidden layer: 512 tanh units",
    "pipe.softmax": "softmax: probability of each next character",
    "pipe.caption": "Real values of the place-name model for “…eldin” in Bayern (temperature 1).",
    "end": "end",
    "how.limit": "Limit of “Where?”: the place-name model only sees the name – no map, no history. It learns regional patterns such as -ing, -itz, -ow or -weiler, but every state has many exceptions, so a single guess is often wrong. That is why the site always shows all probabilities.",
    "how.terms": "Terms",
    "demo.title": "Try it: one name, character by character",
    "demo.block": "The model only ever sees the last 5 characters (block size 5, outlined); anything before them no longer matters.",
    "demo.next": "Next character", "demo.auto": "Automatic", "demo.stop": "Stop", "demo.reset": "Restart",
    "demo.temp": "The temperature comes from the “How unusual?” slider above.",
    "demo.bars": "The 5 most likely next characters",
    "demo.start": "No character yet: the context holds only start characters.",
    "demo.drawn": "Drawn: “{c}” with {p}",
    "demo.done": "Done: {name}",
    "term.lm": "Character-level language model", "term.lm.d": "Predicts the next character of a name; a name is a sequence of characters followed by an end character.",
    "term.mlp": "MLP with a 5-character context", "term.mlp.d": "A multilayer perceptron (after Bengio et al. 2003 and Karpathy's makemore) that sees only the last 5 characters (block size 5).",
    "term.emb": "Embeddings", "term.emb.d": "Learned vectors of numbers: 16 per character, 8 per condition; characters used in similar ways get similar vectors.",
    "term.tanh": "512 tanh units", "term.tanh.d": "The hidden layer: each unit takes a weighted sum of the input and squashes it to −1…1 with tanh.",
    "term.softmax": "Softmax", "term.softmax.d": "Turns the output scores (logits) into probabilities that add up to 1 – one per possible next character.",
    "term.cond": "Conditioning", "term.cond.d": "State, decade and gender enter every prediction as embeddings of their own, so one model writes differently per condition.",
    "term.nll": "Negative log-likelihood", "term.nll.d": "Training objective and metric: −log of the probability given to the true next character, in nats per character; lower is better (place names: 1.630, best bigram 2.368).",
    "term.temp": "Temperature sampling", "term.temp.d": "The logits are divided by the temperature before the softmax: below 1 more common, above 1 more unusual names (slider: 0.5–1.2).",
    "term.bayes": "Bayes for “Where?”", "term.bayes.d": "P(state | name) ∝ P(name | state) · P(state): likelihood from the place-name model times the state's share of all places.",
    "how.data": "Data",
    "how.data.body": "<ul><li>First names: 14,111 distinct names of 319,575 people from Wikidata (CC0) and 472,608 newborns from Munich (dl-de/by-2-0), Cologne (dl-de/zero-2-0) and Bonn (CC0).</li><li>Surnames: 63,083 distinct names of 322,520 people from Wikidata.</li><li>Place names: 68,366 pairs of name and state (61,497 distinct names) from GeoNames (CC BY 4.0), 13 states without the city states.</li><li>Population of the states: Destatis (as of 31 Dec 2024).</li><li>Every name is in exactly one part of the data: 80% training, 10% validation, 10% test. The model never saw the test names.</li></ul>",
    "how.eval": "Training and evaluation",
    "how.eval.body": "<ul><li>Trained with AdamW; settings chosen on the validation names only, the test ran once at the end. All numbers here are test values.</li><li>Against a bigram (which only counts letter pairs) the MLP is better by 0.35–0.74 nats per character; for place names 1.630 instead of 2.368 (lower is better).</li><li>Realism: a classifier tries to tell real from generated names. For place names it does little better than guessing: AUC 0.56 (0.5 = indistinguishable; bigram: 0.95).</li><li>Novelty: 87.3% of the generated place names, 57.5% of the surnames and 41.9% of the first names are not in the data.</li><li>Human evaluation: 36 of 50 generated place names (72%) looked plausible. Only one rater and an earlier model version.</li></ul>",
    "how.where": "“Where?”",
    "how.where.body": "<ul><li><b>Limit:</b> the place-name model only sees the name – no map, no history. It learns regional patterns such as -ing, -itz, -ow or -weiler, but every state has many exceptions, so a single guess is often wrong. That is why the site shows all probabilities.</li><li>Bayes' rule: P(state | name) ∝ P(name | state) · P(state). The first factor comes from the place-name model itself, the second is the state's share of all place names.</li><li>On test names the most likely state is right 44.6% of the time (always “Bayern”: 26.2%), and among the top three 71.9%.</li><li>“Most typical for” is the state with the largest ratio P(state | name) / P(state), which gives small states such as Saarland a chance too.</li><li>Why only place names? Surnames carry almost no regional information in this data (16.4% right, always the same state: 15.3%). For first names the estimate would mostly show where the data come from (Munich, Cologne, Bonn).</li></ul>",
    "how.more": "All the details: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/README.md\">project description with all results</a> · notebooks: <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/01_data.ipynb\">01 data</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/02_models.ipynb\">02 models</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/03_samples_quality.ipynb\">03 samples and quality</a>, <a href=\"https://github.com/FurkanSamli/deutsche-namen/blob/v1.1/notebooks/04_reverse_and_inside.ipynb\">04 reverse and inside the model</a>.",
    "about.line": "About the project: Furkan Samli · <a href=\"https://github.com/FurkanSamli/deutsche-namen\">source code on GitHub</a> · license: <a href=\"https://polyformproject.org/licenses/noncommercial/1.0.0\">PolyForm Noncommercial 1.0.0</a>",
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
