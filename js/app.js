/**
 * app.js
 * Lógica principal: navegación entre pantallas,
 * carta interactiva, botones sorpresa, juego,
 * contador de tiempo y sección final.
 */

/* ════════════════════════════════════════════════
   ESTADO GLOBAL
════════════════════════════════════════════════ */
const Estado = {
  pantallaActual: 'pantalla-bienvenida',
  juegoActivo: false,
  juegoInterval: null,
  tiempoJuego: 20,
  puntosJuego: 0,
  corazonesActivos: [],
  cartaParrafosVistos: 0,
};

/* ════════════════════════════════════════════════
   NAVEGACIÓN ENTRE PANTALLAS
════════════════════════════════════════════════ */
function irAPantalla(idDestino) {
  // Ocultar pantalla actual
  const actual = document.getElementById(Estado.pantallaActual);
  if (actual) {
    actual.classList.remove('activa', 'entrando');
  }

  // Limpiar efectos si salimos de una pantalla específica
  if (Estado.pantallaActual === 'pantalla-bienvenida') {
    detenerCorazonesFondo();
  }
  if (Estado.pantallaActual === 'pantalla-final') {
    detenerLluviaFinal();
  }
  if (Estado.pantallaActual === 'pantalla-contador') {
    detenerContador();
  }

  // Mostrar la nueva pantalla
  const destino = document.getElementById(idDestino);
  if (!destino) return;

  destino.classList.add('activa', 'entrando');
  Estado.pantallaActual = idDestino;

  // Scroll al tope
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducirMovimiento ? 'auto' : 'smooth' });

  // Efectos especiales por pantalla
  switch (idDestino) {
    case 'pantalla-bienvenida':
      setTimeout(iniciarCorazonesFondo, 300);
      break;

    case 'pantalla-carta':
      setTimeout(iniciarAnimacionCarta, 500);
      break;

    case 'pantalla-juego':
      resetearJuegoUI();
      break;

    case 'pantalla-contador':
      iniciarContador();
      break;

    case 'pantalla-final':
      setTimeout(iniciarLluviaFinal, 400);
      setTimeout(confettiCorazones, 800);
      break;
  }
}


/* ════════════════════════════════════════════════
   PANTALLA 1 — BIENVENIDA
════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  configurarLayoutPrincipal();

  // Botón entrar
  document.getElementById('btnEntrar').addEventListener('click', () => {
    irAPantalla('pantalla-carta');
  });

  // ── PANTALLA 2: CARTA ──
  document.getElementById('btnSiguienteSeccion').addEventListener('click', () => {
    irAPantalla('pantalla-sorpresas');
  });

  // ── PANTALLA 3: SORPRESAS ──
  configurarBotonesSorpresa();
  document.getElementById('btnCerrarModal').addEventListener('click', cerrarModal);
  document.getElementById('btnSiguienteJuego').addEventListener('click', () => {
    irAPantalla('pantalla-juego');
  });

  // ── PANTALLA 4: JUEGO ──
  document.getElementById('btnIniciarJuego').addEventListener('click', iniciarJuego);
  document.getElementById('btnReiniciarJuego').addEventListener('click', reiniciarJuego);
  document.getElementById('btnSiguienteContador').addEventListener('click', () => {
    if (Estado.juegoActivo) detenerJuego();
    irAPantalla('pantalla-contador');
  });

  // ── PANTALLA 5: CONTADOR ──
  document.getElementById('btnSiguienteFinal').addEventListener('click', () => {
    irAPantalla('pantalla-final');
  });

  // ── PANTALLA 6: FINAL ──
  document.getElementById('btnVolver').addEventListener('click', () => {
    irAPantalla('pantalla-bienvenida');
  });

  // Cerrar modal al hacer clic fuera
  document.getElementById('modalSorpresa').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalSorpresa')) cerrarModal();
  });
});

/* ════════════════════════════════════════════════
   PANTALLA 2 — CARTA INTERACTIVA
   Los párrafos aparecen uno a uno con efecto fade
════════════════════════════════════════════════ */
function iniciarAnimacionCarta() {
  const parrafos = document.querySelectorAll('.parrafo-carta');

  parrafos.forEach((p, i) => {
    // Cada párrafo aparece con un delay escalonado
    setTimeout(() => {
      p.classList.add('visible');
    }, i * 700 + 200);
  });
}


