/* Hub de proyectos de la one-page: una tarjeta por caso publicado de data/casos.json */
(function () {
  "use strict";

  var D = window.CasesData;
  var esc = D.esc;

  // Xifres clau de la targeta (data/casos.json → card.kpis): grans, en display
  function kpis(c, lang) {
    var list = ((c.card && c.card.kpis) || []).filter(function (k) { return D.has(k.value); });
    if (!list.length) return "";
    return '<ul class="card-kpis">' + list.slice(0, 3).map(function (k) {
      return '<li><span class="card-kpi-value">' + D.value(k.value, lang) + '</span><span class="card-kpi-label">' + esc(D.tr(k.label, lang)) + "</span></li>";
    }).join("") + "</ul>" +
      (c.card.source ? '<p class="card-source">' + esc(D.tr(c.card.source, lang)) + "</p>" : "");
  }

  function card(c, lang, t, tp) {
    var link = '<a class="project-link" href="' + esc(D.url(c)) + '">' + esc(tp.viewCase) + '<svg aria-hidden="true"><use href="#i-arrow"/></svg></a>';
    return '<article class="project-card case-card">' +
      '<div class="case-card-top">' +
        '<span class="case-card-icon" aria-hidden="true"><svg><use href="#i-' + esc(c.icon || "chart") + '"/></svg></span>' +
        D.status(c.status, t) +
      "</div>" +
      "<h3>" + esc(D.tr(c.title, lang)) + "</h3>" +
      '<dl class="case-card-facts">' +
        "<div><dt>" + esc(tp.problem) + "</dt><dd>" + esc(D.tr(c.card.problem, lang)) + "</dd></div>" +
        (c.card.execution ? "<div><dt>" + esc(tp.execution || "") + "</dt><dd>" + esc(D.tr(c.card.execution, lang)) + "</dd></div>" : "") +
        (D.has(c.card.result) ? "<div><dt>" + esc(tp.result) + "</dt><dd>" + D.value(c.card.result, lang) + "</dd></div>" : "") +
      "</dl>" +
      kpis(c, lang) +
      link +
    "</article>";
  }

  // Taula "La xifra que llueix i la xifra real" (textos a content.js)
  function figures(f) {
    var box = document.getElementById("real-figures");
    if (!box) return;
    box.innerHTML = '<table class="kpi-table figures-table"><caption>' + esc(f.title) + "</caption><thead><tr>" +
      f.head.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      f.rows.map(function (r) {
        return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>";
      }).join("") + "</tbody></table>";
    box.setAttribute("aria-label", f.title);
  }

  function render() {
    var grid = document.getElementById("projects");
    if (!grid) return;
    var lang = window.Site.lang();
    var dict = window.Site.dict();
    figures(dict.figures);
    D.load().then(function () {
      grid.innerHTML = D.published().map(function (c) { return card(c, lang, dict.cases, dict.portfolio); }).join("");
    }).catch(function () {
      grid.innerHTML = '<p class="projects-empty" role="alert">' + esc(dict.cases.loadError) + "</p>";
    });
  }

  document.addEventListener("langchange", render);
})();
