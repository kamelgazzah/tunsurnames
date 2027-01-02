import { createHash } from "node:crypto";
// Writes the pages of the site SmartLink Tunisia (formerly TunSurnames) from tools/texts.mjs: <lang>/index.html, <lang>/privacy.html, index.html (choice of
// the language), 404.html, sitemap.xml. Run: node tools/build.mjs   (then commit the pages written)
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { SITE, LANGS, T } from "./texts.mjs";
import { tunisiaMap, logo, nameHtml, NAME, AR_NAME } from "./brand.mjs";
import { QB } from "./queries.mjs";

const root = new URL("../", import.meta.url);
const SPIN = `<span class="ts-spin" aria-hidden="true"><svg viewBox="0 0 100 100" focusable="false"><circle cx="50" cy="50" r="44" fill="none" class="ts-track" stroke-width="6"/><g class="ts-arc"><path d="M50 6A44 44 0 0 1 94 50" fill="none" stroke="#cf0a1d" stroke-width="6" stroke-linecap="round"/></g><g class="ts-star"><path d="M27 27H73V73H27Z M50 17.5L82.5 50L50 82.5L17.5 50Z M50 35A15 15 0 0 0 50 65A15 15 0 0 0 50 35Z" class="ts-starp"/><circle cx="50" cy="50" r="6" fill="#cf0a1d"/></g></svg></span>`;   // 1.18 the loading wheel of TunSurnames (zellige star, as in the frames of SmartDNA V0.9.82)
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// the version of the site (version.json, written by tools/release.mjs): shown under the name, and the cache key of the assets
const VERSION = JSON.parse(readFileSync(new URL("../version.json", import.meta.url), "utf8"));
// 1.28.0 link to the sister site Msaken DNA: address in site-config.json (« dnaSite »), page of the same language
const CONF = JSON.parse(readFileSync(new URL("../site-config.json", import.meta.url), "utf8"));
const DNA = String(CONF.dnaSite || "https://kamelgazzah.github.io/dna/").replace(/\/*$/, "/");
const dnaUrl = lang => DNA + ({ fr: "index_fr.html", ar: "index_ar.html" }[lang] || "");
// a page of the site Msaken DNA in a language (English: no suffix for index, ijbic_paper_msaken, j_l192, jl192_map, privacy; _en for the others)
const dnaPage = (page, lang) => DNA + (lang === "en" ? (["index", "ijbic_paper_msaken", "j_l192", "jl192_map", "privacy"].includes(page) ? (page === "index" ? "" : page + ".html") : page + "_en.html") : `${page}_${lang}.html`);
const V = VERSION.version;
// 1.26.0 the address of a style sheet or script changes with its content (no old copy kept by the browser after a change)
const A = f => `${V}-${createHash("sha1").update(readFileSync(new URL(`../assets/${f}`, import.meta.url))).digest("hex").slice(0, 8)}`;
const verText = lang => `v${VERSION.version} · ${new Date(VERSION.date + "T12:00:00Z").toLocaleDateString({ ar: "ar-TN", fr: "fr-FR", en: "en-GB" }[lang], { day: "numeric", month: "short", year: "numeric" })}`;
const today = new Date().toISOString().slice(0, 10);
const href = u => esc(encodeURI(decodeURI(u)));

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
<meta property="og:site_name" content="${NAME} · ${AR_NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${L.locale}">
<meta property="og:image" content="${SITE}assets/share_${page === "famille" ? "famille_" : ""}${lang}.png?v=${V}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#14213d">
<link rel="icon" href="../assets/favicon.svg?v=${V}" type="image/svg+xml">
<link rel="stylesheet" href="../assets/site.css?v=${A("site.css")}">
<link rel="stylesheet" href="../assets/social.css?v=${A("social.css")}">
<script src="../assets/site.js?v=${A("site.js")}" defer></script>
<script src="../assets/social.js?v=${A("social.js")}" defer></script>
</head>`;
}
function header(L, lang, page) {
  const nav = page === "index"
    ? [["wilayas.html", L.nav.wilayas], ["diversite.html", L.nav.diversity], ["#stories", L.nav.stories], ["recit-noms.html", L.nav.recit], ["calendrier.html", L.nav.calendar], ["convertisseur.html", L.nav.convert]]
    : [["wilayas.html", L.nav.wilayas], ["diversite.html", L.nav.diversity], ["recit-noms.html", L.nav.recit], ["calendrier.html", L.nav.calendar], ["convertisseur.html", L.nav.convert]];
  return `<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="./">${logo}<span><b><span class="lat-brand">${nameHtml}</span><span class="brand-dot"> · </span><span class="ar-brand" lang="ar">${AR_NAME}</span></b><small><span class="brand-sub">${esc(L.brandSub)} · </span><span class="brand-ver" dir="ltr">${esc(verText(lang))}</span></small></span></a>
    <nav class="nav" aria-label="Menu">${nav.map(([h, t]) => `<a href="${h}"${h === page + ".html" ? ' aria-current="page"' : ""}>${esc(t)}</a>`).join("")}<a class="nav-fam" href="famille.html"${page === "famille" ? ' aria-current="page"' : ""}>👪 ${esc(L.nav.family)}</a><a class="nav-dna" href="${dnaUrl(lang)}" target="_blank" rel="noopener" title="${esc(L.nav.dnaTip)}" lang="en" dir="ltr">🧬 <span class="nd-long">Msaken </span>DNA<span class="nd-long"> ↗</span></a></nav>
    <button type="button" class="acct acct-login" id="ts-login" title="${esc(L.acct.login)}"><span class="acct-long">${esc(L.acct.login)}</span><span class="acct-short">${esc(L.acct.loginShort)}</span></button>
    <button type="button" class="acct" id="ts-account" data-signup="${esc(L.acct.signup)}" data-title="${esc(L.acct.title)}" data-close="${esc(L.acct.close)}" data-frame="${esc(L.acct.frame)}" data-left="${esc(L.acct.left)}" data-stats="${esc(L.acct.stats)}" data-points="${esc(L.acct.points)}" title="${esc(L.acct.hint)}"><span class="acct-ic" aria-hidden="true">👤</span> <span class="acct-tx">${esc(L.acct.signup)}</span></button>
    <div class="langs" role="group" aria-label="Langue / Language / اللغة">${LANGS.map(l => `<a href="../${l}/${page === "index" ? "" : page + ".html"}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ""} title="${esc(T[l].langName)}">${esc(T[l].short)}</a>`).join("")}</div>
  </div>
</header>`;
}
function footer(L, lang) {
  return `<footer class="foot">
  <div class="wrap foot-in">
    <p>${logo} <b>${nameHtml} · ${AR_NAME}</b></p>
    <p>${esc(L.footer)} © 2026 Kamel El Gazzah. ${esc(L.rights)} <a href="https://github.com/kamelgazzah/tunsurnames/blob/main/LICENSE">${esc(L.license)}</a> · <a href="privacy.html">${esc(L.nav.privacy)}</a></p>
    <p class="foot-dna">👪 <a href="famille.html">${esc(L.famf.h1.replace(/[«»]/g, "").replace(/\s+/g, " ").trim())}</a> · 🧬 <a href="${dnaUrl(lang)}" target="_blank" rel="noopener">${esc(L.nav.dnaFoot)}</a></p>
    <p class="small">${esc(L.method[2])}</p>
  </div>
</footer>
</body>
</html>
`;
}
// 1.19 a discreet separator between the sections (a thin line, a small zellige star in the middle) in place of the friezes
const frieze = `<div class="sep" aria-hidden="true"></div>`;
// 1.12 the requests of the search as links (a colour per family: names blue, places red, pages green), each with its ⓘ
// explanation; the titles and leads of the requests for assets/site.js, which changes the title of the page with the request
function qbar(lang) {
  const U = QB.ui[lang], data = {};
  for (const q of QB.items) if (q.title) data[q.id] = { title: q.title[lang], lead: q.lead[lang], ...(q.titleP ? { titleP: q.titleP[lang] } : {}) };
  const li = q => `<li class="qb-i fam-${q.fam}"><button type="button" class="qb-info" aria-label="${esc(U.info)} — ${esc(q.label[lang])}" title="${esc(U.info)}" data-info="${esc(q.info[lang])}" data-label="${esc(q.icon + " " + q.label[lang])}">ⓘ</button>`
    + `<a class="qb-a" href="${q.href ? q.href : `?r=${q.id}`}"${q.href ? "" : ` data-q="${q.id}"`}><span class="qb-ic" aria-hidden="true">${q.icon}</span>${esc(q.label[lang])}</a></li>`;
  return `<nav class="qbar" aria-label="${esc(U.bar)}" data-close="${esc(U.close)}" data-inline="${esc(U.inline)}" data-popup="${esc(U.popup)}"><span class="qb-k">${esc(U.bar)}</span><ul>${QB.items.map(li).join("")}</ul></nav>
      <script type="application/json" id="qb-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function home(lang) {
  const L = T[lang];
  return `${head(L, lang, "index", L.title, L.desc)}
<body data-page="index" data-social="bottom">
${header(L, lang, "index")}
<main id="content">
  <section class="hero">
    <div class="wrap hero-in">
      <div class="hero-art" aria-hidden="true">${tunisiaMap()}</div>
      <p class="kicker">${esc(L.kicker)}</p>
      ${qbar(lang)}
      <h1 id="pg-h1">${esc(L.h1)}</h1>
      <p class="lead" id="pg-lead">${esc(L.lead)}</p>
      <div class="widget" id="nw-box" data-lang="${lang}" data-title="${esc(L.frameTitle)}" data-slow="${esc(L.slow)}" data-open="${esc(L.open)}">
        <p class="widget-wait" id="nw-wait" role="status">${SPIN}<span class="ww-t">${esc(L.loading)}</span></p>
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
// V0.9.59 (SmartDNA) the map of a wilaya and its delegations: a frame of SmartDNA /p/wilaya (assets/site.js), ?w= in the address
function wilayas(lang) {
  const L = T[lang], W = L.wl;
  return `${head(L, lang, "wilayas", W.title, W.desc)}
<body data-page="wilayas" data-social="bottom">
${header(L, lang, "wilayas")}
<main id="content">
  <section class="hero hero-small">
    <div class="wrap">
      <p class="kicker">${esc(W.kicker)}</p>
      <h1>${esc(W.h1)}</h1>
      <p class="lead">${esc(W.lead)}</p>
      <div class="widget" id="wl-box" data-lang="${lang}" data-title="${esc(W.frame)}" data-slow="${esc(L.slow)}" data-open="${esc(W.open)}">
        <p class="widget-wait" id="wl-wait" role="status">${SPIN}<span class="ww-t">${esc(W.loading)}</span></p>
        <noscript><p class="widget-wait">${esc(W.noscript)}</p></noscript>
      </div>
    </div>
  </section>
  ${frieze}
  <div class="wrap narrow social-host"></div>
</main>
${footer(L, lang)}`;
}
// 1.10 (SmartDNA V0.9.66) diversity of the places and footprint of the names: the search frame of SmartDNA (/p/noms) opened
// on its tab « Diversity » (data-mode); its own request kept for a change of language (assets/site.js)
function diversite(lang) {
  const L = T[lang], D = L.dv;
  return `${head(L, lang, "diversite", D.title, D.desc)}
<body data-page="diversite" data-social="bottom">
${header(L, lang, "diversite")}
<main id="content">
  <section class="hero hero-small">
    <div class="wrap">
      <p class="kicker">${esc(D.kicker)}</p>
      ${qbar(lang)}
      <h1 id="pg-h1">${esc(D.h1)}</h1>
      <p class="lead" id="pg-lead">${esc(D.lead)}</p>
      <div class="widget" id="nw-box" data-lang="${lang}" data-mode="div" data-title="${esc(D.frame)}" data-slow="${esc(L.slow)}" data-open="${esc(D.open)}">
        <p class="widget-wait" id="nw-wait" role="status">${SPIN}<span class="ww-t">${esc(D.loading)}</span></p>
        <noscript><p class="widget-wait">${esc(D.noscript)}</p></noscript>
      </div>
      <p class="small"><a href="recit-noms.html">${esc(L.rn.h1)} ›</a></p>
    </div>
  </section>
  ${frieze}
  <div class="wrap narrow social-host"></div>
</main>
${footer(L, lang)}`;
}
// 1.10 the story « 1959: a family name for every Tunisian », with its sources
function recit(lang) {
  const L = T[lang], N = L.rn;
  return `${head(L, lang, "recit-noms", N.title, N.desc)}
<body data-page="recit-noms" data-social="bottom">
${header(L, lang, "recit-noms")}
<main id="content" class="wrap narrow page recit">
  <p class="kicker">${esc(N.kicker)}</p>
  <h1>${esc(N.h1)}</h1>
  <p class="lead">${esc(N.lead)}</p>
  ${N.parts.map(([h, p]) => `<h2>${esc(h)}</h2>\n  <p>${esc(p)}</p>`).join("\n  ")}
  <h2>${esc(N.srcH)}</h2>
  <ol class="sources">${N.src.map(([t, u]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(t)}</a></li>`).join("")}</ol>
  <p><a class="btn" href="diversite.html">${esc(N.see)}</a></p>
</main>
${footer(L, lang)}`;
}
// 1.21.0 Hijri <-> Gregorian converter, computed in the browser (assets/calendar.js); texts: key cal of tools/texts.mjs
function calAttrs(C) {
  const data = { months: JSON.stringify(C.months), ah: C.ah, bad: C.bad, range: C.range, short30: C.short30, gLabel: C.gLabel, uq: C.uq, civil: C.civil };
  return Object.entries(data).map(([k, v]) => `data-${k.replace(/[A-Z]/g, c => "-" + c.toLowerCase())}="${esc(v)}"`).join(" ");
}
const calNotes = C => `<section class="band">
    <div class="wrap narrow">
      <h2>${esc(C.noteH)}</h2>
      <ul class="method">${C.notes.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>
  </section>`;
// 1.26.0 the annual calendar (assets/calendar-year.js, texts in #caly-t; Hijri calculations of assets/calendar.js), the
// periods of the agricultural calendar written in the page (with their sources); the converter has its own page
function calendrier(lang) {
  const L = T[lang], C = L.cal, Y = L.caly, yNow = new Date().getFullYear();
  const yT = JSON.stringify(Y).replace(/</g, "\\u003c");
  const dm = (m, d) => new Intl.DateTimeFormat({ ar: "ar-TN", fr: "fr-FR", en: "en-GB" }[lang], { timeZone: "UTC", day: "numeric", month: "long" }).format(new Date(Date.UTC(2001, m - 1, d, 12)));
  const periodRows = Y.periodsDef.map(([k, a, b, src]) => `<tr><td>${esc(dm(a[0], a[1]))}${b ? ` → ${esc(dm(b[0], b[1]))}` : ""}</td><td><b>${esc(Y.periods[k][0])}</b><br><small>${esc(Y.periods[k][1])}</small></td><td><small>${src.map(i => `<a href="${esc(Y.sources[i][1])}" rel="noopener" target="_blank">${i + 1}</a>`).join(" · ")}</small></td></tr>`).join("");
  return `${head(L, lang, "calendrier", Y.title.replace("{y}", yNow), Y.desc)}
<body data-page="calendrier" data-social="bottom">
${header(L, lang, "calendrier")}
<main id="content">
  <section class="hero hero-small hero-caly">
    <div class="wrap">
      <p class="kicker">${esc(Y.kicker)}</p>
      <h1>${esc(Y.h1)}</h1>
      <p class="lead">${esc(Y.lead)} <a href="convertisseur.html">${esc(Y.convLink)} →</a></p>
      <div class="caly" id="caly" ${calAttrs(C)}><noscript><p class="widget-wait">${esc(C.noscript)}</p></noscript></div>
      <script type="application/json" id="caly-t">${yT}</script>
      <p class="caly-note">${esc(Y.range)}</p>
    </div>
  </section>
  ${frieze}
  <section class="band">
    <div class="wrap">
      <div id="caly-list"></div>
      <h2>${esc(Y.periodsH)}</h2>
      <p>${esc(Y.periodsLead)}</p>
      <div class="caly-scroll"><table class="caly-table caly-ptable"><thead><tr><th>${esc(Y.colDate)}</th><th>${esc(Y.colName)}</th><th>${esc(Y.srcs)}</th></tr></thead><tbody>${periodRows}</tbody></table></div>
      <ol class="sources">${Y.sources.map(([t, u]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(t)}</a></li>`).join("")}</ol>
    </div>
  </section>
  ${calNotes(C)}
  <div class="wrap narrow social-host"></div>
</main>
<script src="../assets/calendar.js?v=${A("calendar.js")}" defer></script>
<script src="../assets/calendar-year.js?v=${A("calendar-year.js")}" defer></script>
<script src="../assets/calendar-gift.js?v=${A("calendar-gift.js")}" defer></script>
${footer(L, lang)}`;
}
// 1.21.0 Hijri <-> Gregorian converter, computed in the browser (assets/calendar.js); 1.26.0 its own page and menu entry
function convertisseur(lang) {
  const L = T[lang], C = L.cal;
  return `${head(L, lang, "convertisseur", C.title, C.desc)}
<body data-page="convertisseur" data-social="bottom">
${header(L, lang, "convertisseur")}
<main id="content">
  <section class="hero hero-small">
    <div class="wrap">
      <p class="kicker">${esc(C.kicker)}</p>
      <h1>${esc(C.h1)}</h1>
      <p class="lead">${esc(C.lead)} <a href="calendrier.html">${esc(L.caly.calLink)} →</a></p>
      <div class="cal" id="cal" ${calAttrs(C)}>
        <p class="cal-today"><span class="cal-k">${esc(C.todayIs)}</span> <b id="cal-today"></b> <button type="button" class="btn-more cal-nowb" id="cal-now">${esc(C.now)} ↻</button></p>
        <div class="cal-grid">
          <form class="cal-box" id="cal-form-g">
            <h2>${esc(C.g2h)}</h2>
            <label>${esc(C.date)} <input type="date" id="cal-g" min="0622-07-19" max="2500-12-31" required></label>
            <button type="submit" class="btn-more">${esc(C.convert)}</button>
            <div class="cal-out" id="cal-out-g" aria-live="polite" hidden></div>
          </form>
          <form class="cal-box" id="cal-form-h">
            <h2>${esc(C.h2g)}</h2>
            <div class="cal-h">
              <label>${esc(C.day)} <input type="number" id="cal-hd" min="1" max="30" inputmode="numeric" required></label>
              <label>${esc(C.month)} <select id="cal-hm">${C.months.map((m, i) => `<option value="${i + 1}">${i + 1} · ${esc(m)}</option>`).join("")}</select></label>
              <label>${esc(C.year)} <input type="number" id="cal-hy" min="1" max="1900" inputmode="numeric" required></label>
            </div>
            <button type="submit" class="btn-more">${esc(C.convert)}</button>
            <div class="cal-out" id="cal-out-h" aria-live="polite" hidden></div>
          </form>
        </div>
        <p class="cal-note" id="cal-nouq" hidden>${esc(C.noUq)}</p>
        <noscript><p class="widget-wait">${esc(C.noscript)}</p></noscript>
      </div>
    </div>
  </section>
  ${frieze}
  ${calNotes(C)}
  <div class="wrap narrow social-host"></div>
</main>
<script src="../assets/calendar.js?v=${A("calendar.js")}" defer></script>
${footer(L, lang)}`;
}
// 1.29.0 (SmartDNA V0.9.98) « Créer l'espace de votre famille » (1.30.0: « SmartLink Tunisia », in the menu « Espace famille »,
// indexed, in the sitemap), the form is
// read by assets/family-form.js and sent to SmartDNA (/api/public/family-request) after the « I am human » check
/** 2.2.0 share the family form: Facebook, WhatsApp, Messenger-free links only (no script of the networks), X, LinkedIn,
 *  Telegram, copy of the link, the phone's share sheet; the image shared is assets/share_famille_<lang>.png */
function famShare(F, lang) {
  const url = `${SITE}${lang}/famille.html`, u = encodeURIComponent(url), t = encodeURIComponent(F.shareText);
  const nets = [["fb", "Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`], ["wa", "WhatsApp", `https://wa.me/?text=${t}%20${u}`],
    ["x", "X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`], ["li", "LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["tg", "Telegram", `https://t.me/share/url?url=${u}&text=${t}`]];
  return `<div class="fam-share" data-url="${esc(url)}" data-text="${esc(F.shareText)}"><span class="fam-share-h">${esc(F.shareH)}</span>`
    + nets.map(([k, n, h]) => `<a class="fsh fsh-${k}" href="${esc(h)}" target="_blank" rel="noopener">${n}</a>`).join("")
    + `<button type="button" class="fsh fsh-copy" data-done="${esc(F.copied)}">🔗 ${esc(F.copy)}</button><button type="button" class="fsh fsh-more" hidden>📤 ${esc(F.more)}</button></div>`;
}
function famille(lang) {
  const L = T[lang], F = L.famf, req = ` <abbr class="ff-req" title="${esc(F.required)}">*</abbr>`;
  const fld = (label, name, o = {}) => `<label class="ff${o.wide ? " ff-wide" : ""}"><span>${esc(label)}${o.req ? req : ""}</span>${o.area
    ? `<textarea name="${name}" rows="${o.rows || 3}" maxlength="${o.max || 1000}" dir="auto"></textarea>`
    : `<input name="${name}" type="${o.type || "text"}" maxlength="${o.max || 60}"${o.ph ? ` placeholder="${esc(o.ph)}"` : ""}${o.req ? " required" : ""}${o.auto ? ` autocomplete="${o.auto}"` : ""} dir="auto"${o.type === "number" ? ' min="1900" max="2012" inputmode="numeric"' : ""}>`}${o.help ? `<small>${esc(o.help)}</small>` : ""}</label>`;
  const pf = (k, label, o = {}) => `<label class="ff"><span>${esc(label)}</span><input data-k="${k}" maxlength="${o.max || 60}"${o.ph ? ` placeholder="${esc(o.ph)}"` : ""} dir="auto"></label>`;
  const life = `<label class="ff"><span>${esc(F.fLife)}</span><select data-k="life">${Object.entries(F.life).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>`;
  const sex = `<label class="ff"><span>${esc(F.fSex)}</span><select data-k="sex"><option value="M">${esc(F.sexM)}</option><option value="F">${esc(F.sexF)}</option></select></label>`;
  const body = (o = {}) => `<div class="fp-grid">${o.rel ? pf("relText", F.fRel) : ""}${o.sex ? sex : ""}${pf("first", F.fFirst)}${pf("last", F.fLast)}${pf("born", F.fBorn, { max: 40, ph: F.fBornPh })}${pf("place", F.fPlace, { max: 80 })}${life}${pf("died", F.fDied, { max: 40, ph: F.fDiedPh })}${o.spouse ? pf("spouse", F.fSpouse, { max: 90 }) : ""}${pf("note", F.fNote, { max: 400 })}</div>`;
  const card = (rel, title, o = {}) => `<fieldset class="fp" data-rel="${rel}"><legend>${esc(title)}</legend>${body(o)}</fieldset>`;
  const group = (m, f, o = {}) => `<div class="fgrp" data-rel-m="${m}" data-rel-f="${f}"${o.rel ? ' data-other="1"' : ""}><div class="fgrp-list"></div><button type="button" class="btn-more fadd">${esc(F.add)}</button></div>`;
  const sec = (title, inner, help, tree) => `<section class="fsec${tree ? " ftree" : ""}"><h2>${esc(title)}</h2>${help ? `<p class="fhelp">${esc(help)}</p>` : ""}${inner}</section>`;
  return `${head(L, lang, "famille", F.title, F.desc)}
<body data-page="famille" data-social="none">
${header(L, lang, "famille")}
<main id="content">
  <section class="hero hero-small">
    <div class="wrap">
      <p class="kicker">${esc(F.kicker)}</p>
      <h1><small class="fam-read">(${esc(F.read)})</small> ${esc(F.h1)}</h1>
      <p class="lead">${esc(F.brand)}</p>
      <p class="lead">${esc(F.lead)}</p>
      <p class="fam-cta"><a class="fam-cta-b" href="#famf">✍️ ${esc(F.cta)}</a></p>
      ${famShare(F, lang)}
    </div>
  </section>
  <div class="wrap narrow page fam">
    <h2>${esc(F.howH)}</h2>
    <ol class="fam-how">${F.how.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join("")}</ol>
    <div class="fam-info">
      <section><h3>🔎 ${esc(F.sameH)}</h3><p>${esc(F.sameP)}</p></section>
      <section><h3>🧬 ${esc(F.dnaH)}</h3><p>${esc(F.dnaP)}</p></section>
    </div>
    <nav class="fam-links" aria-label="${esc(F.linksH)}"><h3>${esc(F.linksH)}</h3><ul>${Object.entries(F.links).map(([k, v]) => `<li><a href="${dnaPage(k, lang)}" target="_blank" rel="noopener">${esc(v)} ↗</a></li>`).join("")}</ul></nav>
    <section class="fam-admin" id="admin-famille"><h2>👑 ${esc(F.adminH)}</h2><p>${esc(F.adminP)}</p><ul>${F.adminRole.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="small">${esc(F.adminNote)}</p></section>
    <aside class="fam-priv"><h2>🔒 ${esc(F.privH)}</h2><ul>${F.priv.map(p => `<li>${esc(p)}</li>`).join("")}</ul><p><a href="privacy.html#family">${esc(L.nav.privacy)} →</a></p></aside>
    <form id="famf" class="famf" novalidate data-api-path="/api/public/family-request">
      <fieldset class="fkind"><legend>${esc(F.kindL)}</legend>${Object.entries(F.kinds).map(([k, [h, p]]) => `<label class="fkind-o"><input type="radio" name="kind" value="${k}"${k === "tree" ? " checked" : ""}><span><b>${k === "tree" ? "🌳" : "👤"} ${esc(h)}</b><small>${esc(p)}</small></span></label>`).join("")}</fieldset>
      <div class="fadmin-top"><label class="fchk fadmin"><input type="checkbox" name="wantsAdmin"> <span><b>👑 ${esc(F.wantsAdmin)}</b><small>${esc(F.adminShort)}</small></span></label>
        <div class="fadmin-adv"><b>${esc(F.advH)}</b><ul>${F.adv.map(x => `<li>${esc(x)}</li>`).join("")}</ul><a href="#admin-famille">${esc(F.adminWhat)} →</a></div></div>
      ${sec(F.secMe, `<div class="fp-grid">${fld(F.first, "first", { req: 1, auto: "given-name" })}${fld(F.last, "last", { req: 1, auto: "family-name" })}${fld(F.email, "email", { req: 1, type: "email", max: 254, auto: "email", help: F.emailHelp, wide: 1 })}${fld(F.country, "country", { auto: "country-name" })}${fld(F.city, "city")}${fld(F.birth, "birth", { max: 40, ph: F.birthPh })}</div>`)}
      ${sec(F.secOrigin, `<div class="fp-grid">${fld(F.originPlace, "o_place", { max: 120, ph: F.originPlacePh })}${fld(F.originNames, "o_names", { max: 160, ph: F.originNamesPh })}${fld(F.wilaya, "o_wilaya")}${fld(F.laqab, "o_laqab", { max: 160, ph: F.laqabPh })}${fld(F.originOther, "o_other", { area: 1, max: 400, rows: 2, wide: 1 })}</div>`)}
      ${sec(F.secStory, `<label class="ff ff-wide"><span>${esc(F.story)}</span><textarea name="x_story" rows="6" maxlength="4000" dir="auto" placeholder="${esc(F.storyPh)}"></textarea></label>`)}
      ${sec(F.secParents, card("father", F.father) + card("mother", F.mother), "", 1)}
      ${sec(F.secSiblings, group("sibling", "sibling", { sex: 1 }), "", 1)}
      ${sec(F.secGrand, card("pgf", F.pgf) + card("pgm", F.pgm) + card("mgf", F.mgf) + card("mgm", F.mgm) + card("pggf", F.pggf) + card("mggf", F.mggf), "", 1)}
      ${sec(F.secUncP, group("uncle_p", "aunt_p"), "", 1)}
      ${sec(F.secUncM, group("uncle_m", "aunt_m"), "", 1)}
      ${sec(F.secFam, card("spouse", F.spouse) + group("child", "child"), "", 1)}
      ${sec(F.secOther, group("other", "other", { rel: 1 }), F.otherHelp, 1)}
      ${sec(F.secMore, `<fieldset class="fdocs"><legend>${esc(F.docsL)}</legend>${Object.entries(F.docs).map(([k, v]) => `<label><input type="checkbox" name="doc" value="${k}"> ${esc(v)}</label>`).join("")}</fieldset>
        ${fld(F.known, "x_known", { area: 1, wide: 1 })}${fld(F.contact, "x_contact", { area: 1, max: 400, rows: 2, wide: 1 })}${fld(F.goal, "x_goal", { area: 1, rows: 2, wide: 1 })}`, "", 1)}
      <section class="fsec fsend">
        <label class="fchk"><input type="checkbox" name="age16"> ${esc(F.age16)}${req}</label>
        <label class="fchk"><input type="checkbox" name="consent"> ${esc(F.consent)}${req}</label>
        <label class="fchk ftree"><input type="checkbox" name="consentLiving"> ${esc(F.consentLiving)}</label>
        <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="fhuman"><button type="button" class="btn-more fhuman-b" id="famf-human" aria-pressed="false"><span class="fhuman-box" aria-hidden="true"></span> <span class="fhuman-t">${esc(F.humanBtn)}</span></button><small>${esc(F.humanHelp)}</small></div>
        <div class="fsend-row"><button type="submit" class="btn-more calg-main" id="famf-send">${esc(F.send)}</button> <button type="button" class="btn-more" id="famf-clear">${esc(F.draftClear)}</button> <small class="muted" id="famf-draft" hidden>${esc(F.draftSaved)}</small></div>
        <p class="fmsg" id="famf-msg" role="status" aria-live="polite"></p>
      </section>
    </form>
    <template id="famf-row"><fieldset class="fp fp-row"><legend><button type="button" class="fdel" aria-label="${esc(F.remove)}" title="${esc(F.remove)}">×</button></legend>${body({ sex: 1, spouse: 1 })}</fieldset></template>
    <template id="famf-row-other"><fieldset class="fp fp-row"><legend><button type="button" class="fdel" aria-label="${esc(F.remove)}" title="${esc(F.remove)}">×</button></legend>${body({ sex: 1, rel: 1 })}</fieldset></template>
    <script type="application/json" id="famf-t">${JSON.stringify({ errors: F.errors, ok: F.ok, sending: F.sending, send: F.send, humanBtn: F.humanBtn, humanWork: F.humanWork, humanOk: F.humanOk, humanFail: F.humanFail, draftAsk: F.draftAsk, closedMsg: F.closedMsg }).replace(/</g, "\\u003c")}</script>
    <noscript><p class="widget-wait">${esc(L.cal.noscript)}</p></noscript>
  </div>
</main>
<script src="../assets/family-form.js?v=${A("family-form.js")}" defer></script>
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
<title>${NAME} · ${AR_NAME}</title>
<meta name="description" content="${esc(T.en.desc)}">
<link rel="canonical" href="${SITE}">
${LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${l}/">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:title" content="${NAME} · ${AR_NAME}">
<meta property="og:description" content="${esc(T.en.desc)}">
<meta property="og:image" content="${SITE}assets/share_en.png?v=${V}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg?v=${V}" type="image/svg+xml">
<link rel="stylesheet" href="assets/site.css?v=${A("site.css")}">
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
  <h1>${nameHtml} · <span lang="ar">${AR_NAME}</span></h1>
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
<title>404 — ${NAME}</title>
<link rel="icon" href="/tunsurnames/assets/favicon.svg?v=${V}" type="image/svg+xml">
<link rel="stylesheet" href="/tunsurnames/assets/site.css?v=${A("site.css")}">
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
${LANGS.flatMap(lang => ["", "wilayas.html", "diversite.html", "recit-noms.html", "calendrier.html", "convertisseur.html", "famille.html", "privacy.html"].map(p => `  <url><loc>${SITE}${lang}/${p}</loc><lastmod>${today}</lastmod>
${LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${l}/${p}"/>`).join("\n")}
  </url>`)).join("\n")}
</urlset>
`;

for (const lang of LANGS) {
  const dir = new URL(`${lang}/`, root);
  if (!existsSync(dir)) mkdirSync(dir);
  writeFileSync(new URL("index.html", dir), home(lang));
  writeFileSync(new URL("privacy.html", dir), privacy(lang));
  writeFileSync(new URL("wilayas.html", dir), wilayas(lang));
  writeFileSync(new URL("diversite.html", dir), diversite(lang));
  writeFileSync(new URL("recit-noms.html", dir), recit(lang));
  writeFileSync(new URL("calendrier.html", dir), calendrier(lang));
  writeFileSync(new URL("convertisseur.html", dir), convertisseur(lang));
  writeFileSync(new URL("famille.html", dir), famille(lang));
}
writeFileSync(new URL("index.html", root), chooser);
writeFileSync(new URL("404.html", root), notFound);
writeFileSync(new URL("sitemap.xml", root), sitemap);
console.log(`Pages écrites : ${LANGS.length * 7 + 2} (+ sitemap.xml)`);
