/*
 * Genera l'HTML de la web: node scripts/genera.js
 * Textos i dades: data/portada.json. Disseny: temes/<tema de config.json>/.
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

for (const { codi } of IDIOMES) {
  escriu(codi + "/index.html", tema.portada({
    d: tradueix(portada, codi),
    idioma: codi,
    idiomes: IDIOMES,
    arrel: "../",
    recursos: "../temes/" + nomTema + "/"
  }));
}

// Arrel: idioma del navegador; si no és cap dels tres, anglès. ?lang= i les àncores antigues continuen funcionant.
escriu("index.html", `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tradueix(portada.meta.titol, "en")}</title>
<meta name="description" content="${tradueix(portada.meta.descripcio, "en")}">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<script>
(function () {
  var idiomes = ${JSON.stringify(IDIOMES.map((i) => i.codi))};
  var demanats = [new URLSearchParams(location.search).get("lang")].concat(navigator.languages || [navigator.language]);
  var tria = demanats.map(function (l) { return String(l).slice(0, 2).toLowerCase(); })
    .filter(function (l) { return idiomes.indexOf(l) !== -1; })[0] || "en";
  var ancores = { "#portfolio": "#projectes", "#experience": "#experiencia", "#skills": "#eines", "#contact": "#contacte" };
  location.replace(tria + "/" + (location.hash.indexOf("#exp-") === 0 ? "#experiencia" : ancores[location.hash] || ""));
})();
</script>
</head>
<body>
<h1>${portada.nom}</h1>
<ul>
${IDIOMES.map((i) => `<li><a href="${i.codi}/" lang="${i.codi}">${i.nom}</a></li>`).join("\n")}
</ul>
</body>
</html>
`);
