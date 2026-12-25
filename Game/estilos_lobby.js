window.RGS = window.RGS || {};

window.RGS.EstilosLobby = {
  inject: function() {
    if (document.getElementById('rgs-lobby-estilos')) return;
    const style = document.createElement('style');
    style.id = 'rgs-lobby-estilos';
    style.innerHTML = `
      /* Forzar orientación vertical en todo el juego */
      html, body { width: 100vw; height: 100vh; overflow: hidden; }
      @media (orientation: landscape) and (max-width: 1024px) {
        html, body {
          width: 100vh; height: 100vw;
          transform: rotate(90deg);
          transform-origin: top left;
          position: absolute; top: 0; left: 100vw;
        }
      }

      #rgs-lobby { position: fixed; inset: 0; background: #05080f; overflow: hidden;
        perspective: 1400px; perspective-origin: 50% 50%; touch-action: none; z-index: 9000;
        display: flex; align-items: center; justify-content: center; }

      #rgs-lobby-panorama { position: relative; height: 100%; width: 100%;
        background-size: cover; background-position: center;
        background-repeat: no-repeat; will-change: transform; transform-style: preserve-3d;
        transition: transform 0.4s ease-out; flex-shrink: 0; }

      .rgs-lobby-zona { position: absolute; z-index: 10; cursor: pointer;
        border: none; background: transparent; box-shadow: none;
        transition: none; outline: none; -webkit-tap-highlight-color: transparent; }

      #rgs-lobby-titulo { position: fixed; top: 14px; left: 50%; transform: translateX(-50%);
        text-align: center; z-index: 9500; pointer-events: none; }

      #rgs-lobby-titulo .serie { font-family: 'JetBrains Mono', monospace;
        font-size: 0.85rem; color: #ffb74d; letter-spacing: 4px; text-transform: uppercase;
        font-weight: 800;
        text-shadow: 0 0 6px #000, 0 0 12px #000, 0 1px 2px #000; }

      #rgs-lobby-titulo .titulo { font-family: 'Outfit', sans-serif; font-size: 2.6rem;
        font-weight: 900; color: #f5f7fa; text-transform: uppercase; line-height: 1.1;
        text-shadow: 0 0 8px #000, 0 0 16px #000, 0 2px 4px #000; }

      #rgs-lobby-titulo .subtitulo { font-size: 0.95rem; color: #e0e6ef;
        font-style: italic; margin-top: 4px;
        text-shadow: 0 0 6px #000, 0 0 12px #000, 0 1px 2px #000; }

      #rgs-lobby-hint { position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%);
        background: rgba(0,0,0,0.6); color: #d4ff3f; padding: 4px 12px;
        border-radius: 20px; font-family: 'JetBrains Mono', monospace;
        font-size: 0.65rem; z-index: 9500; pointer-events: none; }

      #rgs-lobby-mute { position: fixed; top: 14px; right: 14px; z-index: 9600;
        width: 36px; height: 36px; border-radius: 50%;
        background: rgba(15, 28, 48, 0.6); backdrop-filter: blur(6px);
        border: 1px solid rgba(255,255,255,0.15);
        color: #c8d2e0; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center;
        transition: background 0.2s, color 0.2s, opacity 0.2s;
        opacity: 0.55; }
      #rgs-lobby-mute:hover { opacity: 1; background: rgba(255,140,26,0.2); color: #ff8c1a; }
      #rgs-lobby-mute svg { width: 18px; height: 18px; stroke-width: 2; }

      #rgs-modal-comojugar { position: fixed; inset: 0; background: rgba(0,0,0,0.85);
        display: none; justify-content: center; align-items: center; z-index: 9800; padding: 20px; }
      #rgs-modal-comojugar.visible { display: flex; }
      .rgs-cj-caja { background: #0e1525; border: 1px solid #ff8c1a; border-radius: 16px;
        padding: 22px; max-width: 380px; width: 100%; max-height: 80vh; overflow-y: auto;
        display: flex; flex-direction: column; gap: 12px; }
      .rgs-cj-titulo { font-family: 'Outfit', sans-serif; font-size: 1rem;
        font-weight: 900; color: #ff8c1a; text-transform: uppercase; text-align: center; }
      .rgs-cj-texto { font-size: 0.78rem; color: #c8d2e0; line-height: 1.6; }
      .rgs-cj-texto strong { color: #ff8c1a; }
      .rgs-cj-btn { padding: 12px; border-radius: 10px; border: none;
        background: #ff8c1a; color: #0a1424; font-weight: bold;
        font-size: 0.85rem; cursor: pointer; }
    `;
    document.head.appendChild(style);
  }
};
