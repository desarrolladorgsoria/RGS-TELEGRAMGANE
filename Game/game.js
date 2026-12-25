/* =========================================================
   game.js — Orquestador (portada → lobby → juego)
   Versión: 3.0
   Ruta: Game/game.js
   ========================================================= */

window.RGS = window.RGS || {};
window.RGS.Modulos = window.RGS.Modulos || {};

window.RGS.Modulos['game'] = class {
  constructor(configGlobal) {
    this.configGlobal = configGlobal;
    this.contenedor = null;
    this.activos = [];
    this.activoActual = null;
    this.jugadaActiva = null;
    this.intervaloTick = null;
    this.intervaloTendencia = null;
    this._listeners = [];
    this.cfg = {};
    this.tickMs = 200;
    this.maxVelas = 100;
    this.velasVisibles = 50;
    this.periodoVela = 10;
    this.montoMinimo = 10;
    this.multiplicadorGanancia = 1.8;
    this._modulosListos = false;
    this._juegoIniciado = false;
  }

  _cargarModulos(cb) {
    if (this._modulosListos) return cb();
    const lista = [
      './assets/librerias/lucide.min.js',
      './assets/librerias/gsap.min.js',
      './assets/librerias/sweetalert2.all.min.js',
      './Game/estado.js',
      './Game/animaciones.js',
      './Game/audio.js',
      './Game/estilos.js',
      './Game/estilos_lobby.js',
      './Game/html.js',
      './Game/banco_velas.js',
      './Game/banco_patrones.js',
      './Game/analizador.js',
      './Game/mercado.js',
      './Game/grafico.js',
      './Game/jugadas.js',
      './Game/ranking.js',
      './Game/marquesina.js',
      './Game/lobby.js'
    ];
    const cargar = (i) => {
      if (i >= lista.length) { this._modulosListos = true; return cb(); }
      window.RGS.Core.cargarScript(lista[i], () => cargar(i + 1));
    };
    cargar(0);
  }

  render(contenedor) {
    if (!contenedor) return;
    this.contenedor = contenedor;
    this._cargarModulos(() => this._iniciarJuegoReal());
  }

  _iniciarJuegoReal() {
    const cfg = window.configGame || {};
    this.cfg = cfg;
    this.tickMs = cfg.tickMs || 200;
    this.maxVelas = cfg.maxVelas || 100;
    this.velasVisibles = cfg.velasVisibles || 50;
    this.periodoVela = cfg.periodoVelaDefault || 10;
    this.montoMinimo = cfg.montoMinimo || 10;
    this.multiplicadorGanancia = cfg.multiplicadorGanancia || 1.8;

    if (window.RGS.Estado) window.RGS.Estado.cargar();
    if (window.RGS.Audio) window.RGS.Audio.init();

    if (cfg.mostrarPortada) {
      this._mostrarPortada();
    } else if (cfg.arrancarConLobby && cfg.lobby && window.RGS.Lobby) {
      this._mostrarLobby();
    } else {
      this._arrancarJuego();
    }
  }

  /* ===== PORTADA ===== */
  _mostrarPortada() {
    const cfg = this.cfg;
    window.RGS.EstilosLobby.inject();

    const portada = document.createElement('div');
    portada.id = 'rgs-portada';
    portada.innerHTML = `
      <div class="rgs-portada-fondo" id="rgs-portada-fondo"></div>
      <div class="rgs-portada-spinner" id="rgs-portada-spinner"></div>
      <div class="rgs-portada-contenido">
        <div class="serie">${cfg.serie || ''}</div>
        <div class="titulo">${cfg.titulo || ''}</div>
        <div class="subtitulo">${cfg.subtitulo || ''}</div>
        <button id="rgs-portada-comenzar" style="display:none">Comenzar</button>
      </div>
    `;
    this.contenedor.appendChild(portada);

    /* Cargar imagen del lobby desde IndexedDB (o descargar si no está) */
    const idJuego = cfg.idJuego || 'juego';
    const claveLobby = window.RGS.ImgDB.claveLobby(idJuego);
    const urlLobby = (cfg.lobby && cfg.lobby.archivo) ? cfg.lobby.archivo : null;
    const versionLobby = (cfg.lobby && cfg.lobby.version) ? cfg.lobby.version : null;

    const fondo = portada.querySelector('#rgs-portada-fondo');
    const spinner = portada.querySelector('#rgs-portada-spinner');
    const btnComenzar = portada.querySelector('#rgs-portada-comenzar');

    const aplicarFondo = (base64) => {
      if (base64) {
        fondo.style.backgroundImage = `url('${base64}')`;
      } else if (cfg.lobby && cfg.lobby.imagen) {
        fondo.style.backgroundImage = `url('${cfg.lobby.imagen}')`;
      }
      /* Cuando la imagen está lista, ocultar spinner y mostrar botón */
      spinner.style.display = 'none';
      btnComenzar.style.display = 'block';
    };

    if (urlLobby && window.RGS.ImgDB) {
      window.RGS.ImgDB.sincronizar(claveLobby, urlLobby, versionLobby)
        .then((base64) => aplicarFondo(base64))
        .catch(() => aplicarFondo(null));
    } else {
      aplicarFondo(null);
    }

    btnComenzar.addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      portada.remove();
      this._mostrarLobby();
    });
  }

  /* ===== LOBBY ===== */
  _mostrarLobby() {
    const cfg = this.cfg;
    window.RGS.Lobby.montar(this.contenedor, {
      serie: cfg.serie,
      titulo: cfg.titulo,
      subtitulo: cfg.subtitulo,
      lobby: cfg.lobby,
      idJuego: cfg.idJuego
    }, (accion, id) => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      if (accion === 'jugar') {
        window.RGS.Lobby.desmontar();
        this._arrancarJuego();
      } else if (accion === 'comojugar') {
        this._abrirComoJugar();
      } else if (accion === 'ranking') {
        window.RGS.Notificar('El ranking se desbloquea al jugar. Pulsa JUGAR.');
      }
    });
  }

  _abrirComoJugar() {
    let modal = document.getElementById('rgs-modal-comojugar');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'rgs-modal-comojugar';
      modal.innerHTML = `
        <div class="rgs-cj-caja">
          <div class="rgs-cj-titulo">Cómo jugar</div>
          <div class="rgs-cj-texto">
            <strong>1.</strong> Elige un activo y observa el gráfico.<br>
            <strong>2.</strong> Pulsa <strong>ARRIBA</strong> o <strong>ABAJO</strong> según creas que irá el precio.<br>
            <strong>3.</strong> La jugada se cierra tras el tiempo elegido.<br>
            <strong>4.</strong> Si aciertas, ganas tu apuesta × <strong>1.8</strong>.<br>
            <strong>5.</strong> Al ganar puedes multiplicar con anuncios (Broken).<br>
            <strong>6.</strong> Al perder, la Tienda te da un bono de recuperación.<br>
            <strong>7.</strong> Si te arruinas, el Banco te da una inyección de capital.<br>
            <strong>8.</strong> Si aciertas 3 seguidas, ganas un bonus del <strong>+50%</strong>.
          </div>
          <button class="rgs-cj-btn" id="rgs-cj-cerrar">Cerrar</button>
        </div>
      `;
      document.body.appendChild(modal);
    }
    modal.classList.add('visible');
    modal.querySelector('#rgs-cj-cerrar').addEventListener('click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playCerrar();
      modal.classList.remove('visible');
    });
  }

  /* ===== JUEGO ===== */
  _arrancarJuego() {
    if (this._juegoIniciado) return;
    this._juegoIniciado = true;

    this.activos = (this.cfg.activos || []).map(a => ({
      id: a.id, nombre: a.nombre, precio: a.precio, volatilidad: a.volatilidad,
      velas: [], velaActual: null, lineaA: []
    }));
    this.activoActual = this.activos[0];

    window.RGS.Estilos.inject();
    window.RGS.Html.render(this.contenedor);
    this._iniciarJuego();
  }

  _iniciarJuego() {
    const c = this.contenedor;
    this._poblarTiempos();
    this._poblarPeriodos();
    this._poblarSelectorActivos();

    this.activos.forEach(a => window.RGS.Mercado.generarVelasIniciales(this, a));

    window.RGS.Grafico.redimensionar(this);
    this._actualizarSaldoUI();
    window.RGS.Grafico.dibujar(this);
    window.RGS.Jugadas.renderHistorial(this);
    window.RGS.Jugadas.actualizarNivel(this);
    window.RGS.Jugadas.actualizarRachaUI(this);
    window.RGS.Jugadas.actualizarTendenciaUI(this);

    if (window.RGS.Jugadas && window.RGS.Jugadas.recuperarJugadaHuerfana) {
      window.RGS.Jugadas.recuperarJugadaHuerfana(this);
    }

    this._registrarEvento(c.querySelector('#btn-arriba'), 'click', () => {
      if (window.RGS.Animaciones) window.RGS.Animaciones.pressBoton(c.querySelector('#btn-arriba'));
      window.RGS.Jugadas.iniciar(this, 'arriba');
    });
    this._registrarEvento(c.querySelector('#btn-abajo'), 'click', () => {
      if (window.RGS.Animaciones) window.RGS.Animaciones.pressBoton(c.querySelector('#btn-abajo'));
      window.RGS.Jugadas.iniciar(this, 'abajo');
    });
    this._registrarEvento(c.querySelector('#btn-ranking'), 'click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playClick();
      window.RGS.Ranking.abrirModal(this);
    });
    this._registrarEvento(c.querySelector('#btn-cerrar-ranking'), 'click', () => {
      if (window.RGS.Audio) window.RGS.Audio.playCerrar();
      window.RGS.Ranking.cerrarModal(this);
    });
    this._registrarEvento(c.querySelector('#btn-stats'), 'click', () => window.RGS.Jugadas.abrirEstadisticas(this));
    this._registrarEvento(c.querySelector('#btn-compartir'), 'click', () => window.RGS.Jugadas.abrirCompartir(this));

    this._registrarEvento(c.querySelector('#btn-selector-activo'), 'click', () => this._abrirMenuActivo());
    this._registrarEvento(c.querySelector('#btn-selector-periodo'), 'click', () => this._abrirMenuPeriodo());
    this._registrarEvento(c.querySelector('#btn-tiempo'), 'click', () => this._abrirMenuCierre());
    this._registrarEvento(c.querySelector('#btn-monto'), 'click', () => this._abrirMenuMonto());
    this._registrarEvento(c.querySelector('#btn-volver-lobby'), 'click', () => this._volverAlLobby());

    window.addEventListener('rgs:saldoActualizado', this._onSaldoActualizado = () => {
      this._actualizarSaldoUI();
    });

    this.intervaloTick = setInterval(() => window.RGS.Mercado.tick(this), this.tickMs);

    this.intervaloTendencia = setInterval(() => {
      this.activos.forEach(a => {
        if (Math.random() < 0.35) window.RGS.Mercado.cambiarTendenciaAleatoria(a);
      });
    }, 20000);

    this._registrarEvento(window, 'resize', () => { window.RGS.Grafico.redimensionar(this); window.RGS.Grafico.dibujar(this); });

    if (window.RGS.Marquesina) window.RGS.Marquesina.actualizarTop10(this);
    setInterval(() => { if (window.RGS.Marquesina) window.RGS.Marquesina.actualizarTop10(this); }, 60000);
  }

  _volverAlLobby() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this.intervaloTick) { clearInterval(this.intervaloTick); this.intervaloTick = null; }
    if (this.intervaloTendencia) { clearInterval(this.intervaloTendencia); this.intervaloTendencia = null; }
    if (this.jugadaActiva && this.jugadaActiva.intervalo) {
      clearInterval(this.jugadaActiva.intervalo);
      this.jugadaActiva = null;
      if (window.RGS.Jugadas) window.RGS.Jugadas._persistirJugada(null);
    }

    this._listeners.forEach(l => l.el.removeEventListener(l.tipo, l.fn));
    this._listeners = [];
    if (this._onSaldoActualizado) {
      window.removeEventListener('rgs:saldoActualizado', this._onSaldoActualizado);
      this._onSaldoActualizado = null;
    }

    if (this.contenedor) this.contenedor.innerHTML = '';
    this.activos = [];
    this.activoActual = null;
    this.jugadaActiva = null;
    this._juegoIniciado = false;

    this._mostrarLobby();
  }

  _registrarEvento(el, tipo, fn) {
    if (!el) return;
    el.addEventListener(tipo, fn);
    this._listeners.push({ el, tipo, fn });
  }

  _poblarTiempos() {
    const sel = this.contenedor.querySelector('#tiempo');
    const opciones = (this.cfg.tiemposCierre || [5,10,15,20,25,30,35,40,45,50,55,60]);
    sel.innerHTML = opciones.map(v => `<option value="${v}" ${v === 30 ? 'selected' : ''}>${v}s</option>`).join('');
    const val = this.contenedor.querySelector('#val-tiempo');
    if (val) val.textContent = '30s';
    sel.onchange = () => {
      window.RGS.Jugadas.actualizarTendenciaUI(this);
      window.RGS.Grafico.dibujar(this);
    };
  }

  _poblarPeriodos() {
    const sel = this.contenedor.querySelector('#selector-periodo');
    const opciones = (this.cfg.periodosVela || [5,10,15,20,25,30,35,40,45,50,55,60]);
    sel.innerHTML = opciones.map(v => `<option value="${v}" ${v === this.periodoVela ? 'selected' : ''}>${v}s</option>`).join('');
    const val = this.contenedor.querySelector('#val-periodo');
    if (val) val.textContent = this.periodoVela + 's';
    sel.onchange = () => {
      if (this.jugadaActiva) { sel.value = this.periodoVela; return; }
      this.periodoVela = parseInt(sel.value, 10);
      window.RGS.Mercado.generarVelasIniciales(this, this.activoActual);
      window.RGS.Grafico.dibujar(this);
      window.RGS.Jugadas.renderHistorial(this);
    };
  }

  _poblarSelectorActivos() {
    const sel = this.contenedor.querySelector('#selector-activo');
    sel.innerHTML = this.activos.map(a => `<option value="${a.id}">${a.nombre}</option>`).join('');
    const val = this.contenedor.querySelector('#val-activo');
    if (val && this.activoActual) val.textContent = this.activoActual.nombre;
    sel.onchange = () => {
      if (this.jugadaActiva) {
        sel.value = this.activoActual.id;
        window.RGS.Notificar('No puedes cambiar de activo con una jugada abierta');
        return;
      }
      this.activoActual = this.activos.find(a => a.id === sel.value);
      if (val) val.textContent = this.activoActual.nombre;
      window.RGS.Grafico.dibujar(this);
      window.RGS.Jugadas.actualizarTendenciaUI(this);
    };
  }

  _abrirMenuActivo() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this.jugadaActiva) { window.RGS.Notificar('Jugada abierta'); return; }
    const opciones = this.activos.map(a => ({ id: a.id, nombre: a.nombre }));
    const sel = this.contenedor.querySelector('#selector-activo');
    this._abrirMenu({
      titulo: 'Seleccionar Activo', opciones, valorActual: sel.value,
      onSelect: (id) => {
        sel.value = id; sel.dispatchEvent(new Event('change'));
        const val = this.contenedor.querySelector('#val-activo');
        if (val) val.textContent = this.activoActual.nombre;
      }
    });
  }

  _abrirMenuPeriodo() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this.jugadaActiva) { window.RGS.Notificar('Jugada abierta'); return; }
    const opciones = (this.cfg.periodosVela || [5,10,15,20,25,30,35,40,45,50,55,60]).map(v => ({ id: String(v), nombre: v + 's' }));
    const sel = this.contenedor.querySelector('#selector-periodo');
    this._abrirMenu({
      titulo: 'Seleccionar Vela', opciones, valorActual: sel.value,
      onSelect: (id) => {
        sel.value = id; sel.dispatchEvent(new Event('change'));
        const val = this.contenedor.querySelector('#val-periodo');
        if (val) val.textContent = id + 's';
      }
    });
  }

  _abrirMenuCierre() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const opciones = (this.cfg.tiemposCierre || [5,10,15,20,25,30,35,40,45,50,55,60]).map(v => ({ id: String(v), nombre: v + 's' }));
    const sel = this.contenedor.querySelector('#tiempo');
    this._abrirMenu({
      titulo: 'Seleccionar Cierre', opciones, valorActual: sel.value,
      onSelect: (id) => {
        sel.value = id; sel.dispatchEvent(new Event('change'));
        const val = this.contenedor.querySelector('#val-tiempo');
        if (val) val.textContent = id + 's';
      }
    });
  }

  _abrirMenuMonto() {
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    const input = this.contenedor.querySelector('#monto');
    const val = this.contenedor.querySelector('#val-monto');
    let buffer = String(parseInt(input.value, 10) || 100);

    Swal.fire({
      title: 'Monto de la operación',
      html: `
        <div class="rgs-teclado-wrap">
          <div class="rgs-teclado-display" id="swal-monto-display">${buffer}</div>
          <div class="rgs-teclado-grid">
            ${[1,2,3,4,5,6,7,8,9].map(n => `<button class="rgs-tecla" data-tecla="${n}">${n}</button>`).join('')}
            <button class="rgs-tecla rgs-tecla-borrar" data-tecla="borrar">⌫</button>
            <button class="rgs-tecla" data-tecla="0">0</button>
            <button class="rgs-tecla rgs-tecla-ok" data-tecla="ok">✓</button>
          </div>
          <div class="rgs-monto-hint">Mínimo ${this.montoMinimo} 🪙</div>
        </div>
      `,
      showConfirmButton: false, showCancelButton: true, cancelButtonText: 'Cancelar',
      customClass: { popup: 'rgs-swal' },
      didOpen: () => {
        const display = document.getElementById('swal-monto-display');
        const wrap = document.querySelector('.rgs-teclado-wrap');
        wrap.addEventListener('click', (e) => {
          const btn = e.target.closest('.rgs-tecla');
          if (!btn) return;
          const tecla = btn.getAttribute('data-tecla');
          if (tecla === 'borrar') { buffer = buffer.slice(0, -1) || '0'; display.textContent = buffer; return; }
          if (tecla === 'ok') {
            const v = parseInt(buffer, 10);
            if (isNaN(v) || v < this.montoMinimo) { Swal.showValidationMessage(`Monto inválido (mínimo ${this.montoMinimo})`); return; }
            input.value = v; if (val) val.textContent = v; Swal.close(); return;
          }
          if (buffer === '0') buffer = tecla; else buffer += tecla;
          display.textContent = buffer;
        });
      }
    });
  }

  _abrirMenu({ titulo, opciones, valorActual, onSelect }) {
    if (!window.Swal) return;
    const opcionesHTML = opciones.map(op => {
      const activa = op.id === valorActual;
      return `<div class="rgs-opcion ${activa ? 'activa' : ''}" data-valor="${op.id}"><span>${op.nombre}</span>${activa ? '<span class="check">✓</span>' : ''}</div>`;
    }).join('');
    Swal.fire({
      title: titulo, html: `<div class="rgs-opciones">${opcionesHTML}</div>`,
      showConfirmButton: false, showCloseButton: true,
      customClass: { popup: 'rgs-swal' },
      didOpen: () => {
        document.querySelectorAll('.rgs-opcion').forEach(el => {
          el.addEventListener('click', () => { onSelect(el.getAttribute('data-valor')); Swal.close(); });
        });
      }
    });
  }

  _actualizarSaldoUI() {
    const saldoEl = this.contenedor.querySelector('#saldo');
    if (saldoEl) saldoEl.textContent = window.RGS.Core.Economia.obtenerSaldo();
  }

  destroy() {
    if (this.intervaloTick) clearInterval(this.intervaloTick);
    if (this.intervaloTendencia) clearInterval(this.intervaloTendencia);
    if (this.jugadaActiva && this.jugadaActiva.intervalo) clearInterval(this.jugadaActiva.intervalo);
    this._listeners.forEach(l => l.el.removeEventListener(l.tipo, l.fn));
    this._listeners = [];
    if (this._onSaldoActualizado) window.removeEventListener('rgs:saldoActualizado', this._onSaldoActualizado);
    if (window.RGS.Lobby) window.RGS.Lobby.desmontar();
    if (this.contenedor) this.contenedor.innerHTML = '';
    this.contenedor = null;
  }
};
