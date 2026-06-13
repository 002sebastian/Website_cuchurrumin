/*
  Seccion: Regalo / Vuelo.
  Edita aqui los pasos de la revelacion, boarding pass, detalles y cierre emocional.
  Mantener los codigos reales enmascarados si el proyecto se publica en GitHub.
*/
window.SeccionesHTML = window.SeccionesHTML || {};
window.SeccionesHTML.regaloVuelo = `<section id="seccionRegalo" class="section-view seccion-regalo" data-vista="regalo">
        <div class="vuelo-experiencia" id="vueloExperiencia">
          <div class="vuelo-cielo" aria-hidden="true">
            <span class="vuelo-estrella estrella-a"></span>
            <span class="vuelo-estrella estrella-b"></span>
            <span class="vuelo-estrella estrella-c"></span>
          </div>

          <div class="vuelo-panel">
            <div class="vuelo-progreso" aria-label="Progreso de descubrimiento del regalo">
              <button class="vuelo-punto activo" type="button" data-vuelo-punto="0" aria-label="Ir a la pista 1">1</button>
              <button class="vuelo-punto" type="button" data-vuelo-punto="1" aria-label="Ir a la pista 2">2</button>
              <button class="vuelo-punto" type="button" data-vuelo-punto="2" aria-label="Ir a la pista 3">3</button>
              <button class="vuelo-punto" type="button" data-vuelo-punto="3" aria-label="Ir a la pista 4">4</button>
              <button class="vuelo-punto" type="button" data-vuelo-punto="4" aria-label="Ir a la revelacion">5</button>
            </div>

            <div class="vuelo-ruta-visual" aria-hidden="true">
              <span class="ruta-ciudad" data-ruta-ciudad="BOG">BOG</span>
              <span class="ruta-linea"><span class="ruta-avion">✈</span></span>
              <span class="ruta-ciudad" data-ruta-ciudad="CTG">CTG</span>
              <span class="ruta-linea segunda"><span class="ruta-avion">✈</span></span>
              <span class="ruta-ciudad" data-ruta-ciudad="MAD">MAD</span>
            </div>

            <article class="vuelo-paso activo" data-vuelo-paso="0">
              <p class="vuelo-etiqueta">Oña popo</p>
              <h2>Hay un regalo guardado para ti...</h2>
              <p class="paso-mensaje">No cabe en una caja. Cabe en una ruta, en una fecha y en ese lugar nuestro donde guardamos lo que nos cambia la vida.</p>
              <button class="btn-vuelo" type="button" data-vuelo-siguiente>Abrir la primera pista</button>
            </article>

            <article class="vuelo-paso" data-vuelo-paso="1">
              <p class="vuelo-etiqueta">Primera pista</p>
              <h2>Todo comienza en casa, bajo el cielo de Bogota.</h2>
              <p class="paso-mensaje">La primera parte de esta sorpresa empieza donde tantas veces hemos sonado con volver a encontrarnos.</p>
              <div class="pista-grid">
                <div><span>Origen</span><strong>BOG</strong><small>El Dorado, Colombia</small></div>
                <div><span>Salida</span><strong>1 Ago 2026</strong><small>8:15 p. m.</small></div>
              </div>
              <button class="btn-vuelo" type="button" data-vuelo-siguiente>Seguir nuestro cielo</button>
            </article>

            <article class="vuelo-paso" data-vuelo-paso="2">
              <p class="vuelo-etiqueta">Una pausa especial</p>
              <h2>Antes de cruzar el oceano, una pausa junto al Caribe.</h2>
              <p class="paso-mensaje">Cartagena aparece como una pausa breve, casi como respirar antes de dar el salto grande.</p>
              <div class="pista-grid">
                <div><span>Escala tecnica</span><strong>CTG</strong><small>Cartagena de Indias</small></div>
                <div><span>Tiempo</span><strong>1 h 30 min</strong><small>Esperamos a bordo</small></div>
              </div>
              <button class="btn-vuelo" type="button" data-vuelo-siguiente>Cruzar contigo</button>
            </article>

            <article class="vuelo-paso" data-vuelo-paso="3">
              <p class="vuelo-etiqueta">Tercera pista</p>
              <h2>Al otro lado nos espera Madrid.</h2>
              <p class="paso-mensaje">Despues del oceano no solo hay una ciudad. Hay dias para caminar, mirarnos distinto y sumar otro recuerdo al baul.</p>
              <div class="pista-grid">
                <div><span>Destino</span><strong>MAD</strong><small>Madrid, Espana</small></div>
                <div><span>Llegada</span><strong>2 Ago 2026</strong><small>4:00 p. m.</small></div>
              </div>
              <button class="btn-vuelo btn-revelar" type="button" data-vuelo-siguiente>Ver lo que nos espera</button>
            </article>

            <article class="vuelo-paso" data-vuelo-paso="4">
              <p class="vuelo-etiqueta">Revelacion</p>
              <h2>Este vuelo tambien es una forma de decirte: sigamos construyendo futuro.</h2>
              <p class="paso-mensaje destacado">Desearia tenerte aqui conmigo todos los dias, pero mientras llega ese momento, este viaje es una promesa: encontrarnos, abrazarnos y seguir escribiendo lo nuestro.</p>
              <div class="boarding-pass" aria-label="Boarding pass decorativo">
                <div class="boarding-main">
                  <span class="boarding-label">Plus Ultra Lineas Aereas</span>
                  <strong>cuchurrumina</strong>
                  <div class="boarding-route"><span>BOG</span><i>via CTG</i><span>MAD</span></div>
                  <div class="boarding-meta">
                    <span>Vuelo <strong>PU 221</strong></span>
                    <span>Clase <strong>Economy</strong></span>
                    <span>Duracion <strong>12 h 45 min</strong></span>
                  </div>
                </div>
                <div class="boarding-side">
                  <span>Salida</span><strong>1 Ago<br>8:15 p. m.</strong>
                  <span>Llegada</span><strong>2 Ago<br>4:00 p. m.</strong>
                </div>
              </div>
              <div class="codigos-privados" aria-label="Codigos de reserva enmascarados">
                <!-- No subir codigos reales completos a GitHub publico. Usar siempre valores enmascarados. -->
                <span>Documento: 00••••••</span>
                <span>Localizador: 6867••••••••</span>
                <span>PNR: QX••••</span>
                <span>eTicket: 6639••••••••</span>
              </div>
              <button class="btn-vuelo" type="button" data-vuelo-detalles>Ver nuestra aventura completa</button>
            </article>
          </div>

          <section class="vuelo-detalles" id="vueloDetalles" aria-live="polite">
            <div class="detalles-cabecera">
              <p class="vuelo-etiqueta">Detalles del viaje</p>
              <h3>Detalles para que la sorpresa se sienta real, cuidada y nuestra.</h3>
            </div>

            <div class="detalle-carrusel">
              <button class="detalle-nav" type="button" data-detalle-prev aria-label="Detalle anterior">‹</button>
              <article class="detalle-card activa" data-detalle-card="0">
                <span>Horarios</span>
                <h4>Dos cielos, una aventura</h4>
                <p>Cuando salgamos de Bogota a las 8:15 p. m., en Espana ya seran las 3:15 a. m. del domingo.</p>
              </article>
              <article class="detalle-card" data-detalle-card="1">
                <span>Equipaje</span>
                <h4>Todo listo para irnos</h4>
                <p>Incluye articulo personal de 5 kg, equipaje de mano de 10 kg y 2 maletas de bodega de 23 kg cada una.</p>
              </article>
              <article class="detalle-card" data-detalle-card="2">
                <span>Aeropuerto</span>
                <h4>Checklist de salida</h4>
                <p>Llegar 3 horas antes, llevar documentos, revisar medidas del equipaje y guardar espacio para recuerdos.</p>
              </article>
              <article class="detalle-card" data-detalle-card="3">
                <span>Importante</span>
                <h4>Notas discretas</h4>
                <p>El tiquete permite cambios antes del viaje con cargos. No es reembolsable.</p>
              </article>
              <button class="detalle-nav" type="button" data-detalle-next aria-label="Siguiente detalle">›</button>
            </div>

            <div class="vuelo-cierre">
              <p>No es solo un tiquete.<br>Es una promesa de aventura,<br>una nueva pagina para nosotros,<br>y otro recuerdo para guardar en nuestro baul.</p>
              <p class="vuelo-firma">Con todo mi amor, para mi cuchurrumina.</p>
              <button class="btn-vuelo secundario" type="button" data-vuelo-reiniciar>Revivir la sorpresa</button>
              <button class="btn-vuelo info" type="button" data-info-toggle>Mostrar informacion importante</button>
              <div class="info-importante" id="infoImportante" hidden>
                <p>Recuerda: los codigos reales no deben publicarse completos. Esta pagina usa datos enmascarados por privacidad.</p>
              </div>
            </div>
          </div>
        </div>
      </section>`;