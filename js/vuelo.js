/**
 * vuelo.js
 * Experiencia interactiva Regalo / Vuelo.
 * No subir codigos reales completos a GitHub publico.
 */

document.addEventListener('DOMContentLoaded', () => {
  const experiencia = document.getElementById('vueloExperiencia');
  if (!experiencia) return;

  const pasos = [...experiencia.querySelectorAll('[data-vuelo-paso]')];
  const puntos = [...experiencia.querySelectorAll('[data-vuelo-punto]')];
  const detalles = document.getElementById('vueloDetalles');
  const cards = [...experiencia.querySelectorAll('[data-detalle-card]')];
  const infoImportante = document.getElementById('infoImportante');
  let pasoActual = 0;
  let detalleActual = 0;

  function mostrarPaso(indice) {
    pasoActual = Math.max(0, Math.min(indice, pasos.length - 1));

    pasos.forEach((paso, index) => {
      paso.classList.toggle('activo', index === pasoActual);
    });

    puntos.forEach((punto, index) => {
      punto.classList.toggle('activo', index <= pasoActual);
    });

    if (pasoActual === pasos.length - 1) {
      lanzarConfettiVuelo();
    }
  }

  function mostrarDetalle(indice) {
    if (!cards.length) return;
    detalleActual = (indice + cards.length) % cards.length;

    cards.forEach((card, index) => {
      card.classList.toggle('activa', index === detalleActual);
    });
  }

  experiencia.querySelectorAll('[data-vuelo-siguiente]').forEach(btn => {
    btn.addEventListener('click', () => mostrarPaso(pasoActual + 1));
  });

  experiencia.querySelector('[data-vuelo-detalles]')?.addEventListener('click', () => {
    detalles.scrollIntoView({ behavior: prefiereReducirMovimiento() ? 'auto' : 'smooth', block: 'start' });
  });

  experiencia.querySelector('[data-detalle-prev]')?.addEventListener('click', () => {
    mostrarDetalle(detalleActual - 1);
  });

  experiencia.querySelector('[data-detalle-next]')?.addEventListener('click', () => {
    mostrarDetalle(detalleActual + 1);
  });

  experiencia.querySelector('[data-vuelo-reiniciar]')?.addEventListener('click', () => {
    mostrarPaso(0);
    experiencia.scrollIntoView({ behavior: prefiereReducirMovimiento() ? 'auto' : 'smooth', block: 'start' });
  });

  experiencia.querySelector('[data-info-toggle]')?.addEventListener('click', (event) => {
    const visible = !infoImportante.hidden;
    infoImportante.hidden = visible;
    event.currentTarget.textContent = visible ? 'Mostrar informacion importante' : 'Ocultar informacion importante';
  });

  mostrarPaso(0);
  mostrarDetalle(0);
});

function lanzarConfettiVuelo() {
  if (prefiereReducirMovimiento()) return;

  const simbolos = ['♥', '✦', '✈', '♡'];
  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const el = document.createElement('span');
      el.className = 'vuelo-corazon';
      el.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.top = 58 + Math.random() * 28 + 'vh';
      el.style.color = Math.random() > 0.5 ? '#be185d' : '#7c3aed';
      el.style.fontSize = 1 + Math.random() * 0.9 + 'rem';
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, i * 70);
  }
}
