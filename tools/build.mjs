// Writes the pages of the site Tunsurnames from tools/texts.mjs: <lang>/index.html, <lang>/privacy.html, index.html (choice of
// the language), 404.html, sitemap.xml. Run: node tools/build.mjs   (then commit the pages written)
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { SITE, LANGS, T } from "./texts.mjs";

const root = new URL("../", import.meta.url);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// the version of the site (version.json, written by tools/release.mjs): shown under the name, and the cache key of the assets
const VERSION = JSON.parse(readFileSync(new URL("../version.json", import.meta.url), "utf8"));
const V = VERSION.version;
const verText = lang => `v${VERSION.version} · ${new Date(VERSION.date + "T12:00:00Z").toLocaleDateString({ ar: "ar-TN", fr: "fr-FR", en: "en-GB" }[lang], { day: "numeric", month: "short", year: "numeric" })}`;
const today = new Date().toISOString().slice(0, 10);
const href = u => esc(encodeURI(decodeURI(u)));
// the door of Sidi Bou Said: blue, its studs drawn as a frame, an eight-pointed star and rows (hand-made, no image taken)
function door() {
  const st = [];
  const stud = (x, y, r = 2.4) => st.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`);
  for (let y = 124; y <= 280; y += 10.4) { stud(42, y); stud(158, y); }
  for (let a = 180; a >= 0; a -= 10) { const t = a * Math.PI / 180; stud(100 + 58 * Math.cos(t), 124 - 58 * Math.sin(t)); }
  const star = (cx, cy, R) => {
    for (const rot of [0, 45]) {
      const pts = [0, 1, 2, 3].map(k => { const t = (rot + 45 + 90 * k) * Math.PI / 180; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
      for (let k = 0; k < 4; k++) { const [x1, y1] = pts[k], [x2, y2] = pts[(k + 1) % 4]; for (let i = 0; i < 6; i++) stud(x1 + (x2 - x1) * i / 6, y1 + (y2 - y1) * i / 6, 2); }
    }
    stud(cx, cy, 3.4);
  };
  star(100, 150, 27);
  for (let x = 58; x <= 142; x += 10.5) { stud(x, 206, 2); stud(x, 270, 2); }
  for (let y = 216; y <= 260; y += 11) { stud(58, y, 2); stud(142, y, 2); }
  const flowers = [[24, 70], [33, 58], [46, 50], [18, 86], [40, 66], [28, 46], [56, 44]].map(([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="${i % 2 ? 6 : 7.5}" fill="${i % 3 ? "#c2185b" : "#d81b60"}" opacity=".9"/>`).join("");
  return `<svg class="door" viewBox="0 0 200 300" aria-hidden="true" focusable="false">
  <defs><linearGradient id="door-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d72bc"/><stop offset="1" stop-color="#174a87"/></linearGradient></defs>
  <path d="M14 300V124a86 86 0 0 1 172 0v176z" fill="#fbf9f4" stroke="#e4dccd" stroke-width="2"/>
  <path d="M22 300V124a78 78 0 0 1 156 0v176" fill="none" stroke="#c99a3e" stroke-width="2.2" stroke-dasharray="1 5" stroke-linecap="round"/>
  <path d="M30 300V124a70 70 0 0 1 140 0v176z" fill="url(#door-blue)"/>
  <path d="M100 54v246" stroke="#123c70" stroke-width="1.5" opacity=".55"/>
  <g fill="#0f1d36" opacity=".88">${st.join("")}</g>
  <circle cx="124" cy="196" r="7.5" fill="none" stroke="#0f1d36" stroke-width="2.4"/>
  <path d="M8 13c10 4 22 2 30 10M6 30c10-2 18 4 24 12" stroke="#4f7a32" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g transform="translate(-4 -6)">${flowers}</g>
  <rect x="6" y="292" width="188" height="8" rx="2" fill="#e4dccd"/>
</svg>`;
}
const logo = `<svg class="logo" viewBox="-60 -40 120 80" role="img" aria-label="Tunisie · تونس"><rect x="-60" y="-40" width="120" height="80" rx="6" fill="#e70013"/><circle r="20" fill="#fff"/><circle r="15" fill="#e70013"/><circle cx="4" r="12" fill="#fff"/><path d="M-5 0l16.281-5.29L1.22 8.56V-8.56l10.06 13.85z" fill="#e70013"/></svg>`;

