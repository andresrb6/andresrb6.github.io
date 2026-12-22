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

const nomTema = String(llegeix("config.json").tema);
const tema = require(path.join(ARREL, "temes", nomTema));
const portada = llegeix("data/portada.json");
const { etiquetes, projectes } = llegeix("data/projectes.json");

for (const { codi } of IDIOMES) {
  const d = tradueix(portada, codi);
  const comu = { d, t: tradueix(etiquetes, codi), idioma: codi, idiomes: IDIOMES };
  const ps = tradueix(projectes, codi).map((p) => ({ ...p, targeta: d.projectes[p.clau] }));

  // Portada: "enllacos" porta de cada targeta a la seva pàgina.
  escriu(codi + "/index.html", tema.portada({
    ...comu, arrel: "../", recursos: "../temes/" + nomTema + "/", inici: "", ruta: "",
    enllacos: Object.fromEntries(ps.map((p) => [p.clau, p.id + "/"]))
  }));

  ps.forEach((p, i) => escriu(codi + "/" + p.id + "/index.html", tema.projecte({
    ...comu, arrel: "../../", recursos: "../../temes/" + nomTema + "/", inici: "../", ruta: p.id + "/",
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
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">`,
  codi: `var ancores = { "#portfolio": "#projectes", "#experience": "#experiencia", "#skills": "#eines", "#contact": "#contacte" };
  location.replace(tria + "/" + (location.hash.indexOf("#exp-") === 0 ? "#experiencia" : ancores[location.hash] || ""));`,
  desti: (codi) => codi + "/"
});

// Adreces antigues dels projectes.
for (const p of projectes) {
  redireccio("casos/" + p.antic + ".html", {
    titol: tradueix(portada.projectes[p.clau].titol, "en"),
    cap: `<link rel="canonical" href="https://andresrb6.github.io/en/${p.id}/">
<noscript><meta http-equiv="refresh" content="0; url=../en/${p.id}/"></noscript>`,
    codi: `location.replace("../" + tria + "/${p.id}/");`,
    desti: (codi) => "../" + codi + "/" + p.id + "/"
  });
}
