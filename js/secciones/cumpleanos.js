/*
  Seccion: Cumpleanos.
  Mantiene la experiencia original: bienvenida, carta, sorpresas, juego, contador y final.
*/
window.SeccionesHTML = window.SeccionesHTML || {};
window.SeccionesHTML.cumpleanos = `<section id="seccionCumpleanos" class="section-view activa" data-vista="cumpleanos">

  <!-- ══════════════════════════════════════════
       PANTALLA 1 — BIENVENIDA
  ══════════════════════════════════════════ -->
  <section id="pantalla-bienvenida" class="pantalla activa">
    <div class="corazones-fondo" id="corazonesFondo"></div>

    <div class="bienvenida-contenido">
      <!-- Imagen principal Hello Kitty (bienvenida) -->
      <div class="hk-principal-wrap">
        <img
          src="https://pngimg.com/uploads/hello_kitty/hello_kitty_PNG17.png"
          alt="Hello Kitty"
          class="hk-principal"
          id="hkPrincipal"
          onerror="this.style.display='none'; document.getElementById('hkFallback').style.display='block';"
        />
        <!-- Fallback SVG por si la imagen no carga -->
        <div id="hkFallback" class="hk-fallback" style="display:none;">
          <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" width="160">
            <circle cx="100" cy="90" r="58" fill="#fff5f8" stroke="#f9a8c9" stroke-width="2"/>
            <polygon points="52,48 38,20 70,40" fill="#fff5f8" stroke="#f9a8c9" stroke-width="2"/>
            <polygon points="148,48 162,20 130,40" fill="#fff5f8" stroke="#f9a8c9" stroke-width="2"/>
            <ellipse cx="82" cy="88" rx="9" ry="10" fill="#3d2b1f"/>
            <ellipse cx="118" cy="88" rx="9" ry="10" fill="#3d2b1f"/>
            <circle cx="86" cy="84" r="3" fill="white"/>
            <circle cx="122" cy="84" r="3" fill="white"/>
            <ellipse cx="100" cy="104" rx="5" ry="3.5" fill="#f472b6"/>
            <path d="M 90 112 Q 100 120 110 112" stroke="#f472b6" stroke-width="2" fill="none" stroke-linecap="round"/>
            <g transform="translate(118, 52)">
              <ellipse cx="-8" cy="0" rx="12" ry="8" fill="#f9a8c9"/>
              <ellipse cx="8" cy="0" rx="12" ry="8" fill="#f9a8c9"/>
              <circle cx="0" cy="0" r="5" fill="#f472b6"/>
            </g>
            <ellipse cx="72" cy="108" rx="14" ry="10" fill="#fce7f3" opacity="0.7"/>
            <ellipse cx="128" cy="108" rx="14" ry="10" fill="#fce7f3" opacity="0.7"/>
          </svg>
        </div>
      </div>

      <h1 class="titulo-bienvenida">¡Feliz Cumpleaños,<br/>mi cuchurrumin! 🎂</h1>
      <p class="subtitulo-bienvenida">Te preparé algo especial…<br/>solo para ti, mi pipi.<br/> En esta noche te haré feliz Mi cuchurrumin</p>
      <button class="btn-principal pulsar" id="btnEntrar">
        Haz clic aquí, mi pincesa
      </button>
    </div>
  </section>


  <!-- ══════════════════════════════════════════
       PANTALLA 2 — CARTA INTERACTIVA
  ══════════════════════════════════════════ -->
  <section id="pantalla-carta" class="pantalla">
    <!-- Hello Kitty decorativa lateral (solo escritorio) -->
    <img
      src="https://pngimg.com/uploads/hello_kitty/hello_kitty_PNG9.png"
      alt=""
      class="hk-deco hk-deco-carta"
      aria-hidden="true"
      onerror="this.style.display='none';"
    />

    <!-- Ovillo lana SVG + sandía decorativa -->
    <div class="decoracion-lateral" aria-hidden="true">
      <svg class="ovillo" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="32" fill="#fce7f3" stroke="#f9a8c9" stroke-width="2"/>
        <path d="M20 30 Q40 10 60 30 Q80 50 60 60 Q40 75 20 60 Q0 45 20 30" fill="none" stroke="#f472b6" stroke-width="2"/>
        <path d="M25 25 Q45 15 58 35" fill="none" stroke="#f9a8c9" stroke-width="1.5"/>
        <circle cx="62" cy="20" r="4" fill="#f9a8c9"/>
        <line x1="62" y1="20" x2="58" y2="35" stroke="#f472b6" stroke-width="1.5"/>
      </svg>
      <svg class="sandia" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 35 Q30 5 50 35 Z" fill="#4ade80"/>
        <path d="M12 35 Q30 8 48 35 Z" fill="#f87171"/>
        <circle cx="25" cy="28" r="2.5" fill="#1a1a1a"/>
        <circle cx="35" cy="25" r="2.5" fill="#1a1a1a"/>
        <circle cx="30" cy="32" r="2" fill="#1a1a1a"/>
      </svg>
    </div>

    <div class="carta-contenedor">
      <div class="carta-papel">
        <div class="carta-encabezado">
          <span class="corazon-grande">💌</span>
          <h2>Para ti…</h2>
        </div>
        <div class="carta-texto" id="cartaTexto">
          <p class="parrafo-carta" data-index="0">
            Hoy sé que vas a hacer popó y va a ser un día lindo — <strong>tu día</strong> — Y quería que con este pequeño detalle Te sien Como mi pincesa. 🌸
          </p>
        </div>
        <div class="carta-firma">
          <p>Con todo mi love, para mi pincesa</p>
          <p class="firma-nombre">De tu cuchuco 💖</p>
        </div>
      </div>
    </div>

    <button class="btn-siguiente" id="btnSiguienteSeccion">Seguir explorando ✨</button>
  </section>


  <!-- ══════════════════════════════════════════
       PANTALLA 3 — BOTONES SORPRESA
  ══════════════════════════════════════════ -->
  <section id="pantalla-sorpresas" class="pantalla">
    <!-- HK decorativa para esta sección -->
    <img
      src="https://pngimg.com/uploads/hello_kitty/hello_kitty_PNG7.png"
      alt=""
      class="hk-deco hk-deco-sorpresa"
      aria-hidden="true"
      onerror="this.style.display='none';"
    />

    <h2 class="titulo-seccion">¿Te atreves a explorar? 🎀</h2>
    <p class="subtitulo-seccion">Cada botón esconde algo especial…</p>

    <div class="botones-sorpresa">
      <button class="btn-sorpresa btn-rosa"
        data-mensaje=" Mi pincesa Feliz Dia, Espero el día de hoy me recuerdes con cada detalle. 💕"
        data-emoji="💗">oña 💗</button>

      <button class="btn-sorpresa btn-morado"
        data-mensaje=" Te amo tal cual eres Y amo cada una de tus imperfecciones"
        data-emoji=".">te amo</button>

      <button class="btn-sorpresa btn-verde"
        data-mensaje=" Pero no tanto como amaria 
        Cocinarte y prepararte un croissant. 🥐"
        data-emoji="✨"> Más que a mi Croissant </button>

      <button class="btn-sorpresa btn-amarillo"
        data-mensaje=" Espero pronto Poder regalarte unas lindas flores Sueño con que llegue el día"
        data-emoji="🌻">mi pincesa 🌸</button>
    </div>

    <!-- Modal sorpresa -->
    <div class="modal-sorpresa" id="modalSorpresa">
      <div class="modal-contenido">
        <div class="modal-emoji" id="modalEmoji">💕</div>
        <p class="modal-mensaje" id="modalMensaje"></p>
        <button class="btn-cerrar-modal" id="btnCerrarModal">💝 Cerrar</button>
      </div>
    </div>

    <button class="btn-siguiente" id="btnSiguienteJuego">¡Al juego! 🎮</button>
  </section>


  <!-- ══════════════════════════════════════════
       PANTALLA 4 — JUEGO: ATRAPA CORAZONES
  ══════════════════════════════════════════ -->
  <section id="pantalla-juego" class="pantalla">
    <h2 class="titulo-seccion">Atrapa los corazones 💝</h2>
    <p class="subtitulo-seccion">¡Toca los corazones antes de que desaparezcan!</p>

    <div class="juego-info">
      <span class="juego-puntos">Puntos: <strong id="puntos">0</strong></span>
      <span class="juego-tiempo">Tiempo: <strong id="tiempoJuego">20</strong>s</span>
    </div>

    <div class="juego-area" id="juegoArea">
      <div class="juego-inicio" id="juegoInicio">
        <p>¡Atrapa todos los corazones que puedas! 💕</p>
        <button class="btn-principal" id="btnIniciarJuego">¡Empezar! 🎮</button>
      </div>
      <div class="juego-fin oculto" id="juegoFin">
        <p class="juego-resultado" id="juegoResultado"></p>
        <button class="btn-principal" id="btnReiniciarJuego">Jugar de nuevo 🔄</button>
      </div>
    </div>

    <button class="btn-siguiente" id="btnSiguienteContador">Ver algo más ⏱️</button>
  </section>


  <!-- ══════════════════════════════════════════
       PANTALLA 5 — CONTADOR DE TIEMPO
  ══════════════════════════════════════════ -->
  <section id="pantalla-contador" class="pantalla">
    <h2 class="titulo-seccion">Nuestro tiempo juntos ⏳</h2>
    <p class="subtitulo-seccion">Desde el <strong>3 de abril del 2025 inicio nuesta aventura</strong><br />somos novios.</p>

    <div class="contador-contenedor">
      <div class="contador-tarjeta">
        <span class="contador-numero" id="contAnios">0</span>
        <span class="contador-label">años</span>
      </div>
      <div class="contador-corazon">💕</div>
      <div class="contador-tarjeta">
        <span class="contador-numero" id="contMeses">0</span>
        <span class="contador-label">meses</span>
      </div>
      <div class="contador-corazon">💕</div>
      <div class="contador-tarjeta">
        <span class="contador-numero" id="contDias">0</span>
        <span class="contador-label">días</span>
      </div>
      <div class="contador-corazon">💕</div>
      <div class="contador-tarjeta">
        <span class="contador-numero" id="contHoras">0</span>
        <span class="contador-label">horas</span>
      </div>
      <div class="contador-corazon">💕</div>
      <div class="contador-tarjeta">
        <span class="contador-numero" id="contMinutos">0</span>
        <span class="contador-label">minutos</span>
      </div>
    </div>

    <p class="contador-mensaje">Cada minuto cuenta desde que somos novios, y yo sigo contando para reencontrarnos de nuevo 💖</p>
    <button class="btn-siguiente" id="btnSiguienteFinal">no dar click</button>
  </section>


  <!-- ══════════════════════════════════════════
       PANTALLA 6 — FINAL EMOCIONAL
  ══════════════════════════════════════════ -->
  <section id="pantalla-final" class="pantalla">
    <div class="lluvia-final" id="lluviaFinal"></div>

    <div class="final-contenido">
      <!-- HK festiva arriba del mensaje final -->
      <img
        src="https://pngimg.com/uploads/hello_kitty/hello_kitty_PNG2.png"
        alt="Hello Kitty festiva"
        class="hk-final"
        onerror="this.style.display='none';"
      />

      <div class="estrellas-decoracion" aria-hidden="true">
        <span class="estrella">⭐</span>
        <span class="estrella">✨</span>
        <span class="estrella">🌟</span>
        <span class="estrella">✨</span>
        <span class="estrella">⭐</span>
      </div>

      <h2 class="titulo-final">Gracias por existir 🌸</h2>

      <div class="mensaje-final">
        
        <p> Y gracias por haber llegado a mi vida y hacer parte de ella. 🧶🍉</p>
        <p class="mensaje-destacado"> Te amo mucho mi cuchurrimina. 💖</p>
      </div>

      <div class="corazon-final" id="corazonFinal">
        <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg" width="110">
          <path d="M50 80 L10 42 Q0 25 15 15 Q30 5 50 25 Q70 5 85 15 Q100 25 90 42 Z" fill="#f472b6"/>
          <path d="M35 28 Q30 20 38 18" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.6"/>
        </svg>
      </div>

      <button class="btn-principal pulsar" id="btnVolver">Volver al inicio 🏠</button>
    </div>
  </section>

      </section>`;
