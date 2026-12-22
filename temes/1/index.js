/* Plantilles del tema 1. Els textos i les xifres arriben de data/. */
"use strict";
const { quadrats, clics } = require("./grafics");

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Text amb **èmfasi** i `codi`.
const ric = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>");
const llista = (xs, f) => xs.map(f).join("\n");

function enllacos(xs, c, classe) {
  return `<ul class="${classe}">` + xs.map((e) => `<li><a href="${esc(e.url || c.arrel + e.fitxer)}">${esc(e.text)}</a></li>`).join("") + "</ul>";
}

function document(c, { titol, descripcio }, cos) {
  const { recursos } = c;
  return `<!doctype html>
<html lang="${c.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titol)}</title>
<meta name="description" content="${esc(descripcio)}">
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
<a class="nom" href="${c.inici}#inici">${esc(d.nom)}</a>
<nav aria-label="${esc(d.menu.etiqueta)}">
<ul class="menu">
${llista(["projectes", "experiencia", "eines", "contacte"], (id) => `<li><a href="${c.inici}#${id}">${esc(d[id].titol)}</a></li>`)}
</ul>
<ul class="idiomes" aria-label="${esc(d.menu.idioma)}">
${llista(c.idiomes, (i) => `<li><a href="${c.arrel}${i.codi}/${c.ruta}" lang="${i.codi}" hreflang="${i.codi}"${i.codi === c.idioma ? ' aria-current="true"' : ""}><abbr title="${i.nom}">${i.codi.toUpperCase()}</abbr></a></li>`)}
</ul>
</nav>
</header>`;
}

// Gràfics que surten a la targeta i a la pàgina del projecte.
const grafics = {
  geo: (x) => `<ul class="files">
${llista(x.files, (f) => `<li><span>${esc(f.nom)}</span> <span>${esc(f.valor)}</span>${quadrats([{ n: f.marcats, classe: "q-marcat" }, { n: f.total - f.marcats, classe: "q-buit" }], f.total)}</li>`)}
</ul>`,
  crm: (x) => {
    const node = (n, classe) => `<div class="node${classe}"><strong>${esc(n.nom)}</strong><span>${esc(n.detall)}</span></div>`;
    const fil = '<span class="fil" aria-hidden="true"></span>';
    return `<figure class="flux" aria-label="${esc(x.diagrama.descripcio)}">
${node(x.diagrama.origen, " origen")}
${llista(x.diagrama.camins, ([a, b]) => `${fil}${node(a, "")}${fil}${node(b, " final")}`)}
</figure>`;
  },
  mercats: (x) => `<div class="tram">${quadrats(x.trams.map((n, i) => ({ n, classe: ["q-clau", "q-marcat", "q-buit"][i] })), x.trams.reduce((a, b) => a + b))}<p>${esc(x.text)}</p></div>`
};

function targetes(p, enllacos) {
  const { email, geo, ia, crm, mercats } = p;
  const titol = (clau) => `<h3><a href="${enllacos[clau]}">${esc(p[clau].titol)}</a></h3>`;
  return `<article class="targeta ampla clau">
<div class="cap">${titol("email")}<p>${esc(email.text)}</p></div>
<div class="resultat">
<p class="gran"><strong>${esc(email.xifra)}</strong> <span>${esc(email.peu)}</span></p>
<div class="blocs">
${llista(email.blocs, (b) => `<figure>${quadrats([{ n: b.marcats, classe: "q-marcat" }, { n: b.total - b.marcats, classe: "q-buit" }], 25)}<figcaption>${esc(b.text)}</figcaption></figure>`)}
</div>
</div>
</article>

<article class="targeta">
${titol("geo")}
${grafics.geo(geo)}
<p>${esc(geo.text)}</p>
</article>

<article class="targeta">
${titol("ia")}
<ul class="skills">
${llista(ia.llista, (x) => `<li>${esc(x)}</li>`)}
</ul>
<p>${esc(ia.text)}</p>
</article>

<article class="targeta ampla">
<div class="cap">${titol("crm")}<p>${esc(crm.text)}</p></div>
${grafics.crm(crm)}
</article>

<article class="targeta sencera">
${titol("mercats")}
${grafics.mercats(mercats)}
</article>`;
}

