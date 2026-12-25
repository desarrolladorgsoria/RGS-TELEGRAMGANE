window.RGS = window.RGS || {};

window.RGS.Audio = {
 sonidos: {},
 musica: null,
 _listo: false,
 _musicaActiva: false,
 _mute: false,
 
 init: function() {
  if (this._listo || !window.Howl) return;
  this._listo = true;
  
  const base = './assets/audio/';
  const defs = {
   ganar: { src: [base + 'win.mp3'], volume: 0.7 },
   perder: { src: [base + 'lose.mp3'], volume: 0.7 },
   click: { src: [base + 'click.mp3'], volume: 0.5 },
   comprar: { src: [base + 'buy.mp3'], volume: 0.7 },
   abrir: { src: [base + 'open.mp3'], volume: 0.5 },
   cerrar: { src: [base + 'close.mp3'], volume: 0.5 },
   bono: { src: [base + 'bonus.mp3'], volume: 0.8 },
   error: { src: [base + 'error.mp3'], volume: 0.5 }
  };
  
  Object.keys(defs).forEach(k => {
   this.sonidos[k] = new Howl({
    src: defs[k].src,
    volume: defs[k].volume,
    preload: true,
    onloaderror: () => console.warn('Audio no encontrado:', defs[k].src[0])
   });
  });
  
  this.musica = new Howl({
   src: [base + 'musica_lobby.mp3'],
   volume: 0.25,
   loop: true,
   preload: true,
   onloaderror: () => console.warn('Música no encontrada: musica_lobby.mp3')
  });
  
  /* Listeners de pausa desactivados temporalmente para diagnosticar */
  /*
  document.addEventListener('visibilitychange', () => {
   if (document.hidden) {
    this._pausarTodo();
   } else {
    this._reanudarTodo();
   }
  });
  window.addEventListener('pagehide', () => this._pausarTodo());
  window.addEventListener('blur', () => this._pausarTodo());
  window.addEventListener('focus', () => this._reanudarTodo());
  */
 },
 
 /* ===== PAUSA / REANUDACIÓN GLOBAL ===== */
 _pausarTodo: function() {
  if (this.musica && this._musicaActiva) {
   try { this.musica.pause(); } catch (e) {}
  }
  Object.keys(this.sonidos).forEach(k => {
   try { if (this.sonidos[k].playing()) this.sonidos[k].pause(); } catch (e) {}
  });
 },
 
 _reanudarTodo: function() {
  if (this._mute) return;
  if (this._musicaActiva && this.musica) {
   try { this.musica.play(); } catch (e) {}
  }
 },
 
 /* ===== EFECTOS ===== */
 play: function(nombre) {
  if (!this._listo) this.init();
  if (this._mute) return;
  if (this.sonidos[nombre]) {
   try { this.sonidos[nombre].play(); } catch (e) {}
  }
 },
 
 playGanar: function() { this.play('ganar'); },
 playPerder: function() { this.play('perder'); },
 playClick: function() { this.play('click'); },
 playComprar: function() { this.play('comprar'); },
 playAbrir: function() { this.play('abrir'); },
 playCerrar: function() { this.play('cerrar'); },
 playBono: function() { this.play('bono'); },
 playError: function() { this.play('error'); },
 
 /* ===== MÚSICA DE FONDO ===== */
 iniciarMusicaLobby: function() {
  if (!this._listo) this.init();
  if (!this.musica) return;
  this._musicaActiva = true;
  if (this._mute) return;
  /* if (document.hidden) return; */  // desactivado temporalmente
  try { this.musica.play(); } catch (e) {}
 },
 
 detenerMusicaLobby: function() {
  if (!this.musica) return;
  this._musicaActiva = false;
  try { this.musica.pause(); } catch (e) {}
 },
 
 /* ===== MUTE ===== */
 toggleMute: function() {
  this._mute = !this._mute;
  if (this._mute) {
   if (this.musica) try { this.musica.pause(); } catch (e) {}
  } else {
   if (this._musicaActiva && this.musica) try { this.musica.play(); } catch (e) {}
  }
  return this._mute;
 },
 
 isMuted: function() { return this._mute; }
};
