/* =========================================================
   analizador.js — Tendencia por cruce MM10/MM20 (100 velas)
   Ruta: Game/analizador.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.Analizador = {

  analizar: function(game, activo) {
    if (!activo) return this._vacio();

    const velasTodas = activo.velas || [];
    const velas = velasTodas.slice(-100);

    if (velas.length < 5) {
      const ultimo = velas.length ? velas[velas.length - 1].close : activo.precio;
      return {
        direccion: 'LATERAL',
        patron: null,
        patronId: null,
        precision: 50,
        precioTendencia: ultimo
      };
    }

    const patron = this._buscarPatron(velas);
    const cierres = velas.map(v => v.close);

    /* ===== Medias móviles (coinciden con el gráfico) ===== */
    const mm10 = this._promedio(cierres.slice(-10));
    const mm20 = this._promedio(cierres.slice(-20));
    const ultimoPrecio = cierres[cierres.length - 1];

    /* ===== Dirección por cruce MM10/MM20 ===== */
    const margen = ultimoPrecio * 0.0002; /* margen mínimo para no bailar */
    let direccion;
    if (mm10 > mm20 + margen) direccion = 'ALCISTA';
    else if (mm10 < mm20 - margen) direccion = 'BAJISTA';
    else direccion = 'LATERAL';

    /* ===== Precisión ===== */
    const separacion = Math.abs(mm10 - mm20) / ultimoPrecio;
    let precision = 50 + Math.min(35, separacion * 5000);

    /* El patrón y la fase solo refuerzan o restan confianza, no cambian la dirección */
    const fase = activo._fase || 'impulso';
    if (patron) {
      const acierta = (patron.direccion === 'alcista' && direccion === 'ALCISTA') ||
                      (patron.direccion === 'bajista' && direccion === 'BAJISTA');
      if (acierta) precision += Math.min(10, patron.fuerza * 2);
    }
    if (fase === 'retroceso') precision = Math.max(40, precision - 15);
    if (fase === 'lateral' || direccion === 'LATERAL') precision = Math.max(35, precision - 20);
    precision = Math.min(100, Math.round(precision));

    /* ===== Precio de tendencia ===== */
    const pendiente = this._pendiente(cierres);
    const proyeccion = this._proyectar(ultimoPrecio, pendiente, direccion);

    return {
      direccion: direccion,
      patron: patron ? patron.nombre : null,
      patronId: patron ? patron.id : null,
      precision: precision,
      precioTendencia: proyeccion
    };
  },

  _vacio: function() {
    return {
      direccion: 'LATERAL',
      patron: null,
      patronId: null,
      precision: 50,
      precioTendencia: 0
    };
  },

  _buscarPatron: function(velas) {
    if (!window.RGS.BancoPatrones) return null;
    const ids = velas.map(v => this._tipoVela(v)).filter(Boolean);
    if (ids.length === 0) return null;
    const compatibles = window.RGS.BancoPatrones.compatiblesConSecuencia(ids);
    if (compatibles.length === 0) return null;
    compatibles.sort((a, b) => {
      if (b.fuerza !== a.fuerza) return b.fuerza - a.fuerza;
      return b.velas.length - a.velas.length;
    });
    return compatibles[0];
  },

  _tipoVela: function(v) {
    const cuerpo = Math.abs(v.close - v.open);
    const rango = v.high - v.low || 0.0001;
    const mechaSup = v.high - Math.max(v.open, v.close);
    const mechaInf = Math.min(v.open, v.close) - v.low;
    const alcista = v.close >= v.open;
    const ratioCuerpo = cuerpo / rango;

    if (ratioCuerpo < 0.1) {
      if (mechaSup > rango * 0.6) return 'doji_lapida';
      if (mechaInf > rango * 0.6) return 'doji_libelula';
      return 'doji';
    }
    if (ratioCuerpo < 0.3) {
      if (mechaInf > cuerpo * 2 && mechaSup < cuerpo) return 'martillo';
      if (mechaSup > cuerpo * 2 && mechaInf < cuerpo) return alcista ? 'alcista_agotamiento' : 'estrella_fugaz';
      return 'peonza';
    }
    if (ratioCuerpo > 0.85) return alcista ? 'marubozu_alcista' : 'marubozu_bajista';
    if (ratioCuerpo > 0.6) return alcista ? 'alcista_impulso' : 'bajista_impulso';
    return alcista ? 'alcista_confirmacion' : 'bajista_confirmacion';
  },

  _promedio: function(arr) {
    if (!arr.length) return 0;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  },

  _pendiente: function(cierres) {
    if (cierres.length < 3) return 0;
    const n = cierres.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (let i = 0; i < n; i++) {
      sumX += i; sumY += cierres[i];
      sumXY += i * cierres[i]; sumX2 += i * i;
    }
    const pend = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    return pend / (this._promedio(cierres) || 1);
  },

  _volatilidad: function(velas) {
    if (velas.length < 2) return 0;
    const rangos = velas.map(v => (v.high - v.low) / (v.close || 1));
    return rangos.reduce((a, b) => a + b, 0) / rangos.length;
  },

  _proyectar: function(ultimoPrecio, pendiente, direccion) {
    if (direccion === 'ALCISTA') return ultimoPrecio * (1 + Math.max(0.001, pendiente * 2));
    if (direccion === 'BAJISTA') return ultimoPrecio * (1 - Math.max(0.001, Math.abs(pendiente) * 2));
    return ultimoPrecio;
  }
};
