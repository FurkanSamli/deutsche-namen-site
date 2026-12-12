// Bundesland name (as api.js returns it) -> scene config; unknown states get the neutral scene.
import neutral from "./neutral.js";
import bayern from "./bayern.js";
import badenWuerttemberg from "./baden-wuerttemberg.js";
import hessen from "./hessen.js";
import rheinlandPfalz from "./rheinland-pfalz.js";
import saarland from "./saarland.js";
import nordrheinWestfalen from "./nordrhein-westfalen.js";
import niedersachsen from "./niedersachsen.js";
import schleswigHolstein from "./schleswig-holstein.js";
import mecklenburgVorpommern from "./mecklenburg-vorpommern.js";
import brandenburg from "./brandenburg.js";
import sachsen from "./sachsen.js";
import sachsenAnhalt from "./sachsen-anhalt.js";
import thueringen from "./thueringen.js";
import berlin from "./berlin.js";
import hamburg from "./hamburg.js";
import bremen from "./bremen.js";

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
