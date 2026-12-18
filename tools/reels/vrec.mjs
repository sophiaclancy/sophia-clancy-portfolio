// vrec: record a self-playing prototype tour frame-perfect with virtual time, then cut at the loop point.
// usage: node vrec.mjs <sharpDir> <url> <cssW> <cssH> <r,g,b> <outDir> [maxSec]
import { spawn } from "node:child_process"; import fs from "node:fs"; import { createRequire } from "node:module";
const [sharpDir, url, cw, chh, bg, OUT, maxS] = process.argv.slice(2);
const sharp = createRequire(sharpDir + "/")("sharp");
const W = Math.round(+cw * 2 / 2) * 2, H = Math.round(+chh * 2 / 2) * 2, FPS = 30, MAX = (+maxS || 45) * FPS;
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const port = 9350 + Math.floor(Math.random() * 40);
const ch = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new","--remote-debugging-port=" + port,"--hide-scrollbars","--user-data-dir=/tmp/reel-chrome-" + port,"about:blank"]);
const wait = ms => new Promise(r => setTimeout(r, ms));
for (let i=0;i<60;i++){ try { await fetch(`http://127.0.0.1:${port}/json`); break; } catch { await wait(250); } }
const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}; let expired = null;
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.method === "Emulation.virtualTimeBudgetExpired" && expired) { const f = expired; expired = null; f(); } if (pend[m.id]) { pend[m.id](m.result); delete pend[m.id]; } };
const cmd = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const [R, G, B] = bg.split(",").map(Number);
await cmd("Page.enable");
await cmd("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await cmd("Emulation.setDefaultBackgroundColorOverride", { color: { r: R, g: G, b: B, a: 1 } });
// warm the cache with a normal load, then record a clean run under virtual time
await cmd("Page.navigate", { url }); await wait(3000);
await cmd("Page.navigate", { url: "about:blank" }); await wait(300);
// real-time screencast, resampled to a steady 30fps afterwards
const raw = []; let recording = false;
ws.onmessage = e => { const m = JSON.parse(e.data);
  if (m.method === "Page.screencastFrame") { if (recording) raw.push({ t: m.params.metadata.timestamp, d: m.params.data }); ws.send(JSON.stringify({ id: ++id, method: "Page.screencastFrameAck", params: { sessionId: m.params.sessionId } })); }
  if (pend[m.id]) { pend[m.id](m.result); delete pend[m.id]; } };
await cmd("Page.startScreencast", { format: "png", maxWidth: W, maxHeight: H, everyNthFrame: 1 });
recording = true;
await cmd("Page.navigate", { url });
await wait(MAX / FPS * 1000);
recording = false; await cmd("Page.stopScreencast");
const thumbs = []; let j = 0, n = 0; const t0 = raw[0].t;
for (let t = t0; t <= raw.at(-1).t && n < MAX; t += 1 / FPS) {
  while (j + 1 < raw.length && raw[j + 1].t <= t) j++;
  const shot = Buffer.from(raw[j].d, "base64");
  fs.writeFileSync(`${OUT}/f${String(n).padStart(4, "0")}.png`, shot);
  thumbs.push(await sharp(shot).resize(24, 16, { fit: "fill" }).greyscale().raw().toBuffer()); n++;
}
ch.kill();
// first "settled" frame: after things have loaded (frame differs from blank start), + 0.4s
const diff = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };
let start = 0; for (let i = 1; i < thumbs.length; i++) if (diff(thumbs[i], thumbs[0]) > 6) { start = i; break; }
const ref = Math.min(thumbs.length - 1, start + 12);
// loop point: best match to the reference after at least 3s, matching for the next 8 frames too
let best = -1, bestD = 1e9;
for (let i = ref + 90; i < thumbs.length - 9; i++) { let d = 0; for (let k = 0; k < 8; k++) d += diff(thumbs[i + k], thumbs[ref + k]); if (d < bestD) { bestD = d; best = i; } }
console.log(JSON.stringify({ frames: thumbs.length, start, ref, loopAt: best, loopDiff: +(bestD / 8).toFixed(2), seconds: +((best - ref) / FPS).toFixed(2) }));
// keep frames ref..best-1 (one seamless cycle), renumbered
const keep = []; for (let i = ref; i < best; i++) keep.push(i);
fs.mkdirSync(OUT + "/cycle", { recursive: true });
keep.forEach((src, j) => fs.renameSync(`${OUT}/f${String(src).padStart(4, "0")}.png`, `${OUT}/cycle/f${String(j).padStart(4, "0")}.png`));
fs.writeFileSync(OUT + "/size.txt", W + " " + H);
process.exit(0);
