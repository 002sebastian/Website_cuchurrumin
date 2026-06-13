/*
  Cargador de secciones HTML.
  Este archivo arma la pagina usando los fragmentos de js/secciones/*.js.
  No usa fetch ni modulos para que funcione abriendo index.html directamente y en GitHub Pages.
*/
(function renderizarSecciones() {
  const root = document.getElementById('appRoot');
  const secciones = window.SeccionesHTML || {};

  if (!root) return;

  root.innerHTML = `
    ${secciones.portada || ''}

    <div id="experienciaPrincipal" class="experiencia-principal oculto-app">
      ${secciones.menu || ''}

      <main class="contenido-principal">
        ${secciones.cumpleanos || ''}
        ${secciones.regaloVuelo || ''}
      </main>
    </div>
  `;
})();