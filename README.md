# andresroldan.github.io

Web personal, CV interactiu i portafoli d'**Andrés Roldán Baldó**, màrqueting digital estratègic.
HTML estàtic en català, castellà i anglès, generat amb Node sense dependències i allotjat a GitHub Pages.

## Estructura

```
.
├── config.json              # Tema actiu
├── data/portada.json        # Textos i dades de la portada en CA / ES / EN
├── data/projectes.json      # Textos i dades de les cinc pàgines de projecte
├── temes/1/                 # Disseny: plantilles, estils, gràfics i lletra (sense cap text ni xifra)
├── scripts/genera.js        # Genera l'HTML a partir de data/ i del tema
├── index.html               # Generat: porta a l'idioma del navegador
├── ca/ es/ en/              # Generat: portada i pàgines de projecte en cada idioma
├── casos/                   # Generat: redireccions de les adreces antigues
├── 404.html
└── assets/                  # CV en PDF i favicon
```

## Editar els textos

1. Canvia el text a `data/portada.json` o `data/projectes.json`, en els tres idiomes.
2. Genera l'HTML i puja'l amb la resta de canvis. No editis a mà els fitxers generats.

```bash
node scripts/genera.js
```

La lletra és Familjen Grotesk, amb llicència OFL (`temes/1/lletra/LICENSE`).

> ℹ️ El CV en PDF (`assets/docs/`) no se actualiza solo: puede quedar desactualizado respecto a la web.

## Provar en local

```bash
python3 -m http.server 8000
# obre http://localhost:8000
```

## Publicar a GitHub Pages (gratuït)

1. Fusiona els canvis a la branca `main`.
2. Al repositori, ves a **Settings → Pages**.
3. A **Source**, tria *Deploy from a branch*, després la branca `main` i la carpeta `/ (root)`.
4. En uns minuts la web estarà a:
   - `https://andresrb6.github.io/andresroldan.github.io/` amb el nom de repositori actual, o
   - `https://andresrb6.github.io/` si canvies el nom del repositori a `andresrb6.github.io`.

Com que les rutes són relatives, funciona en tots dos casos sense tocar res.
