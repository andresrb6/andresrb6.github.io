/*
 * Genera l'HTML de la web: node scripts/genera.js
 * Textos i dades: data/portada.json i data/projectes.json. Disseny: temes/<tema de config.json>/.
 * L'HTML generat es puja al repositori perquè GitHub Pages el serveixi tal qual.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ARREL = path.join(__dirname, "..");
const IDIOMES = [
  { codi: "ca", nom: "Català" },
  { codi: "es", nom: "Español" },
  { codi: "en", nom: "English" }
];

const llegeix = (f) => JSON.parse(fs.readFileSync(path.join(ARREL, f), "utf8"));
const escriu = (f, text) => {
  fs.mkdirSync(path.dirname(path.join(ARREL, f)), { recursive: true });
  fs.writeFileSync(path.join(ARREL, f), text);
  console.log(f);
};

// Tria l'idioma de cada text { ca, es, en }. En CA i ES, l'espai abans del % no es parteix mai.
function tradueix(v, idioma) {
  if (typeof v === "string") return idioma === "en" ? v : v.replace(/(\d) %/g, "$1\u00a0%");
  if (Array.isArray(v)) return v.map((x) => tradueix(x, idioma));
  if (v && typeof v === "object") {
    if ("ca" in v) {
      for (const { codi } of IDIOMES) if (v[codi] == null) throw new Error("Falta " + codi + ": " + JSON.stringify(v));
      return tradueix(v[idioma], idioma);
    }
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tradueix(x, idioma)]));
  }
  return v;
}

const config = llegeix("config.json");
const BASE = config.url;
const nomTema = String(config.tema);
const tema = require(path.join(ARREL, "temes", nomTema));
const portada = llegeix("data/portada.json");
const { etiquetes, projectes } = llegeix("data/projectes.json");

// Metadades d'una pàgina: ruta és la part de l'adreça que va després de l'idioma.
function meta(codi, ruta, titol, descripcio, dades) {
  return {
    titol, descripcio, tipus: ruta ? "article" : "website",
    url: BASE + codi + "/" + ruta,
    imatge: BASE + "assets/img/og-" + codi + ".png",
    alternatives: alternatives(ruta),
    dades: { "@context": "https://schema.org", "@graph": dades }
  };
}
function alternatives(ruta) {
  return IDIOMES.map((i) => ({ codi: i.codi, url: BASE + i.codi + "/" + ruta }))
    .concat({ codi: "x-default", url: ruta ? BASE + "en/" + ruta : BASE });
}

const PERSONA = BASE + "#person";
function persona(d) {
  const p = d.persona;
  return {
    "@type": "Person", "@id": PERSONA, name: d.nom, alternateName: p.nomComplet, url: BASE, jobTitle: p.carrec,
    worksFor: { "@type": "OrganizationRole", roleName: p.carrec, startDate: p.desDe, worksFor: { "@type": "Organization", name: p.empresa } },
    alumniOf: p.estudis.map((name) => ({ "@type": "CollegeOrUniversity", name })),
    knowsLanguage: IDIOMES.map((i) => i.codi), knowsAbout: p.especialitats, sameAs: p.perfils
  };
}

for (const { codi } of IDIOMES) {
  const d = tradueix(portada, codi);
  const comu = { d, t: tradueix(etiquetes, codi), idioma: codi, idiomes: IDIOMES };
  const ps = tradueix(projectes, codi).map((p) => ({ ...p, targeta: d.projectes[p.clau] }));

  // Portada: "enllacos" porta de cada targeta a la seva pàgina.
  escriu(codi + "/index.html", tema.portada({
    ...comu,
    meta: meta(codi, "", d.meta.titol, d.meta.descripcio, [persona(d), {
      "@type": "WebSite", "@id": BASE + "#website", url: BASE, name: d.nom, inLanguage: codi, author: { "@id": PERSONA }
    }]),
    arrel: "../", recursos: "../temes/" + nomTema + "/", inici: "", ruta: "",
    enllacos: Object.fromEntries(ps.map((p) => [p.clau, p.id + "/"]))
  }));

  ps.forEach((p, i) => escriu(codi + "/" + p.id + "/index.html", tema.projecte({
    ...comu,
    meta: meta(codi, p.id + "/", p.targeta.titol + ". " + d.nom, p.targeta.text, [{
      "@type": "CreativeWork", "@id": BASE + codi + "/" + p.id + "/#project", url: BASE + codi + "/" + p.id + "/",
      name: p.targeta.titol, description: p.targeta.text, inLanguage: codi,
      author: { "@type": "Person", "@id": PERSONA, name: d.nom, url: BASE },
      sourceOrganization: { "@type": "Organization", name: d.persona.empresa }, isPartOf: { "@id": BASE + "#website" }
    }]),
    arrel: "../../", recursos: "../../temes/" + nomTema + "/", inici: "../", ruta: p.id + "/",
    p, anterior: ps[(i + ps.length - 1) % ps.length], seguent: ps[(i + 1) % ps.length]
  })));
}

// Codi que tria l'idioma: ?lang=, el del navegador o, si no és cap dels tres, anglès.
const TRIA = `var idiomes = ${JSON.stringify(IDIOMES.map((i) => i.codi))};
  var demanats = [new URLSearchParams(location.search).get("lang")].concat(navigator.languages || [navigator.language]);
  var tria = demanats.map(function (l) { return String(l).slice(0, 2).toLowerCase(); })
    .filter(function (l) { return idiomes.indexOf(l) !== -1; })[0] || "en";`;

function redireccio(f, { titol, cap, codi, desti }) {
  escriu(f, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titol}</title>
${cap}
<script>
(function () {
  ${TRIA}
  ${codi}
})();
</script>
</head>
<body>
<h1>${titol}</h1>
<ul>
${IDIOMES.map((i) => `<li><a href="${desti(i.codi)}" lang="${i.codi}">${i.nom}</a></li>`).join("\n")}
</ul>
</body>
</html>
`);
}

// Arrel. Les àncores antigues continuen funcionant.
redireccio("index.html", {
  titol: tradueix(portada.meta.titol, "en"),
  cap: `<meta name="description" content="${tradueix(portada.meta.descripcio, "en")}">
<link rel="canonical" href="${BASE}">
${alternatives("").map((a) => `<link rel="alternate" hreflang="${a.codi}" href="${a.url}">`).join("\n")}
<meta property="og:type" content="website">
<meta property="og:title" content="${tradueix(portada.meta.titol, "en")}">
<meta property="og:description" content="${tradueix(portada.meta.descripcio, "en")}">
<meta property="og:url" content="${BASE}">
<meta property="og:image" content="${BASE}assets/img/og-en.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">`,
  codi: `var ancores = { "#portfolio": "#projectes", "#experience": "#experiencia", "#skills": "#eines", "#contact": "#contacte" };
  location.replace(tria + "/" + (location.hash.indexOf("#exp-") === 0 ? "#experiencia" : ancores[location.hash] || ""));`,
  desti: (codi) => codi + "/"
});

// Adreces antigues dels projectes.
for (const p of projectes) {
  redireccio("casos/" + p.antic + ".html", {
    titol: tradueix(portada.projectes[p.clau].titol, "en"),
    cap: `<link rel="canonical" href="${BASE}en/${p.id}/">
<noscript><meta http-equiv="refresh" content="0; url=../en/${p.id}/"></noscript>`,
    codi: `location.replace("../" + tria + "/${p.id}/");`,
    desti: (codi) => "../" + codi + "/" + p.id + "/"
  });
}

// GitHub Pages serveix aquesta pàgina des de qualsevol adreça: les rutes són absolutes.
escriu("404.html", tema.error({ e: llegeix("data/404.json"), nom: portada.nom, arrel: "/", recursos: "/temes/" + nomTema + "/" }));

const rutes = [""].concat(projectes.map((p) => p.id + "/"));
escriu("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${IDIOMES.flatMap((i) => rutes.map((r) => `<url>
<loc>${BASE}${i.codi}/${r}</loc>
${alternatives(r).map((a) => `<xhtml:link rel="alternate" hreflang="${a.codi}" href="${a.url}"/>`).join("\n")}
</url>`)).join("\n")}
</urlset>
`);
escriu("robots.txt", `User-agent: *
Allow: /

Sitemap: ${BASE}sitemap.xml
`);
