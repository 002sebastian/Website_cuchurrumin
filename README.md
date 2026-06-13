# Website Cuchurrumin

Pagina web estatica romantica, responsive y animada, pensada para publicarse en GitHub Pages. Incluye una portada inicial, un menu lateral colapsable, la experiencia de cumpleanos existente y una seccion preparada para una futura sorpresa de viaje.

## Tecnologia

- HTML
- CSS
- JavaScript vanilla
- Fuentes locales
- Google Fonts
- Imagenes estaticas y remotas
- Animaciones CSS y efectos con JavaScript

No requiere Node.js, npm, Vite, React, backend ni paso de build.

## Estructura

```text
.
|-- index.html
|-- css/
|   |-- app-shell.css
|   |-- vuelo.css
|   `-- style.css
|-- js/
|   |-- secciones/
|   |   |-- portada.js
|   |   |-- menu.js
|   |   |-- cumpleanos.js
|   |   `-- regalo-vuelo.js
|   |-- secciones.js
|   |-- layout.js
|   |-- vuelo.js
|   |-- animaciones.js
|   `-- app.js
|-- assets/
|   `-- fonts/
|       |-- Boldins.otf
|       `-- Boldins.ttf
`-- README.md
```

## Secciones

- Portada inicial: bienvenida romantica con boton `Mojarra`.
- Cumpleanos: contiene la experiencia original con navegacion, juego, contador, modales y animaciones.
- Regalo / Vuelo: espacio base para desarrollar despues la sorpresa de los tiquetes.

## Organizacion de archivos

- `css/app-shell.css`: portada, menu lateral, layout principal y seccion Regalo / Vuelo.
- `css/vuelo.css`: experiencia visual e interactiva de Regalo / Vuelo.
- `css/style.css`: estilos de la experiencia de cumpleanos.
- `js/secciones/portada.js`: HTML de la portada inicial.
- `js/secciones/menu.js`: HTML del menu lateral `Baulito recuerdos`.
- `js/secciones/cumpleanos.js`: HTML de la experiencia Cumpleanos.
- `js/secciones/regalo-vuelo.js`: HTML de la experiencia Regalo / Vuelo.
- `js/secciones.js`: cargador que arma la pagina desde los fragmentos anteriores.
- `js/layout.js`: portada, menu lateral y cambio entre secciones principales.
- `js/vuelo.js`: pasos, carrusel, revelacion y microinteracciones de Regalo / Vuelo.
- `js/app.js`: flujo interno de la experiencia de cumpleanos.
- `js/animaciones.js`: efectos decorativos compartidos por cumpleanos.

## Probar localmente

Abre `index.html` directamente en el navegador. Tambien puedes servir la carpeta con cualquier servidor estatico si quieres revisar consola y red.

## Publicar en GitHub Pages

1. Verifica que `index.html` este en la raiz del repositorio.
2. Sube los cambios a la rama `main`.
3. En GitHub, abre `Settings` > `Pages`.
4. En `Build and deployment`, elige `Deploy from a branch`.
5. Selecciona la rama `main` y la carpeta `/ (root)`.
6. Guarda los cambios y espera a que GitHub genere la pagina.

La URL esperada para este repositorio es:

```text
https://002sebastian.github.io/Website_cuchurrumin/
```

## Notas de mantenimiento

- Las rutas de CSS, JS y fuentes son relativas para mantener compatibilidad con GitHub Pages.
- `index.html` es solo la entrada principal. Para editar contenido, usa los archivos en `js/secciones/`.
- Los fragmentos de `js/secciones/` usan template strings para funcionar sin `fetch`, sin modulos y sin servidor local.
- Algunas imagenes se cargan desde `pngimg.com`; para maxima estabilidad, conviene moverlas a `assets/img/` y referenciarlas localmente.
- Si se agregan archivos de prueba o respaldos, mantenlos fuera del despliegue.
