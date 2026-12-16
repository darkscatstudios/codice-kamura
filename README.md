# Códice de Kamura — Monster Hunter Rise: Sunbreak

Edición ampliada del códice original, convertida en una página web autocontenida con bestiario ilustrado,
manual de caza, árboles de armas, armería, simulador de equipo, estadísticas y galería.

## En línea

- **Web:** [https://darkscatstudios.github.io/codice-kamura/](https://darkscatstudios.github.io/codice-kamura/)
- **Repositorio:** [https://github.com/darkscatstudios/codice-kamura](https://github.com/darkscatstudios/codice-kamura)

La web se publica con **GitHub Pages** directamente desde la rama `main` (carpeta raíz). Cada push a
`main` actualiza la página automáticamente.

## Cómo abrirla

Abre **`index.html`** con cualquier navegador moderno (doble clic). No necesita servidor ni conexión:
los iconos están descargados en `img/` y los datos van incrustados en la propia página. La base de objetos
y recetas (`assets/guia-data.js`) se carga bajo demanda la primera vez que abres una sección que la necesita.

También puedes servir la carpeta con un servidor local si lo prefieres:

```powershell
python -m http.server 8000
# http://localhost:8000
```

## Publicar en Blogger

La web ya está publicada en GitHub Pages. Para mostrarla dentro de una página de Blogger, sigue
[`BLOGGER.md`](BLOGGER.md) y pega el bloque de
[`blogspot/embed-blogger.html`](blogspot/embed-blogger.html): ya apunta a la URL pública y solo hay que
copiarlo en la vista HTML de la página. Para ver el resultado sin publicar, abre
[`blogspot/preview-blogger.html`](blogspot/preview-blogger.html) en local.

## Contenido

| Sección | Qué incluye |
| --- | --- |
| **Bestiario** | 112 monstruos (78 grandes y 34 pequeños). Filtros por nombre, tamaño, especie, debilidad, elemento y orden. Ficha con debilidades, elemento, estados y enlace a Kiranico. |
| **Guía de caza** | Manual con diez pestañas: **Por monstruo** (mejores armas elementales, de daño puro y a distancia, build recomendada y consejos), **Captura** (paso a paso, recetas, qué no se puede capturar y comparación capturar/cazar), **Secundarias** (las 85 peticiones de la aldea y Elgado con cliente, objetivo, requisitos y recompensas), **Armas** (tutorial de las 14 clases y mejores armas de cada una), **Objetos** (1 764 objetos con su utilidad, icono y categoría), **Crafteo** (99 recetas de objetos y 1 221 materiales de equipo), **Adornos** (243 joyas con ranura, habilidad, efecto y materiales), **Dangos** (56 dangos y sus 56 habilidades con efectos de niveles 1 a 4), **Logros** (los 100 premios de Rise y Sunbreak con requisitos, ruta al platino y checklist con progreso) y **Dónde conseguir** (fuentes por monstruo, zona, misión o receta). |
| **Armas** | Las 14 clases con 3 925 armas en árbol de mejora, todas con su miniatura. Filtro por nombre y rareza; ficha con imagen, estadísticas y materiales. |
| **Armería** | 357 conjuntos y 1 525 piezas (se descartaron filas vacías y 7 conjuntos duplicados idénticos de la fuente). Búsqueda por nombre, pieza o habilidad; filtro por rango; equipar conjunto o pieza. |
| **Mi equipo** | Simulador de 5 piezas con defensa total, resistencias elementales y habilidades acumuladas. Se guarda en `localStorage`. |
| **Cifras** | Distribución de especies, debilidades, elementos, estados y armas por tipo. |
| **Galería** | Los 112 iconos de monstruos extraídos de Kiranico, con visor ampliado. |
| **Créditos** | Atribución de las imágenes a Capcom y de los datos a Kiranico y al códice original. |

## Créditos y licencias

- **Autoría:** página hecha **by darkscatstudios**, obra de aficionado sin ánimo de lucro.
- **Imágenes:** iconos de monstruos, iconos de objetos y 3 799 miniaturas de armas © **Capcom Co., Ltd.**, obtenidos de
  [Kiranico](https://mhrise.kiranico.com/es/data/monsters?view=lg); las 109 miniaturas de armas que faltan en Kiranico se tomaron de la
  [wiki de Fextralife](https://monsterhunterrise.wiki.fextralife.com/) y 17 de [Game8](https://game8.co/games/Monster-Hunter-Rise/).
- **Fondo:** ilustración de carga de *Monster Hunter Rise* © **Capcom Co., Ltd.**, guardada en `img/background.webp`.
- **Datos:** estadísticas del «Códice de Kamura» original (versión 16.0.0) y fichas de Kiranico.
- **Manual:** objetos, iconos, recetas, fuentes, adornos y dangos de Kiranico (v16.0.0); peticiones e iconos de logros de [MHRice](http://mhrise.mhrice.info/villager_request.html). Los requisitos de los 100 logros se basan en Game8, TheGamer y Fextralife. La guía de captura resume las mecánicas del juego con apoyo de guías de la comunidad (Game8 y Nintendo).
- Proyecto de aficionado, no oficial y sin ánimo de lucro. Monster Hunter® es una marca de Capcom.

Las recomendaciones de la Guía de caza son orientativas: se calculan con las debilidades elementales
del códice y la sinergia de habilidades de los conjuntos. No son una tier list oficial; adapta la clase,
el elemento y las habilidades a tu estilo y a las decoraciones disponibles.

## Estructura del proyecto

```
mhrise-codice/
├─ index.html            ← página final (CSS, datos y JS incrustados)
├─ img/
│  ├─ background.webp     ← ilustración de fondo (fija, con velo de legibilidad)
│  ├─ awards/            ← 100 iconos de logros (WebP 128×128, de MHRice)
│  ├─ items/              ← iconos de objetos (1 758 archivos; 6 objetos no tienen icono en Kiranico)
│  ├─ weapons/           ← miniaturas de las 3 925 armas (96×96 WebP)
│  ├─ large/             ← 78 iconos de monstruos grandes (em*.png)
│  └─ small/             ← 34 iconos de monstruos pequeños (ems*.png)
├─ assets/               ← fuentes editables (style.css, app.js, data.js, guia-data.js)
├─ blogspot/             ← bloque para incrustar en Blogger y vista previa
├─ BLOGGER.md            ← guía paso a paso para publicarlo en Blogger
├─ .gitignore
└─ README.md
```

La carpeta `build/`, con los scripts de extracción, los datos intermedios y las capturas de pruebas, está
en `.gitignore`: se conserva en el proyecto local pero no se publica en el repositorio.

## Reconstruir

Los scripts de `build/` del proyecto local documentan la extracción:

1. `extract_data.py` — saca el JSON `const D={…}` del HTML original.
2. `fetch_icons.py` — descarga los iconos de Kiranico a `img/`.
3. `map_icons.py` — empareja cada monstruo con su icono y su ficha de Kiranico.
4. `build_site.py` — genera `assets/data.js` e `index.html`.
5. `build/scrape_items.py`, `build/scrape/parse_recipes.py` y `build/fetch_item_icons.py` — extraen los objetos, recetas e iconos del manual desde Kiranico.
6. `build/scrape/fetch_weapon_images.py`, `build/scrape/fetch_missing_weapon_images.py` y `build/scrape/fetch_game8_final_weapon_images.py` — descargan las miniaturas de las armas desde Kiranico, Fextralife y Game8.
7. `build/scrape/parse_decorations_list.py` y `build/scrape/fetch_decorations.py` — extraen los adornos, habilidades y materiales.
8. `build/scrape/fetch_mhrice_requests.py` y `build/scrape/parse_dangos_data.py` — extraen las peticiones (MHRice) y los dangos con sus habilidades (Kiranico).
9. `build/build_guia_data.py` — genera `assets/guia-data.js` (objetos, recetas, fuentes, adornos, peticiones y dangos).
10. `build/scrape/parse_awards_data.py`, `build/scrape/fetch_award_icons.py` y `build/scrape/build_awards_data.py` — reúnen los 100 logros, sus requisitos e iconos.

```powershell
python build/build_site.py
```

Las pruebas automatizadas con Edge headless (CDP) son `smoke.js`, `smoke-guide.js`, `smoke-guide2.js`,
`smoke-guide3.js`, `smoke-logros.js`, `smoke-v2.js`, `smoke-item.js`, `smoke-live.js`, `smoke-guide-live.js`, `final-previews.js`, `guide-shots.js`,
`guide2-shots.js` y `blogger-shot.js`.
