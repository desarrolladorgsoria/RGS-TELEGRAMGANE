window.RGS = window.RGS || {};

window.RGS.Estado = {
  KEY: 'rgs_save_v1',
  data: null,

  cargar: function() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (!raw) { this.data = this._default(); return this.data; }
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 1) { this.data = this._default(); return this.data; }
      this.data = Object.assign(this._default(), parsed);
      this.data.nivel = this._sanearNivel(this.data.nivel);
      return this.data;
    } catch (e) { this.data = this._default(); return this.data; }
  },

  _default: function() {
    return {
      version: 1,
      nivel: 1,
      gananciasRecibidas: 0,
      operacionesTotales: 0,
      rachaActual: 0,
      mejorRacha: 0,
      operacionesGanadas: 0,
      operacionesPerdidas: 0,
      totalGanado: 0,
      totalPerdido: 0
    };
  },

  _sanearNivel: function(n) {
    n = parseInt(n, 10);
    if (isNaN(n) || n < 1) return 1;
    if (n > 20) return 20;
    return n;
  },

  guardar: function() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) {}
  },

  getNivel: function() { return this._sanearNivel(this.data.nivel); },
  setNivel: function(n) { this.data.nivel = this._sanearNivel(n); this.guardar(); },

  getGananciasRecibidas: function() { return this.data.gananciasRecibidas || 0; },
  sumarGananciaRecibida: function(m) {
    if (!m || m <= 0) return;
    this.data.gananciasRecibidas = (this.data.gananciasRecibidas || 0) + m;
    this.guardar();
  },

  getOperacionesTotales: function() { return this.data.operacionesTotales || 0; },
  sumarOperacion: function() {
    this.data.operacionesTotales = (this.data.operacionesTotales || 0) + 1;
    this.guardar();
  },

  /* ===== RACHA ===== */
  getRachaActual: function() { return this.data.rachaActual || 0; },
  getMejorRacha: function() { return this.data.mejorRacha || 0; },

  sumarRacha: function() {
    this.data.rachaActual = (this.data.rachaActual || 0) + 1;
    if (this.data.rachaActual > (this.data.mejorRacha || 0)) {
      this.data.mejorRacha = this.data.rachaActual;
    }
    this.guardar();
    return this.data.rachaActual;
  },

  reiniciarRacha: function() {
    this.data.rachaActual = 0;
    this.guardar();
  },

  /* ===== ESTADÍSTICAS ===== */
  sumarGanada: function(montoGanado) {
    this.data.operacionesGanadas = (this.data.operacionesGanadas || 0) + 1;
    this.data.totalGanado = (this.data.totalGanado || 0) + (montoGanado || 0);
    this.guardar();
  },

  sumarPerdida: function(montoPerdido) {
    this.data.operacionesPerdidas = (this.data.operacionesPerdidas || 0) + 1;
    this.data.totalPerdido = (this.data.totalPerdido || 0) + (montoPerdido || 0);
    this.guardar();
  },

  getEstadisticas: function() {
    const ganadas = this.data.operacionesGanadas || 0;
    const perdidas = this.data.operacionesPerdidas || 0;
    const total = ganadas + perdidas;
    return {
      ganadas: ganadas,
      perdidas: perdidas,
      total: total,
      porcentajeAcierto: total > 0 ? (ganadas * 100 / total) : 0,
      mejorRacha: this.data.mejorRacha || 0,
      rachaActual: this.data.rachaActual || 0,
      totalGanado: this.data.totalGanado || 0,
      totalPerdido: this.data.totalPerdido || 0
    };
  }
};