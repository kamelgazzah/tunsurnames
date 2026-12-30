// Share images (Facebook, X, WhatsApp…): assets/share_<lang>.png, 1200 × 630, drawn by Chrome from the template below.
//   node tools/share.mjs <path of puppeteer-core/lib/esm/puppeteer/puppeteer-core.js> [path of chrome.exe]
import { pathToFileURL } from "node:url";
import { T, LANGS } from "./texts.mjs";
import { MAP } from "./share-map.mjs";

const [pp, chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe"] = process.argv.slice(2);
if (!pp) { console.error("Usage : node tools/share.mjs <puppeteer-core.js> [chrome.exe]"); process.exit(1); }
const { default: puppeteer } = await import(pathToFileURL(pp).href);
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
// a few wilayas coloured, as on the search (no real name: only the drawing)
const FILL = { "TN-51": "#0b6e66", "TN-52": "#1a9e8f", "TN-53": "#4cc9b5", "TN-41": "#9fe3d6", "TN-61": "#9fe3d6", "TN-11": "#4cc9b5", "TN-21": "#d7f3ef" };
const page = lang => {
  const L = T[lang], rtl = L.dir === "rtl";
  return `<!DOCTYPE html><html lang="${lang}" dir="${L.dir}"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #f7f3ec; font-family: ${rtl ? '"Noto Naskh Arabic", "Segoe UI", Tahoma' : '"Iowan Old Style", "Palatino Linotype", Georgia'}, serif; color: #14213d; position: relative; }
  .glow { position: absolute; inset: 0; background: radial-gradient(700px 400px at ${rtl ? "15%" : "85%"} 0%, rgba(192,96,58,.18), transparent 60%), radial-gradient(600px 400px at ${rtl ? "100%" : "0%"} 100%, rgba(26,158,143,.14), transparent 60%); }
  .map { position: absolute; top: 28px; ${rtl ? "left" : "right"}: 70px; height: 574px; }
  .txt { position: absolute; top: 0; bottom: 0; ${rtl ? "right" : "left"}: 70px; width: 640px; display: flex; flex-direction: column; justify-content: center; gap: 26px; }
  .brand { display: flex; align-items: center; gap: 16px; font: 700 30px "Segoe UI", system-ui, sans-serif; }
  .brand span { font-family: "Noto Naskh Arabic", "Segoe UI", Tahoma, sans-serif; }
  h1 { font-size: ${rtl ? 66 : 60}px; line-height: 1.15; }
  .kick { display: inline-block; align-self: flex-start; padding: 8px 22px; border-radius: 999px; background: rgba(192,96,58,.14); color: #a54e2c; font: 700 24px "Segoe UI", system-ui, sans-serif; }
  .band { position: absolute; left: 0; right: 0; bottom: 0; height: 14px; background: repeating-linear-gradient(90deg, #c0603a 0 40px, #1a9e8f 40px 48px, #f7f3ec 48px 56px); }
  </style></head><body><div class="glow"></div>
  <svg class="map" viewBox="${MAP.viewBox}">${MAP.shapes.map(s => `<path d="${s.d}" fill="${FILL[s.code] || "#e4e0d8"}" stroke="#fff" stroke-width="1"/>`).join("")}</svg>
  <div class="txt"><div class="brand"><svg width="56" height="56" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#14213d"/><path d="M24 7l4.6 6.3 7.4-2.4-2.4 7.4L40 23l-6.4 4.6 2.4 7.4-7.4-2.4L24 39l-4.6-6.4-7.4 2.4 2.4-7.4L8 23l6.4-4.6-2.4-7.4 7.4 2.4z" fill="#c0603a"/><circle cx="24" cy="23" r="6.2" fill="#f7f3ec"/><circle cx="24" cy="23" r="2.6" fill="#1a9e8f"/></svg>
  <div>Tunsurnames · <span>ألقاب تونس</span></div></div>
  <h1>${esc(L.h1)}</h1><p class="kick">${esc(L.kicker)}</p></div><div class="band"></div></body></html>`;
};
const b = await puppeteer.launch({ executablePath: chrome, headless: true });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 });
for (const lang of LANGS) {
  await p.setContent(page(lang), { waitUntil: "load" });
  await p.screenshot({ path: new URL(`../assets/share_${lang}.png`, import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1") });
}
await b.close();
console.log(`Images : ${LANGS.map(l => `assets/share_${l}.png`).join(", ")}`);
