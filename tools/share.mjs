// Share images (Facebook, X, WhatsApp…): assets/share_<lang>.png, 1200 × 630, drawn by Chrome from the template below.
//   node tools/share.mjs <path of puppeteer-core/lib/esm/puppeteer/puppeteer-core.js> [path of chrome.exe]
import { pathToFileURL } from "node:url";
import { T, LANGS } from "./texts.mjs";
import { MAP } from "./share-map.mjs";
import { door, logo, nameHtml, AR_NAME, COLORS, friezeUrl, FRIEZES } from "./brand.mjs";

const [pp, chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe"] = process.argv.slice(2);
if (!pp) { console.error("Usage : node tools/share.mjs <puppeteer-core.js> [chrome.exe]"); process.exit(1); }
const { default: puppeteer } = await import(pathToFileURL(pp).href);
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
// a few wilayas coloured in the blue of the identity (no real name: only the drawing)
const FILL = { "TN-51": "#174a87", "TN-52": "#1d5a9e", "TN-53": "#4f8fd0", "TN-41": "#a9cbee", "TN-61": "#a9cbee", "TN-11": "#4f8fd0", "TN-21": "#d6e6f7" };
const ZELLIGE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cg fill='none' stroke='%231d5a9e' stroke-opacity='.09' stroke-width='1.2'%3E%3Cpath d='M28 8l5.9 14.1L48 28l-14.1 5.9L28 48l-5.9-14.1L8 28l14.1-5.9z'/%3E%3Crect x='14' y='14' width='28' height='28' transform='rotate(45 28 28)'/%3E%3Crect x='14' y='14' width='28' height='28'/%3E%3C/g%3E%3C/svg%3E")`;
const FRIEZE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='28' viewBox='0 0 48 28'%3E%3Cpath d='M24 3l3 4.6 5.4-1.1-1.1 5.4L36 14l-4.7 3 1.1 5.4-5.4-1.1L24 26l-3-4.7-5.4 1.1 1.1-5.4L12 14l4.7-3.1-1.1-5.4 5.4 1.1z' fill='%231d5a9e'/%3E%3Ccircle cx='24' cy='14' r='3.4' fill='%23fbf9f4'/%3E%3Cpath d='M0 9l5 5-5 5-5-5zM48 9l5 5-5 5-5-5z' fill='%23c0603a'/%3E%3C/svg%3E")`;
const page = (lang, over) => {
  const L = Object.assign({}, T[lang], over || {}), rtl = L.dir === "rtl", S = rtl ? "left" : "right", E = rtl ? "right" : "left";
  return `<!DOCTYPE html><html lang="${lang}" dir="${L.dir}"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: ${ZELLIGE} repeat, #f7f3ec; font-family: ${rtl ? '"Noto Naskh Arabic", "Segoe UI", Tahoma' : '"Iowan Old Style", "Palatino Linotype", Georgia'}, serif; color: #14213d; position: relative; }
  .glow { position: absolute; inset: 0; background: radial-gradient(700px 420px at ${rtl ? "12%" : "88%"} 0%, rgba(192,96,58,.16), transparent 60%), radial-gradient(640px 420px at ${rtl ? "100%" : "0%"} 100%, rgba(29,90,158,.12), transparent 60%); }
  .frieze { position: absolute; left: 0; right: 0; height: 30px; background-color: #fbf9f4; background-repeat: repeat-x; background-position: center; border-block: 1px solid rgba(20,33,61,.12); }
  .frieze.top { top: 0; background-image: ${friezeUrl("m1")}; background-size: ${FRIEZES.m1.w}px 28px; }
  .frieze.bot { bottom: 0; background-image: ${friezeUrl("m2")}; background-size: ${FRIEZES.m2.w}px 28px; }
  .map { position: absolute; top: 58px; ${S}: 60px; height: 514px; opacity: .95; }
  .door { position: absolute; bottom: 30px; ${S}: 300px; width: 150px; height: auto; filter: drop-shadow(0 10px 18px rgba(20,33,61,.22)); }
  .txt { position: absolute; top: 30px; bottom: 30px; ${E}: 70px; width: 620px; display: flex; flex-direction: column; justify-content: center; gap: 26px; }
  .brand { display: flex; align-items: center; gap: 18px; font: 700 40px "Segoe UI", system-ui, sans-serif; white-space: nowrap; }
  .brand .ar { font-family: "Noto Naskh Arabic", "Segoe UI", Tahoma, sans-serif; color: #14213d; font-size: 36px; }
  .brand .dot { color: #8a93a3; }
  .ts-tun { color: ${COLORS.tun}; } .ts-sur, .ts-tn { color: ${COLORS.sur}; } .ts-tn { font-size: .86em; font-weight: 600; }
  .logo { width: 78px; height: 52px; filter: drop-shadow(0 3px 6px rgba(20,33,61,.18)); }
  h1 { font-size: ${rtl ? 60 : 54}px; line-height: 1.16; }
  .kick { display: inline-block; align-self: flex-start; padding: 8px 22px; border-radius: 999px; background: rgba(29,90,158,.12); color: #1d5a9e; font: 700 24px "Segoe UI", system-ui, sans-serif; }
  </style></head><body><div class="glow"></div><div class="frieze top"></div>
  <svg class="map" viewBox="${MAP.viewBox}">${MAP.shapes.map(s => `<path d="${s.d}" fill="${FILL[s.code] || "#e4e0d8"}" stroke="#fff" stroke-width="1"/>`).join("")}</svg>
  ${door()}
  <div class="txt"><div class="brand">${logo}<div dir="ltr">${nameHtml}<span class="dot"> · </span><span class="ar" lang="ar">${AR_NAME}</span></div></div>
  <h1>${esc(L.h1)}</h1><p class="kick">${esc(L.kicker)}</p></div><div class="frieze bot"></div></body></html>`;
};
const b = await puppeteer.launch({ executablePath: chrome, headless: true });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 });
for (const lang of LANGS) {
  await p.setContent(page(lang), { waitUntil: "load" });
  await p.screenshot({ path: new URL(`../assets/share_${lang}.png`, import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1") });
  // 2.2.0 the image of the family form (famille.html): « Welcome to SmartLink Tunisia », create your account
  const F = T[lang].famf;
  await p.setContent(page(lang, { h1: F.h1.replace(/[«»]/g, "").replace(/\s+/g, " ").trim(), kicker: F.shareKick }), { waitUntil: "load" });
  await p.screenshot({ path: new URL(`../assets/share_famille_${lang}.png`, import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1") });
}
await b.close();
console.log(`Images : ${LANGS.map(l => `assets/share_${l}.png, assets/share_famille_${l}.png`).join(", ")}`);
