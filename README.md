# andresroldan.github.io

Web personal, CV interactiu i portafoli d'**Andrés Roldán Baldó**, màrqueting digital estratègic.
HTML, CSS i JavaScript sense dependències ni procés de build. Està pensada per a GitHub Pages gratuït i totes les rutes són relatives.

## Estructura

```
.
├── index.html               # One-page: inici, sobre mi, experiència, projectes, competències, contacte
├── casos/                   # Una pàgina per cas d'estudi (mateix layout)
│   └── seo-geo-ga4.html
├── 404.html                 # Pàgina d'error
├── .nojekyll                # Serveix els fitxers tal qual (sense Jekyll)
├── assets/
│   ├── css/styles.css       # Estils (colors a :root)
│   ├── js/content.js        # Textos de la web en CA / ES / EN
│   ├── js/main.js           # Idiomes, menú mòbil, CV, animacions
│   ├── js/cases-data.js     # Carrega data/casos.json
│   ├── js/projects-hub.js   # Targetes de "Projectes" a la one-page
│   ├── js/case.js           # Plantilla de la pàgina de cas
│   ├── docs/                # CV en PDF descarregable
│   └── img/                 # Favicon, foto personal i imatges de projectes
└── data/casos.json          # Contingut dels casos d'estudi
```

## Casos de estudio (`data/casos.json`)

Todo el contenido de los casos está en `data/casos.json`; para rellenar KPIs solo se edita texto.

- `null` se muestra como **[PENDIENTE]** y `"measuring"` como **En medición** (en el idioma activo).
- `status`: `audit_done` (Auditoría completada), `in_progress` (En ejecución) o `measured` (Resultados medidos).
- `published: false`: el caso no aparece en la web (ni tarjeta, ni enlace desde el CV). Si solo hay un caso publicado, su tarjeta ocupa todo el ancho.
- `cv.bullet`: posición (empezando en 0) del logro de Tecnotrip en el CV que enlaza con el caso.
- Los textos van en `{ "es", "ca", "en" }`.

**Publicar un caso nuevo:** copia `casos/seo-geo-ga4.html` como `casos/<id>.html`, cambia `data-case="<id>"` y los metadatos del `<head>` (title, description, canonical, og:*; en inglés), y pon `"published": true` en su entrada de `casos.json`, y adapta el bloque `application/ld+json` del `<head>` (url, name, description, keywords).

Los datos estructurados (schema.org) de `index.html` describen a la persona (`Person`); cada caso los enlaza como `CreativeWork` con su autor. Si cambias de cargo o empresa, actualiza también ese bloque.

> ⚠️ **Confidencialidad.** Las capturas y cifras absolutas de GA4, Search Console y Brevo deben **anonimizarse o mostrarse como variaciones porcentuales** antes de publicar, y hay que **pedir el visto bueno a la dirección de Tecnotrip**.

> ℹ️ El CV en PDF (`assets/docs/`) no se actualiza solo: puede quedar desactualizado respecto a la web.

> `casos.json` se carga con `fetch()`: funciona en GitHub Pages y con un servidor local (ver abajo), no abriendo `index.html` con doble clic.

## Sistema de disseny: Raw Materials

Zine sobre fons crema (`#f4e9e1`) amb display gegant i **només dos colors**: vermell (Ember `#ff3d00`, el de la foto) i blau (Cobalt `#2835f8`), alternats per capítol. Tots els tokens són a `:root` d'`assets/css/styles.css`; cada secció rep el seu color amb una classe `.sec-*`.

| Capítol | Color | Text sobre el color |
|---|---|---|
| 01 Sobre mi | Vermell | tinta |
| 02 Experiència | Blau | crema |
| 03 Projectes | Vermell | tinta |
| 04 Competències | Blau | crema |
| 05 Contacte | Vermell | tinta |

- Fonts: **General Sans** 400/500 i **Clash Display** 200/600 (Fontshare), **JetBrains Mono** 400 (Google Fonts).
- Sense ombres, blur ni degradats. Radi 16px; pills 99px; marc de la foto 187px.
- El vermell no s'usa mai com a color de text (no arriba a AA sobre crema); només com a fons, vores i barres.
- Els titulars no parteixen mai una paraula: si no hi cap, `main.js` en redueix la mida fins que hi cap.
- Navegació: targetes numerades a l'esquerra (escriptori) i al menú (mòbil); barra de progrés i comptador `01/05` a baix.

## Afegir la foto personal

A `index.html`, substitueix el bloc `<div class="photo-placeholder">…</div>` per:

```html
<img class="photo" src="assets/img/andres-roldan.webp" alt="Andrés Roldán Baldó" width="760" height="950">
```

Fa servir el mateix marc (forma de 187px). Format recomanat: vertical 4:5, 760×950 px com a mínim, WebP o JPG optimitzat (< 200 KB).

## Editar textos i idiomes

Tots els textos són a `assets/js/content.js`. Cada idioma té les mateixes claus. L'idioma es tria amb el selector i es recorda al navegador. També es pot forçar per URL: `?lang=ca`, `?lang=es` o `?lang=en`.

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
