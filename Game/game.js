<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>El Club de los Emprendedores — RGSoria's Solutions</title>

  <!-- SDKs -->
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <script src="https://api.adsun.io/sdk.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/howler/2.2.4/howler.min.js"></script>

  <style>
    /* =========================================
       1.0 RESET Y BASE (FIJO EN EL CORE)
       ========================================= */
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100vw; height: 100vh; overflow: hidden;
      font-family: 'Outfit', 'Segoe UI', sans-serif;
      background: #0a0d14; color: #fff;
      user-select: none; -webkit-user-select: none;
    }
    #rgs-canvas { position: relative; width: 100vw; height: 100vh; overflow: hidden; }

    /* Forzar vertical en horizontal (tablets) */
    @media (orientation: landscape) and (max-width: 1024px) {
      html, body {
        width: 100vh; height: 100vw;
        transform: rotate(90deg);
        transform-origin: top left;
        position: absolute; top: 0; left: 100vw;
      }
    }

    /* =========================================
       2.0 TOASTS
       ========================================= */
    #rgs-toast-container {
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      z-index: 99999; display: flex; flex-direction: column; gap: 8px;
      pointer-events: none; width: max-content; max-width: 90vw;
    }
    .rgs-toast {
      background: rgba(6, 21, 45, 0.95); color: #d4ff3f;
      padding: 10px 20px; border-radius: 30px; font-size: 0.8rem;
      font-weight: bold; border: 1px solid #d4ff3f;
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      animation: toast-in 0.3s ease-out; text-align: center;
    }
    @keyframes toast-in {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* =========================================
       3.0 BIENVENIDA AZUL (FIJA EN EL CORE)
       ========================================= */
    #rgs-bienvenida {
      position: fixed; inset: 0; background-color: #0049ae;
      display: flex; justify-content: center; align-items: center;
      z-index: 10000; transition: opacity 0.8s ease-in-out;
    }
    #rgs-bienvenida.oculto { opacity: 0; pointer-events: none; }
    .splash-logo {
      width: 80%; max-width: 400px; opacity: 0;
      animation: aparecer-logo 2.5s ease-in-out 0.3s forwards;
    }
    @keyframes aparecer-logo {
      0%   { opacity: 0; transform: scale(0.9); }
      15%  { opacity: 1; transform: scale(1); }
      85%  { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(1.05); }
    }

    /* =========================================
       4.0 PORTADA DE SERIE (IMAGEN + SPINNER + COMENZAR)
       ========================================= */
    #rgs-portada-core {
      position: fixed; inset: 0; z-index: 9900;
      background-size: cover; background-position: center; background-repeat: no-repeat;
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.6s ease-in-out;
    }
    #rgs-portada-core.lista { opacity: 1; }
    #rgs-portada-core.oculto { opacity: 0; pointer-events: none; }

    #rgs-portada-core::before {
      content: ''; position: absolute; inset: 0;
      background: rgba(5, 8, 15, 0.45); z-index: 1;
    }

    #rgs-portada-spinner {
      position: relative; z-index: 2;
      width: 52px; height: 52px; border-radius: 50%;
      border: 4px solid rgba(255,255,255,0.15);
      border-top-color: #ff8c1a;
      animation: rgs-spin 0.9s linear infinite;
      transition: opacity 0.4s ease-in-out;
    }
    #rgs-portada-spinner.oculto { opacity: 0; }
    @keyframes rgs-spin { to { transform: rotate(360deg); } }

    #rgs-portada-comenzar-core {
      position: absolute; bottom: 64px; left: 50%; transform: translateX(-50%) translateY(10px);
      z-index: 3;
      padding: 16px 52px; border-radius: 34px;
      background: linear-gradient(135deg, #ff8c1a 0%, #ffb74d 100%);
      color: #0a1424; font-family: 'Outfit', sans-serif; font-weight: 900;
      font-size: 1.1rem; letter-spacing: 2px; text-transform: uppercase;
      border: 2px solid rgba(255,255,255,0.4); cursor: pointer;
      box-shadow: 0 6px 24px rgba(255,140,26,0.5), 0 0 32px rgba(255,140,26,0.3);
      opacity: 0; pointer-events: none;
      transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out, box-shadow 0.2s ease;
      outline: none; -webkit-tap-highlight-color: transparent;
    }
    #rgs-portada-comenzar-core.visible {
      opacity: 1; pointer-events: auto;
      transform: translateX(-50%) translateY(0);
    }
    #rgs-portada-comenzar-core:hover {
      box-shadow: 0 10px 30px rgba(255,140,26,0.6), 0 0 40px rgba(255,140,26,0.45);
    }
    #rgs-portada-comenzar-core:active { transform: translateX(-50%) scale(0.96); }
  </style>
</head>
<body>

<!-- BIENVENIDA AZUL -->
<div id="rgs-bienvenida">
  <img src="data:image/jpeg;base64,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" alt="RGSoria's" class="splash-logo">
</div>

<!-- PORTADA DE SERIE -->
<div id="rgs-portada-core">
  <div id="rgs-portada-spinner"></div>
  <button id="rgs-portada-comenzar-core">Comenzar</button>
