window.RGS = window.RGS || {};

window.RGS.Estilos = {
  inject: function() {
    if (document.getElementById('rgs-bolsa-estilos')) return;
    const style = document.createElement('style');
    style.id = 'rgs-bolsa-estilos';
    style.innerHTML = `
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 100vw; height: 100vh; background: #0a1424; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; color: #f5f7fa; overflow: hidden; }
      #rgs-bolsa { position: absolute; inset: 0; display: flex; flex-direction: column; background: radial-gradient(circle at 50% 0%, #13223a 0%, #0a1424 60%); }

      #evento-banner { flex-shrink: 0; display: none; }
      #evento-banner.visible { display: block; }
      .marquesina { width: 100%; overflow: hidden; background: #b6ff2e; color: #0a1424; height: 48px; display: flex; align-items: center; box-shadow: 0 2px 14px rgba(182, 255, 46, 0.4); flex-shrink: 0; }
      .marquesina__track { display: flex; width: max-content; animation: marquesina 24s linear infinite; }
      .marquesina__texto { display: inline-block; white-space: nowrap; padding: 0 24px; font-family: 'Teko', 'Anton', sans-serif; font-weight: 700; font-size: 1.2rem; letter-spacing: 2px; text-transform: uppercase; text-shadow: 0 0 6px rgba(10, 20, 36, 0.35); }
      @keyframes marquesina { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

      #btn-volver-lobby { position: fixed; top: 14px; left: 14px; z-index: 9999;
        width: 42px; height: 42px; border-radius: 50%;
        background: rgba(15, 28, 48, 0.85);
        backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255,140,26,0.55);
        color: #ff8c1a; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center;
        box-shadow: 0 6px 20px rgba(0,0,0,0.45), 0 0 18px rgba(255,140,26,0.25);
        transition: transform 0.15s ease, background 0.2s ease, box-shadow 0.2s ease;
        outline: none; padding: 0; }
      #btn-volver-lobby i { width: 22px; height: 22px; stroke-width: 2.5; }
      #btn-volver-lobby:hover { background: rgba(255,140,26,0.22);
        box-shadow: 0 6px 24px rgba(0,0,0,0.5), 0 0 26px rgba(255,140,26,0.45);
        transform: translateY(-1px); }
      #btn-volver-lobby:active { transform: scale(0.94); }

      #topbar { flex-shrink: 0; background: rgba(19, 34, 58, 0.75); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid rgba(255, 140, 26, 0.25); box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 4px 24px rgba(0, 0, 0, 0.35), 0 0 32px rgba(255, 140, 26, 0.08); padding: 12px 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; font-size: 0.78rem; position: relative; }
      #topbar .item { display: flex; align-items: center; gap: 6px; color: #8a99ad; padding: 4px 8px; border-radius: 8px; transition: background 0.2s ease, transform 0.2s ease; }
      #topbar .item:hover { background: rgba(255, 140, 26, 0.08); transform: translateY(-1px); }
      #topbar .item i { width: 14px; height: 14px; color: #ff8c1a; stroke-width: 2.2; flex-shrink: 0; }
      #topbar .item strong { font-family: 'JetBrains Mono', monospace; font-weight: 800; color: #f5f7fa; letter-spacing: 0.4px; }
      #topbar .item.saldo strong { color: #ff8c1a; }
      #topbar .item.precio strong { color: #b6ff2e; }
      #topbar .item.nivel strong { color: #b6ff2e; }
      #topbar::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: linear-gradient(90deg, transparent, #ff8c1a, transparent); opacity: 0.6; }

      .menu-btn { display: inline-flex; align-items: center; gap: 6px; background: rgba(15, 28, 48, 0.9); border: 1px solid rgba(255, 140, 26, 0.25); color: #f5f7fa; padding: 5px 10px; border-radius: 8px; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; cursor: pointer; outline: none; transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease; }
      .menu-btn:hover { border-color: #ff8c1a; box-shadow: 0 0 0 2px rgba(255, 140, 26, 0.18); transform: translateY(-1px); }
      .menu-btn .valor { color: #f5f7fa; }
      .menu-btn .flecha { color: #ff8c1a; font-weight: 900; margin-left: 2px; }

      #topbar input { background: rgba(15, 28, 48, 0.9); border: 1px solid rgba(255, 140, 26, 0.25); color: #f5f7fa; padding: 5px 8px; border-radius: 8px; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; outline: none; width: 70px; text-align: center; }
      #topbar input:focus { border-color: #ff8c1a; box-shadow: 0 0 0 2px rgba(255, 140, 26, 0.18); }

      .btn-top { display: inline-flex; align-items: center; gap: 6px; background: rgba(15, 28, 48, 0.9); border: 1px solid rgba(255, 140, 26, 0.35); color: #f5f7fa; padding: 7px 14px; border-radius: 10px; font-size: 0.72rem; font-weight: 700; font-family: 'Inter', sans-serif; letter-spacing: 0.3px; cursor: pointer; transition: transform 0.15s ease, background 0.2s ease, box-shadow 0.2s ease; }
      .btn-top i { width: 14px; height: 14px; stroke-width: 2.2; }
      .btn-top:hover { background: rgba(255, 140, 26, 0.16); box-shadow: 0 0 18px rgba(255, 140, 26, 0.25); transform: translateY(-1px); }
      .btn-top.ranking { color: #ff8c1a; border-color: #ff8c1a; }
      .btn-top.ranking:hover { background: rgba(255, 140, 26, 0.22); box-shadow: 0 0 22px rgba(255, 140, 26, 0.45); }

      #tendencia-bar { flex-shrink: 0; display: flex; align-items: center; justify-content: center; gap: 12px; padding: 8px 12px; background: rgba(19, 34, 58, 0.75); backdrop-filter: blur(14px); border-bottom: 1px solid rgba(255, 140, 26, 0.25); }
      #tendencia-bar .etiqueta { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; color: #8a99ad; text-transform: uppercase; }
      #tendencia-texto { font-family: 'JetBrains Mono', monospace; font-size: 0.9rem; font-weight: 800; color: #b6ff2e; }
      #tendencia-texto.alcista { color: #26a69a; }
      #tendencia-texto.bajista { color: #ff4d4d; }
      #tendencia-texto.lateral { color: #8a99ad; }
      #tendencia-precision { font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; color: #8a99ad; }

      #zona-grafico { flex: 1; position: relative; background: radial-gradient(circle at 50% 40%, #0f1c30 0%, #0a1424 80%); min-height: 0; overflow: hidden; }
      #grafico { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }

      #zona-controles { flex-shrink: 0; background: rgba(19, 34, 58, 0.75); backdrop-filter: blur(14px); border-top: 1px solid rgba(255, 140, 26, 0.25); padding: 12px; display: flex; flex-direction: column; gap: 10px; position: relative; z-index: 10; }
      .fila-botones { display: flex; gap: 10px; }
      .btn-dir { flex: 1; padding: 14px; border: none; border-radius: 12px; font-weight: 800; font-size: 0.95rem; font-family: 'Inter', sans-serif; cursor: pointer; letter-spacing: 0.4px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; transition: transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease; }
      .btn-dir i { width: 16px; height: 16px; stroke-width: 2.5; }
      .btn-dir.arriba { background: linear-gradient(135deg, #26a69a 0%, #2bb8ab 100%); color: #fff; box-shadow: 0 4px 18px rgba(38, 166, 154, 0.35), 0 0 22px rgba(38, 166, 154, 0.18); }
      .btn-dir.arriba:hover { background: linear-gradient(135deg, #2bb8ab 0%, #32cfc0 100%); box-shadow: 0 6px 24px rgba(38, 166, 154, 0.5), 0 0 28px rgba(38, 166, 154, 0.3); transform: translateY(-1px); }
      .btn-dir.abajo { background: linear-gradient(135deg, #ff4d4d 0%, #ff6b6b 100%); color: #fff; box-shadow: 0 4px 18px rgba(255, 77, 77, 0.35), 0 0 22px rgba(255, 77, 77, 0.18); }
      .btn-dir.abajo:hover { background: linear-gradient(135deg, #ff6b6b 0%, #ff8585 100%); box-shadow: 0 6px 24px rgba(255, 77, 77, 0.5), 0 0 28px rgba(255, 77, 77, 0.3); transform: translateY(-1px); }
      .btn-dir:disabled { opacity: 0.35; cursor: not-allowed; }

      #estado-jugada { text-align: center; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; color: #8a99ad; min-height: 1.2em; letter-spacing: 0.3px; }
      #resultado-jugada { text-align: center; font-size: 0.85rem; font-weight: 800; font-family: 'JetBrains Mono', monospace; min-height: 1.2em; letter-spacing: 0.3px; }
      #resultado-jugada .gana { color: #26a69a; }
      #resultado-jugada .pierde { color: #ff4d4d; }

      #historial { flex-shrink: 0; background: rgba(19, 34, 58, 0.75); backdrop-filter: blur(14px); border-top: 1px solid rgba(255, 140, 26, 0.25); padding: 8px 12px; font-size: 0.68rem; font-family: 'JetBrains Mono', monospace; color: #8a99ad; max-height: 90px; overflow-y: auto; }
      #historial .hist-item { display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px solid rgba(255, 140, 26, 0.12); }
      #historial .hist-item:last-child { border-bottom: none; }
      #historial .hist-gana { color: #26a69a; font-weight: 800; }
      #historial .hist-pierde { color: #ff4d4d; font-weight: 800; }

      #modal-ranking { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); display: none; justify-content: center; align-items: center; z-index: 100; padding: 20px; }
      #modal-ranking.visible { display: flex; }
      .ranking-caja { background: #0e1525; border: 1px solid #ffd54f; border-radius: 16px; padding: 18px; max-width: 380px; width: 100%; max-height: 80vh; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
      .ranking-titulo { font-family: 'Anton', sans-serif; font-size: 1rem; color: #ffd54f; letter-spacing: 1px; text-align: center; text-transform: uppercase; }
      .rank-item { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; font-size: 0.78rem; background: rgba(255,255,255,0.04); }
      .rank-item + .rank-item { margin-top: 4px; }
      .rank-yo { background: rgba(212,255,63,0.15); border: 1px solid rgba(212,255,63,0.4); }
      .rank-pos { width: 24px; text-align: center; font-weight: bold; color: #ffd54f; }
      .rank-nombre { flex: 1; text-align: left; color: #fff; }
      .rank-ganancia { color: #d4ff3f; font-weight: bold; }
      .tienda-btn-cerrar { margin-top: 6px; padding: 10px; border-radius: 30px; border: 1px solid rgba(255,255,255,0.3); background: transparent; color: #fff; font-size: 0.8rem; cursor: pointer; }

      .swal2-popup.rgs-swal { background: rgba(15, 28, 48, 0.96) !important; backdrop-filter: blur(16px); border: 1px solid rgba(255, 140, 26, 0.35); border-radius: 14px; color: #f5f7fa; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6), 0 0 28px rgba(255, 140, 26, 0.15); font-family: 'Inter', sans-serif; width: auto !important; min-width: 0 !important; max-width: 90vw !important; padding: 16px 18px !important; }
      .swal2-popup.rgs-swal .swal2-title { color: #ff8c1a; font-size: 0.85rem; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 8px; padding: 0; }
      .swal2-popup.rgs-swal .swal2-html-container { color: #c8d2e0; font-size: 0.8rem; margin: 0 !important; padding: 0 !important; overflow: visible !important; }
      .swal2-popup.rgs-swal .swal2-close { color: #8a99ad; font-size: 1.2rem; width: 24px; height: 24px; }
      .rgs-opciones { display: flex; flex-direction: column; gap: 4px; }
      .rgs-opcion { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-radius: 8px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.06); cursor: pointer; font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; color: #f5f7fa; white-space: nowrap; }
      .rgs-opcion:hover { background: rgba(255, 140, 26, 0.14); border-color: rgba(255, 140, 26, 0.4); }
      .rgs-opcion.activa { background: rgba(255, 140, 26, 0.22); border-color: #ff8c1a; color: #fff; font-weight: 700; }
      .rgs-opcion .check { color: #ff8c1a; font-weight: 900; margin-left: 10px; }

      .rgs-teclado-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
      .rgs-teclado-display { width: 100%; max-width: 240px; padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(255, 140, 26, 0.45); background: rgba(15, 28, 48, 0.9); color: #ff8c1a; font-family: 'JetBrains Mono', monospace; font-size: 1.4rem; font-weight: 800; text-align: right; letter-spacing: 1px; }
      .rgs-teclado-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: 100%; max-width: 240px; }
      .rgs-tecla { padding: 14px 0; border-radius: 10px; border: 1px solid rgba(255, 140, 26, 0.3); background: rgba(15, 28, 48, 0.9); color: #f5f7fa; font-family: 'JetBrains Mono', monospace; font-size: 1rem; font-weight: 800; cursor: pointer; }
      .rgs-tecla-borrar { color: #ff4d4d; border-color: rgba(255, 77, 77, 0.4); }
      .rgs-tecla-ok { color: #0a1424; background: #b6ff2e; border-color: #b6ff2e; }
      .rgs-monto-hint { font-size: 0.68rem; color: #8a99ad; font-family: 'JetBrains Mono', monospace; }

      /* Modales de anuncio */
      .rgs-modal-anuncio { position: fixed; inset: 0; background: rgba(0,0,0,0.85); display: none; justify-content: center; align-items: center; z-index: 200; padding: 20px; }
      .rgs-modal-anuncio.visible { display: flex; }
      .rgs-modal-caja { background: #0e1525; border: 1px solid #ff8c1a; border-radius: 16px; padding: 22px; max-width: 340px; width: 100%; text-align: center; display: flex; flex-direction: column; gap: 12px; }
      .rgs-modal-titulo { font-family: 'Inter', sans-serif; font-size: 1.1rem; font-weight: 900; color: #ff8c1a; text-transform: uppercase; }
      .rgs-modal-texto { font-size: 0.8rem; color: #ccc; line-height: 1.5; }
      .rgs-modal-btn { padding: 12px; border-radius: 10px; border: none; font-weight: bold; font-size: 0.85rem; cursor: pointer; }
      .rgs-modal-btn.ver { background: #2ea6ff; color: #fff; }
      .rgs-modal-btn.no { background: rgba(255,255,255,0.12); color: #fff; border: 1px solid rgba(255,255,255,0.25); }
      #btn - stats { padding: 7 px 10 px; }
      #btn - stats i { width: 16 px;height: 16 px; }
    `;
    document.head.appendChild(style);
  }
};