# Incrustar el Códice de Kamura en Blogger

La web ya está publicada en **GitHub Pages**:

- **Web:** [https://darkscatstudios.github.io/codice-kamura/](https://darkscatstudios.github.io/codice-kamura/)
- **Repositorio:** [https://github.com/darkscatstudios/codice-kamura](https://github.com/darkscatstudios/codice-kamura)
- GitHub Pages está configurado con la rama `main`, carpeta `/` y HTTPS forzado.

Para mostrarla dentro de Blogger **solo hay que hacer el paso 1**: el bloque
[`blogspot/embed-blogger.html`](blogspot/embed-blogger.html) ya apunta a la URL pública.

## Por qué no pegarlo directamente en una entrada

El códice es una aplicación completa: un HTML de ~1,1 MB, hojas de estilo, JavaScript y 113 imágenes
(iconos y fondo) en carpetas. Blogger no funciona como un alojamiento de carpetas estáticas y el editor
de entradas/páginas tiene límites de tamaño: pasado cierto umbral de contenido propio, el HTML pegado
se recorta o se estropea. Según pruebas de la comunidad, el margen ronda los **170-175 KB** de contenido
propio por entrada ([referencia](https://raviswdev.blogspot.com/2026/03/fixing-gemini-chat-to-blogger-compose.html)).
Por eso se aloja en GitHub Pages y se incrusta con un iframe, la técnica habitual para este tipo de
proyectos ([guía](https://kami-media.blogspot.com/2026/04/embed-github-pages-project-blogger.html)).

## Paso 1 · Incrustar en Blogger

1. En el panel de Blogger ve a **Páginas > Nueva página** (o crea una entrada si lo prefieres).
2. Escribe el título, por ejemplo `Códice de Kamura`.
3. En la barra del editor cambia de **Vista de composición** a **Vista HTML**.
4. Copia el bloque de [`blogspot/embed-blogger.html`](blogspot/embed-blogger.html) y pégalo.
   Ya contiene la URL `https://darkscatstudios.github.io/codice-kamura/` en el `src` del iframe y en el
   enlace «Abrir a pantalla completa».
5. Pulsa **Publicar**. No vuelvas a la vista de composición después de pegar el HTML: algunos temas
   o el editor pueden reescribirlo. Si necesitas editar después, hazlo de nuevo en Vista HTML.
6. Abre la página publicada en el navegador. Si el iframe sale en blanco:
   - revisa que la URL del iframe es exactamente la que funciona en otra pestaña;
   - confirma que empieza por `https://`;
   - espera unos segundos la primera vez (el iframe lleva `loading="lazy"`).

### Alternativa si tu tema estrecha mucho la columna

El códice es responsive, pero si tu plantilla de Blogger deja una columna lateral muy ancha, la página
puede quedar pequeña. Opciones:

- Usa una página con plantilla **sin barra lateral / ancho completo**.
- O inserta el bloque con un gadget **HTML/JavaScript** en *Diseño* y elige dónde mostrarlo.
- No hace falta tocar el CSS del iframe: se adapta al ancho disponible.

## Paso 2 · Mantenerla actualizada

- La web se publica automáticamente desde la rama `main` del repositorio. Los cambios en `index.html`,
  `assets/`, `img/` o la documentación se suben con un `git push` y GitHub Pages se actualiza solo.
- No tienes que tocar Blogger mientras la URL siga siendo la misma.
- Si algún día cambias de dominio, actualiza las dos URLs del bloque en Blogger.
- La carpeta local `build/` (scripts de extracción, datos intermedios y capturas de pruebas) está en
  `.gitignore` y no se publica.

## Vista previa local

Abre [`blogspot/preview-blogger.html`](blogspot/preview-blogger.html) en tu navegador. Simula una entrada
de blog con el iframe apuntando al `index.html` local (o al de la web publicada), para ver cómo queda
sin publicar nada.

## Otras opciones de alojamiento

No son necesarias para el estado actual, pero sirven si algún día quieres mover la web:

- **Netlify Drop:** entra en [app.netlify.com/drop](https://app.netlify.com/drop), arrastra
  `Codice-de-Kamura-Rise-Sunbreak.zip` o la carpeta del proyecto y obtén una URL HTTPS.
- **Cloudflare Pages:** *Workers & Pages > Create > Pages > Upload assets* y sube el ZIP.
- **GitHub Pages desde cero:** repositorio público, subir `index.html`, `assets/` e `img/` a la raíz y
  activar *Settings > Pages > Deploy from a branch > main / (root)*.

Si cambias a otro hosting, sustituye la URL en las dos apariciones del bloque de Blogger.

## Nota sobre la importación directa a Blogger

Convertir esto en un tema XML de Blogger es posible en teoría, pero es frágil: el tema debe ser XML
válido, afecta a todo el blog y seguirías necesitando alojar las imágenes y el JavaScript fuera. El iframe
mantiene el blog intacto y el códice funcionando tal cual. Si más adelante quieres una integración nativa
(sin iframe), habría que adaptar el proyecto a la estructura de temas de Blogger.

## Créditos que conviene dejar visibles en Blogger

El bloque incrustado ya incluye un pie con la atribución. Puedes añadir además en el texto de la entrada:

> Obra de aficionado no oficial, sin ánimo de lucro. Monster Hunter Rise: Sunbreak y sus imágenes
> son © Capcom Co., Ltd. Iconos vía Kiranico. Datos del códice original.
