/* TunSurnames 1.29.0 — « Créer l'espace de votre famille » (famille.html): rows to add (brothers and sisters, uncles and
   aunts, children, other relatives), a draft kept in this browser only (localStorage) until the request is sent, the
   « I am human » check (a small proof of work given by SmartDNA and solved here with SHA-256, no outside service), and the
   sending to SmartDNA (/api/public/family-request). The administrator reads the request and builds the tree by hand. */
(function () {
  "use strict";
  var form = document.getElementById("famf");
  if (!form) return;
  var T = JSON.parse(document.getElementById("famf-t").textContent);
  var lang = (document.documentElement.lang || "fr").slice(0, 2);
  var KEY = "tunsurnames-famille";
  var msg = document.getElementById("famf-msg"), sendB = document.getElementById("famf-send"), humanB = document.getElementById("famf-human");
  var draftNote = document.getElementById("famf-draft");
  var apiP = (window.siteConfig || Promise.resolve({ api: "https://ydna.onrender.com" })).then(function (c) { return c.api + form.getAttribute("data-api-path"); });
  var say = function (t, bad) { msg.textContent = t || ""; msg.classList.toggle("bad", !!bad); };

  // ---- rows
  function addRow(grp, data) {
    var tpl = document.getElementById(grp.hasAttribute("data-other") ? "famf-row-other" : "famf-row");
    var row = tpl.content.firstElementChild.cloneNode(true);
    // the sex is asked on every row: for uncles and aunts it gives « uncle » or « aunt »
    row.querySelector(".fdel").addEventListener("click", function () { row.remove(); save(); });
    grp.querySelector(".fgrp-list").appendChild(row);
    if (data) fill(row, data);
    return row;
  }
  document.querySelectorAll(".fgrp").forEach(function (g) {
    g.querySelector(".fadd").addEventListener("click", function () { var r = addRow(g); var i = r.querySelector('[data-k="first"]'); if (i) i.focus(); save(); });
  });
  function fill(box, p) { box.querySelectorAll("[data-k]").forEach(function (i) { if (p[i.getAttribute("data-k")] != null) i.value = p[i.getAttribute("data-k")]; }); }
  function read(box) { var p = {}; box.querySelectorAll("[data-k]").forEach(function (i) { p[i.getAttribute("data-k")] = i.value.trim(); }); return p; }
  var empty = function (p) { return !(p.first || p.last || p.note || p.born || p.place); };

  // ---- the whole form as data
  function collect() {
    var v = function (n) { var e = form.elements[n]; return e ? String(e.value || "").trim() : ""; };
    var persons = [];
    form.querySelectorAll("fieldset.fp[data-rel]").forEach(function (f) { var p = read(f); p.rel = f.getAttribute("data-rel"); if (!empty(p)) persons.push(p); });
    form.querySelectorAll(".fgrp").forEach(function (g) {
      g.querySelectorAll(".fp-row").forEach(function (f) {
        var p = read(f);
        if (empty(p)) return;
        p.rel = p.sex === "F" ? g.getAttribute("data-rel-f") : g.getAttribute("data-rel-m");
        persons.push(p);
      });
    });
    return {
      lang: lang, kind: kind(), wantsAdmin: form.elements.wantsAdmin.checked,
      first: v("first"), last: v("last"), email: v("email"), country: v("country"), city: v("city"), birth: v("birth"),
      origin: { names: v("o_names"), place: v("o_place"), wilaya: v("o_wilaya"), laqab: v("o_laqab"), other: v("o_other") },
      persons: persons,
      extra: { docs: [].slice.call(form.querySelectorAll('input[name="doc"]:checked')).map(function (c) { return c.value; }), known: v("x_known"), story: v("x_story"), contact: v("x_contact"), goal: v("x_goal") },
      age16: form.elements.age16.checked, consent: form.elements.consent.checked, consentLiving: form.elements.consentLiving.checked, website: v("website")
    };
  }

  // ---- draft in this browser (the groups are kept as lists)
  var timer = null;
  function save() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var d = collect(), groups = {};
      document.querySelectorAll(".fgrp").forEach(function (g, i) { groups[i] = [].map.call(g.querySelectorAll(".fp-row"), read); });
      d.persons = null; d.fixed = {}; form.querySelectorAll("fieldset.fp[data-rel]").forEach(function (f) { d.fixed[f.getAttribute("data-rel")] = read(f); });
      d.groups = groups; delete d.website;
      try { localStorage.setItem(KEY, JSON.stringify(d)); draftNote.hidden = false; } catch (e) { /* private mode: no draft */ }
    }, 400);
  }
  function restore() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { d = null; }
    if (!d) return;
    ["first", "last", "email", "country", "city", "birth"].forEach(function (k) { if (d[k] != null && form.elements[k]) form.elements[k].value = d[k]; });
    var o = d.origin || {}, x = d.extra || {};
    form.elements.o_names.value = o.names || ""; form.elements.o_place.value = o.place || ""; form.elements.o_wilaya.value = o.wilaya || "";
    form.elements.o_laqab.value = o.laqab || ""; form.elements.o_other.value = o.other || "";
    form.elements.x_known.value = x.known || ""; form.elements.x_story.value = x.story || ""; form.elements.x_contact.value = x.contact || ""; form.elements.x_goal.value = x.goal || "";
    form.querySelectorAll('input[name="doc"]').forEach(function (c) { c.checked = (x.docs || []).indexOf(c.value) >= 0; });
    form.querySelectorAll("fieldset.fp[data-rel]").forEach(function (f) { var p = (d.fixed || {})[f.getAttribute("data-rel")]; if (p) fill(f, p); });
    var gs = document.querySelectorAll(".fgrp");
    Object.keys(d.groups || {}).forEach(function (i) { (d.groups[i] || []).forEach(function (p) { if (gs[i]) addRow(gs[i], p); }); });
    form.querySelectorAll('input[name="kind"]').forEach(function (r) { r.checked = r.value === (d.kind || "tree"); });
    form.elements.wantsAdmin.checked = !!d.wantsAdmin;
    form.elements.age16.checked = !!d.age16; form.elements.consent.checked = !!d.consent; form.elements.consentLiving.checked = !!d.consentLiving;
    draftNote.hidden = false;
  }
  // two kinds of account: without tree, the sections of the family are hidden (and not sent)
  function kind() { var r = form.querySelector('input[name="kind"]:checked'); return r ? r.value : "tree"; }
  function showKind() { var tree = kind() === "tree"; form.querySelectorAll(".ftree").forEach(function (e) { e.hidden = !tree; }); }
  form.querySelectorAll('input[name="kind"]').forEach(function (r) { r.addEventListener("change", showKind); });
  restore();
  showKind();
  form.addEventListener("input", save);
  form.addEventListener("change", save);
  document.getElementById("famf-clear").addEventListener("click", function () {
    if (!window.confirm(T.draftAsk)) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* nothing */ }
    location.reload();
  });

  // ---- « I am human »: find n < max such that SHA-256(salt + n) = target (about a second), given by SmartDNA
  var challenge = null, solved = null, getting = null;
  function getChallenge() {
    getting = apiP.then(function (u) { return fetch(u + "/challenge", { headers: { Accept: "application/json" } }); })
      .then(function (r) { if (!r.ok) throw new Error(r.status === 429 ? "tooMany" : "unavailable"); return r.json(); })
      .then(function (c) { challenge = c; return c; });
    return getting;
  }
  getChallenge().catch(function () { /* asked again on the click */ });
  function hex(buf) { var a = new Uint8Array(buf), s = ""; for (var i = 0; i < a.length; i++) s += (a[i] < 16 ? "0" : "") + a[i].toString(16); return s; }
  function solve(c) {
    var enc = new TextEncoder(), n = 0, step = 2000;
    return new Promise(function (ok, bad) {
      (function run() {
        var batch = [];
        for (var i = 0; i < step && n + i < c.max; i++) batch.push(crypto.subtle.digest("SHA-256", enc.encode(c.salt + (n + i))));
        Promise.all(batch).then(function (hs) {
          for (var j = 0; j < hs.length; j++) if (hex(hs[j]) === c.target) return ok(n + j);
          n += hs.length;
          if (n >= c.max) return bad(new Error("human"));
          setTimeout(run, 0);
        }, bad);
      })();
    });
  }
  function setHuman(state) {
    humanB.classList.toggle("on", state === "ok"); humanB.classList.toggle("work", state === "work");
    humanB.setAttribute("aria-pressed", state === "ok" ? "true" : "false");
    humanB.querySelector(".fhuman-t").textContent = state === "ok" ? T.humanOk : state === "work" ? T.humanWork : T.humanBtn;
    humanB.disabled = state === "work" || state === "ok";
  }
  humanB.addEventListener("click", function () {
    if (!window.crypto || !crypto.subtle) { say(T.humanFail, true); return; }
    setHuman("work"); say("");
    var fresh = challenge && Date.now() - challenge.iat < 2.5 * 3600e3 ? Promise.resolve(challenge) : getChallenge();
    fresh.then(function (c) { return solve(c).then(function (n) { solved = { id: c.id, salt: c.salt, target: c.target, iat: c.iat, sig: c.sig, n: n }; setHuman("ok"); }); })
      .catch(function (e) { setHuman(""); say(T.errors[e.message] || T.humanFail, true); });
  });

  // ---- sending
  var busy = false;
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (busy) return;
    var d = collect(), E = T.errors;
    if (d.kind !== "tree") { d.persons = []; d.extra = { docs: [], story: d.extra.story, goal: "", known: "", contact: "" }; }
    var check = !d.first || !d.last ? "name" : !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.email) ? "email"
      : !d.age16 ? "age" : !d.consent ? "consent" : !d.consentLiving && d.persons.some(function (p) { return p.life !== "deceased"; }) ? "living" : !solved ? "human" : null;
    if (check) {
      say(E[check], true);
      var focus = { name: "first", email: "email", age: "age16", consent: "consent", living: "consentLiving" }[check];
      if (focus && form.elements[focus]) form.elements[focus].focus(); else if (check === "human") humanB.focus();
      return;
    }
    d.human = solved;
    busy = true; sendB.disabled = true; sendB.textContent = T.sending; say("");
    apiP.then(function (u) { return fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
      .then(function (x) {
        if (x.ok) {
          try { localStorage.removeItem(KEY); } catch (e) { /* nothing */ }
          form.querySelectorAll("section.fsec:not(.fsend)").forEach(function (s) { s.hidden = true; });
          form.querySelectorAll(".fsend > :not(.fmsg)").forEach(function (s) { s.hidden = true; });
          say(T.ok.replace("{ref}", x.j.ref || ""));
          form.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        var code = x.j.error || (x.status === 429 ? "tooMany" : "unavailable");
        if (code === "human" || code === "expired") { solved = null; challenge = null; setHuman(""); getChallenge().catch(function () {}); }
        if (code === "tooFast") setTimeout(function () { form.requestSubmit ? form.requestSubmit() : sendB.click(); }, 6000);
        say(E[code] || E.unavailable, true);
      })
      .catch(function () { say(E.network, true); })
      .then(function () { busy = false; sendB.disabled = false; sendB.textContent = T.send; });
  });

  // the form closed in SmartDNA: said at once
  apiP.then(function (u) { return fetch(u, { headers: { Accept: "application/json" } }); }).then(function (r) { return r.json(); })
    .then(function (s) { if (s && s.enabled === false) { say(T.closedMsg, true); sendB.disabled = true; } }).catch(function () { /* said at the sending */ });
})();
/* 2.2.0 share bar of the family form: copy of the link, the phone's share sheet when there is one */
(function () {
  var bar = document.querySelector(".fam-share"); if (!bar) return;
  var url = bar.dataset.url, text = bar.dataset.text, copyB = bar.querySelector(".fsh-copy"), moreB = bar.querySelector(".fsh-more");
  copyB.addEventListener("click", function () {
    var done = function () { var o = copyB.textContent; copyB.textContent = copyB.dataset.done; setTimeout(function () { copyB.textContent = o; }, 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { window.prompt("", url); });
    else window.prompt("", url);
  });
  if (navigator.share) { moreB.hidden = false; moreB.addEventListener("click", function () { navigator.share({ title: document.title, text: text, url: url }).catch(function () {}); }); }
})();
