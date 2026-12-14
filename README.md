# Códice de Kamura — Monster Hunter Rise: Sunbreak

Edición ampliada del códice original, convertida en una página web autocontenida con bestiario ilustrado,
árboles de armas, armería, simulador de equipo, estadísticas y galería.

## Cómo abrirla

Abre **`index.html`** con cualquier navegador moderno (doble clic). No necesita servidor ni conexión:
los iconos están descargados en `img/` y los datos van incrustados en la propia página.

También puedes servir la carpeta con un servidor local si lo prefieres:

```powershell
python -m http.server 8000
# http://localhost:8000
```

## Publicar en Blogger

Sí se puede. La vía recomendada es subir el sitio a un hosting estático (Netlify Drop, GitHub Pages o
Cloudflare Pages) e incrustarlo en una página de Blogger con un iframe. En
[`BLOGGER.md`](BLOGGER.md) tienes la guía paso a paso y en
[`blogspot/embed-blogger.html`](blogspot/embed-blogger.html) el bloque listo para pegar. Para ver el
resultado sin publicar, abre [`blogspot/preview-blogger.html`](blogspot/preview-blogger.html).

## Contenido

| Sección | Qué incluye |
| --- | --- |
| **Bestiario** | 112 monstruos (78 grandes y 34 pequeños). Filtros por nombre, tamaño, especie, debilidad, elemento y orden. Ficha con debilidades, elemento, estados y enlace a Kiranico. |
| **Guía de caza** | Por monstruo: mejores armas con enfoque elemental, de daño puro y a distancia (clases y elementos orientativos), build de armadura recomendada con botón para equiparla y consejos defensivos según lo que inflige el monstruo. |
| **Armas** | Las 14 clases con 3 925 armas en árbol de mejora. Filtro por nombre y rareza; ficha con estadísticas y materiales. |
| **Armería** | 357 conjuntos y 1 525 piezas (se descartaron filas vacías y 7 conjuntos duplicados idénticos de la fuente). Búsqueda por nombre, pieza o habilidad; filtro por rango; equipar conjunto o pieza. |
| **Mi equipo** | Simulador de 5 piezas con defensa total, resistencias elementales y habilidades acumuladas. Se guarda en `localStorage`. |
| **Cifras** | Distribución de especies, debilidades, elementos, estados y armas por tipo. |
| **Galería** | Los 112 iconos de monstruos extraídos de Kiranico, con visor ampliado. |
| **Créditos** | Atribución de las imágenes a Capcom y de los datos a Kiranico y al códice original. |

## Créditos y licencias

- **Imágenes:** iconos de monstruos © **Capcom Co., Ltd.**, obtenidos de
  [Kiranico](https://mhrise.kiranico.com/es/data/monsters?view=lg) y guardados en local.
- **Fondo:** ilustración de carga de *Monster Hunter Rise* © **Capcom Co., Ltd.**, guardada en `img/background.webp`.
- **Datos:** estadísticas del «Códice de Kamura» original (versión 16.0.0) y fichas de Kiranico.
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
│  ├─ large/             ← 78 iconos de monstruos grandes (em*.png)
│  └─ small/             ← 34 iconos de monstruos pequeños (ems*.png)
├─ assets/               ← fuentes editables (style.css, app.js, data.js)
├─ blogspot/             ← bloque para incrustar en Blogger y vista previa
├─ BLOGGER.md            ← guía paso a paso para publicarlo en Blogger
└─ build/                ← scripts de extracción, generación y pruebas
```

## Reconstruir

Los scripts de `build/` documentan la extracción:

1. `extract_data.py` — saca el JSON `const D={…}` del HTML original.
2. `fetch_icons.py` — descarga los iconos de Kiranico a `img/`.
3. `map_icons.py` — empareja cada monstruo con su icono y su ficha de Kiranico.
4. `build_site.py` — genera `assets/data.js` e `index.html`.

```powershell
python build/build_site.py
```

Los scripts `smoke.js`, `shots.js` y `debug-*.js` son pruebas automatizadas con Edge headless (CDP).
