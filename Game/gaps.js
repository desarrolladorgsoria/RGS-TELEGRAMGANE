window.RGS = window.RGS || {};

window.RGS.Gaps = {
  DISTRIBUCION: [
    { tipo: 'sin_gap',            prob: 10 },
    { tipo: 'pequeno_favor',      prob: 10 },
    { tipo: 'pequeno_contra',     prob: 10 },
    { tipo: 'mediano_favor',      prob: 10 },
    { tipo: 'mediano_contra',     prob: 10 },
    { tipo: 'grande_favor',       prob: 10 },
    { tipo: 'grande_contra',      prob: 10 },
    { tipo: 'lucha_final',        prob: 10 },
    { tipo: 'vence_distancia',    prob: 10 },
    { tipo: 'falso_rompimiento',  prob: 10 }
  ],

  estado: {},

  _init: function(game) {
    this.estado = {};
    game.activos.forEach(a => {
      this.estado[a.id] = {
        enCurso: null,
        ultimoTipo: 'sin_gap',
        ultimaDireccion: null,
        ultimaMagnitud: 0,
        gapInicio: null,
        gapFin: null,
        hueco: null
      };
    });
  },

  elegirTipoGap: function() {
    const r = Math.random() * 100;
    let acum = 0;
    for (const op of this.DISTRIBUCION) {
      acum += op.prob;
      if (r < acum) return op.tipo;
    }
    return 'sin_gap';
  },

  aplicarAlAbrir: function(game) {
    if (!this.estado[game.activoActual.id]) {
      this.estado[game.activoActual.id] = {
        enCurso: null, ultimoTipo: 'sin_gap', ultimaDireccion: null,
        ultimaMagnitud: 0, gapInicio: null, gapFin: null, hueco: null
      };
    }
    const est = this.estado[game.activoActual.id];
    const tipo = this.elegirTipoGap();
    est.ultimoTipo = tipo;
    est.gapInicio = Date.now();
    est.gapFin = null;
    est.hueco = null;

    if (tipo === 'sin_gap') {
      est.ultimaDireccion = null;
      est.ultimaMagnitud = 0;
      return { tipo: 'sin_gap' };
    }

    const precioBase = window.RGS.Mercado.precioMostrado(game);
    const tendencia = window.RGS.Jugadas
      ? window.RGS.Jugadas.calcularTendenciaReal(game)
      : 'LATERAL';
    const dirTendencia = tendencia === 'ALCISTA' ? 'arriba'
      : (tendencia === 'BAJISTA' ? 'abajo' : 'lateral');

    let magnitud = 0;
    let direccion = null;
    let datosExtra = {};
    let duracionMs = 5000;

    switch (tipo) {
      case 'pequeno_favor':
        magnitud = 0.005 + Math.random() * 0.025;   // 0.5% - 3%
        direccion = dirTendencia !== 'lateral' ? dirTendencia : (Math.random() < 0.5 ? 'arriba' : 'abajo');
        duracionMs = 3000;
        break;
      case 'pequeno_contra':
        magnitud = 0.005 + Math.random() * 0.025;   // 0.5% - 3%
        direccion = dirTendencia === 'arriba' ? 'abajo' : (dirTendencia === 'abajo' ? 'arriba' : (Math.random() < 0.5 ? 'arriba' : 'abajo'));
        duracionMs = 3000;
        break;
      case 'mediano_favor':
        magnitud = 0.05 + Math.random() * 0.15;      // 5% - 20%
        direccion = dirTendencia !== 'lateral' ? dirTendencia : (Math.random() < 0.5 ? 'arriba' : 'abajo');
        duracionMs = 5000;
        break;
      case 'mediano_contra':
        magnitud = 0.05 + Math.random() * 0.15;      // 5% - 20%
        direccion = dirTendencia === 'arriba' ? 'abajo' : (dirTendencia === 'abajo' ? 'arriba' : (Math.random() < 0.5 ? 'arriba' : 'abajo'));
        duracionMs = 5000;
        break;
      case 'grande_favor':
        magnitud = 0.2 + Math.random() * 0.6;        // 20% - 80%
        direccion = dirTendencia !== 'lateral' ? dirTendencia : (Math.random() < 0.5 ? 'arriba' : 'abajo');
        duracionMs = 8000;
        break;
      case 'grande_contra':
        magnitud = 0.2 + Math.random() * 0.6;        // 20% - 80%
        direccion = dirTendencia === 'arriba' ? 'abajo' : (dirTendencia === 'abajo' ? 'arriba' : (Math.random() < 0.5 ? 'arriba' : 'abajo'));
        duracionMs = 8000;
        break;
      case 'lucha_final':
        direccion = 'lateral';
        magnitud = 0;
        duracionMs = 10000;
        datosExtra = { especial: 'lucha_final' };
        break;
      case 'vence_distancia':
        magnitud = 0.1 + Math.random() * 0.4;        // 10% - 50%
        direccion = dirTendencia === 'arriba' ? 'abajo' : (dirTendencia === 'abajo' ? 'arriba' : (Math.random() < 0.5 ? 'arriba' : 'abajo'));
        duracionMs = 6000;
        datosExtra = { especial: 'vence_distancia' };
        break;
      case 'falso_rompimiento':
        magnitud = 0.15 + Math.random() * 0.5;       // 15% - 65%
        direccion = Math.random() < 0.5 ? 'arriba' : 'abajo';
        duracionMs = 7000;
        datosExtra = { especial: 'falso_rompimiento' };
        break;
    }

    est.gapFin = est.gapInicio + duracionMs;

    if (tipo !== 'lucha_final' && tipo !== 'vence_distancia' && tipo !== 'falso_rompimiento') {
      const signo = direccion === 'arriba' ? 1 : -1;
      const delta = precioBase * magnitud * signo;
      const b = game.activoActual.lineaB;
      const precioAntes = b.length > 0 ? b[b.length - 1].precio : precioBase;
      const precioDespues = Math.max(1, precioAntes + delta);

      est.hueco = {
        precioAntes,
        precioDespues,
        delta,
        signo,
        magnitud: Math.abs(magnitud),
        inicio: est.gapInicio,
        fin: est.gapFin
      };

      if (b.length > 0) {
        b[b.length - 1].precio = precioDespues;
        b[b.length - 1].esGap = true;
      }

      est.enCurso = { tipo, magnitud: Math.abs(magnitud), signo, deltaInicial: delta, restante: delta };
    }

    est.ultimaDireccion = direccion;
    est.ultimaMagnitud = magnitud;

    return { tipo, direccion, magnitud, ...datosExtra };
  },

  tick: function(game) {
    if (!this.estado[game.activoActual.id]) return;
    const est = this.estado[game.activoActual.id];
    const e = est.enCurso;
    if (e) {
      e.restante *= 0.98;
      if (Math.abs(e.restante) < 0.0001) {
        est.enCurso = null;
      }
    }

    if (est.hueco) {
      const h = est.hueco;
      if (Date.now() <= h.fin) {
        const b = game.activoActual.lineaB;
        if (b.length > 0) {
          const ultimo = b[b.length - 1];
          const objetivo = h.precioAntes;
          ultimo.precio = ultimo.precio + (objetivo - ultimo.precio) * 0.02;
        }
      }
    }
  },

  limpiar: function(game) {
    if (this.estado[game.activoActual.id]) {
      this.estado[game.activoActual.id].enCurso = null;
      this.estado[game.activoActual.id].gapFin = Date.now();
    }
  },

  getUltimoTipo: function(game) {
    if (this.estado[game.activoActual.id]) return this.estado[game.activoActual.id].ultimoTipo || 'sin_gap';
    return 'sin_gap';
  },

  getUltimaDireccion: function(game) {
    if (this.estado[game.activoActual.id]) return this.estado[game.activoActual.id].ultimaDireccion;
    return null;
  },

  getUltimaMagnitud: function(game) {
    if (this.estado[game.activoActual.id]) return this.estado[game.activoActual.id].ultimaMagnitud || 0;
    return 0;
  },

  getGapRango: function(game) {
    if (this.estado[game.activoActual.id]) {
      return {
        inicio: this.estado[game.activoActual.id].gapInicio,
        fin: this.estado[game.activoActual.id].gapFin
      };
    }
    return { inicio: null, fin: null };
  },

  getHueco: function(game) {
    if (this.estado[game.activoActual.id]) return this.estado[game.activoActual.id].hueco;
    return null;
  }
};