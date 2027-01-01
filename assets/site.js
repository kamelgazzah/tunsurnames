/* TunSurnames — address of SmartDNA (site-config.json; the site opened locally uses the local SmartDNA), key of the page for
   the comments and reactions (assets/social.js), and the search shown in a frame of SmartDNA (/p/noms). */
(function () {
  "use strict";
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var base = document.querySelector('link[rel="stylesheet"][href*="assets/site.css"]').getAttribute("href").replace(/assets\/site\.css.*$/, "");
  window.siteConfig = window.siteConfig || fetch(base + "site-config.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
    .then(function (c) {
      var api = LOCAL ? (c.localApi || "http://localhost:3001") : (c.api || "https://ydna.onrender.com");
      return Object.assign({}, c, { api: String(api).replace(/\/+$/, "") });
    });
  // comments and reactions: pages « ts-<page> », the same for the three languages (SmartDNA → Site public → Commentaires)
  window.sitePageKey = function () { return "ts-" + (document.body.dataset.page || "index") + "_" + lang + ".html"; };

  var KEEP = "tunsurnames-noms";
  // 1.4 the name in the address (?nom=Trabelsi): given to the search, which shows its result; the result shown is written
  // back into the address (shared links, the page opened again). Letters, spaces, apostrophe, dot and hyphen only.
  var NAME_RE = null;
  try { NAME_RE = new RegExp("^[\\p{Script=Arabic}\\p{Script=Latin}\\p{M}\\s'’.\\-]{2,80}$", "u"); } catch (x) { NAME_RE = null; }
  function nameOk(n) { return !!(NAME_RE && typeof n === "string" && NAME_RE.test(n)); }
  function nomOfAddress() {
    var n = "";
    try { n = (new URLSearchParams(location.search).get("nom") || "").trim().replace(/\s+/g, " "); } catch (x) { n = ""; }
    return nameOk(n) ? n : "";
  }
  function setNom(n) {
    try {
      var u = new URL(location.href);
      if (n) u.searchParams.set("nom", n); else u.searchParams.delete("nom");
      if (u.href !== location.href) history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    } catch (x) { /* old browser: the address stays as it is */ }
  }
  function frame() {
    var box = document.getElementById("nw-box");
    if (!box) return;
    var d = box.dataset, wait = document.getElementById("nw-wait");
    window.siteConfig.then(function (c) {
      var nom = nomOfAddress(), rq = reqOfAddress();
      // 1.10 the page « Diversity » opens the frame on its tab; each page keeps its own request
      var mode = d.mode === "div" ? "div" : "", key = KEEP + (mode ? "-" + mode : "");
      var url = c.api + "/p/noms?lang=" + encodeURIComponent(d.lang || "en") + (nom ? "&q=" + encodeURIComponent(nom) : "") + (mode ? "&mode=" + mode : "") + (rq && !nom ? "&r=" + rq : ""), origin = new URL(c.api).origin, loaded = false;
      var f = document.createElement("iframe");
      f.title = d.title || "Search";
      f.src = url;
      f.setAttribute("allow", "web-share; clipboard-write");   // 1.13 the report of a name shared from the phone (SmartDNA V0.9.72)
      f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      f.addEventListener("load", function () { loaded = true; if (wait) wait.hidden = true; });
      // the server sleeps when nobody uses it: after 20 s, a link to open the search in a new window
      setTimeout(function () {
        if (loaded || !wait) return;
        var wt = wait.querySelector(".ww-t") || wait; wt.textContent = d.slow + " ";   // 1.18 the star kept
        var a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = d.open;
        wt.appendChild(a);
      }, 20000);
      // the page of the search tells its height: the frame grows with it. It also gives the result shown (shares only),
      // kept in this tab for 30 minutes and given back to the frame of the page in another language: the same result is
      // drawn again without a new search
      addEventListener("message", function (e) {
        if (e.origin !== origin || e.source !== f.contentWindow || !e.data) return;
        var t = e.data.type;
        if (t === "smartdna-noms-height") {
          var h = Number(e.data.h);
          if (h > 100 && h < 20000) f.style.height = (h + 4) + "px";
        } else if (t === "smartdna-noms-state") {
          try {
            if (!e.data.state) sessionStorage.removeItem(key);
            else { var j = JSON.stringify({ at: Date.now(), state: e.data.state, nom: nameOk(e.data.nom) ? e.data.nom : "" }); if (j.length < 300000) sessionStorage.setItem(key, j); }
          } catch (x) { /* storage refused: nothing kept */ }
          if (e.data.state && nameOk(e.data.nom)) setNom(e.data.nom); else setNom("");   // 1.10 a statistic or a reset: no name in the address
        } else if (t === "smartdna-noms-query") {
          showQuery(e.data.q, e.data.place);                                   // 1.12 the title of the page follows the request
        } else if (t === "smartdna-noms-ready") {
          var kept = null;
          try { kept = JSON.parse(sessionStorage.getItem(key) || "null"); } catch (x) { kept = null; }
          // the result kept is given back unless the address asks for another name
          if (kept && kept.state && Date.now() - kept.at < 30 * 60 * 1000 && (!nom || kept.nom === nom) && !(rq && !nom)) f.contentWindow.postMessage({ type: "smartdna-noms-restore", state: kept.state }, origin);
        }
      });
      box.appendChild(f);
      frameWin = f; frameOrigin = origin;
    });
  }
  // 1.12 the requests as links (.qbar): a click runs the request in the frame (the address takes ?r=); the title, the lead
  // and the title of the tab follow the request open; each ⓘ opens its explanation in a window or in the page (choice kept)
  var REQ_RE = /^[a-zA-Z]{3,12}$/, frameWin = null, frameOrigin = null, QD = null, H0 = null;
  function qdata() {
    if (QD) return QD;
    try { QD = JSON.parse((document.getElementById("qb-data") || {}).textContent || "{}"); } catch (x) { QD = {}; }
    return QD;
  }
  function reqOfAddress() {
    var r = "";
    try { r = new URLSearchParams(location.search).get("r") || ""; } catch (x) { r = ""; }
    return REQ_RE.test(r) && qdata()[r] ? r : "";
  }
  function setReq(r) {
    try {
      var u = new URL(location.href);
      if (r) u.searchParams.set("r", r); else u.searchParams.delete("r");
      if (u.href !== location.href) history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    } catch (x) { /* old browser */ }
  }
  function showQuery(q, place) {
    var h = document.getElementById("pg-h1"), l = document.getElementById("pg-lead");
    if (!h || !l) return;
    if (!H0) H0 = { h: h.textContent, l: l.textContent, t: document.title };
    var d = typeof q === "string" && REQ_RE.test(q) ? qdata()[q] : null;
    var p = typeof place === "string" && place.length < 160 ? place : "";
    if (!d) { h.textContent = H0.h; l.textContent = H0.l; document.title = H0.t; }
    else {
      h.textContent = p && d.titleP ? d.titleP.replace("{p}", p) : d.title;
      l.textContent = d.lead;
      document.title = h.textContent + " · TunSurnames";
    }
    document.querySelectorAll(".qbar a[data-q]").forEach(function (a) {
      if (d && a.getAttribute("data-q") === q) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    setReq(d && q !== "name" && q !== "place" ? q : "");
  }
  var IMODE = "tunsurnames.infoMode";
  function infoMode() { try { return localStorage.getItem(IMODE) === "inline" ? "inline" : "popup"; } catch (x) { return "popup"; } }
  function showInfo(btn) {
    var bar = btn.closest(".qbar"), old = document.getElementById("qb-infobox");
    if (old) { if (old.close && old.open) old.close(); old.remove(); }
    var pop = infoMode() === "popup", d = document.createElement(pop ? "dialog" : "section");
    d.id = "qb-infobox"; d.className = "qb-infobox" + (pop ? "" : " qb-inline");
    var top = document.createElement("div"); top.className = "qb-infobar";
    var sw = document.createElement("button"); sw.type = "button"; sw.className = "qb-mode"; sw.textContent = pop ? bar.dataset.inline : bar.dataset.popup;
    var x = document.createElement("button"); x.type = "button"; x.className = "qb-x"; x.textContent = "✕"; x.setAttribute("aria-label", bar.dataset.close); x.title = bar.dataset.close;
    var h = document.createElement("h3"); h.textContent = btn.dataset.label;
    var p = document.createElement("p"); p.textContent = btn.dataset.info;
    top.appendChild(sw); top.appendChild(x); d.appendChild(top); d.appendChild(h); d.appendChild(p);
    function done() { if (pop && d.open) d.close(); d.remove(); btn.focus(); }
    x.addEventListener("click", done);
    sw.addEventListener("click", function () { try { localStorage.setItem(IMODE, pop ? "inline" : "popup"); } catch (e) { /* private mode */ } done(); showInfo(btn); });
    if (pop) {
      d.addEventListener("click", function (e) { if (e.target === d) done(); });
      d.addEventListener("cancel", function (e) { e.preventDefault(); done(); });
      document.body.appendChild(d);
      try { d.showModal(); } catch (e) { d.setAttribute("open", ""); }
    } else bar.after(d);
    x.focus();
  }
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var i = t.closest(".qbar .qb-info");
    if (i) { showInfo(i); return; }
    var a = t.closest(".qbar a[data-q]");
    if (!a || !frameWin || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    try { frameWin.contentWindow.postMessage({ type: "smartdna-noms-run", q: a.getAttribute("data-q") }, frameOrigin); } catch (x) { location.href = a.href; return; }
    var box = document.getElementById("nw-box");
    if (box && box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", frame); else frame();
  // 1.10 a change of language keeps the request of the page: the address of the link takes the parameters of this page
  // (?nom=, ?w=), read at the click (they change with the searches)
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest(".langs a[hreflang]") : null;
    if (!a || !location.search) return;
    try { var u = new URL(a.href, location.href); u.search = location.search; a.href = u.href; } catch (x) { /* old browser */ }
  }, true);
})();

/* 1.7 the map of the wilayas (page wilayas.html): a frame of SmartDNA /p/wilaya; the wilaya shown is written in the address
   (?w=TN-xx), given back to the frame when the page is opened again or shared */
(function () {
  "use strict";
  var CODE_RE = /^TN-[1-8][1-4]$/, LIEU_RE = /^[wdip]:[A-Za-z0-9:-]{2,60}$/, DEL_RE = /^TN\d{4}(,TN\d{4}){0,5}$/, PAL_RE = /^[1-5]$/;
  function setW(w, lieu, del, pal) {
    try {
      var u = new URL(location.href);
      if (w) u.searchParams.set("w", w); else u.searchParams.delete("w");
      if (lieu) u.searchParams.set("lieu", lieu); else u.searchParams.delete("lieu");   // 1.14 the place searched (town, village, imada)
      if (del) u.searchParams.set("d", del); else u.searchParams.delete("d");           // 1.15 the delegations whose imadas are shown (6 at most)
      if (pal) u.searchParams.set("c", pal); else u.searchParams.delete("c");           // 1.15 the colours chosen
      if (u.href !== location.href) history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    } catch (x) { /* old browser */ }
  }
  function frame() {
    var box = document.getElementById("wl-box");
    if (!box || !window.siteConfig) return;
    var d = box.dataset, wait = document.getElementById("wl-wait"), w = "", lieu = "", del = "", pal = "";
    try { var q = new URLSearchParams(location.search); w = q.get("w") || ""; lieu = q.get("lieu") || ""; del = q.get("d") || ""; pal = q.get("c") || ""; } catch (x) { w = ""; }
    if (!CODE_RE.test(w)) w = "";
    if (!LIEU_RE.test(lieu)) lieu = "";
    if (!DEL_RE.test(del)) del = "";
    if (!PAL_RE.test(pal)) pal = "";
    window.siteConfig.then(function (c) {
      var url = c.api + "/p/wilaya?lang=" + encodeURIComponent(d.lang || "en") + (w ? "&w=" + encodeURIComponent(w) : "") + (lieu ? "&lieu=" + encodeURIComponent(lieu) : "") + (del ? "&d=" + del : "") + (pal ? "&c=" + pal : ""), origin = new URL(c.api).origin, loaded = false;
      var f = document.createElement("iframe");
      f.title = d.title || "Map";
      f.src = url;
      f.style.height = "640px";
      f.setAttribute("allow", "web-share; clipboard-write");
      f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      f.addEventListener("load", function () { loaded = true; if (wait) wait.hidden = true; });
      setTimeout(function () {
        if (loaded || !wait) return;
        var wt = wait.querySelector(".ww-t") || wait; wt.textContent = d.slow + " ";   // 1.18 the star kept
        var a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = d.open;
        wt.appendChild(a);
      }, 20000);
      addEventListener("message", function (e) {
        if (e.origin !== origin || e.source !== f.contentWindow || !e.data) return;
        if (e.data.type === "smartdna-wilaya-height") {
          var h = Number(e.data.h);
          if (h > 100 && h < 20000) f.style.height = (h + 4) + "px";
        } else if (e.data.type === "smartdna-wilaya") {
          setW(CODE_RE.test(e.data.w || "") ? e.data.w : "", LIEU_RE.test(e.data.lieu || "") ? e.data.lieu : "", DEL_RE.test(e.data.d || "") ? e.data.d : "", PAL_RE.test(e.data.c || "") ? e.data.c : "");
        }
      });
      box.appendChild(f);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", frame); else frame();
})();

/* 1.8 the account (SmartDNA V0.9.60): the button « Sign up » of the header opens a window with the page of the account of
   SmartDNA (/p/compte, loaded at once, hidden, to know the state: signed in or not, credits left over 24 hours). A frame of the
   search or of the wilayas whose quota is reached puts the button forward; its own button « Sign up » opens the window. */
(function () {
  "use strict";
  function account() {
    var btn = document.getElementById("ts-account"), login = document.getElementById("ts-login");
    if (!btn || !window.siteConfig || typeof HTMLDialogElement !== "function") return;
    var d = btn.dataset, lang = (document.documentElement.lang || "en").slice(0, 2), tx = btn.querySelector(".acct-tx");
    window.siteConfig.then(function (c) {
      var origin = new URL(c.api).origin;
      var dlg = document.createElement("dialog"), head = document.createElement("div"), h = document.createElement("b"), x = document.createElement("button");
      dlg.className = "acct-dlg"; dlg.setAttribute("aria-label", d.title);
      head.className = "acct-head"; h.textContent = d.title;
      x.type = "button"; x.className = "acct-x"; x.textContent = "×"; x.title = d.close; x.setAttribute("aria-label", d.close);
      x.addEventListener("click", function () { dlg.close(); });
      head.appendChild(h); head.appendChild(x);
      var f = document.createElement("iframe");
      f.title = d.frame; f.src = c.api + "/p/compte?lang=" + encodeURIComponent(lang);
      f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      dlg.appendChild(head); dlg.appendChild(f); document.body.appendChild(dlg);
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });     // a click outside the window
      function open(view) {
        btn.classList.remove("acct-hot");
        if (!dlg.open) dlg.showModal();
        try {
          f.contentWindow.postMessage({ type: "smartdna-account-refresh" }, origin);
          f.contentWindow.postMessage({ type: "smartdna-account-view", view: view === "login" ? "login" : "signup" }, origin);   // 1.8.1
        } catch (e) { /* not loaded yet */ }
      }
      btn.addEventListener("click", function () { open(btn.classList.contains("acct-in") ? "" : "signup"); });
      if (login) login.addEventListener("click", function () { open("login"); });
      function show(s) {
        if (s && s.signedIn) {
          // 1.9 credits over 24 hours as numbers: 🔎 names left/limit · 📊 statistics left/limit (SmartDNA V0.9.62)
          var q = function (x) { return x && !x.unlimited && x.limit != null ? x : null; }, qn = q(s.names), qs = q(s.stats);
          var nm = document.createElement("span"); nm.className = "acct-nm"; nm.textContent = (s.pseudo || d.title) + " · ";
          tx.textContent = ""; tx.appendChild(nm);
          var parts = [];
          if (qn) parts.push("🔎 " + qn.left + "/" + qn.limit);
          if (qs) parts.push("📊 " + qs.left + "/" + qs.limit);
          tx.appendChild(document.createTextNode(parts.length ? parts.join(" · ") : "∞"));
          btn.title = [qn ? d.left.replace("{n}", qn.left) : "", qs ? d.stats.replace("{n}", qs.left) : ""].filter(Boolean).join(" · ") || d.title;
          btn.classList.add("acct-in"); if (login) login.hidden = true;
        } else { tx.textContent = d.signup; btn.title = btn.getAttribute("data-hint") || btn.title; btn.classList.remove("acct-in"); if (login) login.hidden = false; }
      }
      btn.setAttribute("data-hint", btn.title);
      addEventListener("message", function (e) {
        if (e.origin !== origin || !e.data) return;
        var t = e.data.type;
        if (t === "smartdna-account" && e.source === f.contentWindow) show(e.data.state);
        else if (t === "smartdna-account-height" && e.source === f.contentWindow) { var n = Number(e.data.h); if (n > 100 && n < 3000) f.style.height = (n + 4) + "px"; }
        else if (t === "smartdna-open-account") open("signup");
        else if (t === "smartdna-quota") {
          btn.classList.remove("acct-hot"); void btn.offsetWidth; btn.classList.add("acct-hot");
          try { btn.focus({ preventScroll: true }); } catch (x2) { btn.focus(); }
          try { f.contentWindow.postMessage({ type: "smartdna-account-refresh" }, origin); } catch (x3) { /* not loaded yet */ }
        }
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", account); else account();
})();

/* 1.2 « Did you know? »: six stories at a time (all in the page without JavaScript); « More stories » shows the next ones */
(function () {
  "use strict";
  function stories() {
    var list = document.getElementById("stories-list"), btn = document.getElementById("stories-more");
    if (!list || !btn) return;
    var cards = Array.prototype.slice.call(list.children), n = 6, start = Math.floor(Math.random() * cards.length);
    if (cards.length <= n) return;
    function show() { cards.forEach(function (c, i) { c.hidden = ((i - start + cards.length) % cards.length) >= n; }); }
    btn.hidden = false;
    btn.addEventListener("click", function () { start = (start + n) % cards.length; show(); list.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", stories); else stories();
})();

/* 1.4 a copy of the text signed with the source and the address of the page (the figures of the search cannot be selected) */
(function () {
  "use strict";
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var SIGN = {
    fr: "Source : TunSurnames · ألقاب تونس — © Kamel El Gazzah, tous droits réservés —",
    en: "Source: TunSurnames · ألقاب تونس — © Kamel El Gazzah, all rights reserved —",
    ar: "المصدر: ألقاب تونس · TunSurnames — © كمال القزّاح، جميع الحقوق محفوظة —"
  }[lang] || "Source: TunSurnames —";
  document.addEventListener("copy", function (e) {
    if (e.target && e.target.closest && e.target.closest("input, textarea")) return;
    var sel = String(window.getSelection ? getSelection() : "");
    if (sel.replace(/\s+/g, "").length < 2 || !e.clipboardData) return;
    e.clipboardData.setData("text/plain", sel + "\n\n" + SIGN + " " + location.href.split("#")[0]);
    e.preventDefault();
  });
})();

/* 1.5 the friezes: each one gets a motif of the zellige drawn at random (all different on a page), a new arrangement at
   every visit; without JavaScript, the eight-pointed star of assets/site.css */
(function () {
  "use strict";
  function friezes() {
    var list = document.querySelectorAll(".frieze");
    if (!list.length) return;
    var m = ["m1", "m2", "m3", "m4", "m5", "m6"];
    for (var i = m.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = m[i]; m[i] = m[j]; m[j] = t; }
    for (var k = 0; k < list.length; k++) {
      list[k].classList.add("fz-" + m[k % m.length]);
      list[k].style.backgroundPositionX = Math.floor(Math.random() * 48) + "px";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", friezes); else friezes();
})();
