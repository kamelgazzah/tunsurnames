/* 1.27.0 « Calendrier à offrir » (page calendrier.html): the year of the annual view (window.TSCalYear, assets/calendar-year.js)
   drawn as one SVG image — Ramadan on a green background, religious feasts, public holidays, ajmi periods, legend, list of the
   feasts — in 6 formats (A4 and A3 to print, square, story and banner for the social networks) and 3 themes, with an optional
   personal title and dedication (a gift). Downloaded as PDF (written here: one page holding the image in high definition),
   PNG or SVG, or shared (Web Share with the image file). Everything is made in the browser: nothing is sent. */
(function () {
  "use strict";
  var Y = window.TSCalYear, C = window.TSCal;
  if (!Y || !C || !Y.bar) return;
  var T = Y.T, G = T.gift, lang = Y.lang, rtl = lang === "ar";
  var nf = new Intl.NumberFormat(Y.LOC), nfY = new Intl.NumberFormat(Y.LOC, { useGrouping: false });
  var fmtDM = new Intl.DateTimeFormat(Y.LOC, { timeZone: "UTC", day: "numeric", month: "short" });
  var fmtWd = new Intl.DateTimeFormat(Y.LOC, { timeZone: "UTC", weekday: "narrow" });
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var fill = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); };

  var THEMES = {
    creme: { bg: "#fbf6ec", card: "#fffdf8", line: "#e7dcc6", ink: "#1f2a44", muted: "#857c6b", accent: "#b8892f", ram: "#d7f0dc", ramInk: "#1f2a44", feast: "#1e7a46", feastInk: "#ffffff", hol: "#cf0a1d", per: "#d99a00" },
    nuit: { bg: "#0f1b33", card: "#16274a", line: "#2a3f69", ink: "#f4ecd8", muted: "#9fb0cc", accent: "#e0b65a", ram: "#1f5a45", ramInk: "#f4ecd8", feast: "#2fae7a", feastInk: "#0f1b33", hol: "#ff6b78", per: "#e0b65a" },
    jasmin: { bg: "#ffffff", card: "#f5faf7", line: "#d6e8dd", ink: "#163a2b", muted: "#6b7f75", accent: "#1e7a46", ram: "#d4efdc", ramInk: "#163a2b", feast: "#1e7a46", feastInk: "#ffffff", hol: "#c8102e", per: "#d99a00" },
  };
  // formats: size (CSS px = 1/96 in for the print ones), grid of the months, margins, header and footer, the list of the
  // feasts (columns), the PDF page (pt), the scale of the PNG
  var FORMATS = {
    a4p: { W: 794, H: 1123, cols: 3, rows: 4, m: 38, head: 118, foot: 190, list: 3, pdf: [595.28, 841.89], px: 3 },
    a4l: { W: 1123, H: 794, cols: 4, rows: 3, m: 34, head: 96, foot: 136, list: 4, pdf: [841.89, 595.28], px: 3 },
    a3p: { W: 794, H: 1123, cols: 3, rows: 4, m: 38, head: 118, foot: 190, list: 3, pdf: [841.89, 1190.55], px: 4.25 },
    sq: { W: 1080, H: 1080, cols: 4, rows: 3, m: 44, head: 150, foot: 78, list: 0, px: 1 },
    story: { W: 1080, H: 1920, cols: 3, rows: 4, m: 56, head: 250, foot: 330, list: 2, px: 1 },
    banner: { W: 1200, H: 630, cols: 6, rows: 2, m: 26, head: 92, foot: 48, list: 0, px: 1 },
  };
  var SERIF = "Georgia, 'Times New Roman', serif", SANS = "'Segoe UI', Tahoma, Arial, sans-serif";
  var dirA = rtl ? ' direction="rtl"' : "";

  function star(cx, cy, r, color) {            // the eight-pointed star of the zellige (two squares), discreet
    var sq = function (a) {
      var p = [];
      for (var i = 0; i < 4; i++) { var t = a + i * Math.PI / 2; p.push(r1(cx + r * Math.cos(t)) + "," + r1(cy + r * Math.sin(t))); }
      return '<polygon points="' + p.join(" ") + '"/>';
    };
    return '<g fill="' + color + '" opacity=".9">' + sq(Math.PI / 4) + sq(0) + '</g><circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r * .32) + '" fill="#fff" opacity=".85"/>';
  }
  // the frames of the photo: a Tunisian arch (door of a medina), a medallion, a rounded rectangle, a polaroid
  var clipN = 0;
  function photoSvg(href, frame, x, y, w, h, K) {
    var id = "ph" + (++clipN), o = [], path;
    if (frame === "arch") path = "M" + r1(x) + " " + r1(y + h) + " L" + r1(x) + " " + r1(y + w / 2) + " A" + r1(w / 2) + " " + r1(w / 2) + " 0 0 1 " + r1(x + w) + " " + r1(y + w / 2) + " L" + r1(x + w) + " " + r1(y + h) + " Z";
    else if (frame === "circle") path = "M" + r1(x) + " " + r1(y + h / 2) + " a" + r1(w / 2) + " " + r1(h / 2) + " 0 1 0 " + r1(w) + " 0 a" + r1(w / 2) + " " + r1(h / 2) + " 0 1 0 " + r1(-w) + " 0 Z";
    if (frame === "polaroid") {
      var b = w * .06;
      o.push('<g transform="rotate(-2.5 ' + r1(x + w / 2) + " " + r1(y + h / 2) + ')"><rect x="' + r1(x + 2) + '" y="' + r1(y + 3) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="#000" opacity=".12" rx="2"/>');
      o.push('<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="#ffffff" stroke="' + K.line + '" rx="2"/>');
      o.push('<clipPath id="' + id + '"><rect x="' + r1(x + b) + '" y="' + r1(y + b) + '" width="' + r1(w - 2 * b) + '" height="' + r1(h - b * 3.2) + '"/></clipPath>');
      o.push('<image href="' + href + '" x="' + r1(x + b) + '" y="' + r1(y + b) + '" width="' + r1(w - 2 * b) + '" height="' + r1(h - b * 3.2) + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/></g>');
      return o.join("");
    }
    if (!path) path = "M" + r1(x + 10) + " " + r1(y) + " H" + r1(x + w - 10) + " Q" + r1(x + w) + " " + r1(y) + " " + r1(x + w) + " " + r1(y + 10) + " V" + r1(y + h - 10) + " Q" + r1(x + w) + " " + r1(y + h) + " " + r1(x + w - 10) + " " + r1(y + h) + " H" + r1(x + 10) + " Q" + r1(x) + " " + r1(y + h) + " " + r1(x) + " " + r1(y + h - 10) + " V" + r1(y + 10) + " Q" + r1(x) + " " + r1(y) + " " + r1(x + 10) + " " + r1(y) + " Z";
    o.push('<clipPath id="' + id + '"><path d="' + path + '"/></clipPath>');
    o.push('<image href="' + href + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>');
    o.push('<path d="' + path + '" fill="none" stroke="' + K.accent + '" stroke-width="3"/>');
    var e = 5;                                     // a second thin line outside
    var sx = (w + 2 * e) / w, sy = (h + 2 * e) / h;
    o.push('<path d="' + path + '" fill="none" stroke="' + K.accent + '" stroke-width="' + r1(1 / Math.max(sx, sy)) + '" opacity=".6" transform="translate(' + r1(x + w / 2) + " " + r1(y + h / 2) + ") scale(" + r1(sx * 100) / 100 + " " + r1(sy * 100) / 100 + ") translate(" + r1(-(x + w / 2)) + " " + r1(-(y + h / 2)) + ')"/>');
    return o.join("");
  }
  function feastRows(info) {
    var rows = [];
    info.forEach(function (x, j) {
      x.hol.forEach(function (k) { rows.push([j, "★", T.holidays[k], false]); });
      x.feasts.forEach(function (f) { if (f.k !== "laylat") rows.push([j, "☪", T.feasts[f.k], f.est]); });
    });
    return rows.sort(function (a, b) { return a[0] - b[0]; });
  }

  /** the SVG of the year: { year, fmt, theme, title, dedic } */
  function svgOf(o) {
    var F = FORMATS[o.fmt], K = THEMES[o.theme], W = F.W, H = F.H, m = F.m, y = o.year;
    var info = Y.build(y), out = [];
    var j0 = C.gToJdn(y, 1, 1), j1 = C.gToJdn(y, 12, 31), h0 = C.hijriOf(j0).y, h1 = C.hijriOf(j1).y;
    var big = F.W >= 1000 && F.px === 1;         // the social formats: larger letters
    out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" font-family="' + SANS + '">');
    out.push('<defs><pattern id="est" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="' + K.feast + '"/><rect width="3" height="8" fill="#ffffff" opacity=".22"/></pattern></defs>');
    out.push('<rect width="' + W + '" height="' + H + '" fill="' + K.bg + '"/>');
    // the frame: two thin lines and a star at the top
    var fi = m * .42;
    out.push('<rect x="' + r1(fi) + '" y="' + r1(fi) + '" width="' + r1(W - 2 * fi) + '" height="' + r1(H - 2 * fi) + '" fill="none" stroke="' + K.accent + '" stroke-width="1.4" rx="6"/>');
    out.push('<rect x="' + r1(fi + 5) + '" y="' + r1(fi + 5) + '" width="' + r1(W - 2 * fi - 10) + '" height="' + r1(H - 2 * fi - 10) + '" fill="none" stroke="' + K.accent + '" stroke-width=".6" opacity=".6" rx="4"/>');
    out.push('<rect x="' + r1(W / 2 - fi * 1.4) + '" y="' + r1(fi - fi * .9) + '" width="' + r1(fi * 2.8) + '" height="' + r1(fi * 1.8) + '" fill="' + K.bg + '"/>');
    out.push(star(W / 2, fi, fi * .75, K.accent));
    // the photo of the visitor (optional), in its frame: above the title (beside it in the banner)
    var off = 0, ts = F.head * .3, cx = W / 2;
    if (o.photo) {
      var banner = F === FORMATS.banner, ph = banner ? F.head * .9 : Math.min(H * .15, W * .26);
      var pw = { arch: ph * .74, circle: ph, rect: ph * 1.5, polaroid: ph * 1.18 }[o.frame] || ph;
      var px = banner ? (rtl ? W - m - pw : m) : (W - pw) / 2, py = banner ? m * .8 : m * .9;
      out.push(photoSvg(o.photo, o.frame, px, py, pw, ph, K));
      if (banner) cx = rtl ? (W - pw - m) / 2 : (W + pw + m) / 2; else off = ph + m * .35;
    }
    // header: title, years, dedication
    var title = o.title || fill(G.title, { y: nfY.format(y) });
    // a long line is made smaller so that it stays inside the frame (width of a letter ≈ k × size)
    var maxW = (F === FORMATS.banner && o.photo ? W - 2 * m - W * .3 : W - 2 * m) * .94;
    var fitFs = function (t, f, k) { return Math.min(f, maxW / Math.max(1, String(t).length * k)); };
    out.push('<text x="' + cx + '" y="' + r1(off + m + ts * .95) + '" text-anchor="middle" font-family="' + SERIF + '" font-size="' + r1(fitFs(title, ts, .56)) + '" font-weight="700" fill="' + K.ink + '"' + dirA + ">" + esc(title) + "</text>");
    var sub = (o.title ? fill(G.title, { y: nfY.format(y) }) + " · " : "") + fill(G.sub, { h0: nfY.format(h0), h1: nfY.format(h1) });
    out.push('<text x="' + cx + '" y="' + r1(off + m + ts * 1.75) + '" text-anchor="middle" font-size="' + r1(fitFs(sub, ts * .4, .56)) + '" fill="' + K.muted + '" letter-spacing=".5"' + dirA + ">" + esc(sub) + "</text>");
    if (o.dedic) out.push('<text x="' + cx + '" y="' + r1(off + m + ts * 2.45) + '" text-anchor="middle" font-family="' + SERIF + '" font-style="italic" font-size="' + r1(fitFs(o.dedic, ts * .42, .5)) + '" fill="' + K.accent + '"' + dirA + ">" + esc(o.dedic) + "</text>");
    // the months
    var gx = W * .014, gy = H * .012, top = off + m + F.head, bottom = H - m - F.foot;
    var mw = (W - 2 * m - (F.cols - 1) * gx) / F.cols, mh = (bottom - top - (F.rows - 1) * gy) / F.rows;
    for (var mo = 1; mo <= 12; mo++) {
      var c = (mo - 1) % F.cols, r = Math.floor((mo - 1) / F.cols);
      if (rtl) c = F.cols - 1 - c;
      out.push(monthSvg(mo, y, m + c * (mw + gx), top + r * (mh + gy), mw, mh, info, K));
    }
    // footer: legend, list of the feasts, address
    out.push(footSvg(Object.assign({}, F, { opts: { from: o.from, noBrand: o.noBrand } }), K, info, bottom + gy * 1.2));
    out.push("</svg>");
    return out.join("");
  }
  function monthSvg(mo, y, x, yy, w, h, info, K) {
    var o = [], tH = h * .15, wH = h * .085, cw = w / 7, ch = (h - tH - wH - h * .03) / 6;
    var j0 = C.gToJdn(y, mo, 1), days = C.gToJdn(mo === 12 ? y + 1 : y, mo === 12 ? 1 : mo + 1, 1) - j0;
    var ha = C.hijriOf(j0), hb = C.hijriOf(j0 + days - 1);
    var hsub = ha.m === hb.m ? C.months[ha.m - 1] : C.months[ha.m - 1] + " – " + C.months[hb.m - 1];
    o.push('<rect x="' + r1(x) + '" y="' + r1(yy) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + r1(Math.min(w, h) * .05) + '" fill="' + K.card + '" stroke="' + K.line + '" stroke-width="1"/>');
    var nameS = Math.min(tH * .5, w * .085), pad = w * .05;
    var ax = rtl ? x + w - pad : x + pad, anchor = "start"; // direction="rtl": "start" is the right edge
    var mn = Y.monthName(mo);
    mn = mn.charAt(0).toUpperCase() + mn.slice(1);
    o.push('<text x="' + r1(ax) + '" y="' + r1(yy + tH * .62) + '" text-anchor="' + anchor + '" font-family="' + SERIF + '" font-size="' + r1(nameS) + '" font-weight="700" fill="' + K.ink + '"' + dirA + ">" + esc(mn) + "</text>");
    o.push('<text x="' + r1(rtl ? x + pad : x + w - pad) + '" y="' + r1(yy + tH * .6) + '" text-anchor="end" font-size="' + r1(nameS * .48) + '" fill="' + K.muted + '"' + dirA + ">" + esc(hsub) + "</text>");
    var top = yy + tH + wH, fs = Math.min(cw, ch) * .4;
    for (var d = 0; d < 7; d++) {
      var c0 = rtl ? 6 - d : d;
      o.push('<text x="' + r1(x + (c0 + .5) * cw) + '" y="' + r1(yy + tH + wH * .72) + '" text-anchor="middle" font-size="' + r1(fs * .72) + '" fill="' + K.muted + '">' + esc(fmtWd.format(new Date(Date.UTC(2001, 0, 1 + d, 12)))) + "</text>");
    }
    var wd0 = (j0 % 7 + 7) % 7;
    for (var i = 0; i < days; i++) {
      var j = j0 + i, p = wd0 + i, row = Math.floor(p / 7), col = p % 7;
      if (rtl) col = 6 - col;
      var cx = x + col * cw, cy = top + row * ch, x0 = info.get(j), h = C.hijriOf(j);
      var inset = Math.min(cw, ch) * .07, bw = cw - 2 * inset, bh = ch - 2 * inset, rr = Math.min(bw, bh) * .2;
      var isFeast = x0 && x0.feasts.some(function (f) { return f.k !== "laylat"; }), est = isFeast && x0.feasts.some(function (f) { return f.est; });
      var isHol = x0 && (x0.hol.length || x0.feasts.some(function (f) { return Y.FEAST_KIND[f.k]; }));
      var ink = K.ink;
      if (x0 && x0.ram) o.push('<rect x="' + r1(cx + inset) + '" y="' + r1(cy + inset) + '" width="' + r1(bw) + '" height="' + r1(bh) + '" rx="' + r1(rr) + '" fill="' + K.ram + '"/>'), ink = K.ramInk;
      if (isFeast) o.push('<rect x="' + r1(cx + inset) + '" y="' + r1(cy + inset) + '" width="' + r1(bw) + '" height="' + r1(bh) + '" rx="' + r1(rr) + '" fill="' + (est ? "url(#est)" : K.feast) + '"/>'), ink = K.feastInk;
      if (isHol) o.push('<rect x="' + r1(cx + inset + 1) + '" y="' + r1(cy + inset + 1) + '" width="' + r1(bw - 2) + '" height="' + r1(bh - 2) + '" rx="' + r1(rr) + '" fill="none" stroke="' + K.hol + '" stroke-width="' + r1(Math.max(1.2, fs * .12)) + '"/>');
      if (isHol && !isFeast) ink = K.hol;
      if (x0 && x0.per.length) o.push('<rect x="' + r1(cx + inset * 1.5) + '" y="' + r1(cy + ch - inset - Math.max(1.5, fs * .14)) + '" width="' + r1(bw - inset) + '" height="' + r1(Math.max(1.5, fs * .14)) + '" rx="1" fill="' + K.per + '"/>');
      if (x0 && x0.mark.length) o.push('<circle cx="' + r1(cx + (rtl ? inset * 2.6 : cw - inset * 2.6)) + '" cy="' + r1(cy + inset * 2.6) + '" r="' + r1(Math.max(1.6, fs * .13)) + '" fill="' + K.per + '"/>');
      o.push('<text x="' + r1(cx + cw / 2) + '" y="' + r1(cy + ch * .52) + '" text-anchor="middle" font-size="' + r1(fs) + '" font-weight="700" fill="' + ink + '">' + esc(nf.format(i + 1)) + "</text>");
      o.push('<text x="' + r1(cx + cw / 2) + '" y="' + r1(cy + ch * .52 + fs * .78) + '" text-anchor="middle" font-size="' + r1(fs * .5) + '" fill="' + (ink === K.ink ? K.muted : ink) + '" opacity=".9"' + (h.d === 1 ? ' font-weight="700"' : "") + ">" + esc(nf.format(h.d)) + "</text>");
    }
    return o.join("");
  }
  function footSvg(F, K, info, y0) {
    var o = [], W = F.W, m = F.m, L = T.legend, fs = F.W === 1200 && F.H === 630 ? 11 : F.px === 1 ? 17 : 9.5;
    // legend: one line of swatches
    var items = [["ram", L.ramadan], ["feast", L.feast], ["est", L.est.replace(/^≈\s*/, "")], ["hol", L.holiday], ["per", L.period], ["mark", L.mark]];
    var widths = items.map(function (it) { return fs * 1.6 + it[1].length * fs * .5 + fs * 1.2; }), total = widths.reduce(function (a, b) { return a + b; }, 0);
    var sc = Math.min(1, (W - 2 * m) / total), x = rtl ? W - (W - total * sc) / 2 : (W - total * sc) / 2, s = fs * 1.1;
    o.push('<g transform="translate(0 ' + r1(y0) + ')">');
    items.forEach(function (it, i) {
      var w = widths[i] * sc, bx = rtl ? x - s : x, tx = rtl ? x - s - fs * .5 : x + s + fs * .5;
      var sw = it[0] === "ram" ? '<rect x="' + r1(bx) + '" y="0" width="' + r1(s) + '" height="' + r1(s) + '" rx="3" fill="' + K.ram + '"/>'
        : it[0] === "feast" ? '<rect x="' + r1(bx) + '" y="0" width="' + r1(s) + '" height="' + r1(s) + '" rx="3" fill="' + K.feast + '"/>'
        : it[0] === "est" ? '<rect x="' + r1(bx) + '" y="0" width="' + r1(s) + '" height="' + r1(s) + '" rx="3" fill="url(#est)"/>'
        : it[0] === "hol" ? '<rect x="' + r1(bx + 1) + '" y="1" width="' + r1(s - 2) + '" height="' + r1(s - 2) + '" rx="3" fill="none" stroke="' + K.hol + '" stroke-width="1.6"/>'
        : it[0] === "per" ? '<rect x="' + r1(bx) + '" y="' + r1(s - 3) + '" width="' + r1(s) + '" height="3" fill="' + K.per + '"/>'
        : '<circle cx="' + r1(bx + s / 2) + '" cy="' + r1(s / 2) + '" r="' + r1(s * .2) + '" fill="' + K.per + '"/>';
      o.push(sw + '<text x="' + r1(tx) + '" y="' + r1(s * .82) + '" text-anchor="start" font-size="' + r1(fs * sc) + '" fill="' + K.ink + '"' + dirA + ">" + esc(it[1]) + "</text>");
      x += rtl ? -w : w;
    });
    o.push("</g>");
    var yy = y0 + s * 2;
    // the list of the feasts and holidays, in columns
    if (F.list) {
      var rows = feastRows(info), cols = F.list, per = Math.ceil(rows.length / cols), colW = (W - 2 * m) / cols;
      var avail = F.H - m - yy - fs * 2.6, lh = Math.min(fs * 1.55, avail / Math.max(1, per));
      var lf = Math.min(fs, lh / 1.35);
      rows.forEach(function (rw, i) {
        var c = Math.floor(i / per), rr = i % per, cxx = rtl ? W - m - c * colW : m + c * colW;
        var label = fmtDM.format(C.dateOf(rw[0])) + (rw[3] ? " ≈" : "") + " · " + rw[2];
        o.push('<text x="' + r1(cxx) + '" y="' + r1(yy + lf + rr * lh) + '" text-anchor="start" font-size="' + r1(lf) + '" fill="' + K.ink + '"' + dirA + '><tspan fill="' + (rw[1] === "★" ? K.hol : K.feast) + '">' + rw[1] + "</tspan> " + esc(label) + "</text>");
      });
    }
    // the last line: the note on the estimated dates and the address of the site
    // 1.27.0 subscribers: offered in the name of a page, a person, an association; the mention of the site can be left out
    var note = G.note + (F.opts.noBrand ? "" : " · " + G.site);
    if (F.opts.from) o.push('<text x="' + W / 2 + '" y="' + r1(F.H - m * .62 - fs * 1.35) + '" text-anchor="middle" font-family="' + SERIF + '" font-size="' + r1(fs * 1.05) + '" font-weight="700" fill="' + K.accent + '"' + dirA + ">" + esc(fill(G.fromText, { n: F.opts.from })) + "</text>");
    o.push('<text x="' + W / 2 + '" y="' + r1(F.H - m * .62 - 2) + '" text-anchor="middle" font-size="' + r1(fs * .82) + '" fill="' + K.muted + '"' + dirA + ">" + esc(note) + "</text>");
    return o.join("");
  }

  // ---- files: SVG, PNG (canvas), JPEG for the PDF, the PDF itself
  function rasterBlob(svg, F, type, q) {
    return new Promise(function (ok, bad) {
      var img = new Image(), url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
      img.onload = function () {
        try {
          var cv = document.createElement("canvas");
          cv.width = Math.round(F.W * F.px); cv.height = Math.round(F.H * F.px);
          var g = cv.getContext("2d");
          g.drawImage(img, 0, 0, cv.width, cv.height);
          URL.revokeObjectURL(url);
          cv.toBlob(function (b) { if (b) ok({ blob: b, w: cv.width, h: cv.height }); else bad(new Error("canvas")); }, type, q);
        } catch (e) { bad(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); bad(new Error("image")); };
      img.src = url;
    });
  }
  /** a PDF of one page holding a JPEG image (written byte by byte: catalogue, pages, page, contents, image, info) */
  function pdfOf(jpeg, w, h, page, title) {
    var enc = new TextEncoder(), parts = [], offs = [], n = 0;
    var put = function (x) { var b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); n += b.length; };
    var obj = function (i, body) { offs[i] = n; put(i + " 0 obj\n"); body(); put("\nendobj\n"); };
    var pw = page[0], ph = page[1], ascii = function (s) { return String(s).replace(/[^\x20-\x7e]/g, "").replace(/[()\\]/g, ""); };
    put("%PDF-1.4\n"); put(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));       // header, then a binary comment
    var content = "q " + pw + " 0 0 " + ph + " 0 0 cm /Im0 Do Q";
    obj(1, function () { put("<< /Type /Catalog /Pages 2 0 R >>"); });
    obj(2, function () { put("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"); });
    obj(3, function () { put("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw + " " + ph + "] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>"); });
    obj(4, function () { put("<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream"); });
    obj(5, function () { put("<< /Type /XObject /Subtype /Image /Width " + w + " /Height " + h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpeg.length + " >>\nstream\n"); put(jpeg); put("\nendstream"); });
    obj(6, function () { put("<< /Title (" + ascii(title) + ") /Producer (SmartLink Tunisia) >>"); });
    var xref = n;
    put("xref\n0 7\n0000000000 65535 f \n");
    for (var i = 1; i <= 6; i++) put(String(offs[i]).padStart(10, "0") + " 00000 n \n");
    put("trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n" + xref + "\n%%EOF\n");
    return new Blob(parts, { type: "application/pdf" });
  }
  function save(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  // ---- the panel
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
  var KEEP = "tunsurnames-cal-gift";
  var st = { fmt: "a4p", theme: "creme", title: "", dedic: "", photo: "", frame: "arch", from: "", noBrand: false };
  try { var kept = JSON.parse(localStorage.getItem(KEEP) || "{}"); if (FORMATS[kept.fmt]) st.fmt = kept.fmt; if (THEMES[kept.theme]) st.theme = kept.theme; if (G.frames[kept.frame]) st.frame = kept.frame; } catch (x) { /* private mode */ }
  var keep = function () { try { localStorage.setItem(KEEP, JSON.stringify({ fmt: st.fmt, theme: st.theme, frame: st.frame })); } catch (x) { /* private mode */ } };
  var panel = el("section", { class: "calg", id: "cal-gift", hidden: true, "aria-label": G.h });
  var preview = el("div", { class: "calg-prev", role: "img", "aria-label": G.prev }), msg = el("p", { class: "calg-msg", "aria-live": "polite" });
  var opt = function (name, list, cur, on) {
    return el("div", { class: "calg-opts", role: "radiogroup", "aria-label": name }, el("span", { class: "calg-k", text: name }),
      el.apply(null, ["span", { class: "calg-btns" }].concat(Object.keys(list).map(function (k) {
        return el("button", { type: "button", class: "calg-o" + (k === cur ? " on" : ""), role: "radio", "aria-checked": k === cur ? "true" : "false", "data-k": k, text: list[k],
          onclick: function (e) { var b = e.currentTarget; b.parentNode.querySelectorAll(".calg-o").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b ? "true" : "false"); }); on(k); } });
      }))));
  };
  var titleIn = el("input", { type: "text", maxlength: "60", placeholder: G.titlePh, "aria-label": G.titleL, dir: "auto" });
  var dedicIn = el("input", { type: "text", maxlength: "90", placeholder: G.dedicPh, "aria-label": G.dedicL, dir: "auto" });
  var timer = null;
  var redraw = function () { clearTimeout(timer); timer = setTimeout(draw, 120); };
  titleIn.addEventListener("input", function () { st.title = titleIn.value.trim(); redraw(); });
  dedicIn.addEventListener("input", function () { st.dedic = dedicIn.value.trim(); redraw(); });
  // the photo: read on the device, made smaller (1600 px at most, JPEG: no data of the camera kept), never sent
  var fileIn = el("input", { type: "file", accept: "image/*", class: "calg-file", "aria-label": G.photoL });
  var photoDel = el("button", { type: "button", class: "btn-more", hidden: true, text: "✕ " + G.photoDel, onclick: function () { st.photo = ""; photoDel.hidden = true; frameBox.hidden = true; fileIn.value = ""; draw(); } });
  fileIn.addEventListener("change", function () {
    var f = fileIn.files && fileIn.files[0];
    if (!f) return;
    var url = URL.createObjectURL(f), img = new Image();
    img.onload = function () {
      var k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight)), cv = document.createElement("canvas");
      cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      st.photo = cv.toDataURL("image/jpeg", .88); photoDel.hidden = false; frameBox.hidden = false; draw();
    };
    img.onerror = function () { URL.revokeObjectURL(url); msg.textContent = G.photoBad; };
    img.src = url;
  });
  var frameBox = opt(G.frameL, G.frames, st.frame, function (k) { st.frame = k; keep(); draw(); });
  frameBox.hidden = true;
  // 1.27.0 reserved to the subscribers (a SmartLink Tunisia account signed in, told by assets/site.js): « offered by » and no mention
  // of the site; checked in the browser only (the file is made here)
  var fromIn = el("input", { type: "text", maxlength: "60", placeholder: G.fromPh, "aria-label": G.fromL, dir: "auto" });
  var brandIn = el("input", { type: "checkbox" });
  var lockB = el("button", { type: "button", class: "btn-more calg-lock", text: "🔒 " + G.subsBtn, onclick: function () { var b = document.getElementById("ts-login") || document.getElementById("ts-account"); if (b) b.click(); } });
  var subsBox = el("fieldset", { class: "calg-subs" }, el("legend", { text: "⭐ " + G.subsH }),
    el("label", { class: "calg-in" }, el("span", { class: "calg-k", text: G.fromL }), fromIn),
    el("label", { class: "calg-check" }, brandIn, " " + G.noBrand), lockB);
  function subs() {
    var on = !!window.tsSignedIn;
    fromIn.disabled = !on; brandIn.disabled = !on; lockB.hidden = on; subsBox.classList.toggle("off", !on);
    if (!on && (st.from || st.noBrand)) { st.from = ""; st.noBrand = false; fromIn.value = ""; brandIn.checked = false; draw(); }
  }
  fromIn.addEventListener("input", function () { st.from = fromIn.value.trim(); redraw(); });
  brandIn.addEventListener("change", function () { st.noBrand = brandIn.checked; draw(); });
  window.addEventListener("ts-account", subs);
  var isPrint = function () { return !!FORMATS[st.fmt].pdf; };
  var pdfB = el("button", { type: "button", class: "btn-more calg-main", text: "⬇ PDF", onclick: function () { run("pdf"); } });
  var pngB = el("button", { type: "button", class: "btn-more", text: "⬇ PNG", onclick: function () { run("png"); } });
  var svgB = el("button", { type: "button", class: "btn-more", text: "⬇ SVG", onclick: function () { run("svg"); } });
  var shareB = el("button", { type: "button", class: "btn-more", text: "📤 " + G.share, onclick: function () { run("share"); } });
  panel.append(
    el("div", { class: "calg-head" }, el("h3", { text: "🎁 " + G.h }), el("button", { type: "button", class: "caly-x", "aria-label": G.close, title: G.close, text: "×", onclick: function () { toggle(false); } })),
    el("p", { class: "calg-lead", text: G.lead }),
    el("div", { class: "calg-grid" },
      el("div", { class: "calg-side" },
        opt(G.fmtL, G.fmts, st.fmt, function (k) { st.fmt = k; keep(); draw(); }),
        opt(G.themeL, G.themes, st.theme, function (k) { st.theme = k; keep(); draw(); }),
        el("label", { class: "calg-in" }, el("span", { class: "calg-k", text: G.titleL }), titleIn),
        el("label", { class: "calg-in" }, el("span", { class: "calg-k", text: G.dedicL }), dedicIn),
        el("div", { class: "calg-in" }, el("span", { class: "calg-k", text: G.photoL }), el("span", { class: "calg-photo" }, fileIn, photoDel), el("small", { class: "calg-note", text: G.photoNote })),
        frameBox,
        subsBox,
        el("div", { class: "calg-acts" }, pdfB, pngB, svgB, shareB), msg,
        el("p", { class: "calg-note", text: "🔒 " + G.privacy + " " + G.langNote })),
      preview));
  Y.box.insertBefore(panel, Y.bar.nextSibling);
  var openB = el("button", { type: "button", class: "btn-more caly-nav calg-open", "aria-controls": "cal-gift", "aria-expanded": "false", text: "🎁 " + G.btn, onclick: function () { toggle(panel.hidden); } });
  Y.bar.appendChild(openB);
  function toggle(on) { panel.hidden = !on; openB.setAttribute("aria-expanded", on ? "true" : "false"); if (on) { draw(); panel.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }
  function opts() { return { year: Y.year(), fmt: st.fmt, theme: st.theme, title: st.title, dedic: st.dedic, photo: st.photo, frame: st.frame, from: window.tsSignedIn ? st.from : "", noBrand: !!(window.tsSignedIn && st.noBrand) }; }
  function draw() {
    if (panel.hidden) return;
    preview.innerHTML = svgOf(opts());
    var sv = preview.firstChild; sv.removeAttribute("width"); sv.removeAttribute("height"); sv.setAttribute("preserveAspectRatio", "xMidYMid meet");
    preview.style.aspectRatio = FORMATS[st.fmt].W + " / " + FORMATS[st.fmt].H; preview.style.setProperty("--ar", String(FORMATS[st.fmt].W / FORMATS[st.fmt].H));
    pdfB.hidden = !isPrint();
  }
  Y.onYear.push(function () { draw(); });
  subs();
  function fileName(ext) { return "calendrier-tunisien-" + Y.year() + "-" + st.fmt + "-" + st.theme + "." + ext; }
  var busy = false;
  function run(kind) {
    if (busy) return;
    busy = true; msg.textContent = G.making;
    var o = opts(), F = FORMATS[o.fmt], svg = svgOf(o), title = o.title || fill(G.title, { y: o.year });
    var done = function (t) { busy = false; msg.textContent = t || G.done; };
    var fail = function () { busy = false; msg.textContent = G.fail; };
    if (kind === "svg") { save(new Blob([svg], { type: "image/svg+xml" }), fileName("svg")); return done(); }
    if (kind === "pdf") {
      return rasterBlob(svg, F, "image/jpeg", .93).then(function (r) { return r.blob.arrayBuffer().then(function (a) { save(pdfOf(new Uint8Array(a), r.w, r.h, F.pdf, title), fileName("pdf")); done(); }); }).catch(fail);
    }
    rasterBlob(svg, F, "image/png").then(function (r) {
      if (kind === "png") { save(r.blob, fileName("png")); return done(); }
      var file = new File([r.blob], fileName("png"), { type: "image/png" }), url = location.href;
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], title: title, text: G.shareText + " " + url }).then(function () { done(); }, function () { done(" "); });
      }
      save(r.blob, fileName("png"));
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { done(G.noShare); }, function () { done(G.noShareNoCopy); });
    }).catch(fail);
  }
  window.TSCalGift = { svgOf: svgOf, FORMATS: FORMATS, THEMES: THEMES };    // for the tests
})();
