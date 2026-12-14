# Publicar el Códice de Kamura en Blogger

Sí se puede. La vía recomendada es **publicar el sitio como web estática en un hosting gratuito** y
después **incrustarlo en una página o entrada de Blogger con un iframe**.

## Por qué no pegarlo directamente en una entrada

El códice es una aplicación completa: un HTML de ~1,1 MB, hojas de estilo, JavaScript y 113 imágenes
(iconos y fondo) en carpetas. Blogger no funciona como un alojamiento de carpetas estáticas y el editor
de entradas/páginas tiene límites de tamaño: pasado cierto umbral de contenido propio, el HTML pegado
se recorta o se estropea. Según pruebas de la comunidad, el margen ronda los **170-175 KB** de contenido
propio por entrada ([referencia](https://raviswdev.blogspot.com/2026/03/fixing-gemini-chat-to-blogger-compose.html)).
Por eso el método robusto es separar alojamiento y blog.

## Paso 1 · Publicar la web (elige una opción)

### Opción A · Netlify Drop (la más rápida, sin Git)

1. Entra en [app.netlify.com/drop](https://app.netlify.com/drop) con una cuenta gratuita.
2. Arrastra el archivo **`Codice-de-Kamura-Rise-Sunbreak.zip`** (o la carpeta `mhrise-codice`).
   El ZIP ya tiene `index.html` en la raíz: Netlify lo detecta como sitio estático.
3. Netlify te dará una URL del tipo `https://algo-aleatorio.netlify.app/`. Puedes cambiar el nombre
   del sitio en *Site configuration > Change site name* (por ejemplo, `codice-kamura`).
4. Comprueba que `https://TU-SITIO.netlify.app/` abre el códice y que `.../img/background.webp` carga.

### Opción B · GitHub Pages (gratis, con control de versiones)

1. Crea un repositorio público, por ejemplo `codice-kamura`.
2. Sube el contenido del ZIP a la raíz del repositorio. Deben quedar en la raíz:
   `index.html`, `assets/`, `img/` y, si quieres, `README.md`.
3. En *Settings > Pages*: Source = **Deploy from a branch**, Branch = `main`, carpeta = `/ (root)`.
4. Espera uno o dos minutos y comprueba `https://TU-USUARIO.github.io/codice-kamura/`.

Con Git desde la carpeta del proyecto:

```powershell
git init
git add index.html assets img README.md
git commit -m "Publicar Códice de Kamura"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/codice-kamura.git
git push -u origin main
```

### Opción C · Cloudflare Pages

También vale: *Workers & Pages > Create > Pages > Upload assets*, subir el ZIP y obtener la URL.
GitHub Pages y Netlify son más directos para este caso.

> El hosting debe usar **HTTPS**. GitHub Pages y Netlify lo hacen automáticamente.

## Paso 2 · Incrustar en Blogger

1. En el panel de Blogger ve a **Páginas > Nueva página** (o crea una entrada si lo prefieres).
2. Escribe el título, por ejemplo `Códice de Kamura`.
3. En la barra del editor cambia de **Vista de composición** a **Vista HTML**.
4. Copia el bloque de [`blogspot/embed-blogger.html`](blogspot/embed-blogger.html) y pégalo.
   Sustituye las **dos** apariciones de `https://TU-SITIO-AQUI/` por la URL real del paso 1
   (la del `src` del iframe y la del enlace «Abrir a pantalla completa»).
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

## Paso 3 · Mantenerla actualizada

- Si cambias `index.html`, vuelve a subir la carpeta al hosting (Netlify: arrastra de nuevo; GitHub:
  haz commit y push). No tienes que tocar Blogger mientras la URL siga siendo la misma.
- Si cambias de dominio, actualiza las dos URLs del bloque en Blogger.

## Vista previa local

Abre [`blogspot/preview-blogger.html`](blogspot/preview-blogger.html) en tu navegador. Simula una entrada
de blog con el iframe apuntando al `index.html` local, para ver cómo queda sin publicar nada.

## Nota sobre la importación directa a Blogger

Hay una vía alternativa, convertir esto en un tema XML de Blogger, pero es frágil: el tema debe ser XML
válido, afecta a todo el blog y seguirías necesitando alojar las imágenes y el JavaScript fuera. El iframe
mantiene el blog intacto y el códice funcionando tal cual. Si más adelante quieres una integración nativa
(sin iframe) habría que adaptar el proyecto a la estructura de temas de Blogger y alojar los recursos
estáticos en un CDN o en el mismo hosting.

## Créditos que conviene dejar visibles en Blogger

El bloque incrustado ya incluye un pie con la atribución. Puedes añadir además en el texto de la entrada:

> Obra de aficionado no oficial, sin ánimo de lucro. Monster Hunter Rise: Sunbreak y sus imágenes
> son © Capcom Co., Ltd. Iconos vía Kiranico. Datos del códice original.
