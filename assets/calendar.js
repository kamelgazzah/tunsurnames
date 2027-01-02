/* 1.21.0 Hijri <-> Gregorian converter (page calendrier.html). Everything is computed in the browser, nothing is sent.
   Two results for every date:
   - the Umm al-Qura calendar, through the browser (Intl, calendar "islamic-umalqura"), when the browser knows it;
   - the arithmetic (tabular, "civil") Hijri calendar, computed here.
   In Tunisia the first day of each month is announced by the Mufti after the sighting of the crescent: the real date can
   differ by one day. Texts: data-* attributes of #cal (tools/texts.mjs, key cal). */
(function () {
  "use strict";
  // 1.26.0 the converter has its own page (convertisseur.html); the annual calendar (calendrier.html, #caly) uses the same
  // calculations (window.TSCal) and gives the names of the Hijri months in data-months
  var box = document.getElementById("cal") || document.getElementById("caly");
  if (!box) return;
  var D = box.dataset, lang = document.documentElement.lang || "en";
  var LOC = { ar: "ar-TN", fr: "fr-FR", en: "en-GB" }[lang] || "en-GB";
  var MONTHS = JSON.parse(D.months);
  var $ = function (id) { return document.getElementById(id); };

  // ---- Julian day numbers (integer, at noon) ----
  function gToJdn(y, m, d) {
    var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function jdnToG(j) {
    var a = j + 32044, b = Math.floor((4 * a + 3) / 146097), c = a - Math.floor(146097 * b / 4);
    var d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153);
    return { y: 100 * b + d - 4800 + Math.floor(m / 10), m: m + 3 - 12 * Math.floor(m / 10), d: e - Math.floor((153 * m + 2) / 5) + 1 };
  }
  // tabular Hijri calendar (civil epoch: 1 Muharram 1 AH = 16 July 622, Julian; leap years 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29)
  var EPOCH = 1948440;
  function hToJdn(y, m, d) {
    return d + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + EPOCH - 1;
  }
  function jdnToH(j) {
    var y = Math.floor((30 * (j - EPOCH) + 10646) / 10631);
    var m = Math.min(12, Math.ceil((j - 29 - hToJdn(y, 1, 1) + 1) / 29.5) + 1);
    if (m < 1) m = 1;
    return { y: y, m: m, d: j - hToJdn(y, m, 1) + 1 };
  }
  function civilLen(y, m) { return (m === 12 ? hToJdn(y + 1, 1, 1) : hToJdn(y, m + 1, 1)) - hToJdn(y, m, 1); }

  // ---- Umm al-Qura through the browser ----
  var UQ = null;
  try {
    var f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { timeZone: "UTC", year: "numeric", month: "numeric", day: "numeric" });
    if (f.resolvedOptions().calendar === "islamic-umalqura" && f.formatToParts) UQ = f;
  } catch (e) { UQ = null; }
  function dateOf(j) { var g = jdnToG(j); return new Date(Date.UTC(g.y, g.m - 1, g.d, 12)); }
  // the browser has Umm al-Qura tables for 1300-1600 AH only (1882-2174): outside, it computes the tabular calendar silently
  var UQ_MIN = 1300, UQ_MAX = 1600;
  function jdnToUq(j) {
    if (!UQ) return null;
    var c = jdnToH(j);
    if (c.y < UQ_MIN || c.y > UQ_MAX) return null;
    var dt = dateOf(j);
    if (isNaN(dt)) return null;
    var p = {}; UQ.formatToParts(dt).forEach(function (x) { p[x.type] = x.value; });
    var y = parseInt(p.year || p.relatedYear, 10), m = parseInt(p.month, 10), d = parseInt(p.day, 10);
    return (y && m && d && y >= UQ_MIN && y <= UQ_MAX) ? { y: y, m: m, d: d } : null;
  }
  function uqToJdn(y, m, d) {       // the Umm al-Qura date near the tabular one (they differ by a day or two at most)
    var j0 = hToJdn(y, m, d);
    for (var k = 0; k <= 4; k++) {
      var c = [j0 - k, j0 + k];
      for (var i = 0; i < c.length; i++) {
        var h = jdnToUq(c[i]);
        if (h && h.y === y && h.m === m && h.d === d) return c[i];
      }
    }
    return null;
  }

  // 1.26.0 the annual view (assets/calendar-year.js) uses the same calculations
  window.TSCal = { gToJdn: gToJdn, jdnToG: jdnToG, jdnToH: jdnToH, hToJdn: hToJdn, jdnToUq: jdnToUq, uqToJdn: uqToJdn, dateOf: dateOf, months: MONTHS, uq: !!UQ,
    hijriOf: function (j) { return jdnToUq(j) || jdnToH(j); },
    jdnOfHijri: function (y, m, d) { var j = UQ && y >= UQ_MIN && y <= UQ_MAX ? uqToJdn(y, m, d) : null; return j != null ? j : hToJdn(y, m, d); } };

  if (box.id !== "cal") return;
  // ---- display ----
  var fmtG = new Intl.DateTimeFormat(LOC, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  function hText(h) { return h.d + " " + MONTHS[h.m - 1] + " " + h.y + " " + D.ah; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function row(k, v, strong) {
    var p = el("p", "cal-r" + (strong ? " cal-main" : ""));
    p.appendChild(el("span", "cal-k", k));
    p.appendChild(el("b", null, v));
    return p;
  }
  function show(out, nodes) { out.replaceChildren.apply(out, nodes.filter(Boolean)); out.hidden = false; }
  function fail(out, msg) { show(out, [el("p", "cal-bad", msg)]); }

  function fromGregorian() {
    var out = $("cal-out-g"), v = $("cal-g").value;
    var m = /^(\d{1,4})-(\d{2})-(\d{2})$/.exec(v || "");
    if (!m) return fail(out, D.bad);
    var y = +m[1], mo = +m[2], d = +m[3];
    if (y < 622 || y > 2500) return fail(out, D.range);
    var j = gToJdn(y, mo, d), civ = jdnToH(j), uq = jdnToUq(j);
    var nodes = [row(D.gLabel, fmtG.format(dateOf(j)))];
    if (uq) {
      nodes.push(row(D.uq, hText(uq), true));
      if (uq.y !== civ.y || uq.m !== civ.m || uq.d !== civ.d) nodes.push(row(D.civil, hText(civ)));
    } else nodes.push(row(D.civil, hText(civ), true));
    show(out, nodes);
  }
  function fromHijri() {
    var out = $("cal-out-h");
    var y = parseInt($("cal-hy").value, 10), mo = parseInt($("cal-hm").value, 10), d = parseInt($("cal-hd").value, 10);
    if (!y || !mo || !d || d < 1 || d > 30) return fail(out, D.bad);
    if (y < 1 || y > 1900) return fail(out, D.range);
    var nodes = [], main = true, ju = null;
    if (UQ && y >= UQ_MIN && y <= UQ_MAX) {
      ju = uqToJdn(y, mo, d);
      if (ju != null) { nodes.push(row(D.uq, fmtG.format(dateOf(ju)), true)); main = false; }
      else if (d === 30) nodes.push(el("p", "cal-note", D.short30));
    }
    if (d <= civilLen(y, mo)) {
      var jc = hToJdn(y, mo, d);
      if (main || ju !== jc) nodes.push(row(D.civil, fmtG.format(dateOf(jc)), main));
    } else if (!nodes.length || nodes[0].className !== "cal-note") nodes.push(el("p", "cal-note", D.short30));
    if (!nodes.length) return fail(out, D.bad);
    show(out, nodes);
  }

  // today
  var now = new Date(), jt = gToJdn(now.getFullYear(), now.getMonth() + 1, now.getDate());
  var ht = jdnToUq(jt) || jdnToH(jt);
  $("cal-today").textContent = fmtG.format(dateOf(jt)) + " · " + hText(ht);
  function setToday() {
    var iso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    $("cal-g").value = iso; fromGregorian();
    $("cal-hy").value = ht.y; $("cal-hm").value = ht.m; $("cal-hd").value = ht.d; fromHijri();
  }
  if (!UQ) $("cal-nouq").hidden = false;
  $("cal-form-g").addEventListener("submit", function (e) { e.preventDefault(); fromGregorian(); });
  $("cal-form-h").addEventListener("submit", function (e) { e.preventDefault(); fromHijri(); });
  $("cal-now").addEventListener("click", setToday);
  setToday();
})();
