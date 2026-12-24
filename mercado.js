/* =========================================================
   mercado.js — Motor de precios con impulsos y retrocesos
   Ruta: Game/mercado.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.Mercado = {
  
  generarVelasIniciales: function(game, activo, cantidad) {
    cantidad = cantidad || game.maxVelas;
    const ahora = Date.now();
    
    activo._tendenciaBase = this._tendenciaAleatoria();
    activo._tendenciaBaseFuerza = this._fuerzaAleatoria();
    
    activo._velas = [];
    activo._velaActual = null;
    activo._precio = activo.precio;
    activo._patronActual = null;
    activo._velasRestantesPatron = 0;
    activo._totalCerradas = 0;
    activo._fase = 'impulso';
    activo._velasRestantesFase = 0;
    activo._fuerzaFase = 1;
    activo._contadorVelas = 0;
    activo._siguienteRachaRuido = 10;
    activo._tiempoOnda = 0;
    
    const ticksPorVela = Math.max(1, Math.round(game.periodoVela * 1000 / game.tickMs));
    const periodMs = game.periodoVela * 1000;
    
    for (let v = 0; v < cantidad; v++) {
      activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio };
      for (let t = 0; t < ticksPorVela; t++) this._moverPrecioTick(activo, ticksPorVela);
      /* timestamp hacia atrás: la vela v cierra en ahora - (cantidad-1-v)*periodo */
      activo._velaActual.t = ahora - (cantidad - 1 - v) * periodMs;
      activo._velas.push(activo._velaActual);
      activo._totalCerradas++;
      activo._contadorVelas++;
      if (activo._velasRestantesPatron > 0) {
        activo._velasRestantesPatron--;
        if (activo._velasRestantesPatron <= 0) activo._patronActual = null;
      }
      if (activo._velasRestantesFase > 0) activo._velasRestantesFase--;
    }
    
    activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio, t: ahora };
    activo._inicioVelaMs = ahora;
    
    activo.velas = activo._velas;
    activo.velaActual = activo._velaActual;
    activo.precio = activo._precio;
    activo.lineaA = [];
  },
  
  _tendenciaAleatoria: function() {
    const r = Math.random();
    return r < 0.45 ? 'alcista' : (r < 0.9 ? 'bajista' : 'lateral');
  },
  
  _fuerzaAleatoria: function() {
    return 0.4 + Math.random() * 0.6;
  },
  
  _elegirPatron: function(tendencia) {
    if (!window.RGS.BancoPatrones) return null;
    let dirBuscada;
    if (Math.random() < 0.15 && tendencia !== 'lateral') {
      dirBuscada = tendencia === 'alcista' ? 'bajista' : 'alcista';
    } else {
      dirBuscada = tendencia === 'alcista' ? 'alcista' :
        tendencia === 'bajista' ? 'bajista' : 'indecision';
    }
    const todos = window.RGS.BancoPatrones.patrones || [];
    const cand = todos.filter(p => p.direccion === dirBuscada && p.velas.length <= 3);
    if (!cand.length) return null;
    return cand[Math.floor(Math.random() * cand.length)];
  },
  
  _empujeTendencia: function(activo) {
    const t = activo._tendenciaBase;
    const f = activo._tendenciaBaseFuerza;
    const v = activo.volatilidad;
    if (t === 'alcista') return v * 0.15 * f;
    if (t === 'bajista') return -v * 0.15 * f;
    return 0;
  },
  
  _empujePatron: function(patron) {
    if (!patron) return 0;
    if (patron.direccion === 'alcista') return 0.00015;
    if (patron.direccion === 'bajista') return -0.00015;
    return 0;
  },
  
  _decidirFase: function(activo) {
    const t = activo._tendenciaBase;
    if (t === 'lateral') {
      activo._fase = 'lateral';
      activo._velasRestantesFase = 4 + Math.floor(Math.random() * 4);
      activo._fuerzaFase = 0.3 + Math.random() * 0.3;
      return;
    }
    if (activo._fase === 'impulso') {
      activo._fase = 'retroceso';
      activo._velasRestantesFase = 1 + Math.floor(Math.random() * 3);
      activo._fuerzaFase = -(0.3 + Math.random() * 0.2);
    } else {
      activo._fase = 'impulso';
      activo._velasRestantesFase = 3 + Math.floor(Math.random() * 4);
      activo._fuerzaFase = 0.7 + Math.random() * 0.5;
      activo._tendenciaBaseFuerza = 0.4 + Math.random() * 0.6;
    }
  },
  
  _moverPrecioTick: function(activo, ticksPorVela) {
    if (!activo._patronActual) {
      activo._patronActual = this._elegirPatron(activo._tendenciaBase);
      activo._velasRestantesPatron = activo._patronActual ? activo._patronActual.velas.length : 0;
    }
    if (activo._velasRestantesFase <= 0) this._decidirFase(activo);
    
    activo._tiempoOnda += 0.002;
    const onda = 0.85 + Math.sin(activo._tiempoOnda) * 0.15;
    
    let empujeTotal = this._empujeTendencia(activo) * activo._fuerzaFase * onda +
      this._empujePatron(activo._patronActual);
    if (activo._fase === 'retroceso') {
      empujeTotal = -this._empujeTendencia(activo) * Math.abs(activo._fuerzaFase) +
        this._empujePatron(activo._patronActual);
    }
    
    let multRuido = 1;
    if (activo._contadorVelas >= activo._siguienteRachaRuido) {
      multRuido = 1.8;
      if (Math.random() < 0.3) {
        activo._siguienteRachaRuido = activo._contadorVelas + 8 + Math.floor(Math.random() * 8);
      }
    }
    
    const empujeTick = empujeTotal / ticksPorVela;
    const ruidoTick = (Math.random() - 0.5) * 2 * activo.volatilidad * multRuido / Math.sqrt(ticksPorVela);
    
    activo._precio = Math.max(1, activo._precio * (1 + empujeTick + ruidoTick));
    
    if (!activo._velaActual) {
      activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio, t: Date.now() };
    } else {
      activo._velaActual.close = activo._precio;
      if (activo._precio > activo._velaActual.high) activo._velaActual.high = activo._precio;
      if (activo._precio < activo._velaActual.low) activo._velaActual.low = activo._precio;
    }
  },
  
  _cerrarVela: function(activo) {
    if (activo._velaActual) {
      activo._velaActual.t = Date.now();
      activo._velas.push(activo._velaActual);
      activo._totalCerradas++;
      activo._contadorVelas++;
      if (activo._velasRestantesPatron > 0) {
        activo._velasRestantesPatron--;
        if (activo._velasRestantesPatron <= 0) activo._patronActual = null;
      }
      if (activo._velasRestantesFase > 0) activo._velasRestantesFase--;
    }
    activo._velaActual = { open: activo._precio, high: activo._precio, low: activo._precio, close: activo._precio, t: Date.now() };
    activo._inicioVelaMs = Date.now();
    
    activo.velaActual = activo._velaActual;
    activo.precio = activo._precio;
  },
  
  tick: function(game) {
    if (!game || !game.activos || game.activos.length === 0) return;
    
    const ticksPorVela = Math.max(1, Math.round(game.periodoVela * 1000 / game.tickMs));
    
    game.activos.forEach(activo => {
      this._moverPrecioTick(activo, ticksPorVela);
      
      const transcurrido = Date.now() - activo._inicioVelaMs;
      if (transcurrido >= game.periodoVela * 1000) {
        this._cerrarVela(activo);
      }
      
      activo.velas = activo._velas;
      activo.velaActual = activo._velaActual;
      activo.precio = activo._precio;
    });
    
    this.actualizarUI(game);
    if (window.RGS.Jugadas) window.RGS.Jugadas.actualizarTendenciaUI(game);
    if (window.RGS.Grafico) window.RGS.Grafico.dibujar(game);
  },
  
  actualizarUI: function(game) {
    const precioEl = game.contenedor.querySelector('#precio');
    if (precioEl) precioEl.textContent = this.precioMostrado(game).toFixed(2);
  },
  
  precioMostrado: function(game) { return game.activoActual._precio; },
  precioReal: function(game) { return game.activoActual._precio; },
  precioFuturoEnA: function(game) { return game.activoActual._precio; },
  
  calcularDireccionFutura: function(game) {
    const a = window.RGS.Analizador ? window.RGS.Analizador.analizar(game, game.activoActual) : null;
    if (!a) return 'lateral';
    if (a.direccion === 'ALCISTA') return 'arriba';
    if (a.direccion === 'BAJISTA') return 'abajo';
    return 'lateral';
  },
  
  cambiarTendenciaAleatoria: function(activo) {
    activo._tendenciaBase = this._tendenciaAleatoria();
    activo._tendenciaBaseFuerza = this._fuerzaAleatoria();
    activo._fase = 'impulso';
    activo._velasRestantesFase = 0;
  }
};