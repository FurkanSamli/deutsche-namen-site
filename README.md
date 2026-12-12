# Deutsche Namen – website

The website of [deutsche-namen](https://github.com/FurkanSamli/deutsche-namen): generated German first names, surnames and village names (many new, some real names from the data) from small character-level neural networks, running entirely in the browser. Each result redraws a small hand-drawn village scene of its Bundesland.

Static files only: no build step, no server code.

```bash
python3 -m http.server 8000      # then open http://localhost:8000/
```

| Path | Content |
|---|---|
| `index.html`, `css/` | page and styles |
| `js/names.js` | the only module that calls the model API |
| `js/scene/` | scene drawing: projection, Rough.js shapes, pen animation, parts library |
| `js/states/` | one scene config per Bundesland, plus the neutral scene |
| `js/ui/` | forms and results |
| `vendor/model/` | model code and weights, copied from the model repo by `tools/sync_model.sh` (do not edit) |
| `vendor/rough/` | [Rough.js](https://roughjs.com) 4.6.6 (MIT) |
| `fonts/` | Alegreya, Alegreya Sans, Shantell Sans, Grenze Gotisch, Big Shoulders Display, IM Fell English (SIL OFL 1.1) |

`node tools/smoke.mjs` checks the vendored model and the scene registry in Node.

## License

Code, drawings and models: [PolyForm Noncommercial 1.0.0](LICENSE). Fonts and Rough.js keep their own licenses (next to the files). Data sources and their licenses are listed on the page and in the model repository.
