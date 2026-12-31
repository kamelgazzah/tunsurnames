/* TunSurnames 1.6 — scenes of the zellige heritage drawn in the hero, in place of the door of Sidi Bou Said: a corner of a patio
   seen in isometric perspective (two walls, a floor of bejmat, often a low front wall: three or four walls; a niche, a bench,
   a fountain, a window, a date palm or an olive tree; jasmine climbing a wall, a bitter orange tree in a pot), the zellige
   projected on each face with its own light. A scene, a motif and a palette are drawn at random at every visit (never the
   scene of the last visit); the door stays one of the scenes and is what a page shows without JavaScript.
   Everything is drawn here, by hand: no image is taken from elsewhere. */
(function () {
  "use strict";
  var C = 0.8660254, S = 0.5, W = 100, D = 100, H = 84, HD = 34, T = 5;
  var PAL = [
    { bg: "#f4efe4", a: "#1d5a9e", b: "#c0603a", c: "#5f7a2e", g: "#c99a3e", wood: "#1f5fa6" },
    { bg: "#f3ead2", a: "#2f7d4f", b: "#d4a020", c: "#1d5a9e", g: "#b8862b", wood: "#2f7d4f" },
    { bg: "#fbf6ea", a: "#1a9e8f", b: "#c0603a", c: "#14213d", g: "#c99a3e", wood: "#1a7f8f" }
  ];
  var MOTIFS = ["star", "rosette", "diamond", "cross"];
  var SCENES = ["niche", "bench", "fountain", "window", "palm", "olive", "door", "minaret", "eljem"];   // 1.11 minaret, El Jem
  var rnd = Math.random;   // replaced by a seeded one for the previews (draw(…, seed))
  function f(n) { return Math.round(n * 10) / 10; }
  function P(x, y, z) { return [f((x - y) * C), f((x + y) * S - z)]; }
  function poly(pts, fill, extra) { return "<path d='M" + pts.map(function (p) { return p.join(" "); }).join("L") + "Z' fill='" + fill + "'" + (extra || "") + "/>"; }
  function face(x, y, z, a, b, c, d, body) { var o = P(x, y, z); return "<g transform='matrix(" + [a, b, c, d, o[0], o[1]].join(" ") + ")'>" + body + "</g>"; }
  // the three planes: a wall along x (normal +y), a wall along y (normal +x), a horizontal face; local units = scene units,
  // local y going down (− z) on the walls
  function wallX(x, y, z, body) { return face(x, y, z, C, S, 0, 1, body); }
  function wallY(x, y, z, body) { return face(x, y, z, -C, S, 0, 1, body); }
  function flat(x, y, z, body) { return face(x, y, z, C, S, -C, S, body); }
  function rect(x, y, w, h, fill, extra) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' fill='" + fill + "'" + (extra || "") + "/>"; }
  function star8(cx, cy, R, r) {
    var p = [];
    for (var k = 0; k < 16; k++) { var t = (k * 22.5 - 90) * Math.PI / 180, q = k % 2 ? r : R; p.push(f(cx + q * Math.cos(t)) + " " + f(cy + q * Math.sin(t))); }
    return "M" + p.join("L") + "Z";
  }
  // one square tile of 16 units, in four motifs of the Tunisian zellige and ceramics
  function tile(m, p) {
    var s = 16;
    if (m === "star") return rect(0, 0, s, s, p.bg) + "<path d='" + star8(8, 8, 7.2, 4.6) + "' fill='" + p.a + "'/><circle cx='8' cy='8' r='2' fill='" + p.bg + "'/>"
      + "<path d='M0 -2.6L2.6 0L0 2.6L-2.6 0ZM16 -2.6L18.6 0L16 2.6L13.4 0ZM0 13.4L2.6 16L0 18.6L-2.6 16ZM16 13.4L18.6 16L16 18.6L13.4 16Z' fill='" + p.b + "'/>";
    if (m === "rosette") return rect(0, 0, s, s, p.bg) + "<g fill='" + p.b + "'><ellipse cx='8' cy='4.4' rx='1.9' ry='3.3'/><ellipse cx='8' cy='11.6' rx='1.9' ry='3.3'/><ellipse cx='4.4' cy='8' rx='3.3' ry='1.9'/><ellipse cx='11.6' cy='8' rx='3.3' ry='1.9'/></g>"
      + "<circle cx='8' cy='8' r='1.6' fill='" + p.g + "'/><g fill='" + p.c + "'><circle r='3'/><circle cx='16' r='3'/><circle cy='16' r='3'/><circle cx='16' cy='16' r='3'/></g>"
      + rect(.4, .4, 15.2, 15.2, "none", " stroke='" + p.a + "' stroke-width='.5' opacity='.5'");
    if (m === "diamond") return rect(0, 0, s, s, p.a) + "<path d='M8 1.2L14.8 8L8 14.8L1.2 8Z' fill='" + p.bg + "'/><path d='M8 4.4L11.6 8L8 11.6L4.4 8Z' fill='" + p.b + "'/><circle cx='8' cy='8' r='1.1' fill='" + p.g + "'/>";
    return rect(0, 0, s, s, p.bg) + "<path d='M0 0L16 16M16 0L0 16' stroke='" + p.a + "' stroke-width='2.6'/><path d='M8 4.2L11.8 8L8 11.8L4.2 8Z' fill='" + p.b + "'/>"
      + "<path d='M8 0v2.6M8 13.4V16M0 8h2.6M13.4 8H16' stroke='" + p.c + "' stroke-width='1.6'/>";
  }
  function defs(m, p) {
    return "<defs><pattern id='sc-z' width='16' height='16' patternUnits='userSpaceOnUse'>" + tile(m, p) + "</pattern>"
      + "<pattern id='sc-f' width='10' height='10' patternUnits='userSpaceOnUse'>" + rect(0, 0, 10, 10, "#c9774f") + rect(0, 0, 10, 4.6, "#b9653f")
      + rect(0, 5, 4.6, 5, "#d38a62") + "<path d='M0 0H10M0 5H10M5 0V5M0 5V10' stroke='#efe3cf' stroke-width='.7'/></pattern>"
      + "<linearGradient id='sc-ao' x1='0' x2='1'><stop offset='0' stop-color='#14213d' stop-opacity='.28'/><stop offset='1' stop-color='#14213d' stop-opacity='0'/></linearGradient>"
      + "<linearGradient id='sc-n' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0f2c55'/><stop offset='1' stop-color='#2a5f9c'/></linearGradient>"
      + "<linearGradient id='sc-w' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#7fd0d6'/><stop offset='1' stop-color='#1a8f9e'/></linearGradient>"
      + "<radialGradient id='sc-sh'><stop offset='0' stop-color='#14213d' stop-opacity='.3'/><stop offset='1' stop-color='#14213d' stop-opacity='0'/></radialGradient></defs>";
  }
  // a wall: zellige dado, a band, lime white above; its shade (light from the front right) and the shadow of the corner
  function wallBody(len, p, shade) {
    return rect(0, -H, len, H - HD, "#fbf9f4") + rect(0, -HD, len, HD, "url(#sc-z)") + rect(0, -HD - 3.2, len, 3.2, p.a)
      + rect(0, -HD - 3.2, len, .7, p.g) + rect(0, -HD - .7, len, .7, p.g) + rect(0, -H, len, H, "#14213d", " opacity='" + shade + "'")
      + rect(0, -H, 22, H, "url(#sc-ao)");
  }
  function room(p) {
    return poly([P(W, 0, 0), P(W, D, 0), P(W, D, -6), P(W, 0, -6)], "#9c5a3c") + poly([P(0, D, 0), P(W, D, 0), P(W, D, -6), P(0, D, -6)], "#b86a46")
      + flat(0, 0, 0, rect(0, 0, W, D, "url(#sc-f)") + rect(0, 0, W, D, "url(#sc-ao)", " opacity='.6'") + "<g transform='matrix(0 1 1 0 0 0)'>" + rect(0, 0, D, W, "url(#sc-ao)", " opacity='.6'") + "</g>")
      + wallY(0, 0, 0, wallBody(D, p, .17)) + wallX(0, 0, 0, wallBody(W, p, .03))
      + poly([P(-T, -T, H), P(W, -T, H), P(W, 0, H), P(0, 0, H), P(0, D, H), P(-T, D, H)], "#ffffff", " stroke='#e4dccd' stroke-width='.4'")
      + poly([P(W, -T, H), P(W, 0, H), P(W, 0, -6), P(W, -T, -6)], "#e9e1d2") + poly([P(-T, D, H), P(0, D, H), P(0, D, -6), P(-T, D, -6)], "#d9cfbd");
  }
  // a box of masonry (bench, basin): zellige on its two visible sides, its top given
  function box(x0, y0, x1, y1, z1, p, top) {
    var sh = "<ellipse cx='0' cy='0' rx='1' ry='1' fill='url(#sc-sh)' transform='translate(" + P((x0 + x1) / 2 + 4, (y0 + y1) / 2 + 4, 0).join(" ") + ") scale(" + f((x1 - x0 + y1 - y0) * .55) + " " + f((x1 - x0 + y1 - y0) * .3) + ")'/>";
    return sh + wallY(x1, y0, 0, rect(0, -z1, y1 - y0, z1, "url(#sc-z)") + rect(0, -z1, y1 - y0, 2.4, p.a) + rect(0, -z1, y1 - y0, z1, "#14213d", " opacity='.17'"))
      + wallX(x0, y1, 0, rect(0, -z1, x1 - x0, z1, "url(#sc-z)") + rect(0, -z1, x1 - x0, 2.4, p.a) + rect(0, -z1, x1 - x0, z1, "#14213d", " opacity='.03'"))
      + flat(x0, y0, z1, top);
  }
  function pot(x, y, p, big) {
    var o = P(x, y, 0), k = big ? 1.25 : 1, X = o[0], Y = o[1];
    var leaves = [[-7, -22], [6, -24], [0, -30], [-11, -28], [10, -31], [-3, -37], [5, -18]].map(function (q, i) {
      return "<ellipse cx='" + f(X + q[0] * k) + "' cy='" + f(Y + q[1] * k) + "' rx='" + f(5.4 * k) + "' ry='" + f(3 * k) + "' transform='rotate(" + (i * 47 % 180 - 60) + " " + f(X + q[0] * k) + " " + f(Y + q[1] * k) + ")' fill='" + (i % 2 ? "#4f7a32" : "#6a9a3e") + "'/>";
    }).join("");
    return "<ellipse cx='" + X + "' cy='" + f(Y + 1) + "' rx='" + f(10 * k) + "' ry='" + f(4.5 * k) + "' fill='url(#sc-sh)'/>"
      + "<path d='M" + f(X - 7 * k) + " " + f(Y - 14 * k) + "L" + f(X - 5 * k) + " " + Y + "H" + f(X + 5 * k) + "L" + f(X + 7 * k) + " " + f(Y - 14 * k) + "Z' fill='#c0603a'/>"
      + "<path d='M" + f(X) + " " + f(Y - 14 * k) + "L" + f(X + 7 * k) + " " + f(Y - 14 * k) + "L" + f(X + 5 * k) + " " + Y + "H" + X + "Z' fill='#14213d' opacity='.12'/>"
      + "<rect x='" + f(X - 8 * k) + "' y='" + f(Y - 16 * k) + "' width='" + f(16 * k) + "' height='" + f(3 * k) + "' rx='1' fill='#d9784a'/>" + leaves;
  }
  // a bougainvillea falling over the top of the wall along x: a stem, its leaves and clusters of magenta bracts
  // a bitter orange tree (narenj) in a pot of terracotta: a round crown, its oranges
  function orange(x, y, p) {
    var o = P(x, y, 0), X = o[0], Y = o[1], out = "<ellipse cx='" + X + "' cy='" + f(Y + 1) + "' rx='12' ry='5' fill='url(#sc-sh)'/>"
      + "<path d='M" + f(X - 7) + " " + f(Y - 13) + "L" + f(X - 5) + " " + Y + "H" + f(X + 5) + "L" + f(X + 7) + " " + f(Y - 13) + "Z' fill='#c0603a'/>"
      + "<rect x='" + f(X - 8) + "' y='" + f(Y - 15) + "' width='16' height='3' rx='1' fill='#d9784a'/>"
      + "<path d='M" + X + " " + f(Y - 15) + "v-12' stroke='#6b4f2e' stroke-width='2'/>";
    [[0, -38, 13], [-8, -32, 9], [8, -31, 9], [0, -46, 8]].forEach(function (c, i) { out += "<circle cx='" + f(X + c[0]) + "' cy='" + f(Y + c[1]) + "' r='" + c[2] + "' fill='" + (i % 2 ? "#2f6b2a" : "#3e7f34") + "'/>"; });
    [[-6, -40], [5, -36], [-2, -30], [9, -44], [-10, -33], [2, -47]].forEach(function (c) { out += "<circle cx='" + f(X + c[0]) + "' cy='" + f(Y + c[1]) + "' r='2.2' fill='#f08a1c'/>"; });
    return out;
  }
  function plantAt(x, y, p, big) { return rnd() < 0.5 ? pot(x, y, p, big) : orange(x, y, p); }
  // jasmine (yasmine), the flower of Tunisia: a climber on a wall, its dark leaves and its small white stars
  function jasmine(len, top, u0, u1) {
    var out = "", i, rs = [];
    for (i = 0; i < 3; i++) {
      var u = u0 + (u1 - u0) * (i + .5) / 3, d = "M" + f(u) + " 0";
      for (var z = 8; z <= top; z += 8) d += "Q" + f(u + (z / 8 % 2 ? 5 : -5)) + " " + f(-z + 4) + " " + f(u + (rnd() * 4 - 2)) + " " + f(-z);
      out += "<path d='" + d + "' stroke='#5b4a2e' stroke-width='.9' fill='none'/>";
      for (var k = 0; k < top / 4; k++) rs.push([u + (rnd() * 14 - 7), -(4 + rnd() * (top - 4))]);
    }
    rs.forEach(function (q, j) { out += "<ellipse cx='" + f(q[0]) + "' cy='" + f(q[1]) + "' rx='2.6' ry='1.3' transform='rotate(" + (j * 53 % 180) + " " + f(q[0]) + " " + f(q[1]) + ")' fill='" + (j % 3 ? "#2f5d27" : "#3f7a31") + "'/>"; });
    rs.forEach(function (q, j) {
      if (j % 2) return;
      var x = q[0] + 1.5, y = q[1] - 1, st = "";
      for (var a = 0; a < 5; a++) { var t = (a * 72 - 90) * Math.PI / 180; st += "<circle cx='" + f(x + 1.5 * Math.cos(t)) + "' cy='" + f(y + 1.5 * Math.sin(t)) + "' r='1.1'/>"; }
      out += "<g fill='#ffffff' stroke='#e6dccb' stroke-width='.2'>" + st + "</g><circle cx='" + f(x) + "' cy='" + f(y) + "' r='.6' fill='#e8c34a'/>";
    });
    return out;
  }
  // the date palm (nakhla): a ringed trunk, curved fronds and clusters of dates
  function palm(x, y, p) {
    var b = P(x, y, 0), t = P(x, y, 112), X = b[0], Y = b[1], out = "<ellipse cx='" + X + "' cy='" + f(Y + 1) + "' rx='16' ry='6' fill='url(#sc-sh)'/>";
    out += "<path d='M" + f(X - 3.4) + " " + Y + "Q" + f(X - 6) + " " + f((Y + t[1]) / 2) + " " + f(t[0] - 1.6) + " " + t[1] + "H" + f(t[0] + 1.6) + "Q" + f(X) + " " + f((Y + t[1]) / 2) + " " + f(X + 3.4) + " " + Y + "Z' fill='#8a6a44'/>";
    for (var r = Y - 6; r > t[1] + 4; r -= 5) out += "<path d='M" + f(X - 3.6 - (Y - r) * .02) + " " + f(r) + "q3.6 2 7.2 0' stroke='#6b4f2e' stroke-width='.9' fill='none'/>";
    var cx = t[0], cy = t[1], fr = "";
    for (var k = 0; k < 11; k++) {
      var a = (k / 11) * Math.PI * 2 + .3, L = 30 + (k % 3) * 6, ex = cx + Math.cos(a) * L, ey = cy + Math.sin(a) * L * .45 + 12 + (Math.sin(a) < 0 ? -6 : 6);
      var mx = cx + Math.cos(a) * L * .55, my = cy + Math.sin(a) * L * .25 - 10;
      fr += "<path d='M" + f(cx) + " " + f(cy) + "Q" + f(mx) + " " + f(my) + " " + f(ex) + " " + f(ey) + "' stroke='" + (k % 2 ? "#3d6e2c" : "#4f8a36") + "' stroke-width='3.4' fill='none' stroke-linecap='round'/>"
        + "<path d='M" + f(cx) + " " + f(cy) + "Q" + f(mx) + " " + f(my) + " " + f(ex) + " " + f(ey) + "' stroke='#9cc36b' stroke-width='.6' fill='none' opacity='.8'/>";
    }
    out += fr;
    [[-5, 6], [5, 7], [0, 9]].forEach(function (d) { for (var i = 0; i < 5; i++) out += "<circle cx='" + f(cx + d[0] + (i % 3 - 1) * 1.8) + "' cy='" + f(cy + d[1] + Math.floor(i / 3) * 2) + "' r='1.5' fill='" + (i % 2 ? "#d9822b" : "#b5561f") + "'/>"; });
    return out;
  }
  // the olive tree (zitouna): a twisted trunk and a silvery crown with its olives
  function olive(x, y, p) {
    var b = P(x, y, 0), X = b[0], Y = b[1], out = "<ellipse cx='" + X + "' cy='" + f(Y + 2) + "' rx='24' ry='9' fill='url(#sc-sh)'/>";
    out += "<path d='M" + f(X - 6) + " " + Y + "C" + f(X - 2) + " " + f(Y - 14) + " " + f(X - 10) + " " + f(Y - 22) + " " + f(X - 6) + " " + f(Y - 34)
      + "L" + f(X - 1) + " " + f(Y - 33) + "C" + f(X - 3) + " " + f(Y - 24) + " " + f(X + 4) + " " + f(Y - 18) + " " + f(X + 1) + " " + f(Y - 32)
      + "L" + f(X + 6) + " " + f(Y - 30) + "C" + f(X + 8) + " " + f(Y - 18) + " " + f(X + 2) + " " + f(Y - 12) + " " + f(X + 6) + " " + Y + "Z' fill='#6b5a3e'/>";
    out += "<path d='M" + f(X - 3) + " " + f(Y - 4) + "c1-8-4-12-2-20' stroke='#4e4130' stroke-width='.8' fill='none'/>";
    [[-14, -40, 13, "#7d8f5a"], [12, -42, 14, "#8a9a5b"], [0, -52, 15, "#9aab72"], [-20, -50, 9, "#8a9a5b"], [20, -52, 9, "#7d8f5a"], [-4, -40, 10, "#a3b18a"], [6, -60, 9, "#a3b18a"]].forEach(function (c) {
      out += "<ellipse cx='" + f(X + c[0]) + "' cy='" + f(Y + c[1]) + "' rx='" + c[2] + "' ry='" + f(c[2] * .72) + "' fill='" + c[3] + "' opacity='.96'/>";
    });
    for (var i = 0; i < 22; i++) {
      var a = i * 137.5 * Math.PI / 180, r = 4 + (i * 7 % 20), lx = X + Math.cos(a) * r * 1.2, ly = Y - 48 + Math.sin(a) * r * .6;
      out += "<ellipse cx='" + f(lx) + "' cy='" + f(ly) + "' rx='2.2' ry='.8' transform='rotate(" + (i * 41 % 180) + " " + f(lx) + " " + f(ly) + ")' fill='" + (i % 2 ? "#c5cfae" : "#5f6f3c") + "'/>";
      if (i % 4 === 0) out += "<circle cx='" + f(lx + 2) + "' cy='" + f(ly + 2) + "' r='1.1' fill='#3d3a2a'/>";
    }
    return out;
  }
  // the low front walls (a third and a fourth wall): zellige outside, lime white on top; the one along y may have an entrance
  function fronts(p, kind) {
    var h = 20, t = 4, out = "";
    function alongX(x0, x1) {
      return wallX(x0, D, 0, rect(0, -h, x1 - x0, h, "url(#sc-z)") + rect(0, -h, x1 - x0, 2.6, p.a) + rect(0, -h, x1 - x0, h, "#14213d", " opacity='.03'"))
        + wallY(x1, D - t, 0, rect(0, -h, t, h, "#e9e1d2")) + flat(x0, D - t, h, rect(0, 0, x1 - x0, t, "#ffffff"));
    }
    function alongY(y0, y1) {
      return wallY(W, y0, 0, rect(0, -h, y1 - y0, h, "url(#sc-z)") + rect(0, -h, y1 - y0, 2.6, p.a) + rect(0, -h, y1 - y0, h, "#14213d", " opacity='.17'"))
        + wallX(W - t, y1, 0, rect(0, -h, t, h, "#d9cfbd")) + flat(W - t, y0, h, rect(0, 0, t, y1 - y0, "#ffffff"));
    }
    if (kind === "right" || kind === "both") out += alongY(0, kind === "both" ? D - t : D);
    if (kind === "left" || kind === "both") out += alongX(0, 38) + alongX(62, W);
    return out;
  }
  function flowers(x0, x1, z, p) {
    var stem = [], out = "", n = 7;
    for (var i = 0; i <= n; i++) { var q = P(x0 + (x1 - x0) * i / n, -1, z - (i % 2 ? 4 : 0) - i * 1.2); stem.push(q.join(" ")); }
    out += "<path d='M" + stem.join("L") + "' stroke='#5b4a2e' stroke-width='1.2' fill='none' stroke-linejoin='round'/>";
    for (var k = 0; k <= n; k++) {
      var c = P(x0 + (x1 - x0) * k / n, -1, z - (k % 2 ? 4 : 0) - k * 1.2), r = k % 3 === 1 ? 4.6 : 3.4;
      out += "<ellipse cx='" + f(c[0] - 3) + "' cy='" + f(c[1] + 2) + "' rx='3.2' ry='1.8' transform='rotate(-30 " + f(c[0] - 3) + " " + f(c[1] + 2) + ")' fill='#4f7a32'/>";
      [[0, 0], [2.6, 1.8], [-2.2, 2.4], [0.8, -2.4]].slice(0, k % 2 ? 4 : 3).forEach(function (d, j) {
        out += "<circle cx='" + f(c[0] + d[0] * r / 3.4) + "' cy='" + f(c[1] + d[1] * r / 3.4) + "' r='" + f(r * (j ? .62 : .78)) + "' fill='" + (j % 2 ? "#c2185b" : "#e0306f") + "'/>";
      });
    }
    return out;
  }
  // a horseshoe arch, in the plane of a wall: u = centre along the wall, z0 = its foot, zc = the centre of the arc, r = radius
  function arch(u, z0, zc, r) {
    var dx = f(r * 0.866), zs = f(zc - r * 0.5);
    return "M" + f(u - dx) + " " + (-z0) + "V" + (-zs) + "A" + r + " " + r + " 0 1 1 " + f(u + dx) + " " + (-zs) + "V" + (-z0) + "Z";
  }
  function niche(p) {
    var u = 52, z0 = 14;
    var body = "<path d='" + arch(u, z0 - 3, 50, 17.5) + "' fill='" + p.g + "'/><path d='" + arch(u, z0 - 1.5, 50, 16) + "' fill='" + p.a + "'/>"
      + "<path d='" + arch(u, z0, 50, 14) + "' fill='url(#sc-n)'/><path d='M" + f(u - 12.1) + " " + (-z0) + "V-43L" + f(u - 9) + " -41V" + (-z0 - 2) + "Z' fill='#08182f' opacity='.45'/>"
      + rect(f(u - 13), -z0 - 1, 26, 2.6, "#fbf9f4") + "<path d='M" + (u - 4) + " " + (-z0 - 1) + "c-1-6 2-9 0-12h8c-2 3 1 6 0 12z' fill='" + p.b + "'/>"
      + "<path d='M" + (u - 2) + " " + (-z0 - 13) + "h4v-3h-4z' fill='" + p.b + "'/>";
    return wallX(0, 0, 0, body) + wallY(0, 0, 0, jasmine(D, 60, 66, 92)) + plantAt(82, 76, p, true);
  }
  function windowOn(p) {
    var u = 50, top = 72, bot = 38, wd = 15;
    var bars = "";
    for (var y = bot + 3; y < top - 10; y += 5) bars += "<path d='M" + (u - wd + 2) + " " + (-y) + "q" + (wd - 2) / 2 + " -4 " + (wd - 2) + " 0t" + (wd - 2) + " 0' stroke='#0f1d36' stroke-width='.9' fill='none'/>";
    var body = "<path d='M" + (u - wd - 3) + " " + (-bot + 2) + "V" + (-(top - wd)) + "a" + (wd + 3) + " " + (wd + 3) + " 0 0 1 " + (2 * wd + 6) + " 0V" + (-bot + 2) + "Z' fill='" + p.g + "' opacity='.85'/>"
      + "<path d='M" + (u - wd) + " " + (-bot) + "V" + (-(top - wd)) + "a" + wd + " " + wd + " 0 0 1 " + (2 * wd) + " 0V" + (-bot) + "Z' fill='" + p.wood + "'/>"
      + "<path d='M" + (u - wd + 2) + " " + (-bot - 2) + "V" + (-(top - wd)) + "a" + (wd - 2) + " " + (wd - 2) + " 0 0 1 " + (2 * wd - 4) + " 0V" + (-bot - 2) + "Z' fill='#0b2342' opacity='.55'/>"
      + bars + "<path d='M" + u + " " + (-bot) + "V" + (-top) + "' stroke='" + p.wood + "' stroke-width='1.6'/>"
      + rect(u - wd - 5, -bot, 2 * wd + 10, 3, "#fbf9f4") + rect(u - wd - 5, -bot + 3, 2 * wd + 10, 1.2, "#d9cfbd");
    return wallY(0, 0, 0, body) + flowers(8, 70, H + 2, p) + wallX(0, 0, 0, jasmine(W, 58, 60, 88)) + (rnd() < .5 ? olive(66, 62, p) : plantAt(70, 62, p, false));
  }
  function bench(p) {
    var top = rect(0, 0, 24, 80, "#fbf9f4") + rect(2, 3, 20, 74, p.b) + "<path d='M2 12H22M2 24H22M2 36H22M2 48H22M2 60H22M2 72H22' stroke='" + p.bg + "' stroke-width='1.6' opacity='.8'/>"
      + rect(2, 3, 5, 74, "#14213d", " opacity='.12'");
    var cushions = "";
    [18, 48].forEach(function (y) { var a = P(8, y, 26); cushions += "<ellipse cx='" + a[0] + "' cy='" + a[1] + "' rx='9' ry='6' fill='" + p.a + "'/><ellipse cx='" + f(a[0] - 2) + "' cy='" + f(a[1] - 2) + "' rx='5' ry='3' fill='#fff' opacity='.25'/>"; });
    return box(0, 10, 24, 90, 18, p, top) + cushions + wallX(0, 0, 0, "<path d='" + arch(60, 40, 64, 9) + "' fill='" + p.wood + "'/><path d='" + arch(60, 41.5, 64, 7) + "' fill='#0b2342' opacity='.5'/>" + rect(49, -41, 22, 2.4, "#fbf9f4"))
      + wallX(0, 0, 0, jasmine(W, 56, 76, 96)) + plantAt(84, 70, p, false);
  }
  function fountain(p) {
    var x0 = 30, y0 = 30, x1 = 74, y1 = 74, z1 = 14;
    var top = rect(0, 0, x1 - x0, y1 - y0, "#fbf9f4") + rect(4, 4, x1 - x0 - 8, y1 - y0 - 8, "url(#sc-w)") + rect(4, 4, x1 - x0 - 8, 3, "#14213d", " opacity='.18'") + rect(4, 4, 3, y1 - y0 - 8, "#14213d", " opacity='.12'");
    var c = P((x0 + x1) / 2, (y0 + y1) / 2, z1), jet = "";
    for (var i = 0; i < 3; i++) jet += "<ellipse cx='" + c[0] + "' cy='" + c[1] + "' rx='" + (5 + i * 5) + "' ry='" + (2.6 + i * 2.6) + "' fill='none' stroke='#fff' stroke-width='.8' opacity='" + (.8 - i * .22) + "'/>";
    return box(x0, y0, x1, y1, z1, p, top) + jet + "<path d='M" + c[0] + " " + c[1] + "v-12' stroke='" + p.g + "' stroke-width='2.4'/><circle cx='" + c[0] + "' cy='" + f(c[1] - 13) + "' r='3' fill='" + p.g + "'/>"
      + "<path d='M" + f(c[0] - 3) + " " + f(c[1] - 15) + "q3 -6 6 0' stroke='#bfe9ee' stroke-width='1.2' fill='none'/>" + flowers(8, 60, H + 2, p);
  }
  // two new scenes: a courtyard with its date palm, an olive tree; both closed by the low front walls
  function palmScene(p) { return wallY(0, 0, 0, jasmine(D, 62, 58, 88)) + palm(48, 46, p) + plantAt(84, 22, p, false); }
  function oliveScene(p) {
    return wallX(0, 0, 0, "<path d='" + arch(30, 40, 64, 9) + "' fill='" + p.wood + "'/><path d='" + arch(30, 41.5, 64, 7) + "' fill='#0b2342' opacity='.5'/>" + rect(19, -41, 22, 2.4, "#fbf9f4") + jasmine(W, 60, 62, 92))
      + olive(52, 50, p) + plantAt(20, 78, p, false);
  }
  // ---------- TunSurnames 1.11 — monuments and landscapes on a plinth trimmed with zellige (same place, drawn at random):
  // a mosque with its minaret (square, of the Maliki tradition, or octagonal with a balcony and a roof of green tiles, of the
  // Hanafi tradition), the amphitheatre of El Jem among the olive trees. Vertical faces are drawn back to front.
  var SQ2 = Math.SQRT2;
  // a vertical face whose local u runs along the unit direction (ex, ey) of the ground, local y going down (− z)
  function faceE(x, y, z, ex, ey, body) { return face(x, y, z, f((ex - ey) * C * 1000) / 1000, f((ex + ey) * S * 1000) / 1000, 0, 1, body); }
  function shadeOf(nx, ny) { var k = (nx - ny + 1.4142) / 2.8284; return f(.03 + .14 * Math.max(0, Math.min(1, k)) * 100) / 100; }
  // the plinth: the ground on top (a fill or a pattern), stone sides with a band of zellige
  function plinth(p, ground) {
    var side = function (len, sh) { return rect(0, 0, len, 10, "#e8dcc6") + rect(0, 1.6, len, 5.4, "url(#sc-z)") + rect(0, 1.6, len, .7, p.a) + rect(0, 6.3, len, .7, p.a) + rect(0, 0, len, 10, "#14213d", " opacity='" + sh + "'"); };
    return wallX(0, D, 0, side(W, .03)) + wallY(W, 0, 0, side(D, .17)) + flat(0, 0, 0, rect(0, 0, W, D, ground) + rect(0, 0, W, D, "url(#sc-ao)", " opacity='.35'"));
  }
  // a box of masonry from z0 to z1; body(len, h) draws the decoration of a face (local origin at its top left)
  function prism(x0, y0, x1, y1, z0, z1, fill, top, body) {
    var h = z1 - z0, b = body || function () { return ""; };
    return wallX(x0, y1, z1, rect(0, 0, x1 - x0, h, fill) + b(x1 - x0, h, "x") + rect(0, 0, x1 - x0, h, "#14213d", " opacity='.03'"))
      + wallY(x1, y0, z1, rect(0, 0, y1 - y0, h, fill) + b(y1 - y0, h, "y") + rect(0, 0, y1 - y0, h, "#14213d", " opacity='.17'"))
      + flat(x0, y0, z1, rect(0, 0, x1 - x0, y1 - y0, top || fill));
  }
  // merlons along the two front edges of a flat roof at height z
  function merlons(x0, y0, x1, y1, z, fill, step) {
    var out = "", w = step * .55, i;
    for (i = 0; x0 + i * step + w <= x1 + .01; i++) out += wallX(x0 + i * step, y1, z + 3.2, "<path d='M0 3.2V1.2Q" + f(w / 2) + " -1 " + f(w) + " 1.2V3.2Z' fill='" + fill + "'/>");
    for (i = 0; y0 + i * step + w <= y1 + .01; i++) out += wallY(x1, y0 + i * step, z + 3.2, "<path d='M0 3.2V1.2Q" + f(w / 2) + " -1 " + f(w) + " 1.2V3.2Z' fill='" + fill + "'/><path d='M0 3.2V1.2Q" + f(w / 2) + " -1 " + f(w) + " 1.2V3.2Z' fill='#14213d' opacity='.17'/>");
    return out;
  }
  // a dome on a circle of radius r at height z (centre cx, cy): shaded, with ribs; its finial (jamour: three balls, a crescent)
  function dome(cx, cy, z, r, fill, ribs) {
    var c = P(cx, cy, z), rx = f(r * SQ2 * C), ry = f(r * SQ2 * S), id = "sc-d" + Math.floor(rnd() * 1e6), out = "";
    out += "<radialGradient id='" + id + "' cx='.35' cy='.3' r='.85'><stop offset='0' stop-color='#ffffff' stop-opacity='.55'/><stop offset='.55' stop-color='#ffffff' stop-opacity='0'/><stop offset='1' stop-color='#14213d' stop-opacity='.28'/></radialGradient>";
    var d = "M" + f(c[0] - rx) + " " + c[1] + "A" + rx + " " + ry + " 0 0 0 " + f(c[0] + rx) + " " + c[1] + "A" + rx + " " + f(r * 1.04) + " 0 0 0 " + f(c[0] - rx) + " " + c[1] + "Z";
    out += "<path d='" + d + "' fill='" + fill + "'/>";
    for (var k = 1; k < ribs; k++) { var t = Math.PI * k / ribs, bx = f(c[0] - rx * Math.cos(t)), by = f(c[1] + ry * Math.sin(t)); out += "<path d='M" + bx + " " + by + "Q" + f((bx + c[0]) / 2 + (bx - c[0]) * .35) + " " + f(c[1] - r * .75) + " " + c[0] + " " + f(c[1] - r * 1.04) + "' stroke='#14213d' stroke-opacity='.18' stroke-width='.5' fill='none'/>"; }
    out += "<path d='" + d + "' fill='url(#" + id + ")'/>";
    return out + finial(c[0], c[1] - r * 1.04, r);
  }
  function finial(x, y, r) {
    var k = Math.max(.6, Math.min(1.2, r / 7)), g = "#c99a3e", out = "<path d='M" + f(x) + " " + f(y) + "v" + f(-11 * k) + "' stroke='" + g + "' stroke-width='" + f(.9 * k) + "'/>";
    [[2.5, 1.7], [5.4, 1.35], [7.8, 1.05]].forEach(function (b) { out += "<circle cx='" + f(x) + "' cy='" + f(y - b[0] * k) + "' r='" + f(b[1] * k) + "' fill='" + g + "'/>"; });
    var cy = y - 11 * k - 2.2 * k;
    return out + "<path d='M" + f(x - 2 * k) + " " + f(cy - 1.4 * k) + "a" + f(2.4 * k) + " " + f(2.4 * k) + " 0 1 0 " + f(4 * k) + " 0a" + f(1.9 * k) + " " + f(1.9 * k) + " 0 1 1 " + f(-4 * k) + " 0Z' fill='" + g + "'/>";
  }
  // a regular octagonal prism (centre cx, cy; apothem r) from z0 to z1: faces back to front, then its top
  function octagon(cx, cy, r, z) { var R = r / Math.cos(Math.PI / 8), pts = []; for (var k = 0; k < 8; k++) { var a = (k * 45 - 22.5) * Math.PI / 180; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); } return pts; }
  function octPrism(cx, cy, r, z0, z1, fill, top, body) {
    var v = octagon(cx, cy, r), faces = [], out = "";
    for (var k = 0; k < 8; k++) {
      var a = v[k], b = v[(k + 1) % 8], nx = Math.cos(k * 45 * Math.PI / 180), ny = Math.sin(k * 45 * Math.PI / 180);
      if (nx + ny < -.01) continue;
      var len = Math.hypot(b[0] - a[0], b[1] - a[1]), ex = (b[0] - a[0]) / len, ey = (b[1] - a[1]) / len;
      if ((ex - ey) < 0) { var t = a; a = b; b = t; ex = -ex; ey = -ey; }
      faces.push({ d: a[0] + a[1] + b[0] + b[1], s: faceE(a[0], a[1], z1, ex, ey, rect(0, 0, f(len), z1 - z0, fill) + (body ? body(len, z1 - z0) : "") + rect(0, 0, f(len), z1 - z0, "#14213d", " opacity='" + shadeOf(nx, ny) + "'")) });
    }
    faces.sort(function (p1, p2) { return p1.d - p2.d; }).forEach(function (q) { out += q.s; });
    return out + poly(v.map(function (q) { return P(q[0], q[1], z1); }), top || fill);
  }
  // a pyramidal roof of green tiles on an octagon (apothem r) at height z, apex at z + h
  function octRoof(cx, cy, r, z, h, green) {
    var v = octagon(cx, cy, r), apex = P(cx, cy, z + h), tris = [], out = "";
    for (var k = 0; k < 8; k++) {
      var a = v[k], b = v[(k + 1) % 8], nx = Math.cos(k * 45 * Math.PI / 180), ny = Math.sin(k * 45 * Math.PI / 180);
      var sh = .05 + .3 * (1 - (nx + ny + SQ2) / (2 * SQ2)) + (nx - ny > 0 ? .08 : 0);
      tris.push({ d: a[0] + a[1] + b[0] + b[1], s: poly([P(a[0], a[1], z), P(b[0], b[1], z), apex], green) + poly([P(a[0], a[1], z), P(b[0], b[1], z), apex], "#0b2a1a", " opacity='" + f(sh * 100) / 100 + "'")
        + "<path d='M" + P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z).join(" ") + "L" + apex.join(" ") + "' stroke='#ffffff' stroke-opacity='.18' stroke-width='.4'/>" });
    }
    tris.sort(function (p1, p2) { return p1.d - p2.d; }).forEach(function (q) { out += q.s; });
    return out + finial(apex[0], apex[1], 5);
  }
  var LIME = "#f6f1e6", STONE = "#e6cf9f";
  // blind arches and small windows of a minaret face (len wide, h high, local origin at the top)
  function minaretFace(p, stone) {
    return function (len, h) {
      var u = len / 2, out = rect(0, 5, len, 5, "url(#sc-z)") + rect(0, 4.4, len, .7, p.g) + rect(0, 10, len, .7, p.g);
      out += "<path d='" + arch(u, -(h - 4), -16, len * .26) + "' fill='" + (stone ? "#c9b07c" : "#e4dccd") + "'/>";
      out += "<path d='" + arch(u, -30, -21, len * .14) + "' fill='#0b2342' opacity='.75'/>";
      out += "<path d='" + arch(u, -(h * .62 + 7), -(h * .62), len * .1) + "' fill='#0b2342' opacity='.7'/>";
      return out + rect(1.2, 14, .6, h - 18, "#14213d", " opacity='.08'") + rect(len - 1.8, 14, .6, h - 18, "#14213d", " opacity='.08'");
    };
  }
  function squareMinaret(p, x0, y0, s, hgt, stone) {
    var fill = stone ? STONE : LIME, x1 = x0 + s, y1 = y0 + s, cx = x0 + s / 2, cy = y0 + s / 2;
    var out = prism(x0, y0, x1, y1, 0, hgt, fill, fill, minaretFace(p, stone));
    out += prism(x0 - 1.4, y0 - 1.4, x1 + 1.4, y1 + 1.4, hgt, hgt + 2.6, LIME, LIME) + merlons(x0 - 1.4, y0 - 1.4, x1 + 1.4, y1 + 1.4, hgt + 2.6, LIME, 3.4);
    var l = s * .3;
    out += prism(cx - l, cy - l, cx + l, cy + l, hgt + 2.6, hgt + 15, fill, fill, function (len, h) { return rect(0, 2, len, 2.4, "url(#sc-z)") + "<path d='" + arch(len / 2, -(h - 2), -7, len * .22) + "' fill='#0b2342' opacity='.75'/>"; });
    return out + dome(cx, cy, hgt + 15, l * 1.05, p.c === "#14213d" ? "#2f7d4f" : "#2f7d4f", 6);
  }
  function octMinaret(p, cx, cy, r, hgt) {
    var green = "#2f7d4f";
    var face = function (len, h) { return rect(0, 4, len, 3.6, "url(#sc-z)") + "<path d='" + arch(len / 2, -(h - 6), -(h - 12), len * .22) + "' fill='#0b2342' opacity='.6'/>" + "<path d='" + arch(len / 2, -(h * .5), -(h * .5 - 6), len * .18) + "' fill='#0b2342' opacity='.55'/>"; };
    var out = octPrism(cx, cy, r, 0, hgt, STONE, STONE, face);
    // the balcony (shorfa) on brackets, its wooden railing
    out += octPrism(cx, cy, r * 1.45, hgt, hgt + 1.8, LIME, LIME) + octPrism(cx, cy, r * 1.38, hgt + 1.8, hgt + 4.6, p.wood, LIME, function (len) { var o = ""; for (var u = .8; u < len; u += 1.6) o += rect(f(u), .6, .5, 2.2, "#ffffff", " opacity='.5'"); return o; });
    out += octPrism(cx, cy, r * .7, hgt + 1.8, hgt + 16, STONE, STONE, function (len, h) { return rect(0, 2.6, len, 2.4, "url(#sc-z)") + "<path d='" + arch(len / 2, -(h - 3), -(h - 7), len * .2) + "' fill='#0b2342' opacity='.6'/>"; });
    return out + octRoof(cx, cy, r * .82, hgt + 16, 13, green);
  }
  function mosque(p, domeGreen) {
    var x0 = 4, y0 = 6, x1 = 60, y1 = 46, h = 24;
    var front = function (len, hh, side) {
      var out = rect(0, 2.6, len, 1.6, p.a) + rect(0, 4.2, len, .5, p.g), n = side === "x" ? 5 : 4, st = len / n;
      for (var i = 0; i < n; i++) {
        var u = st * (i + .5), big = side === "x" && i === 2;
        out += "<path d='" + arch(u, -hh, -(hh - (big ? 13 : 10)), big ? 4.6 : 3.6) + "' fill='" + (big ? p.wood : "#0b2342") + "' opacity='" + (big ? 1 : .72) + "'/>";
        if (big) out += "<circle cx='" + f(u) + "' cy='" + f(hh - 6) + "' r='.5' fill='" + p.g + "'/>";
      }
      return out;
    };
    var out = prism(x0, y0, x1, y1, 0, h, LIME, LIME, front) + merlons(x0, y0, x1, y1, h, LIME, 3.6);
    var cx = 30, cy = 24;
    out += octPrism(cx, cy, 7.2, h, h + 5, LIME, LIME, function (len) { return "<path d='" + arch(len / 2, -4.2, -2.4, len * .18) + "' fill='#0b2342' opacity='.55'/>"; });
    return out + dome(cx, cy, h + 5, 7.4, domeGreen ? "#2f7d4f" : "#fbf9f4", 8);
  }
  function minaretScene(p) {
    var oct = rnd() < .5, stone = rnd() < .6, domeGreen = rnd() < .45, out = "";
    out += "<pattern id='sc-m' width='12' height='12' patternUnits='userSpaceOnUse'>" + rect(0, 0, 12, 12, "#f3ede0") + rect(0, 0, 6, 6, "#e6dccb") + rect(6, 6, 6, 6, "#e6dccb") + "</pattern>";
    out += plinth(p, "url(#sc-m)") + mosque(p, domeGreen);
    out += oct ? octMinaret(p, 80, 18, 7.4, 70) : squareMinaret(p, 70, 8, 17, 74, stone);
    return out + (rnd() < .6 ? palm(30, 76, p) + plantAt(84, 62, p, false) : olive(30, 74, p) + plantAt(82, 64, p, false));
  }
  // the amphitheatre of El Jem (3rd century): an ellipse of three storeys of arcades and an attic, the arena, the tiers, the
  // breach of the west side; the ground of olive groves around
  function elJem(p) {
    var cx = 50, cy = 48, a = 41, b = 31, N = 44, Z = [0, 13, 25, 37, 43], out = "";
    out += "<pattern id='sc-o' width='9' height='9' patternUnits='userSpaceOnUse'>" + rect(0, 0, 9, 9, "#dcc58e") + "<circle cx='2.5' cy='2.5' r='1' fill='#b49a5c' opacity='.55'/><circle cx='7' cy='6.8' r='.8' fill='#b49a5c' opacity='.45'/></pattern>";
    out += plinth(p, "url(#sc-o)");
    var pt = function (t, k) { return [cx + a * k * Math.cos(t), cy + b * k * Math.sin(t)]; };
    var hAt = function (i) { var t = (i + .5) / N * 360, d = Math.abs(((t - 112) % 360 + 540) % 360 - 180); return d < 8 ? 14 : d < 16 ? 26 : d < 22 ? 37 : 43; };   // the breach
    // the inside of the far half of the outer wall, above the tiers
    var back = [];
    for (var i = 0; i < N; i++) {
      var t0 = i / N * 2 * Math.PI, t1 = (i + 1) / N * 2 * Math.PI, q0 = pt(t0, 1), q1 = pt(t1, 1), tm = (t0 + t1) / 2, nx = Math.cos(tm) / a, ny = Math.sin(tm) / b;
      if (nx + ny >= 0) continue;
      var h = hAt(i);
      var m0 = [q0[0] + (q1[0] - q0[0]) * .3, q0[1] + (q1[1] - q0[1]) * .3], m1 = [q0[0] + (q1[0] - q0[0]) * .7, q0[1] + (q1[1] - q0[1]) * .7], gal = "";
      [[26, 34], [37, 41.5]].forEach(function (g) { if (g[1] < h - .8) gal += poly([P(m0[0], m0[1], g[0]), P(m1[0], m1[1], g[0]), P(m1[0], m1[1], g[1]), P(m0[0], m0[1], g[1])], "#6b4f2c", " opacity='.55'"); });
      back.push({ d: q0[0] + q0[1], s: poly([P(q0[0], q0[1], 25), P(q1[0], q1[1], 25), P(q1[0], q1[1], h), P(q0[0], q0[1], h)], "#c9a86b") + gal + poly([P(q0[0], q0[1], h), P(q1[0], q1[1], h), P(q1[0], q1[1], h - 1.2), P(q0[0], q0[1], h - 1.2)], "#f0dfb6") });
    }
    back.sort(function (x, y) { return x.d - y.d; }).forEach(function (q) { out += q.s; });
    // the tiers, from the top of the cavea down to the arena
    var ring = function (k, z) { var pts = []; for (var j = 0; j < 72; j++) { var q = pt(j / 72 * 2 * Math.PI, k); pts.push(P(q[0], q[1], z)); } return pts; };
    for (var s = 0; s < 7; s++) { var k = .95 - s * .065, z = 25 - s * 3.2; out += poly(ring(k, z), s % 2 ? "#d9bb80" : "#cdaa6c") + poly(ring(k, z - 1), "#14213d", " opacity='.05'"); }
    out += poly(ring(.5, 3.6), "#b8935a") + poly(ring(.48, 0), "#ecd7a6");
    // the outer façade, front half: arcades of three storeys, the attic with its small windows, back to front
    var fr = [];
    for (var j = 0; j < N; j++) {
      var u0 = j / N * 2 * Math.PI, u1 = (j + 1) / N * 2 * Math.PI, A = pt(u0, 1), B = pt(u1, 1), um = (u0 + u1) / 2, mx = Math.cos(um) / a, my = Math.sin(um) / b;
      if (mx + my < 0) continue;
      var len = Math.hypot(B[0] - A[0], B[1] - A[1]), ex = (B[0] - A[0]) / len, ey = (B[1] - A[1]) / len, nl = Math.hypot(mx, my);
      if (ex - ey < 0) { var tmp = A; A = B; B = tmp; ex = -ex; ey = -ey; }
      var top = hAt(j), body = rect(0, 0, f(len + .15), top, STONE);
      for (var lv = 0; lv < 3; lv++) {
        var zb = Z[lv], zt = Z[lv + 1];
        if (zb >= top) break;
        var cap = Math.min(zt, top);
        body += "<path d='" + arch(len / 2, -(top - zb), -(top - cap + 4.2), len * .3) + "' fill='#5a4326' opacity='.82'/>";
        body += rect(0, f(top - zt), f(len + .15), .9, "#fff3d6", " opacity='.55'");
      }
      if (top > 37) body += rect(f(len / 2 - .5), 2, 1, 1.6, "#5a4326", " opacity='.7'");
      if (top < 43) body += "<path d='M0 0L" + f(len * .4) + " 1.6L" + f(len * .7) + " .4L" + f(len) + " 2' stroke='#a8875a' stroke-width='.6' fill='none'/>";
      body += rect(0, 0, f(len + .15), top, "#14213d", " opacity='" + shadeOf(mx / nl, my / nl) + "'");
      fr.push({ d: A[0] + A[1] + B[0] + B[1], s: faceE(A[0], A[1], top, ex, ey, body) });
    }
    fr.sort(function (x, y) { return x.d - y.d; }).forEach(function (q) { out += q.s; });
    // fallen stones at the foot of the breach, olive trees around
    var rb = pt(112 / 180 * Math.PI, 1.08);
    [[0, 0, 2.2], [3, 2, 1.6], [-2.5, 2.5, 1.4], [1.5, 4.2, 1.2]].forEach(function (c) { var q = P(rb[0] + c[0], rb[1] + c[1], 0); out += "<ellipse cx='" + q[0] + "' cy='" + f(q[1] - c[2] * .5) + "' rx='" + c[2] + "' ry='" + f(c[2] * .7) + "' fill='" + STONE + "' stroke='#a8875a' stroke-width='.4'/>"; });
    return (rnd() < .5 ? olive(6, 8, p) : "") + out + olive(95, 5, p) + olive(5, 95, p);
  }
  /** a scene as SVG: scene, motif of the tiles, palette, front walls (none, left, right, both), seed (previews) */
  function draw(scene, motif, pal, front, seed) {
    if (seed != null) { var a = seed >>> 0; rnd = function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    else rnd = Math.random;
    var p = PAL[pal];
    if (scene === "minaret" || scene === "eljem")   // 1.11 monuments on a plinth: no patio walls
      return "<svg class='scene scene-" + scene + "' viewBox='-94 -112 188 220' aria-hidden='true' focusable='false'>" + defs(motif, p) + (scene === "minaret" ? minaretScene(p) : elJem(p)) + "</svg>";
    var body = { niche: niche, bench: bench, fountain: fountain, window: windowOn, palm: palmScene, olive: oliveScene }[scene](p);
    if (front == null) front = scene === "palm" || scene === "olive" ? "both" : ["none", "left", "right", "both"][Math.floor(rnd() * 4)];
    if (scene === "bench" && front === "both") front = "left";
    return "<svg class='scene scene-" + scene + "' viewBox='-94 -112 188 220' aria-hidden='true' focusable='false'>" + defs(motif, p) + room(p) + body + fronts(p, front) + "</svg>";
  }
  function pick(list, not) { var c = list.filter(function (x) { return x !== not; }); return c[Math.floor(Math.random() * c.length)]; }
  function start() {
    var box = document.querySelector(".hero-art");
    if (!box) return;
    var last = null;
    try { last = localStorage.getItem("tunsurnames-scene"); } catch (e) { /* storage refused */ }
    var scene = pick(SCENES, last);
    try { localStorage.setItem("tunsurnames-scene", scene); } catch (e) { /* storage refused */ }
    if (scene === "door") return;
    box.innerHTML = draw(scene, MOTIFS[Math.floor(Math.random() * MOTIFS.length)], Math.floor(Math.random() * PAL.length));
  }
  window.TsScenes = { draw: draw, SCENES: SCENES, MOTIFS: MOTIFS, PALETTES: PAL.length };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
