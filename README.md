# andresroldan.github.io

Web personal, CV interactiu i portafoli d'**Andrés Roldán Baldó**, màrqueting digital estratègic.
HTML estàtic en català, castellà i anglès, generat amb Node sense dependències i allotjat a GitHub Pages.

## Estructura

```
.
├── config.json              # Tema actiu
├── data/portada.json        # Textos i dades de la portada en CA / ES / EN
├── temes/1/                 # Disseny: plantilles, estils, gràfics i lletra (sense cap text ni xifra)
├── scripts/genera.js        # Genera l'HTML a partir de data/ i del tema
├── index.html               # Generat: porta a l'idioma del navegador
├── ca/ es/ en/              # Generat: la portada en cada idioma
├── casos/                   # Pàgines de cas (data/casos.json + assets/)
├── 404.html
└── assets/                  # CV en PDF, favicon i codi de les pàgines de cas
```

## Editar la portada

1. Canvia el text a `data/portada.json`, en els tres idiomes.
2. Genera l'HTML i puja'l amb la resta de canvis. No editis a mà els fitxers generats.

```bash
node scripts/genera.js
```

La lletra és Familjen Grotesk, amb llicència OFL (`temes/1/lletra/LICENSE`).

## Casos de estudio (`data/casos.json`)

Todo el contenido de los casos está en `data/casos.json`; para rellenar KPIs solo se edita texto.

- Un valor `null` o `"measuring"` no se muestra. Cada bloque del caso (`context`, `baseline`, `data`, `actions`, `decision`, `kpis`, `notWorking`, `learnings`) sale solo si tiene contenido.
- `kpis[]`: `label`, `before`, `after`, `period`, `source`, `benchmark` o `target`, `state` y `nextReading`. `state`: `measured` (antes → después), `baseline` (solo el punto de partida) o `pending` (no se muestra). Sin `period` o sin `source`, el KPI no se publica.
- `nextReading` (`"2027-01"`): sale como «Próxima lectura: enero de 2027».
- `status`: `audit_done` (Auditoría completada), `in_progress` (En ejecución) o `measured` (Resultados medidos).
- `published: false`: el caso no aparece en la web (ni tarjeta, ni enlace desde el CV). Si el número de casos es impar, la última tarjeta ocupa todo el ancho.
- `cv.bullet`: posición (empezando en 0) del logro de Tecnotrip en el CV que enlaza con el caso.
- `card.kpis`: hasta tres KPIs de la tarjeta; `card.source`: su fuente y periodo.
- Los textos van en `{ "es", "ca", "en" }`.

**Publicar un caso nuevo:** copia `casos/seo-geo-ga4.html` como `casos/<id>.html`, cambia `data-case="<id>"` y los metadatos del `<head>` (title, description, canonical, og:*; en inglés), y pon `"published": true` en su entrada de `casos.json`, y adapta el bloque `application/ld+json` del `<head>` (url, name, description, keywords).

> ℹ️ El CV en PDF (`assets/docs/`) no se actualiza solo: puede quedar desactualizado respecto a la web.

> `casos.json` se carga con `fetch()`: funciona en GitHub Pages y con un servidor local (ver abajo), no abriendo `index.html` con doble clic.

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