function head(L, lang, page, title, desc) {
  const url = `${SITE}${lang}/${page === "index" ? "" : page + ".html"}`;
  const alt = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${l}/${page === "index" ? "" : page + ".html"}">`).join("\n");
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${L.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, noai, noimageai">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE}${page === "index" ? "" : "en/" + page + ".html"}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tunsurnames · ألقاب تونس">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${L.locale}">
<meta property="og:image" content="${SITE}assets/share_${lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#14213d">
<link rel="icon" href="../assets/favicon.svg?v=${V}" type="image/svg+xml">
<link rel="stylesheet" href="../assets/site.css?v=${V}">
<link rel="stylesheet" href="../assets/social.css?v=${V}">
<script src="../assets/site.js?v=${V}" defer></script>
<script src="../assets/social.js?v=${V}" defer></script>
</head>`;
}
function header(L, lang, page) {
  const nav = page === "index"
    ? [["#how", L.nav.how], ["#stories", L.nav.stories], ["#method", L.nav.method], ["#tribes", L.nav.tribes], ["privacy.html", L.nav.privacy]]
    : [["./", L.nav.home], ["privacy.html", L.nav.privacy]];
  return `<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="./">${logo}<span><b><span class="lat-brand">Tunsurnames</span><span class="brand-dot"> · </span><span class="ar-brand" lang="ar">ألقاب تونس</span></b><small><span class="brand-sub">${esc(L.brandSub)} · </span><span class="brand-ver" dir="ltr">${esc(verText(lang))}</span></small></span></a>
    <nav class="nav" aria-label="Menu">${nav.map(([h, t]) => `<a href="${h}"${h === page + ".html" ? ' aria-current="page"' : ""}>${esc(t)}</a>`).join("")}</nav>
    <div class="langs" role="group" aria-label="Langue / Language / اللغة">${LANGS.map(l => `<a href="../${l}/${page === "index" ? "" : page + ".html"}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ""} title="${esc(T[l].langName)}">${esc(T[l].short)}</a>`).join("")}</div>
  </div>
</header>`;
}
function footer(L, lang) {
  return `<footer class="foot">
  <div class="wrap foot-in">
    <p>${logo} <b>Tunsurnames · ألقاب تونس</b></p>
    <p>${esc(L.footer)} © 2026 Kamel El Gazzah. ${esc(L.rights)} <a href="https://github.com/kamelgazzah/tunsurnames/blob/main/LICENSE">${esc(L.license)}</a> · <a href="privacy.html">${esc(L.nav.privacy)}</a></p>
    <p class="small">${esc(L.method[2])}</p>
  </div>
</footer>
</body>
</html>
`;
}
const frieze = `<div class="frieze" aria-hidden="true"></div>`;

function home(lang) {
  const L = T[lang];
  return `${head(L, lang, "index", L.title, L.desc)}
<body data-page="index" data-social="bottom">
${header(L, lang, "index")}
<main id="content">
  <section class="hero">
    <div class="wrap hero-in">
      ${door()}
      <p class="kicker">${esc(L.kicker)}</p>
      <h1>${esc(L.h1)}</h1>
      <p class="lead">${esc(L.lead)}</p>
      <div class="widget" id="nw-box" data-lang="${lang}" data-title="${esc(L.frameTitle)}" data-slow="${esc(L.slow)}" data-open="${esc(L.open)}">
        <p class="widget-wait" id="nw-wait">${esc(L.loading)}</p>
        <noscript><p class="widget-wait">${esc(L.noscript)}</p></noscript>
      </div>
    </div>
  </section>
  ${frieze}
  <section class="band" id="how">
    <div class="wrap">
      <h2>${esc(L.howTitle)}</h2>
      <div class="cards">${L.how.map(([i, h, p]) => `
        <article class="card"><span class="card-i" aria-hidden="true">${i}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("")}
      </div>
    </div>
  </section>
  ${frieze}
  <section class="band band-stories" id="stories">
    <div class="wrap">
      <h2>${esc(L.storiesTitle)}</h2>
      <p class="band-lead">${esc(L.storiesLead)}</p>
      <div class="stories" id="stories-list">${L.stories.map(([tag, h, p, url, src], i) => `
        <article class="story story-${i % 4}"><p class="story-tag">${esc(tag)}</p><h3>${esc(h)}</h3><p>${esc(p)}</p>
          <p class="story-src">${esc(L.source)} : <a href="${href(url)}" target="_blank" rel="noopener">${esc(src)} ↗</a></p></article>`).join("")}
      </div>
      <p class="stories-more"><button type="button" class="btn-more" id="stories-more" hidden>${esc(L.storiesMore)} ↻</button></p>
    </div>
  </section>
  <section class="band band-alt" id="method">
    <div class="wrap narrow">
      <h2>${esc(L.methodTitle)}</h2>
      <ul class="method">${L.method.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>
  </section>
  <section class="band" id="tribes">
    <div class="wrap narrow">
      <h2>${esc(L.tribesTitle)}</h2>
      <p class="soon"><span class="badge">${lang === "ar" ? "قريبًا" : lang === "fr" ? "Bientôt" : "Soon"}</span> ${esc(L.tribes)}</p>
      <h2 class="h2-small">${esc(L.moreTitle)}</h2>
      <ul class="more">${L.more.map(([t, h, p]) => `<li><a href="${h}">${esc(t)}</a><span>${esc(p)}</span></li>`).join("")}</ul>
      <h2 class="h2-small">${esc(L.historyTitle)}</h2>
      <ul class="more more-history">${L.history.map(([t, h, p]) => `<li><a href="${href(h)}" target="_blank" rel="noopener">${esc(t)} ↗</a><span>${esc(p)}</span></li>`).join("")}</ul>
    </div>
  </section>
  <div class="wrap narrow social-host"></div>
</main>
${footer(L, lang)}`;
}
function privacy(lang) {
  const L = T[lang];
  return `${head(L, lang, "privacy", L.privacyTitle, L.privacyDesc)}
<body data-page="privacy" data-social="bottom">
${header(L, lang, "privacy")}
<main id="content" class="wrap narrow page">
  <h1>${esc(L.privacyH1)}</h1>
  ${L.privacy.map(x => x.length === 2 ? `<p>${esc(x[1])}</p>` : `<h2 id="${x[0]}">${esc(x[1])}</h2>\n  <p>${esc(x[2])}</p>`).join("\n  ")}
</main>
${footer(L, lang)}`;
}
// index.html at the root: the visitor's language (Arabic, French, else English), with the three links
const chooser = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tunsurnames · ألقاب تونس</title>
<meta name="description" content="${esc(T.en.desc)}">
<link rel="canonical" href="${SITE}">
${LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${l}/">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:title" content="Tunsurnames · ألقاب تونس">
<meta property="og:description" content="${esc(T.en.desc)}">
<meta property="og:image" content="${SITE}assets/share_en.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg?v=${V}" type="image/svg+xml">
<link rel="stylesheet" href="assets/site.css?v=${V}">
<script>
(function () {
  var ls = (navigator.languages || [navigator.language || "en"]).map(function (x) { return String(x).slice(0, 2).toLowerCase(); });
  var pick = ls.filter(function (x) { return x === "ar" || x === "fr" || x === "en"; })[0] || "en";
  location.replace(pick + "/");
})();
</script>
</head>
<body class="chooser">
<main class="wrap narrow page">
  <h1>Tunsurnames · <span lang="ar">ألقاب تونس</span></h1>
  <ul class="more">${LANGS.map(l => `<li><a href="${l}/" lang="${l}" hreflang="${l}">${esc(T[l].langName)}</a><span lang="${l}" dir="${T[l].dir}">${esc(T[l].h1)}</span></li>`).join("")}</ul>
</main>
</body>
</html>
`;
const notFound = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 — Tunsurnames</title>
<link rel="icon" href="/tunsurnames/assets/favicon.svg?v=${V}" type="image/svg+xml">
<link rel="stylesheet" href="/tunsurnames/assets/site.css?v=${V}">
</head>
<body class="chooser">
<main class="wrap narrow page">
  <h1>404</h1>
  <ul class="more">${LANGS.map(l => `<li><a href="/tunsurnames/${l}/" lang="${l}">${esc(T[l].back)}</a><span lang="${l}" dir="${T[l].dir}">${esc(T[l].notFound)}</span></li>`).join("")}</ul>
</main>
</body>
</html>
`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.flatMap(lang => ["", "privacy.html"].map(p => `  <url><loc>${SITE}${lang}/${p}</loc><lastmod>${today}</lastmod>
${LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${l}/${p}"/>`).join("\n")}
  </url>`)).join("\n")}
</urlset>
`;

for (const lang of LANGS) {
  const dir = new URL(`${lang}/`, root);
  if (!existsSync(dir)) mkdirSync(dir);
  writeFileSync(new URL("index.html", dir), home(lang));
  writeFileSync(new URL("privacy.html", dir), privacy(lang));
}
writeFileSync(new URL("index.html", root), chooser);
writeFileSync(new URL("404.html", root), notFound);
writeFileSync(new URL("sitemap.xml", root), sitemap);
console.log(`Pages écrites : ${LANGS.length * 2 + 2} (+ sitemap.xml)`);
