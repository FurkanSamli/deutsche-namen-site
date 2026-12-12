// Screenshot of a page in headless Chrome, with console errors: node tools/shoot.mjs <url> <out.png> <width> <height> [waitMs]
// Optional env: RUN = JavaScript run in the page after the wait (then RUN_WAIT ms, default 3000); FULL=1 = whole page.
// Uses the DevTools protocol instead of --screenshot: the command-line window has a minimum width of
// about 500 px, so phone widths need device emulation.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [url, out, width, height, wait = "6000"] = process.argv.slice(2);
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9400 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), "shoot-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let page;
for (let i = 0; i < 50 && !page; i++) {
  try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch { await sleep(200); }
}
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
const problems = [];
ws.addEventListener("message", ({ data }) => {
  const msg = JSON.parse(data);
  if (pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id); }
  if (msg.method === "Runtime.exceptionThrown") problems.push(`exception: ${msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text}`);
  if (msg.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(msg.params.type)) {
    problems.push(`console.${msg.params.type}: ${msg.params.args.map((a) => a.value ?? a.description).join(" ")}`);
  }
  if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") problems.push(`log: ${msg.params.entry.text} ${msg.params.entry.url ?? ""}`);
});
const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });

await send("Runtime.enable");
await send("Log.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +width, height: +height, deviceScaleFactor: 1, mobile: +width < 600 });
await send("Page.navigate", { url });
await sleep(+wait);
const ready = await send("Runtime.evaluate", { expression: "document.body.dataset.ready === 'true'", returnByValue: true });
if (process.env.RUN) {
  await send("Runtime.evaluate", { expression: process.env.RUN });
  await sleep(+(process.env.RUN_WAIT ?? 3000));
}
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: Boolean(process.env.FULL) });
writeFileSync(out, Buffer.from(shot.data, "base64"));
ws.close();
chrome.kill();
await sleep(300);
rmSync(profile, { recursive: true, force: true });

console.log(`${out}: ready=${ready.result.value}`);
for (const p of problems) console.log(p);
process.exit(ready.result.value && !problems.length ? 0 : 1);
