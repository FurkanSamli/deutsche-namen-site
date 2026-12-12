// Bundesland name (as api.js returns it) -> scene config; unknown states get the neutral scene.
import neutral from "./neutral.js?v=202612121236";
import bayern from "./bayern.js?v=202612121236";
import badenWuerttemberg from "./baden-wuerttemberg.js?v=202612121236";
import hessen from "./hessen.js?v=202612121236";
import rheinlandPfalz from "./rheinland-pfalz.js?v=202612121236";
import saarland from "./saarland.js?v=202612121236";
import nordrheinWestfalen from "./nordrhein-westfalen.js?v=202612121236";
import niedersachsen from "./niedersachsen.js?v=202612121236";
import schleswigHolstein from "./schleswig-holstein.js?v=202612121236";
import mecklenburgVorpommern from "./mecklenburg-vorpommern.js?v=202612121236";
import brandenburg from "./brandenburg.js?v=202612121236";
import sachsen from "./sachsen.js?v=202612121236";
import sachsenAnhalt from "./sachsen-anhalt.js?v=202612121236";
import thueringen from "./thueringen.js?v=202612121236";
import berlin from "./berlin.js?v=202612121236";
import hamburg from "./hamburg.js?v=202612121236";
import bremen from "./bremen.js?v=202612121236";

const scenes = {
  Bayern: bayern,
  "Baden-Württemberg": badenWuerttemberg,
  Hessen: hessen,
  "Rheinland-Pfalz": rheinlandPfalz,
  Saarland: saarland,
  "Nordrhein-Westfalen": nordrheinWestfalen,
  Niedersachsen: niedersachsen,
  "Schleswig-Holstein": schleswigHolstein,
  "Mecklenburg-Vorpommern": mecklenburgVorpommern,
  Brandenburg: brandenburg,
  Sachsen: sachsen,
  "Sachsen-Anhalt": sachsenAnhalt,
  "Thüringen": thueringen,
  Berlin: berlin,
  Hamburg: hamburg,
  Bremen: bremen,
};

export const NEUTRAL = neutral;

export function sceneFor(state) {
  return (state && scenes[state]) || neutral;
}

export const allScenes = () => Object.values(scenes);
