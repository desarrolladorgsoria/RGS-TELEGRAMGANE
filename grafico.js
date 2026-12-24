/* =========================================================
   grafico.js — Gráfico con ejes de precio y tiempo desplazable
   Ruta: Game/grafico.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.Grafico = {
  redimensionar: function(game) {
    const canvas = game.contenedor.querySelector('#grafico');
    const zona = game.contenedor.querySelector('#zona-grafico');
    if (!canvas || !zona) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = zona.clientWidth * dpr;
    canvas.height = zona.clientHeight * dpr;
    canvas.style.width = zona.clientWidth + 'px';
    canvas.style.height = zona.clientHeight + 'px';
    canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  dibujar: function(game) {
    const canvas = game.contenedor.querySelector('#grafico');
    const zona = game.contenedor.querySelector('#zona-grafico');
    if (!canvas || !zona) return;
    const ctx = canvas.getContext('2d');
    const ancho = zona.clientWidth;
    const alto = zona.clientHeight;
    ctx.clearRect(0, 0, ancho, alto);

    const activo = game.activoActual;
    const todas = activo.velaActual ? [...activo.velas, activo.velaActual] : activo.velas;
    if (!todas.length) return;

    const visibles = todas.slice(-game.velasVisibles);
    const offsetEnTodas = todas.length - visibles.length;

    const cierres = todas.map(v => v.close);
    const mm10 = this._serieMedia(cierres, 10);
    const mm20 = this._serieMedia(cierres, 20);

    let min = Math.min(...visibles.map(v => v.low));
    let max = Math.max(...visibles.map(v => v.high));

    for (let i = 0; i < mm10.length; i++) {
      const idx = i + 9;
      if (idx >= offsetEnTodas) { min = Math.min(min, mm10[i]); max = Math.max(max, mm10[i]); }
    }
    for (let i = 0; i < mm20.length; i++) {
      const idx = i + 19;
      if (idx >= offsetEnTodas) { min = Math.min(min, mm20[i]); max = Math.max(max, mm20[i]); }
    }

    const precioActual = window.RGS.Mercado.precioMostrado(game);
    min = Math.min(min, precioActual);
    max = Math.max(max, precioActual);

    if (game.jugadaActiva) {
      min = Math.min(min, game.jugadaActiva.precioApertura);
      max = Math.max(max, game.jugadaActiva.precioApertura);
    }

    const rangoMinimo = precioActual * 0.03;
    if (max - min < rangoMinimo) {
      const centro = (max + min) / 2;
      min = centro - rangoMinimo / 2;
      max = centro + rangoMinimo / 2;
    }

    const padTop = alto * 0.08;
    const padBottom = alto * 0.16;
    const padLeft = 12;
    const padRight = 60;
    const anchoUtil = ancho - padLeft - padRight;
    const altoUtil = alto - padTop - padBottom;
    const rango = max - min || 1;
    const anchoVela = anchoUtil / game.velasVisibles;
    const cuerpoAncho = Math.max(2, anchoVela * 0.6);
    const offsetVis = game.velasVisibles - visibles.length;

    /* ===== EJE DE PRECIO ===== */
    const paso = this._pasoRedondo(max - min);
    const nivelMin = Math.floor(min / paso) * paso;
    const nivelMax = Math.ceil(max / paso) * paso;

    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.fillStyle = 'rgba(138,153,173,0.85)';
    ctx.font = '10px monospace';
    for (let p = nivelMin; p <= nivelMax + paso * 0.5; p += paso) {
      const y = padTop + altoUtil - ((p - min) / rango) * altoUtil;
      if (y < padTop - 1 || y > padTop + altoUtil + 1) continue;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(ancho - padRight, y);
      ctx.stroke();
      ctx.fillText(this._formatoPrecio(p, paso), ancho - padRight + 6, y + 3);
    }

    /* ===== VELAS ===== */
    visibles.forEach((v, i) => {
      const idx = i + offsetVis;
      const x = padLeft + (idx + 0.5) * anchoVela;
      const yOpen = padTop + altoUtil - ((v.open - min) / rango) * altoUtil;
      const yClose = padTop + altoUtil - ((v.close - min) / rango) * altoUtil;
      const yHigh = padTop + altoUtil - ((v.high - min) / rango) * altoUtil;
      const yLow = padTop + altoUtil - ((v.low - min) / rango) * altoUtil;
      const color = v.close >= v.open ? '#26a69a' : '#ef5350';

      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, yHigh); ctx.lineTo(x, yLow); ctx.stroke();

      ctx.fillStyle = color;
      const yTop = Math.min(yOpen, yClose);
      const h = Math.max(1, Math.abs(yClose - yOpen));
      ctx.fillRect(x - cuerpoAncho / 2, yTop, cuerpoAncho, h);
    });

    /* ===== MEDIAS MÓVILES ===== */
    const dibujarMedia = (serie, periodo, color) => {
      if (!serie.length) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      let primero = true;
      for (let i = 0; i < serie.length; i++) {
        const idxAbs = i + (periodo - 1);
        if (idxAbs < offsetEnTodas) continue;
        const idxRel = idxAbs - offsetEnTodas;
        const idx = idxRel + offsetVis;
        const x = padLeft + (idx + 0.5) * anchoVela;
        const y = padTop + altoUtil - ((serie[i] - min) / rango) * altoUtil;
        if (primero) { ctx.moveTo(x, y); primero = false; }
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    dibujarMedia(mm10, 10, '#f5c542');
    dibujarMedia(mm20, 20, '#b18cff');

    /* ===== LÍNEA DE APERTURA DE JUGADA (con etiqueta) ===== */
    if (game.jugadaActiva) {
      const precioApertura = game.jugadaActiva.precioApertura;
      const yAp = padTop + altoUtil - ((precioApertura - min) / rango) * altoUtil;
      const colorAp = game.jugadaActiva.direccion === 'arriba' ? '#4CAF50' : '#ff5c38';
      ctx.strokeStyle = colorAp;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(padLeft, yAp);
      ctx.lineTo(ancho - padRight, yAp);
      ctx.stroke();
      ctx.setLineDash([]);

      /* Etiqueta de apertura en el eje derecho */
      const anchoEtiqueta = padRight - 8;
      const altoEtiqueta = 16;
      ctx.fillStyle = colorAp;
      ctx.fillRect(ancho - padRight + 4, yAp - altoEtiqueta / 2, anchoEtiqueta, altoEtiqueta);
      ctx.fillStyle = '#000';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(precioApertura.toFixed(2), ancho - padRight + 8, yAp + 3);
    }

    /* ===== LÍNEA DE PRECIO ACTUAL ===== */
    const yPrecio = padTop + altoUtil - ((precioActual - min) / rango) * altoUtil;
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(padLeft, yPrecio);
    ctx.lineTo(ancho - padRight, yPrecio);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#ffb74d';
    ctx.fillRect(ancho - padRight + 4, yPrecio - 8, padRight - 8, 16);
    ctx.fillStyle = '#000';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(precioActual.toFixed(2), ancho - padRight + 8, yPrecio + 3);

    /* ===== EJE DE TIEMPO ===== */
    this._dibujarEjeTiempo(ctx, game, visibles, padLeft, padTop + altoUtil, anchoUtil, anchoVela, offsetVis);
  },

  _dibujarEjeTiempo: function(ctx, game, visibles, padLeft, yLinea, anchoUtil, anchoVela, offsetVis) {
    const periodoMs = game.periodoVela * 1000;
    const totalVisibles = visibles.length;
    if (!totalVisibles) return;

    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padLeft, yLinea);
    ctx.lineTo(padLeft + anchoUtil, yLinea);
    ctx.stroke();

    ctx.fillStyle = 'rgba(138,153,173,0.85)';
    ctx.font = '10px monospace';

    const cadaCuantas = Math.max(1, Math.round(totalVisibles / 6));
    for (let i = totalVisibles - 1; i >= 0; i -= cadaCuantas) {
      const vela = visibles[i];
      const t = vela.t || (Date.now() - (totalVisibles - 1 - i) * periodoMs);
      const idx = i + offsetVis;
      const x = padLeft + (idx + 0.5) * anchoVela;

      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.beginPath();
      ctx.moveTo(x, yLinea);
      ctx.lineTo(x, yLinea + 5);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillText(this._formatoTiempo(t, game.periodoVela), x, yLinea + 18);
    }
    ctx.textAlign = 'left';
  },

  _formatoTiempo: function(tMs, periodoSegundos) {
    const d = new Date(tMs);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');

    if (periodoSegundos < 60) return `${hh}:${mm}:${ss}`;
    if (periodoSegundos < 3600) return `${hh}:${mm}`;

    const dd = String(d.getDate()).padStart(2, '0');
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    if (periodoSegundos < 86400) return `${dd}/${mes} ${hh}:${mm}`;
    if (periodoSegundos < 86400 * 30) return `${dd}/${mes}`;

    const meses = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    return `${meses[d.getMonth()]} ${d.getFullYear()}`;
  },

  _pasoRedondo: function(rango) {
    const bruto = rango / 5;
    const exp = Math.floor(Math.log10(bruto));
    const base = Math.pow(10, exp);
    const f = bruto / base;
    let paso;
    if (f <= 1) paso = 1;
    else if (f <= 2) paso = 2;
    else if (f <= 5) paso = 5;
    else paso = 10;
    return paso * base;
  },

  _formatoPrecio: function(p, paso) {
    if (paso >= 1) return p.toFixed(0);
    if (paso >= 0.1) return p.toFixed(1);
    return p.toFixed(2);
  },

  _serieMedia: function(cierres, periodo) {
    const salida = [];
    for (let i = periodo - 1; i < cierres.length; i++) {
      let suma = 0;
      for (let j = i - periodo + 1; j <= i; j++) suma += cierres[j];
      salida.push(suma / periodo);
    }
    return salida;
  }
};