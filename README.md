# andresrb6.github.io

Web personal, CV interactiu i portafoli d'**Andrés Roldán Baldó**, màrqueting digital estratègic.
HTML estàtic en català, castellà i anglès, generat amb Node sense dependències i allotjat a GitHub Pages.

## Estructura

```
.
├── config.json              # Tema actiu i adreça de la web
├── data/portada.json        # Textos i dades de la portada en CA / ES / EN
├── data/projectes.json      # Textos i dades de les cinc pàgines de projecte
├── data/404.json            # Textos de la pàgina 404
├── data/casos.json          # Dos casos en preparació, no publicats
├── temes/1/                 # Disseny: plantilles, estils, gràfics i lletra (sense cap text ni xifra)
├── scripts/genera.js        # Genera l'HTML a partir de data/ i del tema
├── index.html               # Generat: porta a l'idioma del navegador
├── ca/ es/ en/              # Generat: portada i pàgines de projecte en cada idioma
├── casos/                   # Generat: redireccions de les adreces antigues
├── 404.html, sitemap.xml, robots.txt   # Generats
└── assets/                  # CV en PDF, favicon i imatges per compartir
```

## Editar els textos

1. Canvia el text a `data/portada.json` o `data/projectes.json`, en els tres idiomes.
2. Genera l'HTML i puja'l amb la resta de canvis. No editis a mà els fitxers generats.

```bash
node scripts/genera.js
```

Les imatges per compartir (`assets/img/og-*.png`, 1200 × 630) no les genera l'script: si canvia el titular de la portada, cal refer-les.

La lletra és Familjen Grotesk, amb llicència OFL (`temes/1/lletra/LICENSE`).

> ℹ️ El CV en PDF (`assets/docs/`) no s'actualitza sol: cal revisar-lo quan canvia la web.

## Provar en local

```bash
python3 -m http.server 8000
# obre http://localhost:8000
```

## Publicar a GitHub Pages (gratuït)

1. Fusiona els canvis a la branca `main`.
2. Al repositori, ves a **Settings → Pages**.
3. A **Source**, tria *Deploy from a branch*, després la branca `main` i la carpeta `/ (root)`.
4. En uns minuts la web està actualitzada a <https://andresrb6.github.io/>.
