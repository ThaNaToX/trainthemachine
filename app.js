(function () {
  "use strict";

  var PLAN = window.PLAN;
  var KEY = "trainingsplan.v1";
  var ACCENTS = ["#D9F24A", "#FF7A1A", "#4FD8E8", "#FF6FA3"];
  var ORDER = ["mo", "di", "mi", "do", "fr", "we", "bonus"];
  var COUNTED = ["mo", "di", "mi", "do", "fr", "we"];
  var DAY_LABEL = { mo: "Mo", di: "Di", mi: "Mi", do: "Do", fr: "Fr", we: "Sa/So", bonus: "Bonus" };
  var SESSION_DAY = { hard: "mo", skilled: "di", classic: "fr", long: "we", short: "bonus" };
  var WEEKDAYS = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var KNEE = ["OK", "Leicht gereizt", "Problem"];
  var CUSTOM_SPORT = "Eigene Idee";

  var ICON = {
    check: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    arrow: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9 6.5v11l9-5.5z"/></svg>',
    stairs: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4v-4h4v-4h4V8h4"/></svg>',
    swap: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-3-3M18 16H6l3 3"/></svg>',
    send: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg>'
  };

  var app = document.getElementById("app");
  var nav = document.getElementById("nav");

  /* ---------- Datum ---------- */

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function mondayOf(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
    return x;
  }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseIso(s) {
    var p = String(s || "").split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function dayNumber(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }

  /* ---------- Speicher (nur auf diesem Gerät) ---------- */

  var memory = null;
  function load() {
    var s = null;
    try { s = JSON.parse(window.localStorage.getItem(KEY) || "null"); } catch (e) { s = memory; }
    if (!s || typeof s !== "object") s = {};
    if (!s.weeks || typeof s.weeks !== "object") s.weeks = {};
    if (!s.ladders || typeof s.ladders !== "object") s.ladders = {};
    if (!parseIso(s.start)) s.start = iso(mondayOf(new Date()));
    return s;
  }
  function save() {
    memory = state;
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* privater Modus: bleibt nur im Speicher */ }
  }

  var state = load();
  var view = { week: currentWeek() };

  function currentWeek() {
    var diff = dayNumber(mondayOf(new Date())) - dayNumber(mondayOf(parseIso(state.start)));
    return Math.max(1, Math.floor(diff / 7) + 1);
  }
  function wk(n) {
    var w = state.weeks[n];
    if (!w || typeof w !== "object") w = state.weeks[n] = {};
    if (!w.done) w.done = {};
    if (!w.checks) w.checks = {};
    if (!w.skills) w.skills = [];
    return w;
  }
  function weekLabel(n) { return "Woche " + n + (n <= PLAN.weeks ? " von " + PLAN.weeks : ""); }
  function todayKey() {
    var d = new Date().getDay();
    return d === 0 || d === 6 ? "we" : ORDER[d - 1];
  }

  /* ---------- Plan ---------- */

  function sessionTitle(id) { return "The " + PLAN.sessions[id].name + " One"; }
  function tueKind(n) { return wk(n).tue || (n % 2 === 1 ? "km" : "skilled"); }
  function dayItem(key, n) {
    var id = null;
    if (key === "mo") id = "hard";
    else if (key === "di") id = tueKind(n) === "skilled" ? "skilled" : null;
    else if (key === "fr") id = "classic";
    else if (key === "we") id = "long";
    else if (key === "bonus") id = "short";
    if (id) return { key: key, session: id, title: sessionTitle(id), minutes: PLAN.sessions[id].minutes };
    return { key: key, session: null, title: "Krav Maga", minutes: "90 min" };
  }
  function doneCount(n) {
    var w = wk(n);
    return COUNTED.filter(function (k) { return !!w.done[k]; }).length;
  }
  function sportLabel(w) {
    if (!w.sport) return "";
    if (w.sport === CUSTOM_SPORT) return w.sportCustom || CUSTOM_SPORT;
    return w.sport;
  }
  function stageOf(id) {
    var v = +state.ladders[id];
    return v >= 1 ? v : 1;
  }

  /* ---------- Hilfen ---------- */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function stackName(name) {
    return '<span>The</span><strong>' + esc(name) + "</strong><span>One</span>";
  }
  function weekNav(n) {
    var cur = currentWeek();
    return '<div class="week-nav">' +
      '<button type="button" class="icon-btn" data-action="week-prev" aria-label="Vorherige Woche"' + (n <= 1 ? " disabled" : "") + ">" + ICON.left + "</button>" +
      '<span class="eyebrow">' + esc(weekLabel(n)) + "</span>" +
      '<button type="button" class="icon-btn" data-action="week-next" aria-label="Nächste Woche"' + (n >= cur ? " disabled" : "") + ">" + ICON.right + "</button>" +
      "</div>";
  }
  function segments(total, done, current) {
    var h = '<div class="segments" aria-hidden="true" style="grid-template-columns: repeat(' + total + ', minmax(0, 1fr))">';
    for (var i = 1; i <= total; i++) h += '<i class="' + (i <= done ? "on" : i === current ? "now" : "") + '"></i>';
    return h + "</div>";
  }
  function checkButton(key, title, done) {
    return '<button type="button" class="check" data-action="toggle-day" data-day="' + key + '" aria-pressed="' + (done ? "true" : "false") +
      '" aria-label="' + esc(title) + (done ? " ist erledigt" : " als erledigt markieren") + '"><span>' + ICON.check + "</span></button>";
  }

  /* ---------- Ansicht: Woche ---------- */

  function renderHome() {
    var n = view.week, cur = currentWeek(), w = wk(n);
    var done = doneCount(n);
    var today = n === cur ? todayKey() : null;
    var h = "";

    h += '<header class="head-row"><h1 class="title">Deine Woche</h1></header>';
    h += weekNav(n);
    h += '<div class="progress">' + segments(6, done, 0) + '<span class="progress-text">' + done + " von 6 erledigt</span></div>";
    if (n !== cur) {
      h += '<div class="notice"><span>Du siehst eine frühere Woche.</span><button type="button" class="link-btn" data-action="week-current">Zur aktuellen</button></div>';
    }

    h += '<ul class="days">';
    ORDER.forEach(function (key) {
      var it = dayItem(key, n), isDone = !!w.done[key];
      if (key === today) { h += heroItem(it, n, isDone); return; }
      h += '<li class="row' + (key === "bonus" ? " optional" : "") + '">';
      h += '<span class="row-day">' + DAY_LABEL[key] + "</span>";
      h += it.session
        ? '<a class="row-name" href="#/training/' + it.session + '">' + esc(it.title) + "</a>"
        : '<span class="row-name">' + esc(it.title) + "</span>";
      if (key === "di") h += swapButton(n);
      h += '<span class="row-min">' + esc(it.minutes) + "</span>";
      h += checkButton(key, it.title, isDone);
      h += "</li>";
    });
    h += "</ul>";
    return h;
  }

  function swapButton(n) {
    var other = tueKind(n) === "km" ? "The Skilled One" : "Krav Maga";
    return '<button type="button" class="icon-btn" data-action="swap-tue" aria-label="Diesen Dienstag wechseln zu ' + other + '">' + ICON.swap + "</button>";
  }

  function heroItem(it, n, isDone) {
    var weekday = WEEKDAYS[new Date().getDay()];
    var h = '<li class="hero">';
    h += '<div class="hero-top"><span class="eyebrow">Heute · ' + weekday + '</span><span class="hero-min">' + esc(it.minutes) + "</span></div>";
    if (it.session) {
      var s = PLAN.sessions[it.session];
      h += '<h2 class="stack">' + stackName(s.name) + "</h2>";
      h += "<p>" + esc(s.short) + (it.session === "long" ? " Der andere Wochenendtag ist Erholung." : "") + "</p>";
      h += '<a class="btn btn-dark" href="#/training/' + it.session + '">' + (isDone ? "Erledigt · Training ansehen" : "Training öffnen") + ICON.arrow + "</a>";
    } else {
      h += '<h2 class="stack"><strong class="km">Krav Maga</strong></h2>';
      h += '<button type="button" class="btn btn-dark" data-action="toggle-day" data-day="' + it.key + '" aria-pressed="' + (isDone ? "true" : "false") + '">' +
        (isDone ? "Erledigt · rückgängig" : "Als erledigt markieren") + "</button>";
    }
    if (it.key === "di") {
      h += '<button type="button" class="link-btn" data-action="swap-tue">Diese Woche stattdessen: ' + (tueKind(n) === "km" ? "The Skilled One" : "Krav Maga") + "</button>";
    }
    h += "</li>";
    return h;
  }

  /* ---------- Ansicht: Training ---------- */

  function itemRow(sid, gi, ii, it, w) {
    var key = gi + "-" + ii, cid = "c-" + key;
    var checked = w.checks[sid] && w.checks[sid][key];
    var h = '<li class="item">';
    h += '<input type="checkbox" id="' + cid + '" data-change="check" data-session="' + sid + '" data-key="' + key + '"' + (checked ? " checked" : "") + ">";
    h += '<label for="' + cid + '"><span class="item-name">' + esc(it.name) + "</span>";
    if (it.meta) h += '<span class="item-meta">' + esc(it.meta) + "</span>";
    if (it.cue) h += '<span class="item-cue">' + esc(it.cue) + "</span>";
    h += "</label>";
    if (it.video) {
      h += '<a class="icon-btn ring" href="' + esc(it.video) + '" target="_blank" rel="noopener" aria-label="Video zu ' + esc(it.name) + ' ansehen">' + ICON.play + "</a>";
    } else if (it.link === "skills") {
      h += '<a class="icon-btn ring" href="#/skills" aria-label="Zu den Skill-Leitern">' + ICON.stairs + "</a>";
    }
    return h + "</li>";
  }

  function renderTraining(id) {
    var s = PLAN.sessions[id];
    var n = view.week, w = wk(n);
    var isDone = !!w.done[SESSION_DAY[id]];
    var h = "";

    h += '<header class="topbar"><a class="icon-btn square" href="#/woche" aria-label="Zurück zur Woche">' + ICON.left + "</a>";
    h += '<span class="eyebrow">' + esc(s.day) + " · " + esc(s.minutes) + "</span></header>";
    h += '<div class="banner"><h1 class="stack">' + stackName(s.name) + "</h1><p>" + esc(s.focus) + "</p></div>";

    if (s.video) {
      h += '<a class="btn btn-ghost" href="' + esc(s.video.url) + '" target="_blank" rel="noopener">' + ICON.play + esc(s.video.label) + "</a>";
    }

    if (s.timeline) {
      h += '<section class="group"><h2 class="group-title">Ablauf</h2><ul class="items">';
      s.timeline.forEach(function (t) {
        h += '<li class="item"><span class="item-text"><span class="item-name">' + esc(t.label) + '</span><span class="item-cue">' + esc(t.text) + "</span></span>";
        h += '<span class="item-time">' + esc(t.time) + "</span></li>";
      });
      h += "</ul></section>";
    }

    (s.groups || []).forEach(function (g, gi) {
      h += '<section class="group"><h2 class="group-title">' + esc(g.title) + "</h2>";
      if (g.note) h += '<p class="group-note">' + esc(g.note) + "</p>";
      h += '<ul class="items">';
      g.items.forEach(function (it, ii) { h += itemRow(id, gi, ii, it, w); });
      h += "</ul></section>";
    });

    if (s.sports) {
      h += '<fieldset class="group"><legend class="group-title" style="margin-bottom: 8px">Was machst du diese Woche?</legend><div class="items">';
      s.sports.forEach(function (sp, i) {
        h += '<label class="sport"><input type="radio" name="sport" data-change="sport" value="' + esc(sp.name) + '"' + (w.sport === sp.name ? " checked" : "") + ">";
        h += '<span class="sport-text"><span class="item-name">' + esc(sp.name) + '</span><span class="item-cue">' + esc(sp.hint) + "</span></span></label>";
        if (sp.name === CUSTOM_SPORT) {
          h += '<input class="input" type="text" id="sport-custom" data-input="sport-custom" aria-label="Eigene Idee: Was machst du?" placeholder="Was machst du?" maxlength="60" value="' + esc(w.sportCustom || "") + '">';
        }
      });
      h += "</div></fieldset>";
    }

    if (s.rules) {
      h += '<section class="box"><h2 class="group-title">' + esc(s.rules.title) + "</h2><ul>";
      s.rules.items.forEach(function (r) { h += "<li>" + esc(r) + "</li>"; });
      h += "</ul></section>";
    }

    if (s.progression) {
      h += "<details><summary>" + esc(s.progression.title) + '</summary><div class="details-body">';
      s.progression.items.forEach(function (p) {
        h += '<div class="prog"><span class="prog-name">' + esc(p.name) + "</span><ol>";
        p.steps.forEach(function (st) { h += "<li>" + esc(st) + "</li>"; });
        h += "</ol></div>";
      });
      h += "</div></details>";
    }

    h += '<button type="button" class="btn btn-accent" data-action="finish" data-session="' + id + '">' +
      (isDone ? "Erledigt · zurück zur Woche" : "Training abschliessen") + "</button>";
    return h;
  }

  /* ---------- Ansicht: Skill-Leitern ---------- */

  function renderSkills() {
    var h = '<header><h1 class="title">Skill-Leitern</h1></header>';
    h += '<p class="small muted">' + esc(PLAN.ladderRule) + "</p>";
    PLAN.ladders.forEach(function (l) {
      var total = l.stages.length, n = stageOf(l.id), finished = n > total;
      h += '<article class="card">';
      h += '<div class="card-head"><h2 class="card-title">' + esc(l.name) + '</h2><span class="eyebrow">' +
        (finished ? "Alle " + total + " geschafft" : "Stufe " + n + " von " + total) + "</span></div>";
      h += segments(total, n - 1, finished ? 0 : n);
      if (!finished) {
        h += '<div><div class="now-label">Jetzt dran</div><div class="now-text">' + esc(l.stages[n - 1]) + "</div></div>";
      }
      h += '<div class="btn-row">';
      if (!finished) h += '<button type="button" class="btn btn-ghost" data-action="ladder-up" data-ladder="' + l.id + '">Stufe geschafft</button>';
      if (n > 1) h += '<button type="button" class="btn btn-ghost" style="flex: 0 0 auto" data-action="ladder-down" data-ladder="' + l.id + '" aria-label="' + esc(l.name) + ': eine Stufe zurück">Zurück</button>';
      h += "</div>";
      h += '<details><summary>Alle Stufen</summary><div class="details-body"><ol class="stages">';
      l.stages.forEach(function (st, i) {
        h += '<li class="' + (i + 1 < n ? "done" : i + 1 === n ? "current" : "") + '">' + esc(st) + "</li>";
      });
      h += "</ol></div></details></article>";
    });
    return h;
  }

  /* ---------- Ansicht: Basics ---------- */

  function renderBasics() {
    var b = PLAN.basics || {};
    var h = '<header><h1 class="title">Basics</h1></header>';
    if (b.intro) h += '<p class="small muted">' + esc(b.intro) + "</p>";
    h += '<div class="basics">';
    if (b.tiles && b.tiles.length) {
      h += '<div class="tiles">';
      b.tiles.forEach(function (t) {
        h += '<article class="tile"><h2 class="tile-label">' + esc(t.label) + '</h2><div class="tile-value">' + esc(t.value) + "</div><p>" + esc(t.text) + "</p></article>";
      });
      h += "</div>";
    }
    (b.cards || []).forEach(function (c) {
      var cls = c.style === "optional" ? " optional" : c.style === "alert" ? " alert" : "";
      h += '<article class="info' + cls + '"><div class="info-head"><h2 class="info-title">' + esc(c.title) + "</h2>";
      if (c.tag) h += '<span class="info-tag">' + esc(c.tag) + "</span>";
      h += '</div><p class="info-text">' + esc(c.text) + "</p></article>";
    });
    h += "</div>";
    return h;
  }

  /* ---------- Ansicht: Wochenbericht ---------- */

  function buildMessage(n) {
    var w = wk(n), lines = [], doneT = [], open = [];
    COUNTED.forEach(function (k) {
      var it = dayItem(k, n);
      var t = it.session ? it.title : "Krav Maga (" + DAY_LABEL[k] + ")";
      (w.done[k] ? doneT : open).push(t);
    });
    lines.push("Woche " + n + ": " + doneT.length + " von 6 Trainings erledigt.");
    if (doneT.length) lines.push("Erledigt: " + doneT.join(", "));
    if (open.length) lines.push("Offen: " + open.join(", "));
    if (w.done.bonus) lines.push("Bonus: The Short One gemacht");
    var sp = sportLabel(w);
    if (sp) lines.push("The Long One: " + sp);
    if (w.feeling) lines.push("Gefühl: " + w.feeling + " von 5");
    if (w.knee) lines.push("Knie: " + w.knee);
    if (w.skills.length) lines.push("Skills: " + w.skills.join(", ") + " geschafft");
    if (w.note) lines.push("Notiz: " + w.note);
    return lines.join("\n");
  }
  function waLink(n) { return "https://wa.me/?text=" + encodeURIComponent(buildMessage(n)); }

  function renderReport() {
    var n = view.week, w = wk(n), h = "";
    h += '<header class="head-row"><h1 class="title">Wochenbericht</h1></header>';
    h += weekNav(n);

    h += '<div class="summary"><div class="summary-num">' + doneCount(n) + '/6</div><div class="summary-text"><strong>Trainings erledigt</strong>';
    h += '<span class="small muted">' + (w.skills.length ? esc(w.skills.join(", ")) + " geschafft" : "Noch keine neue Stufe in dieser Woche") + "</span></div></div>";

    h += '<div class="field"><label class="label" for="sport">The Long One: Sportart</label><select class="input" id="sport" data-change="sport-select">';
    h += '<option value="">Noch nicht gewählt</option>';
    PLAN.sessions.long.sports.forEach(function (sp) {
      var text = sp.name === CUSTOM_SPORT && w.sportCustom ? w.sportCustom : sp.name;
      h += '<option value="' + esc(sp.name) + '"' + (w.sport === sp.name ? " selected" : "") + ">" + esc(text) + "</option>";
    });
    h += "</select></div>";

    h += '<fieldset><legend class="label">Gefühl diese Woche (1 = müde, 5 = top)</legend><div class="choices c5">';
    for (var i = 1; i <= 5; i++) {
      h += '<button type="button" class="choice" data-action="feeling" data-value="' + i + '" aria-pressed="' + (w.feeling === i ? "true" : "false") + '">' + i + "</button>";
    }
    h += "</div></fieldset>";

    h += '<fieldset><legend class="label">Knie diese Woche</legend><div class="choices c3">';
    KNEE.forEach(function (k) {
      h += '<button type="button" class="choice" data-action="knee" data-value="' + esc(k) + '" aria-pressed="' + (w.knee === k ? "true" : "false") + '">' + esc(k) + "</button>";
    });
    h += "</div></fieldset>";

    h += '<div class="field"><label class="label" for="note">Notiz (freiwillig)</label>';
    h += '<textarea class="input" id="note" data-input="note" maxlength="300">' + esc(w.note || "") + "</textarea></div>";

    h += '<div class="field"><h2 class="label">Nachricht an Trainer</h2><p class="message" id="message">' + esc(buildMessage(n)) + "</p></div>";
    h += '<a class="btn btn-accent" id="send" href="' + esc(waLink(n)) + '" target="_blank" rel="noopener">Per WhatsApp senden' + ICON.send + "</a>";
    h += '<button type="button" class="btn btn-ghost" data-action="copy">Text kopieren</button>';
    h += '<p class="toast" id="toast" role="status"></p>';

    h += '<details><summary>Einstellungen</summary><div class="details-body">';
    h += '<div class="field"><label class="label" for="start">Start von Woche 1 (Montag)</label><input class="input" type="date" id="start" data-change="start" value="' + esc(state.start) + '"></div>';
    h += '<fieldset><legend class="label">Farbe</legend><div class="swatches">';
    ACCENTS.forEach(function (c, i) {
      var active = (state.accent || ACCENTS[0]) === c;
      h += '<button type="button" class="swatch" data-action="accent" data-value="' + c + '" style="background: ' + c + '" aria-pressed="' + (active ? "true" : "false") + '" aria-label="Farbe ' + (i + 1) + '"></button>';
    });
    h += "</div></fieldset>";
    h += '<button type="button" class="btn btn-ghost" data-action="reset">Alle Häkchen löschen</button>';
    h += '<p class="small muted">Alles wird nur auf diesem Gerät gespeichert.</p>';
    h += '<p class="small muted" id="version"></p>';
    h += "</div></details>";
    return h;
  }

  function refreshMessage() {
    var m = document.getElementById("message"), s = document.getElementById("send");
    if (m) m.textContent = buildMessage(view.week);
    if (s) s.setAttribute("href", waLink(view.week));
  }
  function toast(text) {
    var t = document.getElementById("toast");
    if (t) t.textContent = text;
  }

  /* ---------- Routing ---------- */

  function currentRoute() {
    var parts = window.location.hash.replace(/^#\/?/, "").split("/");
    var page = parts[0] || "woche";
    if (page === "training" && PLAN.sessions[parts[1]]) return { page: "training", id: parts[1] };
    if (page === "skills" || page === "bericht") return { page: page };
    if (page === "basics" && PLAN.basics) return { page: page };
    return { page: "woche" };
  }

  function render() {
    var r = currentRoute();
    var cur = currentWeek();
    if (view.week > cur) view.week = cur;
    var html = r.page === "training" ? renderTraining(r.id)
      : r.page === "skills" ? renderSkills()
      : r.page === "basics" ? renderBasics()
      : r.page === "bericht" ? renderReport()
      : renderHome();
    app.className = "app" + (r.page === "training" ? " no-nav" : "");
    app.innerHTML = html;
    nav.hidden = r.page === "training";
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      if (a.getAttribute("data-tab") === r.page) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title = r.page === "training" ? sessionTitle(r.id) : r.page === "skills" ? "Skill-Leitern" : r.page === "basics" ? "Basics" : r.page === "bericht" ? "Wochenbericht" : "Train the Machine";
    if (r.page === "bericht") showVersion();
  }

  /* Zeigt in den Einstellungen, welche Fassung auf diesem Gerät gespeichert ist (Nummer aus sw.js). */
  function showVersion() {
    if (!window.caches || !window.caches.keys) return;
    window.caches.keys().then(function (keys) {
      var nums = keys.map(function (k) { var m = /^trainthemachine-v(\d+)$/.exec(k); return m ? +m[1] : 0; });
      var v = Math.max.apply(null, nums.concat([0]));
      var el = document.getElementById("version");
      if (el && v) el.textContent = "Version " + v;
    }).catch(function () { /* ohne Anzeige weiter */ });
  }

  function applyAccent() {
    var c = ACCENTS.indexOf(state.accent) >= 0 ? state.accent : ACCENTS[0];
    document.documentElement.style.setProperty("--accent", c);
  }

  /* ---------- Aktionen ---------- */

  var actions = {
    "week-prev": function () { if (view.week > 1) view.week--; },
    "week-next": function () { if (view.week < currentWeek()) view.week++; },
    "week-current": function () { view.week = currentWeek(); },
    "toggle-day": function (el) {
      var w = wk(view.week), key = el.getAttribute("data-day");
      w.done[key] = !w.done[key];
    },
    "swap-tue": function () {
      var w = wk(view.week);
      w.tue = tueKind(view.week) === "km" ? "skilled" : "km";
    },
    "finish": function (el) {
      var id = el.getAttribute("data-session"), w = wk(view.week);
      w.done[SESSION_DAY[id]] = true;
      if (id === "skilled") w.tue = "skilled";
      save();
      window.location.hash = "#/woche";
      return false;
    },
    "ladder-up": function (el) {
      var l = ladderById(el.getAttribute("data-ladder")), n = stageOf(l.id);
      if (n > l.stages.length) return;
      wk(currentWeek()).skills.push(l.name + " Stufe " + n);
      state.ladders[l.id] = n + 1;
    },
    "ladder-down": function (el) {
      var l = ladderById(el.getAttribute("data-ladder")), n = stageOf(l.id);
      if (n <= 1) return;
      state.ladders[l.id] = n - 1;
      var entry = l.name + " Stufe " + (n - 1);
      Object.keys(state.weeks).forEach(function (k) {
        var list = state.weeks[k] && state.weeks[k].skills;
        var i = list ? list.lastIndexOf(entry) : -1;
        if (i >= 0) list.splice(i, 1);
      });
    },
    "feeling": function (el) {
      var w = wk(view.week), v = +el.getAttribute("data-value");
      w.feeling = w.feeling === v ? 0 : v;
    },
    "knee": function (el) {
      var w = wk(view.week), v = el.getAttribute("data-value");
      w.knee = w.knee === v ? "" : v;
    },
    "accent": function (el) {
      state.accent = el.getAttribute("data-value");
      applyAccent();
    },
    "copy": function () {
      var text = buildMessage(view.week);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { toast("Text kopiert."); }, function () { toast("Kopieren hat nicht geklappt."); });
      } else {
        toast("Kopieren wird auf diesem Gerät nicht unterstützt.");
      }
      return false;
    },
    "reset": function () {
      if (!window.confirm("Wirklich alle Häkchen, Stufen und Berichte auf diesem Gerät löschen?")) return false;
      try { window.localStorage.removeItem(KEY); } catch (e) { /* nichts zu löschen */ }
      memory = null;
      state = load();
      view.week = currentWeek();
      applyAccent();
    }
  };

  function ladderById(id) {
    for (var i = 0; i < PLAN.ladders.length; i++) if (PLAN.ladders[i].id === id) return PLAN.ladders[i];
    return PLAN.ladders[0];
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!el || el.disabled) return;
    var fn = actions[el.getAttribute("data-action")];
    if (!fn) return;
    if (fn(el) === false) return;
    save();
    render();
  });

  document.addEventListener("change", function (e) {
    var el = e.target, kind = el.getAttribute && el.getAttribute("data-change");
    if (!kind) return;
    var w = wk(view.week);
    if (kind === "check") {
      var sid = el.getAttribute("data-session");
      if (!w.checks[sid]) w.checks[sid] = {};
      w.checks[sid][el.getAttribute("data-key")] = el.checked;
      save();
    } else if (kind === "sport") {
      w.sport = el.value;
      save();
    } else if (kind === "sport-select") {
      w.sport = el.value;
      save();
      refreshMessage();
    } else if (kind === "start") {
      var d = parseIso(el.value);
      if (d) {
        state.start = iso(mondayOf(d));
        view.week = currentWeek();
        save();
        render();
      }
    }
  });

  document.addEventListener("input", function (e) {
    var el = e.target, kind = el.getAttribute && el.getAttribute("data-input");
    if (!kind) return;
    var w = wk(view.week);
    if (kind === "note") {
      w.note = el.value.trim();
      save();
      refreshMessage();
    } else if (kind === "sport-custom") {
      w.sportCustom = el.value.trim();
      w.sport = CUSTOM_SPORT;
      var radios = document.querySelectorAll('input[name="sport"]');
      Array.prototype.forEach.call(radios, function (r) { r.checked = r.value === CUSTOM_SPORT; });
      save();
    }
  });

  window.addEventListener("hashchange", function () {
    render();
    window.scrollTo(0, 0);
  });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && currentRoute().page === "woche") {
      view.week = currentWeek();
      render();
    }
  });

  applyAccent();
  save();
  render();

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    var sw = navigator.serviceWorker;
    var registration = null;
    var hadController = !!sw.controller;

    /* Eine neue Fassung hat übernommen, während die App offen war: einmal neu laden.
       Alle Einträge sind bereits gespeichert, es geht nichts verloren. */
    sw.addEventListener("controllerchange", function () {
      if (!hadController) { hadController = true; return; }
      /* Direkt nach dem Start sind die Dateien schon frisch vom Server geladen: kein Neuladen nötig. */
      if (window.performance && window.performance.now() < 8000) return;
      var last = 0;
      try { last = +window.sessionStorage.getItem("tm.reload") || 0; } catch (e) { /* ohne Schutz weiter */ }
      if (Date.now() - last < 10000) return;
      try { window.sessionStorage.setItem("tm.reload", String(Date.now())); } catch (e) { /* egal */ }
      window.location.reload();
    });

    function checkForUpdate() {
      if (registration) registration.update().catch(function () { /* kein Netz: später wieder */ });
    }

    window.addEventListener("load", function () {
      sw.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
        registration = reg;
        checkForUpdate();
      }).catch(function () { /* ohne Offline-Modus weiter */ });
    });

    /* Auf dem Handy bleibt die App oft tagelang im Hintergrund offen: beim Zurückkehren prüfen. */
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) checkForUpdate();
    });
  }
})();
