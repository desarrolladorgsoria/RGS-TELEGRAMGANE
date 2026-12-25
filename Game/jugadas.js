/* =========================================================
   jugadas.js — Jugadas, racha, modales, estadísticas + compartir
   Ruta: Game/jugadas.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.Jugadas = {

  JUGADA_KEY: 'rgs_jugada_activa',
  BONUS_RACHA_ACIERTOS: 3,
  BONUS_RACHA_PORCENTAJE: 0.5,

  /* ===== NIVEL ===== */
  nivelActual: function(game) {
    if (!window.RGS.Estado) return 1;
    const ganancias = window.RGS.Estado.getGananciasRecibidas();
    return Math.min(20, Math.floor(ganancias / 250000) + 1);
  },

  actualizarNivel: function(game) {
    const nivel = this.nivelActual(game);
    if (window.RGS.Estado) window.RGS.Estado.setNivel(nivel);
    const nivelEl = game.contenedor.querySelector('#nivel');
    if (nivelEl) nivelEl.textContent = 'Nv. ' + nivel;
  },

  /* ===== TENDENCIA ===== */
  calcularTendenciaMostrada: function(game) {
    if (!window.RGS.Analizador) return 'LATERAL';
    return window.RGS.Analizador.analizar(game, game.activoActual).direccion;
  },

  precioTendencia: function(game) {
    if (!window.RGS.Analizador) return window.RGS.Mercado.precioMostrado(game);
    return window.RGS.Analizador.analizar(game, game.activoActual).precioTendencia;
  },

  actualizarTendenciaUI: function(game) {
    const el = game.contenedor.querySelector('#tendencia-texto');
    if (!el) return;

    const analisis = window.RGS.Analizador
      ? window.RGS.Analizador.analizar(game, game.activoActual)
      : null;

    let mostrada;
    if (game.jugadaActiva && game.jugadaActiva.tendenciaFija) {
      mostrada = game.jugadaActiva.tendenciaFija;
    } else {
      const t = this.calcularTendenciaMostrada(game);
      if (!game._tendenciaMostrada || game._tendenciaMostrada !== t) {
        game._tendenciaMostrada = t;
      }
      mostrada = game._tendenciaMostrada;
    }

    const patronNombre = analisis ? analisis.patron : null;
    el.textContent = patronNombre ? (mostrada + ' · ' + patronNombre) : mostrada;
    el.className = 'tendencia-valor';
    if (mostrada === 'ALCISTA') el.classList.add('alcista');
    else if (mostrada === 'BAJISTA') el.classList.add('bajista');
    else el.classList.add('lateral');

    const precEl = game.contenedor.querySelector('#tendencia-precision');
    if (precEl && analisis) precEl.textContent = analisis.precision.toFixed(0) + '%';
  },

  /* ===== RACHA UI ===== */
  actualizarRachaUI: function(game) {
    const el = game.contenedor.querySelector('#racha');
    if (!el) return;
    const racha = window.RGS.Estado ? window.RGS.Estado.getRachaActual() : 0;
    if (racha > 0) {
      el.textContent = '🔥 x' + racha;
      el.style.display = 'inline-block';
    } else {
      el.style.display = 'none';
    }
  },

  /* ===== CONGELAR BOTONES ===== */
  congelarBotones: function(game, congelar) {
    const c = game.contenedor;
    [
      '#btn-arriba', '#btn-abajo', '#monto',
      '#selector-activo', '#selector-periodo', '#tiempo',
      '#btn-selector-activo', '#btn-selector-periodo',
      '#btn-tiempo', '#btn-monto'
    ].forEach(s => {
      const el = c.querySelector(s);
      if (el) el.disabled = congelar;
    });
  },

  /* ===== PERSISTENCIA ===== */
  _persistirJugada: function(jugada) {
    try {
      if (!jugada) { localStorage.removeItem(this.JUGADA_KEY); return; }
      localStorage.setItem(this.JUGADA_KEY, JSON.stringify({
        activoId: jugada.activo.id,
        direccion: jugada.direccion,
        monto: jugada.monto,
        precioApertura: jugada.precioApertura,
        tiempoCierre: jugada.tiempoCierre,
        inicio: jugada.inicio,
        tendenciaFija: jugada.tendenciaFija,
        precioTendenciaFijo: jugada.precioTendenciaFijo
      }));
    } catch (e) {}
  },

  recuperarJugadaHuerfana: function(game) {
    try {
      const raw = localStorage.getItem(this.JUGADA_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      const activo = game.activos.find(a => a.id === data.activoId) || game.activoActual;
      const restante = data.tiempoCierre - (Date.now() - data.inicio) / 1000;

      if (restante <= 0) {
        const precioCierre = activo.precio;
        const gano = data.direccion === 'arriba' ? precioCierre > data.precioApertura : precioCierre < data.precioApertura;
        if (gano) {
          const ganancia = data.monto * game.multiplicadorGanancia;
          window.RGS.Core.Economia.agregar(ganancia);
          if (window.RGS.Estado) window.RGS.Estado.sumarGananciaRecibida(ganancia - data.monto);
          window.RGS.Notificar(`✅ Jugada huérfana ganada: +${ganancia.toFixed(0)} 🪙`);
          if (window.RGS.Audio) window.RGS.Audio.playGanar();
        } else {
          window.RGS.Notificar(`❌ Jugada huérfana perdida: -${data.monto} 🪙`);
          if (window.RGS.Audio) window.RGS.Audio.playPerder();
        }
        if (window.RGS.Estado) window.RGS.Estado.sumarOperacion();
        this._persistirJugada(null);
        game._actualizarSaldoUI();
        return;
      }

      game.jugadaActiva = {
        direccion: data.direccion,
        monto: data.monto,
        activo: activo,
        precioApertura: data.precioApertura,
        tiempoCierre: data.tiempoCierre,
        inicio: data.inicio,
        intervalo: null,
        tendenciaFija: data.tendenciaFija,
        precioTendenciaFijo: data.precioTendenciaFijo
      };
      this.congelarBotones(game, true);
      window.RGS.Notificar(`⏳ Jugada reanudada: ${restante.toFixed(1)}s restantes`);
      this._arrancarIntervalo(game);
      window.RGS.Grafico.dibujar(game);
    } catch (e) { this._persistirJugada(null); }
  },

  /* ===== INICIAR / RESOLVER ===== */
  _arrancarIntervalo: function(game) {
    const c = game.contenedor;
    c.querySelector('#estado-jugada').textContent = `Jugada activa: ${game.jugadaActiva.direccion === 'arriba' ? '⬆️' : '⬇️'} ${game.jugadaActiva.monto}`;
    game.jugadaActiva.intervalo = setInterval(() => {
      if (!game.jugadaActiva) return;
      const restante = Math.max(0, game.jugadaActiva.tiempoCierre - (Date.now() - game.jugadaActiva.inicio) / 1000);
      c.querySelector('#estado-jugada').textContent = `Jugada activa: ${game.jugadaActiva.direccion === 'arriba' ? '⬆️' : '⬇️'} ${game.jugadaActiva.monto} — cierra en ${restante.toFixed(1)}s`;
      if (restante <= 0) { clearInterval(game.jugadaActiva.intervalo); this.resolver(game); }
    }, 100);
  },

  iniciar: function(game, direccion) {
    if (game.jugadaActiva) return;
    const c = game.contenedor;
    const monto = parseInt(c.querySelector('#monto').value, 10);
    const tiempo = parseInt(c.querySelector('#tiempo').value, 10);
    if (isNaN(monto) || monto < game.montoMinimo) {
      if (window.RGS.Audio) window.RGS.Audio.playError();
      return window.RGS.Notificar('Monto inválido (mínimo ' + game.montoMinimo + ')');
    }
    if (!window.RGS.Core.Economia.gastar(monto)) {
      if (window.RGS.Audio) window.RGS.Audio.playError();
      return window.RGS.Notificar('Saldo insuficiente');
    }

    const precioApertura = window.RGS.Mercado.precioMostrado(game);
    const tendenciaFija = game._tendenciaMostrada || this.calcularTendenciaMostrada(game);
    const precioTendenciaFijo = this.precioTendencia(game);

    game.jugadaActiva = {
      direccion, monto, activo: game.activoActual, precioApertura, tiempoCierre: tiempo,
      inicio: Date.now(), intervalo: null, tendenciaFija, precioTendenciaFijo
    };

    this._persistirJugada(game.jugadaActiva);
    this.congelarBotones(game, true);
    c.querySelector('#estado-jugada').textContent = `Jugada abierta: ${direccion === 'arriba' ? '⬆️' : '⬇️'} ${monto} (${game.activoActual.nombre})`;
    c.querySelector('#resultado-jugada').textContent = '';

    if (window.RGS.Animaciones) {
      const btn = c.querySelector(direccion === 'arriba' ? '#btn-arriba' : '#btn-abajo');
      window.RGS.Animaciones.pressBoton(btn);
    }
    if (window.RGS.Audio) window.RGS.Audio.playAbrir();
    if (window.RGS.Core && window.RGS.Core.Telegram) window.RGS.Core.Telegram.vibrar('light');

    window.RGS.Grafico.dibujar(game);
    this._arrancarIntervalo(game);
  },

  resolver: function(game) {
    if (!game.jugadaActiva) { this.congelarBotones(game, false); return; }

    const activo = game.jugadaActiva.activo;
    const precioCierre = activo.precio;
    const apertura = game.jugadaActiva.precioApertura;
    const direccion = game.jugadaActiva.direccion;
    const monto = game.jugadaActiva.monto;

    let gano;
    if (direccion === 'arriba') gano = precioCierre > apertura;
    else if (direccion === 'abajo') gano = precioCierre < apertura;
    else gano = false;

    const c = game.contenedor;
    const resultadoEl = c.querySelector('#resultado-jugada');

    const nivelAntes = this.nivelActual(game);

    try {
      if (gano) {
        const ganancia = monto * game.multiplicadorGanancia;
        let bonusRacha = 0;
        let rachaActual = 0;

        if (window.RGS.Estado) {
          rachaActual = window.RGS.Estado.sumarRacha();
          if (rachaActual >= this.BONUS_RACHA_ACIERTOS) {
            bonusRacha = ganancia * this.BONUS_RACHA_PORCENTAJE;
          }
        }

        const totalGanado = ganancia + bonusRacha;
        window.RGS.Core.Economia.agregar(totalGanado);
        resultadoEl.innerHTML = `<span class="gana">✅ ¡GANASTE! ${ganancia.toFixed(0)}` +
          (bonusRacha > 0 ? ` + BONUS x${rachaActual} ${bonusRacha.toFixed(0)}` : '') +
          ` (${apertura.toFixed(2)} → ${precioCierre.toFixed(2)})</span>`;

        if (window.RGS.Estado) {
          window.RGS.Estado.sumarGananciaRecibida(ganancia - monto);
          window.RGS.Estado.sumarOperacion();
          window.RGS.Estado.sumarGanada(totalGanado);
        }

        this._mostrarBroken(game, totalGanado);
        if (window.RGS.Ranking) window.RGS.Ranking.sumarGanancia(game, ganancia - monto);
        if (window.RGS.Animaciones) window.RGS.Animaciones.animarGanancia(game, totalGanado);
        if (window.RGS.Audio) window.RGS.Audio.playGanar();
        if (bonusRacha > 0 && window.RGS.Audio) window.RGS.Audio.playBono();
        if (window.RGS.Core && window.RGS.Core.Telegram) window.RGS.Core.Telegram.vibrar('heavy');
      } else {
        resultadoEl.innerHTML = `<span class="pierde">❌ Perdiste ${monto} (${apertura.toFixed(2)} → ${precioCierre.toFixed(2)})</span>`;
        if (window.RGS.Estado) {
          window.RGS.Estado.reiniciarRacha();
          window.RGS.Estado.sumarOperacion();
          window.RGS.Estado.sumarPerdida(monto);
        }
        if (window.RGS.Ranking) window.RGS.Ranking.sumarGanancia(game, -monto);
        if (window.RGS.Animaciones) window.RGS.Animaciones.animarPerdida(game, monto);
        if (window.RGS.Audio) window.RGS.Audio.playPerder();
        if (window.RGS.Core && window.RGS.Core.Telegram) window.RGS.Core.Telegram.vibrar('medium');
        this._mostrarTienda(game, monto);
      }

      this.agregarHistorial(game, { direccion, activo: activo.nombre, monto, gano });
    } finally {
      if (game.jugadaActiva && game.jugadaActiva.intervalo) clearInterval(game.jugadaActiva.intervalo);
      game.jugadaActiva = null;
      this._persistirJugada(null);
      this.congelarBotones(game, false);
      c.querySelector('#estado-jugada').textContent = 'Libre';
      this.actualizarNivel(game);
      this.actualizarRachaUI(game);
      this.actualizarTendenciaUI(game);
      game._actualizarSaldoUI();
      window.RGS.Grafico.dibujar(game);

      const nivelDespues = this.nivelActual(game);
      if (nivelDespues > nivelAntes) {
        this._mostrarSubidaNivel(game, nivelDespues);
      }

      const saldo = window.RGS.Core.Economia.obtenerSaldo();
      const deuda = window.RGS.Core.Economia.deuda || 0;

      if (saldo <= 0) {
        if (deuda === 0) {
          this._mostrarBanco(game);
        } else {
          this._mostrarGameOver(game);
        }
      }
    }
  },

  /* ===== MODAL: SUBIDA DE NIVEL ===== */
  _mostrarSubidaNivel: function(game, nivel) {
    if (window.RGS.Audio) window.RGS.Audio.playBono();
    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `
      <div class="rgs-modal-caja">
        <div class="rgs-modal-titulo">⭐ ¡Nivel ${nivel}!</div>
        <div class="rgs-modal-texto">
          Has subido de nivel.<br><br>
          <strong>Broken:</strong> ×${nivel + 1}<br>
          <strong>Tienda:</strong> recuperas ${Math.min(100, 10 + (nivel - 1) * 5)}%<br>
          <strong>Banco:</strong> ${1000 * nivel} 🪙
        </div>
        <button class="rgs-modal-btn ver" id="btn-nivel-ok">¡Seguir!</button>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('#btn-nivel-ok').addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      modal.remove();
    });
  },

  /* ===== MODAL: BROKEN ===== */
  _mostrarBroken: function(game, ganancia) {
    const nivel = this.nivelActual(game);
    const multiplicador = nivel;
    const anuncios = Math.max(1, multiplicador - 1);

    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `
      <div class="rgs-modal-caja">
        <div class="rgs-modal-titulo">🏦 Broken — ¡Multiplica tu ganancia!</div>
        <div class="rgs-modal-texto">Ganaste ${ganancia.toFixed(0)} 🪙. Nivel ${nivel}: ve ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y multiplica por <b>×${multiplicador + 1}</b>.</div>
        <button class="rgs-modal-btn ver" id="btn-broken-anuncio">📺 Ver ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y multiplicar</button>
        <button class="rgs-modal-btn no" id="btn-broken-no">No, gracias</button>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#btn-broken-anuncio').addEventListener('click', async () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      modal.remove();
      try {
        for (let i = 0; i < anuncios; i++) await window.RGS.Core.Ads.mostrarRecompensa();
        const extra = ganancia * multiplicador;
        window.RGS.Core.Economia.agregar(extra);
        game._actualizarSaldoUI();
        window.RGS.Notificar(`🏦 ¡Ganancia multiplicada! +${extra.toFixed(0)} 🪙`);
        if (window.RGS.Audio) window.RGS.Audio.playBono();
      } catch (e) { window.RGS.Notificar('No se completó el anuncio'); }
    });

    modal.querySelector('#btn-broken-no').addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playCerrar();
      modal.remove();
    });
  },

  /* ===== MODAL: TIENDA ===== */
  _mostrarTienda: function(game, monto) {
    const nivel = this.nivelActual(game);
    const porcentaje = Math.min(100, 10 + (nivel - 1) * 5);
    const anuncios = Math.max(1, Math.ceil(porcentaje / 25));
    const recuperado = monto * (porcentaje / 100);

    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `
      <div class="rgs-modal-caja">
        <div class="rgs-modal-titulo">🛒 Tienda — Bono de recuperación</div>
        <div class="rgs-modal-texto">Perdiste ${monto.toFixed(0)} 🪙. Nivel ${nivel}: recupera el <b>${porcentaje}%</b> (${recuperado.toFixed(0)} 🪙) con ${anuncios} anuncio${anuncios > 1 ? 's' : ''}.</div>
        <button class="rgs-modal-btn ver" id="btn-tienda-anuncio">📺 Ver ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y recuperar</button>
        <button class="rgs-modal-btn no" id="btn-tienda-no">No, gracias</button>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#btn-tienda-anuncio').addEventListener('click', async () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      modal.remove();
      try {
        for (let i = 0; i < anuncios; i++) await window.RGS.Core.Ads.mostrarRecompensa();
        window.RGS.Core.Economia.agregar(recuperado);
        game._actualizarSaldoUI();
        window.RGS.Notificar(`🛒 Recuperaste ${recuperado.toFixed(0)} 🪙`);
        if (window.RGS.Audio) window.RGS.Audio.playComprar();
      } catch (e) { window.RGS.Notificar('No se completó el anuncio'); }
    });

    modal.querySelector('#btn-tienda-no').addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playCerrar();
      modal.remove();
    });
  },

  /* ===== MODAL: BANCO ===== */
  _mostrarBanco: function(game) {
    const nivel = this.nivelActual(game);
    const inyeccion = 1000 * nivel;
    const anuncios = Math.max(1, Math.ceil(nivel / 3));

    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `
      <div class="rgs-modal-caja">
        <div class="rgs-modal-titulo">🏛️ Banco — Inyección de capital</div>
        <div class="rgs-modal-texto">Te has arruinado. Nivel ${nivel}: el banco te ofrece <b>${inyeccion} 🪙</b> con ${anuncios} anuncio${anuncios > 1 ? 's' : ''}.</div>
        <button class="rgs-modal-btn ver" id="btn-banco-anuncio">📺 Ver ${anuncios} anuncio${anuncios > 1 ? 's' : ''} y recibir ${inyeccion} 🪙</button>
        <button class="rgs-modal-btn no" id="btn-banco-no">No, gracias</button>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#btn-banco-anuncio').addEventListener('click', async () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      modal.remove();
      try {
        for (let i = 0; i < anuncios; i++) await window.RGS.Core.Ads.mostrarRecompensa();
        window.RGS.Core.Economia.pedirPrestamo(inyeccion);
        game._actualizarSaldoUI();
        window.RGS.Notificar(`🏛️ Préstamo recibido: +${inyeccion} 🪙 (deuda ${window.RGS.Core.Economia.deuda})`);
        if (window.RGS.Audio) window.RGS.Audio.playBono();
      } catch (e) { window.RGS.Notificar('No se completó el anuncio'); }
    });

    modal.querySelector('#btn-banco-no').addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playCerrar();
      modal.remove();
    });
  },

  /* ===== MODAL: GAME OVER ===== */
  _mostrarGameOver: function(game) {
    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `
      <div class="rgs-modal-caja">
        <div class="rgs-modal-titulo">💀 Juego terminado</div>
        <div class="rgs-modal-texto">
          Te quedaste sin saldo y ya tienes deuda pendiente.<br><br>
          <strong>Deuda actual:</strong> ${window.RGS.Core.Economia.deuda} 🪙<br><br>
          Pulsa reiniciar para empezar de nuevo con 1000 🪙.
        </div>
        <button class="rgs-modal-btn ver" id="btn-gameover-reiniciar">Reiniciar</button>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('#btn-gameover-reiniciar').addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      window.RGS.Core.Economia.saldo = 1000;
      window.RGS.Core.Economia.deuda = 0;
      window.RGS.Core.Economia.guardar();
      game._actualizarSaldoUI();
      modal.remove();
    });
  },

  /* ===== ESTADÍSTICAS ===== */
  abrirEstadisticas: function(game) {
    if (!window.RGS.Estado) return;
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const e = window.RGS.Estado.getEstadisticas();

    let modal = document.getElementById('rgs-modal-stats');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'rgs-modal-stats';
      modal.className = 'rgs-modal-anuncio';
      modal.innerHTML = `
        <div class="rgs-modal-caja">
          <div class="rgs-modal-titulo">📊 Estadísticas</div>
          <div class="rgs-modal-texto" id="rgs-stats-contenido"></div>
          <button class="rgs-modal-btn ver" id="btn-stats-cerrar">Cerrar</button>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector('#btn-stats-cerrar').addEventListener('click', () => {
        if (window.RGS.Audio) window.RGS.Audio.playCerrar();
        modal.classList.remove('visible');
      });
    }

    const cont = modal.querySelector('#rgs-stats-contenido');
    cont.innerHTML = `
      <div style="text-align:left;line-height:1.8;">
        <strong>Operaciones totales:</strong> ${e.total}<br>
        <strong>Ganadas:</strong> ${e.ganadas}<br>
        <strong>Perdidas:</strong> ${e.perdidas}<br>
        <strong>% Acierto:</strong> ${e.porcentajeAcierto.toFixed(1)}%<br>
        <strong>Racha actual:</strong> 🔥 x${e.rachaActual}<br>
        <strong>Mejor racha:</strong> 🔥 x${e.mejorRacha}<br>
        <strong>Total ganado:</strong> +${e.totalGanado.toFixed(0)} 🪙<br>
        <strong>Total perdido:</strong> -${e.totalPerdido.toFixed(0)} 🪙
      </div>
    `;
    modal.classList.add('visible');
  },

  /* ===== COMPARTIR ===== */
  abrirCompartir: function(game) {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const cfg = window.configGame || {};
    const url = cfg.urlJuego || '';
    const nombre = cfg.nombreJuego || 'Binarias RGS';
    const saldo = window.RGS.Core.Economia.obtenerSaldo();
    const e = window.RGS.Estado ? window.RGS.Estado.getEstadisticas() : { mejorRacha: 0 };

    const texto = `📈 Estoy en ${nombre}!\n💰 Saldo: ${saldo.toLocaleString()} 🪙\n🔥 Mejor racha: x${e.mejorRacha}\n¿Te atreves a superarme?`;

    const shareUrl = url
      ? `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(texto)}`
      : `https://t.me/share/url?url=&text=${encodeURIComponent(texto)}`;

    const modal = document.createElement('div');
    modal.className = 'rgs-modal-anuncio visible';
    modal.innerHTML = `
      <div class="rgs-modal-caja">
        <div class="rgs-modal-titulo">📤 Compartir</div>
        <div class="rgs-modal-texto" style="text-align:left;background:rgba(255,255,255,0.05);padding:10px;border-radius:8px;font-size:0.72rem;white-space:pre-wrap;">${texto}</div>
        <button class="rgs-modal-btn ver" id="btn-share-tg">📲 Compartir en Telegram</button>
        <button class="rgs-modal-btn no" id="btn-share-copy">📋 Copiar texto</button>
        <button class="rgs-modal-btn no" id="btn-share-cerrar">Cerrar</button>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#btn-share-tg').addEventListener('click', () => {
      if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.openTelegramLink) {
        window.Telegram.WebApp.openTelegramLink(shareUrl);
      } else {
        window.open(shareUrl, '_blank');
      }
      modal.remove();
    });

    modal.querySelector('#btn-share-copy').addEventListener('click', () => {
      navigator.clipboard.writeText(texto).then(() => {
        window.RGS.Notificar('📋 Texto copiado');
        modal.remove();
      }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = texto;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        window.RGS.Notificar('📋 Texto copiado');
        modal.remove();
      });
    });

    modal.querySelector('#btn-share-cerrar').addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playCerrar();
      modal.remove();
    });
  },

  /* ===== HISTORIAL ===== */
  agregarHistorial: function(game, registro) {
    try {
      const key = 'rgs_historial_binarias';
      const data = JSON.parse(localStorage.getItem(key) || '[]');
      data.unshift(registro);
      localStorage.setItem(key, JSON.stringify(data.slice(0, 10)));
      this.renderHistorial(game);
    } catch (e) {}
  },

  renderHistorial: function(game) {
    const el = game.contenedor.querySelector('#historial');
    if (!el) return;
    try {
      const hist = JSON.parse(localStorage.getItem('rgs_historial_binarias') || '[]');
      if (hist.length === 0) { el.innerHTML = '<div style="text-align:center;">Sin operaciones aún</div>'; return; }
      el.innerHTML = hist.map(r => `
        <div class="hist-item">
          <span>${r.direccion === 'arriba' ? '⬆️' : '⬇️'} ${r.activo} — ${r.monto} 🪙</span>
          <span class="${r.gano ? 'hist-gana' : 'hist-perdie'}">${r.gano ? 'GANÓ' : 'PERDIÓ'}</span>
        </div>
      `).join('');
    } catch (e) {}
  }
};
