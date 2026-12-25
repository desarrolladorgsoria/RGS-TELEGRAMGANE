/* =========================================================
   accesorios.js — Carga los módulos que NO son lógica del juego
   (estadísticas, efectos, estilos, lobby, audio, etc.)
   Versión: 1.0
   Ruta: Game/accesorios.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.Accesorios = {
  _cargados: false,

  /* Lista de módulos accesorios (no lógica del juego) */
  _lista: [
    './Game/estilos.js',
    './Game/estilos_lobby.js',
    './Game/audio.js',
    './Game/animaciones.js',
    './Game/haptics.js',
    './Game/ranking.js',
    './Game/marquesina.js',
    './Game/lobby.js'
  ],

  /* Carga todos los accesorios en orden */
  cargar: function (callback) {
    if (this._cargados) {
      if (callback) callback();
      return;
    }
    const cargarUno = (i) => {
      if (i >= this._lista.length) {
        this._cargados = true;
        if (callback) callback();
        return;
      }
      window.RGS.Core.cargarScript(this._lista[i], () => cargarUno(i + 1));
    };
    cargarUno(0);
  }
};