/* ════════════════════════════════════════════════
   PANTALLA 3 — BOTONES SORPRESA
════════════════════════════════════════════════ */
function configurarBotonesSorpresa() {
  const botones = document.querySelectorAll('.btn-sorpresa');

  botones.forEach(btn => {
    btn.addEventListener('click', () => {
      const mensaje = (btn.dataset.mensaje || '').trim();
      const emoji   = btn.dataset.emoji;

      // Pequeño efecto de "explosión" en el botón
      btn.style.transform = 'scale(0.93)';
      setTimeout(() => { btn.style.transform = ''; }, 200);

      // Mostrar modal
      document.getElementById('modalEmoji').textContent = emoji;
      document.getElementById('modalMensaje').textContent = mensaje;
      document.getElementById('modalSorpresa').classList.add('visible');

      // Confetti de celebración
      confettiCorazones(16);
    });
  });
}

function cerrarModal() {
  document.getElementById('modalSorpresa').classList.remove('visible');
}


/* ════════════════════════════════════════════════
   PANTALLA 4 — JUEGO: ATRAPA CORAZONES
════════════════════════════════════════════════ */
const EMOJIS_JUEGO = ['💕', '💗', '💖', '💝', '🌸', '💓', '💞'];
const TIEMPO_TOTAL = 20; // segundos

function iniciarJuego() {
  // Ocultar pantalla de inicio
  document.getElementById('juegoInicio').classList.add('oculto');
  document.getElementById('juegoFin').classList.add('oculto');

  Estado.juegoActivo = true;
  Estado.puntosJuego = 0;
  Estado.tiempoJuego = TIEMPO_TOTAL;

  actualizarUI_Juego();

  // Crear corazones cada cierto tiempo
  const intervaloCrear = setInterval(() => {
    if (!Estado.juegoActivo) { clearInterval(intervaloCrear); return; }
    crearCorazonJuego();
    // A veces crear dos a la vez para más emoción
    if (Math.random() > 0.5) crearCorazonJuego();
  }, 700);

  // Cuenta regresiva
  Estado.juegoInterval = setInterval(() => {
    Estado.tiempoJuego--;
    document.getElementById('tiempoJuego').textContent = Estado.tiempoJuego;

    if (Estado.tiempoJuego <= 0) {
      clearInterval(Estado.juegoInterval);
      clearInterval(intervaloCrear);
      terminarJuego();
    }
  }, 1000);
}

function crearCorazonJuego() {
  const area = document.getElementById('juegoArea');
  const el = document.createElement('div');
  el.className = 'corazon-juego';
  el.textContent = EMOJIS_JUEGO[Math.floor(Math.random() * EMOJIS_JUEGO.length)];

  // Posición aleatoria dentro del área (con margen)
  const areaRect = area.getBoundingClientRect();
  const margen = 40;
  const anchoDisponible = Math.max(areaRect.width - margen * 2, 0);
  const altoDisponible = Math.max(areaRect.height - margen * 2, 0);
  el.style.left = margen + Math.random() * anchoDisponible + 'px';
  el.style.top  = margen + Math.random() * altoDisponible + 'px';

  // Desaparecer solos después de 2-3 segundos
  const timeout = setTimeout(() => {
    if (el.parentNode) el.remove();
  }, 2000 + Math.random() * 1200);

  // Al hacer clic
  el.addEventListener('click', (e) => {
    clearTimeout(timeout);
    Estado.puntosJuego++;
    actualizarUI_Juego();

    // Partícula visual de puntos ganados
    mostrarParticulaPuntos(e.clientX, e.clientY);

    // Animación de "atrapado"
    el.classList.add('atrapado');
    el.style.pointerEvents = 'none';
    setTimeout(() => el.remove(), 300);
  });

  area.appendChild(el);
}

