window.RGS = window.RGS || {};

window.RGS.Html = {
  contenido: `
    <div id="rgs-bolsa">
      <div id="evento-banner"></div>

      <button id="btn-volver-lobby" title="Volver al lobby">
        <i data-lucide="chevron-left"></i>
      </button>

      <div id="topbar">
        <div class="item saldo">
          <i data-lucide="wallet"></i>
          <span>Saldo:</span>
          <strong id="saldo">0</strong>
        </div>
        <div class="item">
          <i data-lucide="activity"></i>
          <span>Activo:</span>
          <button class="menu-btn" id="btn-selector-activo">
            <span class="valor" id="val-activo">NovaTek</span>
            <span class="flecha">▾</span>
          </button>
          <select id="selector-activo" style="display:none;"></select>
        </div>
        <div class="item">
          <i data-lucide="candlestick-chart"></i>
          <span>Vela:</span>
          <button class="menu-btn" id="btn-selector-periodo">
            <span class="valor" id="val-periodo">10s</span>
            <span class="flecha">▾</span>
          </button>
          <select id="selector-periodo" style="display:none;"></select>
        </div>
        <div class="item precio">
          <i data-lucide="dollar-sign"></i>
          <span>Precio:</span>
          <strong id="precio">--</strong>
        </div>
        <div class="item">
          <i data-lucide="pencil"></i>
          <span>Monto:</span>
          <button class="menu-btn" id="btn-monto">
            <span class="valor" id="val-monto">100</span>
            <span class="flecha">▾</span>
          </button>
          <input type="number" id="monto" value="100" min="10" style="display:none;">
        </div>
        <div class="item">
          <i data-lucide="timer"></i>
          <span>Cierre:</span>
          <button class="menu-btn" id="btn-tiempo">
            <span class="valor" id="val-tiempo">30s</span>
            <span class="flecha">▾</span>
          </button>
          <select id="tiempo" style="display:none;"></select>
        </div>
        <div class="item nivel">
          <i data-lucide="star"></i>
          <span>Nivel:</span>
          <strong id="nivel">Nv. 1</strong>
        </div>
        <div class="item">
          <strong id="racha" style="display:none;color:#ff8c1a;font-family:'JetBrains Mono',monospace;">🔥 x0</strong>
        </div>
        <button class="btn-top" id="btn-stats" title="Estadísticas">
          <i data-lucide="bar-chart-3"></i>
        </button>
        <button class="btn-top" id="btn-compartir" title="Compartir">
          <i data-lucide="share-2"></i>
        </button>
        <button class="btn-top ranking" id="btn-ranking">
          <i data-lucide="trophy"></i>
          Ranking
        </button>
      </div>

      <div id="tendencia-bar">
        <span class="etiqueta">Tendencia:</span>
        <span id="tendencia-texto" class="tendencia-valor">--</span>
        <span id="tendencia-precision">Precisión: 10%</span>
      </div>

      <div id="zona-grafico"><canvas id="grafico"></canvas></div>

      <div id="zona-controles">
        <div class="fila-botones">
          <button class="btn-dir arriba" id="btn-arriba">
            <i data-lucide="arrow-up"></i>
            ARRIBA
          </button>
          <button class="btn-dir abajo" id="btn-abajo">
            <i data-lucide="arrow-down"></i>
            ABAJO
          </button>
        </div>
        <div id="estado-jugada">Elige activo y abre una jugada</div>
        <div id="resultado-jugada"></div>
      </div>

      <div id="historial"></div>
    </div>

    <div id="modal-ranking"><div class="ranking-caja">
      <div class="ranking-titulo"><i data-lucide="trophy"></i> Ranking Semanal</div>
      <div id="ranking-lista"></div>
      <button class="tienda-btn-cerrar" id="btn-cerrar-ranking">Cerrar</button>
    </div></div>
  `,
  
  render: function(contenedor) {
    if (!contenedor) return;
    contenedor.innerHTML = this.contenido;
    if (window.lucide) lucide.createIcons();
  }
};