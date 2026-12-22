/* Plantilles del tema 1. Els textos i les xifres arriben de data/. */
"use strict";
const { quadrats, clics } = require("./grafics");

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llista = (xs, f) => xs.map(f).join("\n");

function enllacos(xs, c, classe) {
  return `<ul class="${classe}">` + xs.map((e) => `<li><a href="${esc(e.url || c.arrel + e.fitxer)}">${esc(e.text)}</a></li>`).join("") + "</ul>";
}

function document(c, cos) {
  const { d, recursos } = c;
  return `<!doctype html>
<html lang="${c.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.meta.titol)}</title>
<meta name="description" content="${esc(d.meta.descripcio)}">
<meta name="theme-color" content="#A8C8E6">
<link rel="icon" href="${c.arrel}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${recursos}lletra/familjen-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${recursos}estils.css">
<script src="${recursos}clics.js" defer></script>
</head>
<body>
${cos}
</body>
</html>
`;
}

function capcalera(c) {
  const { d } = c;
  return `<header class="capcalera">
<a class="nom" href="#inici">${esc(d.nom)}</a>
<nav aria-label="${esc(d.menu.etiqueta)}">
<ul class="menu">
${llista(["projectes", "experiencia", "eines", "contacte"], (id) => `<li><a href="#${id}">${esc(d[id].titol)}</a></li>`)}
</ul>
<ul class="idiomes" aria-label="${esc(d.menu.idioma)}">
${llista(c.idiomes, (i) => `<li><a href="../${i.codi}/" lang="${i.codi}" hreflang="${i.codi}"${i.codi === c.idioma ? ' aria-current="true"' : ""}><abbr title="${i.nom}">${i.codi.toUpperCase()}</abbr></a></li>`)}
</ul>
</nav>
</header>`;
}

function targetes(p) {
  const { email, geo, ia, crm, mercats } = p;
  const node = (n, classe) => `<div class="node${classe}"><strong>${esc(n.nom)}</strong><span>${esc(n.detall)}</span></div>`;
  const fil = '<span class="fil" aria-hidden="true"></span>';
  return `<article class="targeta ampla clau">
<div class="cap"><h3>${esc(email.titol)}</h3><p>${esc(email.text)}</p></div>
<div class="resultat">
<p class="gran"><strong>${esc(email.xifra)}</strong> <span>${esc(email.peu)}</span></p>
<div class="blocs">
${llista(email.blocs, (b) => `<figure>${quadrats([{ n: b.marcats, classe: "q-marcat" }, { n: b.total - b.marcats, classe: "q-buit" }], 25)}<figcaption>${esc(b.text)}</figcaption></figure>`)}
</div>
</div>
</article>

<article class="targeta">
<h3>${esc(geo.titol)}</h3>
<ul class="files">
${llista(geo.files, (f) => `<li><span>${esc(f.nom)}</span> <span>${esc(f.valor)}</span>${quadrats([{ n: f.marcats, classe: "q-marcat" }, { n: f.total - f.marcats, classe: "q-buit" }], f.total)}</li>`)}
</ul>
<p>${esc(geo.text)}</p>
</article>

<article class="targeta">
<h3>${esc(ia.titol)}</h3>
<ul class="skills">
${llista(ia.llista, (x) => `<li>${esc(x)}</li>`)}
</ul>
<p>${esc(ia.text)}</p>
</article>

<article class="targeta ampla">
<div class="cap"><h3>${esc(crm.titol)}</h3><p>${esc(crm.text)}</p></div>
<figure class="flux" aria-label="${esc(crm.diagrama.descripcio)}">
${node(crm.diagrama.origen, " origen")}
${llista(crm.diagrama.camins, ([a, b]) => `${fil}${node(a, "")}${fil}${node(b, " final")}`)}
</figure>
</article>

<article class="targeta sencera">
<h3>${esc(mercats.titol)}</h3>
<div>${quadrats(mercats.trams.map((n, i) => ({ n, classe: ["q-clau", "q-marcat", "q-buit"][i] })), mercats.trams.reduce((a, b) => a + b))}<p>${esc(mercats.text)}</p></div>
</article>`;
}

function destacat(x) {
  const { taula, clics: k } = x;
  return `<section class="destacat" id="email">
<h2>${esc(x.titol)}</h2>
<div class="columnes">
<div class="apartats">
${llista(x.apartats, (a) => `<div><h3>${esc(a.titol)}</h3><p>${esc(a.text)}</p></div>`)}
</div>
<div class="taula"><table>
<thead><tr>${taula.cap.map((t) => `<th scope="col">${esc(t)}</th>`).join("")}</tr></thead>
<tbody>
${llista(taula.files, (f) => `<tr${f.principal ? ' class="principal"' : ""}><th scope="row">${esc(f.nom)}</th>${f.valors.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`)}
</tbody>
</table></div>
</div>
<div class="clics" data-clics="${esc(JSON.stringify([k.tots, k.nomesReals]))}">
<div class="clics-cap">
<div aria-live="polite"><h3>${esc(k.tots.titol)}</h3><p>${esc(k.tots.text)}</p></div>
<button type="button" aria-pressed="false" hidden>${esc(k.tots.boto)}</button>
</div>
${clics(k.total, k.reals, esc(k.descripcio))}
<noscript><p>${esc(k.nomesReals.titol)}. ${esc(k.nomesReals.text)}</p></noscript>
</div>
</section>`;
}

function portada(c) {
  const { d } = c;
  return document(c, `${capcalera(c)}
<main>
<section class="inici" id="inici">
<h1>${d.inici.titol.map(esc).join("<br>")}</h1>
<div class="entrada">
<p class="qui">${esc(d.inici.qui)}</p>
<div><p>${esc(d.inici.text)}</p>
${enllacos(d.inici.enllacos, c, "enllacos")}</div>
</div>
</section>

<section class="projectes" id="projectes">
<h2>${esc(d.projectes.titol)}</h2>
<div class="graella">
${targetes(d.projectes)}
</div>
</section>

${destacat(d.destacat)}

<section class="experiencia" id="experiencia">
<h2>${esc(d.experiencia.titol)}</h2>
<ul>
${llista(d.experiencia.files, (f) => `<li><div><h3>${esc(f.titol)}</h3><p>${esc(f.lloc)}</p></div><p>${f.dates.map(esc).join("<br>")}</p><p>${esc(f.text)}</p></li>`)}
</ul>
</section>

<section class="eines" id="eines">
<h2>${esc(d.eines.titol)}</h2>
<div class="grups">
${llista(d.eines.grups, (g) => `<div><h3>${esc(g.titol)}</h3><p>${esc(g.text)}</p></div>`)}
</div>
</section>
</main>

<footer id="contacte">
<h2>${esc(d.contacte.titol)}</h2>
${enllacos(d.contacte.enllacos, c, "enllacos")}
</footer>`);
}

module.exports = { portada };
