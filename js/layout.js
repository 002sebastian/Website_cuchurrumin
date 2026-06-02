/**
 * layout.js
 * Portada inicial, menu lateral y navegacion entre secciones principales.
 */

function configurarLayoutPrincipal() {
  const portada = document.getElementById('portadaInicial');
  const experiencia = document.getElementById('experienciaPrincipal');
  const btnMojarra = document.getElementById('btnMojarra');
  const menu = document.getElementById('menuLateral');
  const btnMenuToggle = document.getElementById('btnMenuToggle');
  const opcionesMenu = document.querySelectorAll('.menu-opcion');
  const consultaMovil = window.matchMedia('(max-width: 760px)');

  function definirMenuColapsado(colapsado) {
    menu.classList.toggle('colapsado', colapsado);
    experiencia.classList.toggle('menu-colapsado', colapsado);
    btnMenuToggle.setAttribute('aria-expanded', String(!colapsado));
    btnMenuToggle.setAttribute('aria-label', colapsado ? 'Expandir menu' : 'Colapsar menu');
  }

  definirMenuColapsado(consultaMovil.matches);

  btnMojarra.addEventListener('click', () => {
    portada.classList.add('oculto-app');
    experiencia.classList.remove('oculto-app');
    cambiarSeccionPrincipal('cumpleanos');
  });

  btnMenuToggle.addEventListener('click', () => {
    definirMenuColapsado(!menu.classList.contains('colapsado'));
  });

  opcionesMenu.forEach(opcion => {
    opcion.addEventListener('click', () => {
      cambiarSeccionPrincipal(opcion.dataset.seccion);
      if (consultaMovil.matches) definirMenuColapsado(true);
    });
  });

  consultaMovil.addEventListener('change', (event) => {
    definirMenuColapsado(event.matches);
  });
}

function cambiarSeccionPrincipal(seccion) {
  const seccionCumpleanos = document.getElementById('seccionCumpleanos');
  const seccionRegalo = document.getElementById('seccionRegalo');

  document.querySelectorAll('.menu-opcion').forEach(opcion => {
    opcion.classList.toggle('activa', opcion.dataset.seccion === seccion);
  });

  const mostrarCumpleanos = seccion === 'cumpleanos';
  seccionCumpleanos.classList.toggle('activa', mostrarCumpleanos);
  seccionRegalo.classList.toggle('activa', !mostrarCumpleanos);

  if (mostrarCumpleanos) {
    reactivarEfectosPantallaActual();
  } else {
    pausarEfectosCumpleanos();
  }
}

function pausarEfectosCumpleanos() {
  detenerCorazonesFondo();
  detenerLluviaFinal();
  detenerContador();
  if (Estado.juegoActivo) detenerJuego();
}

function reactivarEfectosPantallaActual() {
  switch (Estado.pantallaActual) {
    case 'pantalla-bienvenida':
      iniciarCorazonesFondo();
      break;
    case 'pantalla-contador':
      iniciarContador();
      break;
    case 'pantalla-final':
      iniciarLluviaFinal();
      break;
  }
}
