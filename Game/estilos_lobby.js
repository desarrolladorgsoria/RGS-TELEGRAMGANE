window.RGS = window.RGS || {};

window.RGS.EstilosLobby = {
  inject: function() {
    if (document.getElementById('rgs-lobby-estilos')) return;
    const style = document.createElement('style');
    style.id = 'rgs-lobby-estilos';
    style.innerHTML = `
      #rgs-lobby { position: fixed; inset: 0; background: #05080f; overflow: hidden;
        perspective: 1400px; perspective-origin: 50% 50%; touch-action: none; z-index: 9000; }

      #rgs-lobby-panorama { position: absolute; top: 0; left: 0; height: 100%;
        aspect-ratio: 16 / 9; background-size: 100% 100%; background-position: center;
        background-repeat: no-repeat; will-change: transform; transform-style: preserve-3d;
        transition: transform 0.4s ease-out; }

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

      #rgs-portada { position: fixed; inset: 0; z-index: 9100;
        background-size: cover; background-position: center; background-repeat: no-repeat;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        text-align: center; padding: 24px; }

      #rgs-portada::before { content: ''; position: absolute; inset: 0;
        background: rgba(5, 8, 15, 0.62); z-index: -1; }

      #rgs-portada .serie { font-family: 'JetBrains Mono', monospace;
        font-size: 0.85rem; color: #ffb74d; letter-spacing: 4px; text-transform: uppercase;
        font-weight: 800; text-shadow: 0 0 8px #000; margin-bottom: 8px; }
      #rgs-portada .titulo { font-family: 'Outfit', sans-serif; font-size: 3rem;
        font-weight: 900; color: #f5f7fa; text-transform: uppercase; line-height: 1.1;
        text-shadow: 0 0 12px #000, 0 2px 6px #000; }
      #rgs-portada .subtitulo { font-size: 1rem; color: #e0e6ef; font-style: italic;
        text-shadow: 0 0 8px #000; margin-top: 10px; max-width: 90%; }

      #rgs-portada-comenzar { margin-top: 28px; padding: 16px 48px; border-radius: 34px;
        background: linear-gradient(135deg, #ff8c1a 0%, #ffb74d 100%);
        color: #0a1424; font-family: 'Outfit', sans-serif; font-weight: 900;
        font-size: 1.1rem; letter-spacing: 2px; text-transform: uppercase;
        border: 2px solid rgba(255,255,255,0.4); cursor: pointer;
        box-shadow: 0 6px 24px rgba(255,140,26,0.5), 0 0 32px rgba(255,140,26,0.3);
        transition: transform 0.15s ease, box-shadow 0.2s ease;
        outline: none; -webkit-tap-highlight-color: transparent; }
      #rgs-portada-comenzar:hover { transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(255,140,26,0.6), 0 0 40px rgba(255,140,26,0.45); }
      #rgs-portada-comenzar:active { transform: scale(0.96); }

      /* Spinner de la portada mientras carga la imagen del lobby */
      .rgs-portada-spinner { position: absolute; top: 50%; left: 50%;
        width: 44px; height: 44px; margin: -22px 0 0 -22px;
        border: 4px solid rgba(255, 140, 26, 0.25);
        border-top-color: #ff8c1a; border-radius: 50%;
        animation: rgs-spin 0.9s linear infinite; z-index: 5; }

      @keyframes rgs-spin { to { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);
  }
};