function actualizarUI_Juego() {
  document.getElementById('puntos').textContent = Estado.puntosJuego;
  document.getElementById('tiempoJuego').textContent = Estado.tiempoJuego;
}

function terminarJuego() {
  Estado.juegoActivo = false;

  // Limpiar corazones restantes
  document.querySelectorAll('.corazon-juego').forEach(el => el.remove());

  // Mostrar resultado
  const pts = Estado.puntosJuego;
  let msg = '';
  if (pts === 0)       msg = `¡0 puntos! Igual te quiero 💕`;
  else if (pts < 5)    msg = `¡${pts} corazones atrapados! 💗 ¡Buen intento!`;
  else if (pts < 12)   msg = `¡${pts} corazones! 💖 ¡Muy bien, mi amor!`;
  else if (pts < 20)   msg = `¡${pts} corazones! 💝 ¡Impresionante!`;
  else                 msg = `¡${pts} corazones! 🌟 ¡Eres increíble!`;

  document.getElementById('juegoResultado').textContent = msg;
  document.getElementById('juegoFin').classList.remove('oculto');

  // Confetti de celebración
  confettiCorazones(20);
}

function detenerJuego() {
  Estado.juegoActivo = false;
  if (Estado.juegoInterval) {
    clearInterval(Estado.juegoInterval);
    Estado.juegoInterval = null;
  }
  document.querySelectorAll('.corazon-juego').forEach(el => el.remove());
}

function reiniciarJuego() {
  resetearJuegoUI();
}

function resetearJuegoUI() {
  detenerJuego();
  Estado.puntosJuego = 0;
  Estado.tiempoJuego = TIEMPO_TOTAL;

  document.getElementById('juegoFin').classList.add('oculto');
  document.getElementById('juegoInicio').classList.remove('oculto');

  actualizarUI_Juego();
}


/* ════════════════════════════════════════════════
   PANTALLA 5 — CONTADOR DE TIEMPO
   Fecha de inicio: 3 de abril de 2025
════════════════════════════════════════════════ */
let _intervaloContador = null;

function iniciarContador() {
  // Detener cualquier contador anterior
  if (_intervaloContador) clearInterval(_intervaloContador);

  const fechaInicio = new Date('2025-04-03T20:00:00-05:00');

  function escribirContador({ anios, meses, dias, horas, minutos }) {
    document.getElementById('contAnios').textContent = anios;
    document.getElementById('contMeses').textContent = meses;
    document.getElementById('contDias').textContent = dias;
    document.getElementById('contHoras').textContent = horas;
    document.getElementById('contMinutos').textContent = minutos;
  }

  function calcularTiempoJuntos(ahora) {
    if (ahora < fechaInicio) {
      return { anios: 0, meses: 0, dias: 0, horas: 0, minutos: 0 };
    }

    let anios = ahora.getFullYear() - fechaInicio.getFullYear();
    const cursor = new Date(fechaInicio);
    cursor.setFullYear(fechaInicio.getFullYear() + anios);

    if (cursor > ahora) {
      anios--;
      cursor.setFullYear(fechaInicio.getFullYear() + anios);
    }

    let meses = 0;
    while (true) {
      const siguienteMes = new Date(cursor);
      siguienteMes.setMonth(cursor.getMonth() + 1);
      if (siguienteMes > ahora) break;
      cursor.setMonth(cursor.getMonth() + 1);
      meses++;
    }

    const totalMinutos = Math.floor((ahora - cursor) / 60000);
    const dias = Math.floor(totalMinutos / 1440);
    const horas = Math.floor((totalMinutos % 1440) / 60);
    const minutos = totalMinutos % 60;

    return { anios, meses, dias, horas, minutos };
  }

  function actualizar() {
    const ahora = new Date();
    escribirContador(calcularTiempoJuntos(ahora));
  }

  actualizar(); // llamada inmediata
  _intervaloContador = setInterval(actualizar, 1000);
}

function detenerContador() {
  if (_intervaloContador) {
    clearInterval(_intervaloContador);
    _intervaloContador = null;
  }
}