</div>

<!-- CONTENEDOR PRINCIPAL DEL JUEGO -->
<div id="rgs-canvas"></div>

<!-- CONTENEDOR DE TOASTS -->
<div id="rgs-toast-container"></div>

<script>
  (function() {
    'use strict';
    window.RGS = window.RGS || {};
    window.RGS.Modulos = window.RGS.Modulos || {};
    window.RGS.Core = window.RGS.Core || {};

    window.appConfig = {
      ads: { blockId: "50501", debug: true },
      musicaFondo: "",
      noticias: []
    };

    /* ===== TELEGRAM ===== */
    window.RGS.Core.Telegram = {
      app: window.Telegram ? window.Telegram.WebApp : null,
      init: function() { try { if (this.app) { this.app.ready(); this.app.expand(); } } catch (e) {} },
      vibrar: function(tipo) { try { if (this.app && this.app.HapticFeedback) this.app.HapticFeedback.impactOccurred(tipo || 'light'); } catch (e) {} }
    };

    /* ===== ADS ===== */
    window.RGS.Core.Ads = {
      controller: null,
      init: function(blockId, debugMode) {
        try { if (window.Adsun) this.controller = window.Adsun.init({ blockId: blockId, debug: debugMode }); } catch (e) {}
      },
      mostrarRecompensa: function() {
        return this.controller ? this.controller.show() : Promise.reject('Ads no inicializado');
      }
    };

    /* ===== ECONOMÍA ===== */
    window.RGS.Core.Economia = {
      saldo: 0, deuda: 0, saldoInicial: 100, llaveSecreta: 'RGS-GAMECORE-V1-SECRET-KEY', storageKey: 'rgscoin_save',
      generarHash: function(saldo, timestamp) {
        const str = saldo + '-' + timestamp + '-' + this.llaveSecreta;
        let hash = 0;
        for (let i = 0; i < str.length; i++) { hash = ((hash << 5) - hash) + str.charCodeAt(i); hash = hash & hash; }
        return hash.toString(16);
      },
      cargar: function() {
        try {
          const dataStr = localStorage.getItem(this.storageKey);
          if (!dataStr) { this.saldo = this.saldoInicial; this.guardar(); return; }
          const data = JSON.parse(dataStr);
          if (data.hash !== this.generarHash(data.saldo, data.timestamp)) {
            this.saldo = this.saldoInicial; localStorage.removeItem(this.storageKey); this.guardar(); return;
          }
          this.saldo = data.saldo || 0;
        } catch (e) { this.saldo = this.saldoInicial; }
      },
      guardar: function() {
        try {
          const timestamp = Date.now();
          localStorage.setItem(this.storageKey, JSON.stringify({
            saldo: this.saldo, timestamp: timestamp, hash: this.generarHash(this.saldo, timestamp)
          }));
        } catch (e) {}
      },
      obtenerSaldo: function() { return this.saldo; },
      agregar: function(cantidad) {
        if (cantidad <= 0) return;
        this.saldo += cantidad; this.guardar();
        window.dispatchEvent(new CustomEvent('rgs:saldoActualizado', { detail: { saldo: this.saldo } }));
      },
      gastar: function(cantidad) {
        if (cantidad <= 0) return false;
        if (this.saldo >= cantidad) {
          this.saldo -= cantidad; this.guardar();
          window.dispatchEvent(new CustomEvent('rgs:saldoActualizado', { detail: { saldo: this.saldo } }));
          return true;
        }
        return false;
      }
    };

    /* ===== INVENTARIO ===== */
    window.RGS.Core.Inventario = {
      itemsComprados: [],
      cargar: function() { try { const data = localStorage.getItem('rgs_inventario'); if (data) this.itemsComprados = JSON.parse(data); } catch (e) { this.itemsComprados = []; } },
      guardar: function() { localStorage.setItem('rgs_inventario', JSON.stringify(this.itemsComprados)); },
      tieneItem: function(id) { return this.itemsComprados.includes(id); },
      cumpleRequisitos: function(itemConfig) {
        if (!itemConfig.requisitos || itemConfig.requisitos.length === 0) return true;
        return itemConfig.requisitos.every(reqId => this.tieneItem(reqId));
      },
      agregarItem: function(id) {
        if (!this.tieneItem(id)) {
          this.itemsComprados.push(id); this.guardar();
          window.dispatchEvent(new CustomEvent('rgs:inventarioActualizado'));
        }
      }
    };

    /* ===== AUDIO CORE ===== */
    window.RGS.Core.Audio = {
      musicaFondo: null,
      iniciarMusica: function(ruta) {
        try { if (window.Howl && !this.musicaFondo) { this.musicaFondo = new Howl({ src: [ruta], loop: true, volume: 0.3 }); this.musicaFondo.play(); } } catch (e) {}
      },
      toggleMusica: function() {
        try { if (this.musicaFondo) { this.musicaFondo.playing() ? this.musicaFondo.pause() : this.musicaFondo.play(); } } catch (e) {}
      }
    };

    /* ===== NOTIFICACIONES ===== */
    window.RGS.Notificar = function(mensaje) {
      const container = document.getElementById('rgs-toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      toast.className = 'rgs-toast';
      toast.textContent = mensaje;
      container.appendChild(toast);
      setTimeout(function() { toast.remove(); }, 3000);
    };

    /* ===== ESCENAS ===== */
    window.RGS.Core.Escenas = {
      _pantallaActual: 'hub',
      cambiarA: function(idPantalla) {
        const pantallas = ['hub', 'tablero', 'tienda', 'banco', 'noticias', 'game-over'];
        for (let i = 0; i < pantallas.length; i++) {
          const el = document.getElementById('rgs-' + pantallas[i]);
          if (el) el.classList.add('rgs-oculto');
        }
        const target = document.getElementById('rgs-' + idPantalla);
        if (target) { target.classList.remove('rgs-oculto'); this._pantallaActual = idPantalla; }
      },
      mostrarHub: function() { this.cambiarA('hub'); },
      mostrarTablero: function() { this.cambiarA('tablero'); },
      mostrarTienda: function() { this.cambiarA('tienda'); },
      mostrarBanco: function() { this.cambiarA('banco'); },
      mostrarNoticias: function() { this.cambiarA('noticias'); },
      mostrarGameOver: function() { this.cambiarA('game-over'); }
    };

    /* ===== CARGADOR DE SCRIPTS ===== */
    window.RGS.Core.cargarScript = function(ruta, callback) {
      const s = document.createElement('script');
      s.src = ruta;
      s.onload = function() { if (callback) callback(); };
      s.onerror = function() {
        console.error('❌ No se pudo cargar:', ruta);
        window.RGS.Notificar('❌ No se pudo cargar ' + ruta);
      };
      document.head.appendChild(s);
    };

    /* ===== ARRANQUE ===== */
    window.RGS.Core.Arranque = {
      _imagenLista: false,
      _juegoListo: false,

      iniciar: function() {
        const bienvenida = document.getElementById('rgs-bienvenida');
        const portada = document.getElementById('rgs-portada-core');
        const btnComenzar = document.getElementById('rgs-portada-comenzar-core');

        /* 1) Precargar imagen antes de mostrar portada */
        const img = new Image();
        let imagenCargada = false;

        const cuandoImagenLista = () => {
          if (imagenCargada) return;
          imagenCargada = true;
          this._imagenLista = true;

          /* Mostrar la imagen en la portada y guardarla global para el lobby */
          portada.style.backgroundImage = `url('./assets/img/lobby.png')`;
          window._rgsLobbyImgLista = true;
          portada.classList.add('lista');

          /* Ahora cargar el juego en paralelo */
          this._cargarJuego(() => {
            this._juegoListo = true;
            this._mostrarBotonComenzar();
          });

          /* Splash azul → ocultar tras 2.5s */
          setTimeout(() => {
            bienvenida.classList.add('oculto');
            setTimeout(() => {
              bienvenida.style.display = 'none';
            }, 800);
          }, 2500);
        };

        img.onload = cuandoImagenLista;
        img.onerror = () => {
          console.warn('⚠️ No se pudo cargar la imagen de portada');
          cuandoImagenLista();
        };
        /* Timeout de seguridad */
        setTimeout(() => { if (!imagenCargada) cuandoImagenLista(); }, 6000);
        img.src = './assets/img/lobby.png';

        /* Botón COMENZAR */
        btnComenzar.addEventListener('click', () => {
          if (window.RGS.Audio) window.RGS.Audio.playClick();
          portada.classList.add('oculto');
          setTimeout(() => {
            portada.style.display = 'none';
          }, 600);
        });
      },

      _mostrarBotonComenzar: function() {
        const spinner = document.getElementById('rgs-portada-spinner');
        const btn = document.getElementById('rgs-portada-comenzar-core');
        if (spinner) spinner.classList.add('oculto');
        if (btn) btn.classList.add('visible');
      },

      _cargarJuego: function(cb) {
        window.RGS.Core.cargarScript('./Game/configGame.js', () => {
          window.RGS.Core.cargarScript('./Game/game.js', () => {
            const ModuloGame = window.RGS.Modulos['game'];
            if (!ModuloGame) {
              console.error('❌ No se registró Game/game.js como RGS.Modulos["game"]');
              if (cb) cb();
              return;
            }
            const instancia = new ModuloGame(window.appConfig);
            instancia.render(document.getElementById('rgs-canvas'));
            if (cb) cb();
          });
        });
      }
    };

    window.addEventListener('load', () => {
      const config = window.appConfig || {};
      window.RGS.Core.Telegram.init();
      if (config.ads) window.RGS.Core.Ads.init(config.ads.blockId, config.ads.debug);
      window.RGS.Core.Economia.cargar();
      window.RGS.Core.Inventario.cargar();
      try { if (config.musicaFondo) window.RGS.Core.Audio.iniciarMusica(config.musicaFondo); } catch (e) {}

      window.RGS.Core.Arranque.iniciar();
    });

  })();
</script>
</body>
</html>
