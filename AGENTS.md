# Instrucciones para Codex

Este proyecto es una página web estática para publicar en GitHub Pages.

## Objetivo del proyecto

Crear una página web elaborada, visualmente atractiva, responsive y con animaciones,
pero compatible con GitHub Pages.

## Tecnología permitida

- HTML
- CSS
- JavaScript vanilla
- Fuentes locales
- Google Fonts
- Imágenes estáticas
- Animaciones CSS
- Interacciones con JavaScript

## Tecnología no permitida

- React
- Vite
- Node.js
- npm
- Laravel
- PHP
- Python backend
- Bases de datos
- Build step
- Dependencias que requieran instalación

## Estructura actual

- index.html: entrada principal ligera; no debe volver a contener todo el HTML de las secciones.
- js/secciones/portada.js: HTML de la portada inicial.
- js/secciones/menu.js: HTML del menu lateral Baulito recuerdos.
- js/secciones/cumpleanos.js: HTML de la experiencia de cumpleaños.
- js/secciones/regalo-vuelo.js: HTML de la experiencia Regalo / Vuelo.
- js/secciones.js: cargador que arma la página desde los fragmentos anteriores sin fetch ni módulos.
- css/app-shell.css: portada, menú lateral, layout principal y sección Regalo / Vuelo.
- css/style.css: estilos, responsive, tipografías y animaciones CSS de la experiencia de cumpleaños.
- js/layout.js: portada, menú lateral y navegación entre secciones principales.
- js/app.js: navegación interna de cumpleaños, juego, contador y modales.
- js/animaciones.js: corazones, lluvia final, confetti y partículas.
- assets/fonts/: fuentes Boldins.otf y Boldins.ttf.

## Reglas de trabajo

- No modificar archivos sin explicar primero el plan.
- Hacer cambios pequeños y verificables.
- Mantener compatibilidad con GitHub Pages.
- Usar rutas relativas.
- Cuidar mayúsculas y minúsculas en nombres de archivos.
- No depender de rutas locales del computador.
- No romper las animaciones existentes.
- No eliminar secciones sin autorización.
- Evitar código innecesariamente complejo.
- Optimizar para celular y escritorio.
- Crear archivos nuevos cuando eso mantenga el proyecto más claro.
- No volver a apilar en un solo archivo la lógica o estilos de responsabilidades distintas.
- No volver a apilar todo el HTML en index.html; editar los fragmentos en js/secciones/.
- Mantener el orden de scripts: primero js/secciones/*.js, luego js/secciones.js, después la lógica.
- No usar fetch, type="module" ni imports para cargar secciones, porque debe funcionar abriendo index.html directamente.
- Mantener separada la capa "app shell" (portada, menú, secciones principales) de la experiencia de cumpleaños.

## Verificación antes de terminar

Codex debe revisar:

- Que index.html esté en la raíz.
- Que las rutas a CSS, JS, fuentes e imágenes sean correctas.
- Que no haya errores de consola.
- Que la página funcione abriendo index.html.
- Que el sitio sea compatible con GitHub Pages.
- Que las animaciones no bloqueen la navegación.
- Que exista un README.md con instrucciones de publicación.
