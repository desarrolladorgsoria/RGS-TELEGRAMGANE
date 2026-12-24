window.RGS = window.RGS || {};

window.RGS.Animaciones = {
  _tweenActivo: null,

  popElemento: function(el, escala) {
    if (!el || !window.gsap) return;
    gsap.fromTo(el, { scale: 1 }, {
      scale: escala || 1.2,
      duration: 0.18,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out'
    });
  },

  flashColor: function(el, color) {
    if (!el || !window.gsap) return;
    gsap.fromTo(el, { color: color }, {
      color: '#f5f7fa',
      duration: 0.8,
      ease: 'power2.out'
    });
  },

  shake: function(el) {
    if (!el || !window.gsap) return;
    gsap.fromTo(el, { x: -6 }, {
      x: 6,
      duration: 0.06,
      repeat: 5,
      yoyo: true,
      ease: 'power1.inOut',
      onComplete: () => { if (el) el.style.transform = ''; }
    });
  },

  volar: function(texto, color) {
    if (!window.gsap) return;
    const el = document.createElement('div');
    el.textContent = texto;
    el.style.cssText = `
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      font-family: 'JetBrains Mono', monospace;
      font-weight: 900;
      font-size: 1.6rem;
      color: ${color || '#26a69a'};
      text-shadow: 0 0 12px ${color || '#26a69a'}, 0 2px 6px rgba(0,0,0,0.5);
      z-index: 9999;
      pointer-events: none;
    `;
    document.body.appendChild(el);
    gsap.to(el, {
      y: -120,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out',
      onComplete: () => el.remove()
    });
  },

  flashFondoGrafico: function(color) {
    const zona = document.querySelector('#zona-grafico');
    if (!zona || !window.gsap) return;
    /* Evitar overlays apilados */
    const existente = zona.querySelector('.rgs-flash-overlay');
    if (existente) existente.remove();
    const overlay = document.createElement('div');
    overlay.className = 'rgs-flash-overlay';
    overlay.style.cssText = `
      position: absolute;
      inset: 0;
      background: ${color};
      opacity: 0.25;
      pointer-events: none;
      z-index: 5;
    `;
    zona.appendChild(overlay);
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      onComplete: () => overlay.remove()
    });
  },

  entrarHerramienta: function(el) {
    if (!el || !window.gsap) return;
    gsap.fromTo(el, { opacity: 0, y: -8 }, {
      opacity: 1, y: 0, duration: 0.35, ease: 'power2.out'
    });
  },

  pressBoton: function(el) {
    if (!el || !window.gsap) return;
    gsap.fromTo(el, { scale: 1 }, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power1.inOut'
    });
  },

  abrirModal: function(el) {
    if (!el || !window.gsap) return;
    gsap.fromTo(el, { opacity: 0, scale: 0.94 }, {
      opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out'
    });
  },

  animarGanancia: function(game, monto) {
    this.flashFondoGrafico('rgba(38, 166, 154, 0.25)');
    this.popElemento(document.querySelector('#resultado-jugada'), 1.15);
    this.volar('+' + monto.toFixed(0) + ' 🪙', '#26a69a');
    const saldoEl = document.querySelector('#saldo');
    if (saldoEl) {
      gsap.fromTo(saldoEl, { color: '#26a69a' }, {
        color: '#ff8c1a', duration: 1, ease: 'power2.out'
      });
    }
    if (window.RGS.Haptics) window.RGS.Haptics.success();
    if (window.RGS.Audio) window.RGS.Audio.playGanar();
  },

  animarPerdida: function(game, monto) {
    this.flashFondoGrafico('rgba(255, 77, 77, 0.25)');
    this.shake(document.querySelector('#resultado-jugada'));
    this.volar('-' + monto.toFixed(0) + ' 🪙', '#ff4d4d');
    const saldoEl = document.querySelector('#saldo');
    if (saldoEl) {
      gsap.fromTo(saldoEl, { color: '#ff4d4d' }, {
        color: '#ff8c1a', duration: 1, ease: 'power2.out'
      });
    }
    if (window.RGS.Haptics) window.RGS.Haptics.error();
    if (window.RGS.Audio) window.RGS.Audio.playPerder();
  },

  animarCompra: function(game, tarjeta) {
    if (!tarjeta) return;
    this.popElemento(tarjeta, 1.08);
    if (window.RGS.Haptics) window.RGS.Haptics.light();
    if (window.RGS.Audio) window.RGS.Audio.playComprar();
  }
};
