/*
 * Plantilla de página de caso de estudio (un solo layout para todos los casos).
 * Cada casos/<id>.html solo define sus metadatos SEO y <body data-case="<id>">;
 * el contenido sale de data/casos.json.
 */
(function () {
  "use strict";

  var D = window.CasesData;
  var esc = D.esc;
  var caseId = document.body.getAttribute("data-case");
  var PHASES = ["audit_done", "in_progress", "measured"];

  function list(items, cls) {
    if (!items || !items.length) return "";
    return '<ul class="' + cls + '">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }

  function phases(c, t) {
    var current = PHASES.indexOf(c.status);
    return '<ol class="phases" aria-label="' + esc(t.phasesLabel) + '">' +
      t.phases.map(function (name, i) {
        // Una fase se marca como completada; "en ejecución" todavía no lo está
        var state = i < current || (i === current && c.status !== "in_progress") ? "done" : (i <= current + 1 ? "next" : "todo");
        return '<li class="phase phase--' + state + '"' + (i === current ? ' aria-current="step"' : "") + ">" +
          '<span class="phase-dot" aria-hidden="true">' + (state === "done" ? "✓" : i + 1) + "</span>" +
          "<span>" + esc(name) + "</span></li>";
      }).join("") + "</ol>";
  }

  function hero(c, lang, t) {
    var tools = (c.tools || []).map(function (x) { return '<li class="chip">' + esc(x) + "</li>"; }).join("");
    return '<header class="case-hero">' +
      '<div class="hero-bg" aria-hidden="true"></div>' +
      '<div class="container case-hero-inner">' +
        '<nav class="breadcrumb" aria-label="' + esc(t.breadcrumbLabel) + '"><ol>' +
          '<li><a href="../#hero">' + esc(t.home) + "</a></li>" +
          '<li><a href="../#portfolio">' + esc(t.projects) + "</a></li>" +
          '<li aria-current="page">' + esc(D.tr(c.shortTitle, lang)) + "</li>" +
        "</ol></nav>" +
        '<div class="case-hero-top">' + D.status(c.status, t) + '<span class="case-kind">' + esc(t.caseStudy) + "</span></div>" +
        '<h1 class="case-title">' + esc(D.tr(c.title, lang)) + "</h1>" +
        (c.subtitle ? '<p class="case-subtitle">' + esc(D.tr(c.subtitle, lang)) + "</p>" : "") +
        phases(c, t) +
        '<dl class="case-meta">' +
          "<div><dt>" + esc(t.role) + "</dt><dd>" + esc(D.tr(c.role, lang)) + " · " + esc(c.company) + "</dd></div>" +
          (c.period ? "<div><dt>" + esc(t.period) + "</dt><dd>" + D.value(c.period, lang) + "</dd></div>" : "") +
          '<div class="case-meta-tools"><dt>' + esc(t.tools) + '</dt><dd><ul class="chips">' + tools + "</ul></dd></div>" +
        "</dl>" +
      "</div></header>";
  }

  function block(id, title, inner, alt) {
    return '<section class="case-section' + (alt ? " case-section--alt" : "") + '" id="' + id + '" aria-labelledby="' + id + '-h">' +
      '<div class="container case-container">' +
        '<h2 id="' + id + '-h">' + esc(title) + "</h2>" + inner +
      "</div></section>";
  }

  // Llista "etiqueta + text" (resum, troballes i dades)
  function pairs(items) {
    return '<ul class="findings">' + items.map(function (x) {
      return "<li><strong>" + esc(x[0]) + "</strong><span>" + esc(x[1]) + "</span></li>";
    }).join("") + "</ul>";
  }
  function areas(list, lang) {
    return pairs(list.map(function (f) { return [D.tr(f.area, lang), D.tr(f.text, lang)]; }));
  }

  // Taula de KPIs: abans → després si hi ha mesura; si no, només el punt de partida
  function results(c, lang, t) {
    var list = D.kpis(c);
    if (!list.length) return "";
    var measured = list.some(function (k) { return k.state === "measured"; });
    var goal = list.some(function (k) { return k.benchmark || k.target; });
    var sources = list.map(function (k) { return D.tr(k.source, lang); });
    var oneSource = sources.every(function (x) { return x === sources[0]; });
    var arrow = '<td class="kpi-arrow" aria-hidden="true">';
    var col = function (x) { return '<th scope="col">' + esc(x) + "</th>"; };
    var rows = list.map(function (k, i) {
      return '<tr><th scope="row">' + esc(D.tr(k.label, lang)) + "</th><td>" + D.value(k.before, lang) + "</td>" +
        (measured ? arrow + (D.has(k.after) ? "→" : "") + "</td><td>" + D.value(k.after, lang) + "</td>" : "") +
        (goal ? "<td>" + (D.value(k.benchmark || k.target, lang) || "—") + "</td>" : "") +
        (oneSource ? "" : "<td>" + esc(sources[i]) + ", " + D.value(k.period.before, lang) + "</td>") + "</tr>";
    }).join("");
    return '<div class="kpi-table-wrap" tabindex="0" role="region" aria-labelledby="kpi-caption"><table class="kpi-table">' +
      '<caption id="kpi-caption">' + esc(measured ? t.tableCaption : t.baselineCaption) + "</caption>" +
      "<thead><tr>" + col(t.kpi) + (measured ? col(t.before) + arrow + "</td>" + col(t.after) : col(t.baseline)) +
      (goal ? col(measured ? t.benchmark : t.target) : "") + (oneSource ? "" : col(t.source)) + "</tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      (oneSource ? '<p class="case-note">' + esc(sources[0]) + "</p>" : "");
  }

  // Cada bloc surt només si el cas en té contingut
  function body(c, lang, t, tp) {
    var out = "";
    var card = c.card;
    out += block("summary", t.summary, pairs([[tp.problem, D.tr(card.problem, lang)], [tp.execution, D.tr(card.execution, lang)], [tp.result, D.tr(card.result, lang)]]));

    if (c.context) out += block("context", t.context, '<div class="prose">' + D.tr(c.context, lang).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>");

    if (c.baseline) {
      out += block("baseline", t.baseline, '<ul class="stats">' + c.baseline.map(function (b) {
        return '<li class="stat"><span class="stat-value">' + D.value(b.value, lang) + '</span><span class="stat-label">' + esc(D.tr(b.label, lang)) + "</span></li>";
      }).join("") + "</ul>" + (c.findings ? "<h3>" + esc(t.findings) + "</h3>" + areas(c.findings, lang) : ""), true);
    }

    if (c.data) out += block("data", t.data, areas(c.data, lang), true);

    if (c.actions) {
      out += block("actions", t.actions, '<ul class="actions">' + c.actions.map(function (a) {
        var tag = a.done ? '<span class="action-state action-state--done">' + esc(t.done) + "</span>"
                         : '<span class="action-state action-state--planned">' + esc(t.planned) + "</span>";
        return '<li class="' + (a.done ? "is-done" : "is-planned") + '"><span>' + esc(D.tr(a.text, lang)) + "</span>" + tag + "</li>";
      }).join("") + "</ul>");
    }

    if (c.decision) out += block("decision", t.decision, '<div class="prose"><p>' + esc(D.tr(c.decision, lang)) + "</p></div>");

    var table = results(c, lang, t);
    if (table) out += block("results", D.kpis(c).some(function (k) { return k.state === "measured"; }) ? t.results : t.tracking, table, true);

    if (c.notWorking) {
      out += block("limits", t.notWorking, list(D.tr(c.notWorking, lang), "check-list") +
        (c.nextReading ? '<p class="case-note">' + esc(t.nextReading) + ": " + esc(D.month(c.nextReading, lang)) + "</p>" : ""));
    }

    if (c.learnings) {
      out += block("learnings", t.learningsAndNext, '<div class="learn-grid">' +
        '<div class="learn-card"><h3>' + esc(t.learnings) + "</h3>" + list(D.tr(c.learnings, lang), "check-list") + "</div>" +
        '<div class="learn-card"><h3>' + esc(t.next) + "</h3>" + list(D.tr(c.next, lang), "check-list") + "</div></div>");
    }
    return out;
  }

  function pager(c, lang, t) {
    var pub = D.published();
    var i = pub.indexOf(c);
    var links = "";
    if (pub.length > 1) {
      var prev = pub[(i - 1 + pub.length) % pub.length];
      var next = pub[(i + 1) % pub.length];
      links = '<div class="pager">' +
        '<a class="pager-link" href="' + esc(D.url(prev)) + '" rel="prev"><span>← ' + esc(t.prev) + "</span><strong>" + esc(D.tr(prev.title, lang)) + "</strong></a>" +
        '<a class="pager-link pager-link--next" href="' + esc(D.url(next)) + '" rel="next"><span>' + esc(t.nextCase) + " →</span><strong>" + esc(D.tr(next.title, lang)) + "</strong></a>" +
      "</div>";
    }
    return '<nav class="case-nav" aria-label="' + esc(t.caseNavLabel) + '"><div class="container case-container">' + links +
      '<div class="case-back">' +
        '<a class="btn btn-primary" href="../#portfolio"><span>← ' + esc(t.backProjects) + "</span></a>" +
        '<a class="btn btn-outline" href="../#' + esc(c.cv ? c.cv.experience : "experience") + '">' + esc(t.backCv) + "</a>" +
      "</div></div></nav>";
  }

  function render(lang, dict) {
    var mount = document.getElementById("case-root");
    var t = dict.cases;
    var c = D.find(caseId);
    if (!c || !c.published) {
      mount.innerHTML = '<div class="container case-container case-empty"><h1>' + esc(t.notFound) + '</h1><p><a class="btn btn-primary" href="../#portfolio">← ' + esc(t.backProjects) + "</a></p></div>";
      return;
    }
    document.title = D.tr(c.title, lang) + " · " + t.caseStudy + " · Andrés Roldán Baldó";
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", D.tr(c.card.result, lang));
    mount.innerHTML = hero(c, lang, t) + body(c, lang, t, dict.portfolio) + pager(c, lang, t);
    if (window.Site && window.Site.fit) window.Site.fit();
  }

  function update() {
    var lang = window.Site.lang();
    var dict = window.Site.dict();
    D.load().then(function () { render(lang, dict); }).catch(function () {
      // Sin datos, deja el h1 estático del HTML y avisa
      var mount = document.getElementById("case-root");
      var old = mount.querySelector(".case-error");
      if (old) old.remove();
      mount.insertAdjacentHTML("beforeend", '<p class="container case-container case-error" role="alert">' + esc(dict.cases.loadError) + "</p>");
    });
  }

  document.addEventListener("langchange", update);
})();
