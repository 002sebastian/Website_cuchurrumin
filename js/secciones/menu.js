/*
  Seccion: Menu lateral Baulito recuerdos.
  Edita aqui los botones principales del menu y sus iconos.
*/
window.SeccionesHTML = window.SeccionesHTML || {};
window.SeccionesHTML.menu = `<aside class="menu-lateral" id="menuLateral" aria-label="Menu principal">
      <div class="menu-cabecera">
        <div class="menu-marca">
          <span class="menu-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M12 20s-7-4.35-9.2-8.2C1.2 9 2.4 5.7 5.5 5.1c1.8-.35 3.4.5 4.5 1.9 1.1-1.4 2.7-2.25 4.5-1.9 3.1.6 4.3 3.9 2.7 6.7C19 15.65 12 20 12 20Z" />
            </svg>
          </span>
          <span class="menu-identidad">
            <span class="menu-titulo">Baulito</span>
            <span class="menu-subtitulo">recuerdos</span>
          </span>
        </div>
        <button class="btn-menu-toggle" id="btnMenuToggle" type="button" aria-label="Colapsar menu" aria-expanded="true">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M4 5.5h16M4 12h16M4 18.5h16" />
          </svg>
          <span class="menu-toggle-text">Ocultar</span>
        </button>
      </div>

      <nav class="menu-nav" aria-label="Secciones">
        <button class="menu-opcion activa" type="button" data-seccion="cumpleanos" title="Cumpleanos" aria-label="Cumpleanos">
          <span class="menu-icono" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M12 3v4" />
              <path d="M10.3 5.2 12 3l1.7 2.2" />
              <path d="M5 13h14v7H5z" />
              <path d="M7 10h10a2 2 0 0 1 2 2v1H5v-1a2 2 0 0 1 2-2Z" />
              <path d="M5 16c1.2 1 2.4 1 3.6 0 1.2-1 2.4-1 3.6 0 1.2 1 2.4 1 3.6 0 1.2-1 2.4-1 3.2-.2" />
            </svg>
          </span>
          <span class="menu-texto">Cumpleaños</span>
        </button>
        <button class="menu-opcion" type="button" data-seccion="regalo" title="Regalo / Vuelo" aria-label="Regalo / Vuelo">
          <span class="menu-icono" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M3 12.5 21 4l-5.5 16-3.4-6.2L6 17l3.2-5.7L3 12.5Z" />
              <path d="M9.2 11.3 21 4" />
            </svg>
          </span>
          <span class="menu-texto">no es lo que crees</span>
        </button>
      </nav>
    </aside>`;