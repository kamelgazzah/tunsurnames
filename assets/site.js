/* Tunsurnames — address of SmartDNA (site-config.json; the site opened locally uses the local SmartDNA), key of the page for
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

  function frame() {
    var box = document.getElementById("nw-box");
    if (!box) return;
    var d = box.dataset, wait = document.getElementById("nw-wait");
    window.siteConfig.then(function (c) {
      var url = c.api + "/p/noms?lang=" + encodeURIComponent(d.lang || "en"), origin = new URL(c.api).origin, loaded = false;
      var f = document.createElement("iframe");
      f.title = d.title || "Search";
      f.src = url;
      f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      f.addEventListener("load", function () { loaded = true; if (wait) wait.hidden = true; });
      // the server sleeps when nobody uses it: after 20 s, a link to open the search in a new window
      setTimeout(function () {
        if (loaded || !wait) return;
        wait.textContent = d.slow + " ";
        var a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = d.open;
        wait.appendChild(a);
      }, 20000);
      // the page of the search tells its height: the frame grows with it
      addEventListener("message", function (e) {
        if (e.origin !== origin || e.source !== f.contentWindow || !e.data || e.data.type !== "smartdna-noms-height") return;
        var h = Number(e.data.h);
        if (h > 100 && h < 20000) f.style.height = (h + 4) + "px";
      });
      box.appendChild(f);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", frame); else frame();
})();
