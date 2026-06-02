/**
 * animaciones.js
 * Funciones de efectos visuales: corazones flotantes,
 * lluvia final, partículas de puntos ganados.
 */

/* ──────────────────────────────────────────────
   CORAZONES FLOTANTES — Pantalla de bienvenida
────────────────────────────────────────────── */
function iniciarCorazonesFondo() {
  detenerCorazonesFondo();
  if (prefiereReducirMovimiento()) return;

  const contenedor = document.getElementById('corazonesFondo');
  if (!contenedor) return;

  const emojis = ['💕', '💗', '💖', '💝', '🌸', '✨', '💓'];

  // Crea un corazón cada 800ms
  const intervalo = setInterval(() => {
    // No crear más de 20 a la vez
    if (contenedor.children.length > 20) return;

    const el = document.createElement('span');
    el.className = 'corazon-flotante';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // Posición horizontal aleatoria
    el.style.left = Math.random() * 100 + '%';
    el.style.bottom = '-40px';

    // Velocidad y tamaño aleatorios
    const duracion = 6 + Math.random() * 7;
    const escala = 0.6 + Math.random() * 0.8;
    el.style.animationDuration = duracion + 's';
    el.style.fontSize = (1 + Math.random()) + 'rem';
    el.style.setProperty('--escala', escala);
    el.style.animationDelay = Math.random() * 2 + 's';

    contenedor.appendChild(el);

    // Eliminar el elemento cuando termina su animación
    el.addEventListener('animationend', () => el.remove());
  }, 800);

  // Guardar referencia para poder detenerlo
  window._intervaloCorazones = intervalo;
}

function detenerCorazonesFondo() {
  if (window._intervaloCorazones) {
    clearInterval(window._intervaloCorazones);
    window._intervaloCorazones = null;
  }
  const contenedor = document.getElementById('corazonesFondo');
  if (contenedor) contenedor.innerHTML = '';
}


/* ──────────────────────────────────────────────
   LLUVIA ESPECIAL — Pantalla final
────────────────────────────────────────────── */
function iniciarLluviaFinal() {
  detenerLluviaFinal();
  if (prefiereReducirMovimiento()) return;

  const contenedor = document.getElementById('lluviaFinal');
  if (!contenedor) return;

  const emojis = ['💕', '💖', '💗', '🌸', '✨', '🌟', '💝', '🍉', '🧶'];

  // Crear varios corazones desde el inicio
  for (let i = 0; i < 18; i++) {
    crearCorazonLluvia(contenedor, emojis, i * 300);
  }

  // Seguir creando
  const intervalo = setInterval(() => {
    crearCorazonLluvia(contenedor, emojis, 0);
    // Limpiar los que ya terminaron
    contenedor.querySelectorAll('.corazon-lluvia').forEach(el => {
      if (el.dataset.creado && Date.now() - el.dataset.creado > 12000) {
        el.remove();
      }
    });
  }, 600);

  window._intervaloLluvia = intervalo;
}

function crearCorazonLluvia(contenedor, emojis, delay) {
  const el = document.createElement('span');
  el.className = 'corazon-lluvia';
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = Math.random() * 100 + '%';
  el.style.animationDuration = (7 + Math.random() * 5) + 's';
  el.style.animationDelay = delay + 'ms';
  el.style.fontSize = (1 + Math.random() * 1.2) + 'rem';
  el.dataset.creado = Date.now();
  contenedor.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

function detenerLluviaFinal() {
  if (window._intervaloLluvia) {
    clearInterval(window._intervaloLluvia);
    window._intervaloLluvia = null;
  }
  const contenedor = document.getElementById('lluviaFinal');
  if (contenedor) contenedor.innerHTML = '';
}


/* ──────────────────────────────────────────────
   PARTÍCULA DE PUNTOS — Juego
────────────────────────────────────────────── */
function mostrarParticulaPuntos(x, y) {
  if (prefiereReducirMovimiento()) return;

  const el = document.createElement('span');
  el.textContent = '+1 💕';
  el.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    font-size: 1.1rem;
    font-weight: 800;
    color: #f472b6;
    pointer-events: none;
    z-index: 9999;
    font-family: 'Nunito', sans-serif;
    animation: subirParticula 0.9s ease forwards;
  `;

  // Inyectar keyframe si no existe
  if (!document.getElementById('styleParticula')) {
    const style = document.createElement('style');
    style.id = 'styleParticula';
    style.textContent = `
      @keyframes subirParticula {
        0% { opacity: 1; transform: translateY(0) scale(1); }
        100% { opacity: 0; transform: translateY(-60px) scale(1.3); }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}


/* ──────────────────────────────────────────────
   EFECTO CONFETTI DE CORAZONES — Celebración
────────────────────────────────────────────── */
function confettiCorazones(cantidad = 24) {
  if (prefiereReducirMovimiento()) return;

  const emojis = ['💕', '💖', '🌸', '✨', '🎉', '💝'];
  for (let i = 0; i < cantidad; i++) {
    setTimeout(() => {
      const el = document.createElement('span');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.cssText = `
        position: fixed;
        font-size: ${1 + Math.random()}rem;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        pointer-events: none;
        z-index: 9999;
        animation: confettiAnim ${0.8 + Math.random() * 0.6}s ease forwards;
      `;
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, i * 60);
  }

  // Inyectar keyframe de confetti
  if (!document.getElementById('styleConfetti')) {
    const style = document.createElement('style');
    style.id = 'styleConfetti';
    style.textContent = `
      @keyframes confettiAnim {
        0% { opacity: 1; transform: scale(0.5) translateY(0); }
        80% { opacity: 0.8; transform: scale(1.3) translateY(-30px); }
        100% { opacity: 0; transform: scale(1) translateY(-60px); }
      }
    `;
    document.head.appendChild(style);
  }
}

function prefiereReducirMovimiento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
