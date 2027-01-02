/* 1.26.0 (SmartDNA V0.9.97) « Calendrier tunisien » : the annual view of calendrier.html, computed in the browser with the
   calculations of assets/calendar.js (window.TSCal):
   - Gregorian date, Hijri date (Umm al-Qura, else arithmetic) and ajmi date (the Julian calendar, 13 days behind until 2100);
   - the public holidays (fixed dates) and the religious feasts, « estimated » until SmartDNA gives the date announced by the
     Mufti of the Republic (GET <api>/api/public/calendar?year=); Ramadan on a green background;
   - the periods of the traditional agricultural calendar (dates of tools/texts.mjs, with their sources);
   - a click on a day: its card, with the events in Tunisia published from SmartDNA (title, dates, place, link).
   The year and the day chosen go into the address (?an=2027&j=2027-03-09). Texts: #caly-t (tools/texts.mjs, key caly). */
(function () {
  "use strict";
  var box = document.getElementById("caly"), C = window.TSCal;
  if (!box || !C) return;
  var T = JSON.parse(document.getElementById("caly-t").textContent);
  var lang = document.documentElement.lang || "en";
  var LOC = { ar: "ar-TN", fr: "fr-FR", en: "en-GB" }[lang] || "en-GB";
  var MIN = 2022, MAX = 2099;
  var fmtLong = new Intl.DateTimeFormat(LOC, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  var fmtDM = new Intl.DateTimeFormat(LOC, { timeZone: "UTC", weekday: "short", day: "numeric", month: "long" });
  var fmtDMo = new Intl.DateTimeFormat(LOC, { timeZone: "UTC", day: "numeric", month: "long" });
  var fmtMonth = new Intl.DateTimeFormat(LOC, { timeZone: "UTC", month: "long" });
  var fmtWd = new Intl.DateTimeFormat(LOC, { timeZone: "UTC", weekday: "narrow" });
  var nf = new Intl.NumberFormat(LOC), nfY = new Intl.NumberFormat(LOC, { useGrouping: false });
  var monthName = function (m) { return fmtMonth.format(new Date(Date.UTC(2001, m - 1, 1, 12))); };
  var fill = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var isoOf = function (j) { var g = C.jdnToG(j); return g.y + "-" + pad(g.m) + "-" + pad(g.d); };
  var jOfIso = function (s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? C.gToJdn(+m[1], +m[2], +m[3]) : null; };
  function el(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "text") e.textContent = v; else if (k === "class") e.className = v; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) { var c = arguments[i]; if (c == null || c === false) continue; e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }
    return e;
  }
  function julian(j) {                           // the ajmi date: the Julian calendar
    var c = j + 32082, d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153);
    return { y: d - 4800 + Math.floor(m / 10), m: m + 3 - 12 * Math.floor(m / 10), d: e - Math.floor((153 * m + 2) / 5) + 1 };
  }
  var hText = function (h) { return h.d + " " + C.months[h.m - 1] + " " + h.y; };
  var ajText = function (a) { return fill(T.ajmiOf, { d: a.d, m: monthName(a.m) }); };

  // ---- state: year, day chosen, events
  var params = new URLSearchParams(location.search);
  var now = new Date(), todayJ = C.gToJdn(now.getFullYear(), now.getMonth() + 1, now.getDate());
  var year = Math.min(MAX, Math.max(MIN, parseInt(params.get("an"), 10) || now.getFullYear()));
  var sel = jOfIso(params.get("j"));
  if (sel != null && C.jdnToG(sel).y !== year) sel = null;
  var api = null, evState = {};                 // year → { st: "wait" | "ok" | "off", official, events }

  function keepAddress() {
    try {
      var u = new URL(location.href);
      u.searchParams.set("an", String(year));
      if (sel != null) u.searchParams.set("j", isoOf(sel)); else u.searchParams.delete("j");
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    } catch (x) { /* old browser */ }
    document.title = fill(T.title, { y: year });
  }

  // ---- the feasts, holidays and periods of a year: Map jdn → { ram, feasts[], hol[], per[], mark[] }
  function dayInfo(map, j) { var x = map.get(j); if (!x) { x = { ram: 0, feasts: [], hol: [], per: [], mark: [] }; map.set(j, x); } return x; }
  function build(y) {
    var map = new Map(), j0 = C.gToJdn(y, 1, 1), j1 = C.gToJdn(y, 12, 31), off = {};
    var ev = evState[y];
    if (ev && ev.official) ev.official.forEach(function (o) { off[o.key + o.hyear] = { j: jOfIso(o.day), days: o.days }; });
    var inYear = function (j) { return j >= j0 && j <= j1; };
    var feast = function (j, k, est, n) { if (inYear(j)) dayInfo(map, j).feasts.push({ k: k, est: est, n: n }); };
    var hy0 = C.jdnToH(j0 - 40).y, hy1 = C.jdnToH(j1).y;
    for (var hy = hy0; hy <= hy1; hy++) {
      var o = function (k) { return off[k + hy]; };
      var H = o("hijri") ? o("hijri").j : C.jdnOfHijri(hy, 1, 1), hEst = !o("hijri");
      feast(H, "hijri", hEst);
      feast(o("achoura") ? o("achoura").j : H + 9, "achoura", !o("achoura") && hEst);
      feast(o("mouled") ? o("mouled").j : C.jdnOfHijri(hy, 3, 12), "mouled", !o("mouled"));
      var R = o("ramadan") ? o("ramadan").j : C.jdnOfHijri(hy, 9, 1), rEst = !o("ramadan");
      var F = o("fitr") ? o("fitr").j : null;
      var L = o("ramadan") && o("ramadan").days ? o("ramadan").days : F != null ? F - R : C.jdnOfHijri(hy, 10, 1) - R;
      if (!(L >= 29 && L <= 30)) L = Math.min(30, Math.max(29, L || 30));
      if (F == null) F = R + L;
      for (var k = 0; k < L; k++) if (inYear(R + k)) dayInfo(map, R + k).ram = k + 1;
      feast(R, "ramadan", rEst); feast(R + 25, "laylat", rEst);
      var fEst = !o("fitr") && rEst, fDays = o("fitr") ? Math.min(3, o("fitr").days) : 2;
      feast(F, "fitr", fEst); if (fDays > 1) feast(F + 1, "fitr2", fEst); if (fDays > 2) feast(F + 2, "fitr3", fEst);
      var I = o("idha") ? o("idha").j : C.jdnOfHijri(hy, 12, 10), iEst = !o("idha"), iDays = o("idha") ? Math.min(3, o("idha").days) : 2;
      feast(I - 1, "arafat", iEst); feast(I, "idha", iEst); if (iDays > 1) feast(I + 1, "idha2", iEst);
    }
    T.holidaysDef.forEach(function (h) { dayInfo(map, C.gToJdn(y, h[1], h[2])).hol.push(h[0]); });
    T.periodsDef.forEach(function (p) {
      if (!p[2]) { dayInfo(map, C.gToJdn(y, p[1][0], p[1][1])).mark.push(p[0]); return; }
      [y - 1, y].forEach(function (yy) {
        var a = C.gToJdn(yy, p[1][0], p[1][1]), b = C.gToJdn(p[2][0] < p[1][0] ? yy + 1 : yy, p[2][0], p[2][1]);
        if (p[2][0] >= p[1][0] && yy !== y) return;
        for (var j = Math.max(a, j0); j <= Math.min(b, j1); j++) dayInfo(map, j).per.push(p[0]);
      });
    });
    return map;
  }
  var FEAST_KIND = { hijri: 1, mouled: 1, fitr: 1, fitr2: 1, fitr3: 1, idha: 1, idha2: 1 };   // public holidays among the feasts

  // ---- events of the year (SmartDNA)
  function loadEvents(y) {
    evState[y] = { st: "wait" };
    return (window.siteConfig || Promise.resolve({ api: "https://ydna.onrender.com" })).then(function (c) {
      api = c.api;
      return fetch(api + "/api/public/calendar?year=" + y, { headers: { Accept: "application/json" } });
    }).then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (d) { evState[y] = { st: "ok", official: d.official || [], events: d.events || [] }; })
      .catch(function () { evState[y] = { st: "off" }; })
      .then(function () { if (y === year) draw(); });
  }
  function eventsOf(j) {
    var e = evState[year];
    if (!e || e.st !== "ok") return [];
    var iso = isoOf(j);
    return e.events.filter(function (x) { return x.start && x.start <= iso && (x.end || x.start) >= iso; });
  }
  function usualOf(m) {
    var e = evState[year];
    if (!e || e.st !== "ok") return [];
    return e.events.filter(function (x) { return !x.start && x.from && (x.from <= x.to ? m >= x.from && m <= x.to : m >= x.from || m <= x.to); });
  }
  var titleOf = function (x) { return x.title[lang] || x.title.fr || x.title.ar || x.title.en || ""; };

  // ---- drawing
  var info = new Map();
  function labelsOf(x) {
    var out = [];
    if (!x) return out;
    x.hol.forEach(function (k) { out.push(T.holidays[k]); });
    x.feasts.forEach(function (f) { out.push(T.feasts[f.k] + (f.est ? " ≈" : "")); });
    if (x.ram && !x.feasts.some(function (f) { return f.k === "ramadan"; })) out.push(fill(T.feasts.ramadanDay, { n: nf.format(x.ram) }));
    x.mark.forEach(function (k) { out.push(T.periods[k][0]); });
    x.per.forEach(function (k) { out.push(T.periods[k][0]); });
    return out;
  }
  function monthBox(m) {
    var j0 = C.gToJdn(year, m, 1), days = C.gToJdn(m === 12 ? year + 1 : year, m === 12 ? 1 : m + 1, 1) - j0;
    var h0 = C.hijriOf(j0), h1 = C.hijriOf(j0 + days - 1);
    var hsub = h0.m === h1.m ? C.months[h0.m - 1] + " " + h0.y : C.months[h0.m - 1] + (h0.y !== h1.y ? " " + h0.y : "") + " – " + C.months[h1.m - 1] + " " + h1.y;
    var grid = el("div", { class: "caly-days" });
    var wd0 = (j0 % 7 + 7) % 7;                  // 0 = Monday (JDN mod 7 = 0 on a Monday)
    for (var w = 0; w < 7; w++) grid.appendChild(el("span", { class: "caly-wd", "aria-hidden": "true", text: fmtWd.format(new Date(Date.UTC(2001, 0, 1 + w, 12))) }));
    for (var b = 0; b < wd0; b++) grid.appendChild(el("span", { class: "caly-pad", "aria-hidden": "true" }));
    for (var d = 0; d < days; d++) {
      var j = j0 + d, x = info.get(j), h = C.hijriOf(j), evs = eventsOf(j);
      var cls = ["caly-d"];
      if (x && x.ram) cls.push("ram");
      if (x && x.feasts.length) cls.push("feast");
      if (x && (x.hol.length || x.feasts.some(function (f) { return FEAST_KIND[f.k]; }))) cls.push("hol");
      if (x && x.per.length) cls.push("per");
      if (x && x.mark.length) cls.push("mark");
      if (x && x.feasts.some(function (f) { return f.est; })) cls.push("est");
      if (evs.length) cls.push("ev");
      if (j === todayJ) cls.push("today");
      if (j === sel) cls.push("sel");
      var labs = labelsOf(x);
      if (evs.length) labs.push(nf.format(evs.length) + " · " + T.legend.ev);
      grid.appendChild(el("button", { type: "button", class: cls.join(" "), "data-j": String(j), "aria-pressed": j === sel ? "true" : "false",
        "aria-label": fmtLong.format(C.dateOf(j)) + " · " + hText(h) + (labs.length ? " · " + labs.join(" · ") : ""), title: labs.join("\n") || null },
        el("span", { class: "caly-n", text: nf.format(d + 1) }), el("span", { class: "caly-h" + (h.d === 1 ? " h1" : ""), text: nf.format(h.d) })));
    }
    return el("section", { class: "caly-m", "data-m": String(m) }, el("h3", {}, monthName(m), " ", el("small", { text: hsub })), grid);
  }
  function srcLinks(idx) {
    if (!idx || !idx.length) return null;
    var p = el("p", { class: "caly-src" }, (idx.length > 1 ? T.srcs : T.src) + " : ");
    idx.forEach(function (i, n) { if (n) p.appendChild(document.createTextNode(" · ")); p.appendChild(el("a", { href: T.sources[i][1], target: "_blank", rel: "noopener", text: T.sources[i][0] })); });
    return p;
  }
  // 1.27.0 the story of a public holiday or of a religious feast (texts STORIES of tools/texts.mjs), with links to Wikipedia
  function story(k) {
    var S = T.stories && T.stories[k];
    if (!S) return null;
    var links = el("p", { class: "caly-src" }, T.stories.readMore + " : ");
    S[1].forEach(function (t, i) {
      if (i) links.appendChild(document.createTextNode(" · "));
      links.appendChild(el("a", { href: "https://" + T.wiki + ".wikipedia.org/w/index.php?search=" + encodeURIComponent(t), target: "_blank", rel: "noopener", text: (T.wiki === "ar" ? "ويكيبيديا" : T.wiki === "en" ? "Wikipedia" : "Wikipédia") + " : " + t + " ↗" }));
    });
    return el("div", { class: "caly-story" }, el("h5", { text: "📖 " + T.stories.storyH }), el("p", { text: S[0] }), links);
  }
  function card(j) {
    var x = info.get(j), g = C.jdnToG(j), h = C.hijriOf(j), a = julian(j);
    var est = x && x.feasts.some(function (f) { return f.est; }), offc = x && x.feasts.length && !est;
    var items = el("ul", { class: "caly-items" });
    if (x) {
      x.hol.forEach(function (k) { var n = T.holNotes[k]; items.appendChild(el("li", { class: "i-hol" }, el("b", { text: "★ " + T.holidays[k] }), el("small", { text: " · " + T.kHoliday }), n ? el("span", { class: "caly-desc", text: n[0] }) : null, n ? srcLinks(n[1]) : null, story(k))); });
      x.feasts.forEach(function (f) {
        var base = f.k.replace(/\d$/, ""), n = T.feastNotes[base];
        items.appendChild(el("li", { class: "i-feast" }, el("b", { text: "☪ " + T.feasts[f.k] }), el("small", { text: " · " + (FEAST_KIND[f.k] ? T.kHoliday : T.kFeast + " (" + T.kNotOff + ")") }),
          el("span", { class: "caly-desc" + (f.est ? " caly-est" : ""), text: f.est ? "≈ " + T.est : "✓ " + T.off }), n && f.k === base ? el("span", { class: "caly-desc", text: n[0] }) : null, n && f.k === base ? srcLinks(n[1]) : null,
          story(base)));
      });
      if (x.ram && !x.feasts.some(function (f) { return f.k === "ramadan"; })) items.appendChild(el("li", { class: "i-ram" }, el("b", { text: fill(T.feasts.ramadanDay, { n: nf.format(x.ram) }) })));
      x.mark.concat(x.per).forEach(function (k) {
        var def = T.periodsDef.filter(function (p) { return p[0] === k; })[0], P = T.periods[k];
        var span = def[2] ? " (" + fmtDMo.format(C.dateOf(C.gToJdn(2001, def[1][0], def[1][1]))) + " → " + fmtDMo.format(C.dateOf(C.gToJdn(2001, def[2][0], def[2][1]))) + ")" : "";
        items.appendChild(el("li", { class: "i-per" }, el("b", { text: "❖ " + P[0] }), el("small", { text: span }), el("span", { class: "caly-desc", text: P[1] }), srcLinks(def[3])));
      });
    }
    // events of the day, and the usual ones of the month
    var e = evState[year], evBox = el("div", { class: "caly-evs" }, el("h4", { text: T.evH }));
    if (!e || e.st === "wait") evBox.appendChild(el("p", { class: "caly-note", text: T.evLoading }));
    else if (e.st === "off") evBox.appendChild(el("p", { class: "caly-note" }, T.evOff + " ", el("button", { type: "button", class: "btn-more caly-retry", onclick: function () { loadEvents(year); draw(); } , text: T.evRetry })));
    else {
      var evs = eventsOf(j), ul = el("ul", { class: "caly-evl" });
      var evLi = function (v) {
        var when = v.start ? (v.end && v.end !== v.start ? fmtDM.format(C.dateOf(jOfIso(v.start))) + " → " + fmtDM.format(C.dateOf(jOfIso(v.end))) : fmtDM.format(C.dateOf(jOfIso(v.start))))
          : monthName(v.from) + (v.to && v.to !== v.from ? " → " + monthName(v.to) : "");
        return el("li", {}, el("b", { dir: "auto", text: titleOf(v) }), el("small", { text: " · " + (T.kinds[v.kind] || T.kinds.other) + " · " + when + (v.place ? " · " : "") }),
          v.place ? el("bdi", { text: v.place }) : null,
          v.url ? el("a", { class: "caly-evlink", href: v.url, target: "_blank", rel: "noopener nofollow", text: T.evLink + " ↗" }) : null);
      };
      evs.forEach(function (v) { ul.appendChild(evLi(v)); });
      evBox.appendChild(evs.length ? ul : el("p", { class: "caly-note", text: T.noEv }));
      var us = usualOf(g.m);
      if (us.length) { var ul2 = el("ul", { class: "caly-evl" }); us.forEach(function (v) { ul2.appendChild(evLi(v)); }); evBox.appendChild(el("h4", { text: fill(T.usualH, { m: monthName(g.m) }) })); evBox.appendChild(ul2); }
    }
    var link = el("button", { type: "button", class: "btn-more caly-share", text: "🔗 " + T.share, onclick: function () {
      var u = location.href; if (navigator.share) navigator.share({ title: document.title, url: u }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { link.textContent = "✓ " + T.share; });
    } });
    return el("section", { class: "caly-card" + (offc ? " off" : ""), id: "caly-card", "aria-live": "polite", tabindex: "-1" },
      el("div", { class: "caly-chead" }, el("h3", { text: fmtLong.format(C.dateOf(j)) }),
        el("button", { type: "button", class: "caly-x", "aria-label": T.close, title: T.close, text: "×", onclick: function () { pick(null); } })),
      el("dl", { class: "caly-dates" }, el("dt", { text: T.gLabel }), el("dd", { text: nf.format(g.d) + "/" + nf.format(g.m) + "/" + nfY.format(g.y) }),
        el("dt", { text: T.hLabel }), el("dd", { text: hText(h) + (C.uq ? "" : " *") }),
        el("dt", { text: T.aLabel }), el("dd", { text: ajText(a) })),
      items.childNodes.length ? items : null, evBox, link);
  }
  function yearList() {
    var rows = [];
    info.forEach(function (x, j) {
      x.hol.forEach(function (k) { rows.push([j, "★ " + T.holidays[k], T.kHoliday, false]); });
      x.feasts.forEach(function (f) { rows.push([j, "☪ " + T.feasts[f.k], FEAST_KIND[f.k] ? T.kHoliday : T.kFeast + " (" + T.kNotOff + ")", f.est]); });
    });
    rows.sort(function (a, b) { return a[0] - b[0]; });
    var body = el("tbody", {});
    rows.forEach(function (r) {
      body.appendChild(el("tr", {}, el("td", {}, el("button", { type: "button", class: "caly-go", "data-j": String(r[0]), text: fmtDM.format(C.dateOf(r[0])) }), r[3] ? el("span", { class: "caly-estm", title: T.est, text: " ≈" }) : null),
        el("td", { text: r[1] }), el("td", { text: r[2] })));
    });
    return el("div", { class: "caly-list" }, el("h2", { text: fill(T.listH, { y: year }) }),
      el("table", { class: "caly-table" }, el("thead", {}, el("tr", {}, el("th", { text: T.colDate }), el("th", { text: T.colName }), el("th", { text: T.colKind }))), body),
      el("p", { class: "caly-note", text: "≈ " + T.est }));
  }
  var gridBox = el("div", { class: "caly-grid" }), listBox = document.getElementById("caly-list");
  var yearSel = el("select", { class: "caly-ysel", "aria-label": T.year });
  for (var yy = MIN; yy <= MAX; yy++) yearSel.appendChild(el("option", { value: String(yy), text: nfY.format(yy) }));
  yearSel.addEventListener("change", function () { setYear(+yearSel.value); });
  var prevB = el("button", { type: "button", class: "btn-more caly-nav", "aria-label": T.prev, title: T.prev, text: lang === "ar" ? "›" : "‹", onclick: function () { setYear(year - 1); } });
  var nextB = el("button", { type: "button", class: "btn-more caly-nav", "aria-label": T.next, title: T.next, text: lang === "ar" ? "‹" : "›", onclick: function () { setYear(year + 1); } });
  var todayB = el("button", { type: "button", class: "btn-more caly-nav", text: T.today, onclick: function () { year = C.jdnToG(todayJ).y; sel = todayJ; if (!evState[year]) loadEvents(year); draw(true); } });
  var L = T.legend;
  var legend = el("ul", { class: "caly-legend" },
    el("li", {}, el("i", { class: "sw ram" }), L.ramadan), el("li", {}, el("i", { class: "sw feast" }), "☪ " + L.feast), el("li", {}, el("i", { class: "sw hol" }), "★ " + L.holiday),
    el("li", {}, el("i", { class: "sw per" }), L.period), el("li", {}, el("i", { class: "sw mark" }), L.mark), el("li", {}, el("i", { class: "sw ev" }), L.ev), el("li", {}, L.est));
  box.replaceChildren(el("div", { class: "caly-bar" }, prevB, yearSel, nextB, todayB), legend, gridBox);

  function draw(focusCard) {
    info = build(year);
    yearSel.value = String(year);
    prevB.disabled = year <= MIN; nextB.disabled = year >= MAX;
    var months = [];
    for (var m = 1; m <= 12; m++) months.push(monthBox(m));
    gridBox.replaceChildren.apply(gridBox, months);
    if (sel != null) {
      var sm = C.jdnToG(sel).m, c = card(sel);
      months[sm - 1].after(c);
      if (focusCard) { c.scrollIntoView({ block: "nearest", behavior: "smooth" }); c.focus({ preventScroll: true }); }
    }
    if (listBox) listBox.replaceChildren(yearList());
    keepAddress();
    if (window.TSCalYear) window.TSCalYear.onYear.forEach(function (f) { f(year); });
  }
  function pick(j) { sel = j === sel ? null : j; draw(sel != null); }
  function setYear(y) { y = Math.min(MAX, Math.max(MIN, y)); if (y === year) return; year = y; sel = null; if (!evState[year]) loadEvents(year); draw(); }
  gridBox.addEventListener("click", function (e) { var b = e.target.closest(".caly-d"); if (b) pick(+b.dataset.j); });
  if (listBox) listBox.addEventListener("click", function (e) { var b = e.target.closest(".caly-go"); if (b) { sel = null; pick(+b.dataset.j); } });
  gridBox.addEventListener("keydown", function (e) {               // arrows move from day to day
    var b = e.target.closest(".caly-d"); if (!b) return;
    var step = { ArrowRight: lang === "ar" ? -1 : 1, ArrowLeft: lang === "ar" ? 1 : -1, ArrowDown: 7, ArrowUp: -7 }[e.key];
    if (!step) return;
    var t = gridBox.querySelector('.caly-d[data-j="' + (+b.dataset.j + step) + '"]');
    if (t) { e.preventDefault(); t.focus(); }
  });
  // 1.27.0 the calendar to download, give and share (assets/calendar-gift.js) draws the same year with the same data
  window.TSCalYear = { build: build, year: function () { return year; }, T: T, lang: lang, LOC: LOC, julian: julian, monthName: monthName,
    FEAST_KIND: FEAST_KIND, bar: box.querySelector(".caly-bar"), box: box, onYear: [] };
  loadEvents(year);
  draw(sel != null);
})();