// "columna": la dels resultats. "primera": text de la primera capçalera, si en té.
function taula(x, primera) {
  return `<div class="taula"><table>
<thead><tr>${primera ? `<th scope="col">${esc(primera)}</th>` : "<td></td>"}${x.cap.map((t) => `<th scope="col">${esc(t)}</th>`).join("")}</tr></thead>
<tbody>
${llista(x.files, (f) => `<tr${f.principal ? ' class="principal"' : ""}><th scope="row">${esc(f.nom)}</th>${f.valors.map((v, i) => `<td${i === x.columna ? ' class="resultat-clau"' : ""}>${esc(v)}</td>`).join("")}</tr>`)}
</tbody>
</table></div>`;
}

function graficClics(k, h) {
  return `<div class="clics" data-clics="${esc(JSON.stringify([k.tots, k.nomesReals]))}">
<div class="clics-cap">
<div aria-live="polite"><${h}>${esc(k.tots.titol)}</${h}><p>${esc(k.tots.text)}</p></div>
<button type="button" aria-pressed="false" hidden>${esc(k.tots.boto)}</button>
</div>
${clics(k.total, k.reals, esc(k.descripcio))}
<noscript><p>${esc(k.nomesReals.titol)}. ${esc(k.nomesReals.text)}</p></noscript>
</div>`;
}

function destacat(x, c) {
  return `<section class="destacat" id="email">
<h2>${esc(x.titol)}</h2>
<div class="columnes">
<div class="apartats">
${llista(x.apartats, (a) => `<div><h3>${esc(a.titol)}</h3><p>${esc(a.text)}</p></div>`)}
</div>
<div class="dreta">
${taula({ ...x.taula, cap: x.taula.cap.slice(1) }, x.taula.cap[0])}
<p class="veure"><a href="${c.enllacos.email}">${esc(c.t.veure)}</a></p>
</div>
</div>
${graficClics(x.clics, "h3")}
</section>`;
}

function peu(c) {
  return `<footer id="contacte">
<h2>${esc(c.d.contacte.titol)}</h2>
${enllacos(c.d.contacte.enllacos, c, "enllacos")}
</footer>`;
}

function portada(c) {
  const { d } = c;
  return document(c, d.meta, `${capcalera(c)}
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
${targetes(d.projectes, c.enllacos)}
</div>
</section>

${destacat(d.destacat, c)}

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

${peu(c)}`);
}

// Pàgina de projecte: mateixos apartats i ordre a totes. Un apartat sense dades no surt.
function projecte(c) {
  const { d, t, p } = c;
  const apartat = (clau, cos) => `<section><h2>${esc(t[clau])}</h2>${cos}</section>`;
  const paragraf = (clau) => apartat(clau, `<p>${ric(p[clau])}</p>`);
  const { resultats: r, metode: m } = p;
  const grafic = p.clau === "email" ? graficClics(d.destacat.clics, "h2") : grafics[p.clau] ? `<div class="grafic">${grafics[p.clau](p.targeta)}</div>` : "";
  const veina = (clau, x) => `<li><a href="../${x.id}/"><span>${esc(t[clau])}</span> <strong>${esc(x.targeta.titol)}</strong></a></li>`;
  return document(c, { titol: p.targeta.titol + ". " + d.nom, descripcio: p.targeta.text }, `${capcalera(c)}
<main>
<article class="destacat projecte">
<h1>${esc(p.targeta.titol)}</h1>
<div class="cos">
${paragraf("situacio")}
${apartat("accions", `<ol>${p.accions.map((a) => `<li>${ric(a)}</li>`).join("")}</ol>`)}
${r ? `<section class="dades"><h2>${esc(t.resultats)}</h2>${r.font ? `<p>${esc(r.font)}</p>` : ""}
${r.taula ? taula(r.taula, "") : `<ul>${r.llista.map((x) => `<li>${ric(x)}</li>`).join("")}</ul>`}</section>` : ""}${m ? `<section class="dades"><h2>${esc(m.titol)}</h2>
<div class="taula metode"><table>
<thead><tr>${m.cap.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead>
<tbody>${m.files.map((f) => `<tr>${f.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody>
</table></div></section>` : ""}
${paragraf("millora")}
${paragraf("eines")}
</div>
${grafic}
</article>
<nav aria-label="${esc(d.projectes.titol)}">
<ul class="veins">
${veina("anterior", c.anterior)}
${veina("seguent", c.seguent)}
</ul>
</nav>
</main>

${peu(c)}`);
}

module.exports = { portada, projecte };
