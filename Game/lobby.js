window.RGS = window.RGS || {};

window.RGS.Lobby = {
 
 _contenedor: null,
 _panorama: null,
 _posicionActual: 0,
 _desplazamientoMax: 0,
 _anchoVentana: 0,
 _anchoPanorama: 0,
 _arrastrando: false,
 _inicioX: 0,
 _inicioPos: 0,
 _config: null,
 _listeners: [],
 _onAccion: null,
 
 montar: function(contenedor, config, onAccion) {
  this._contenedor = contenedor;
  this._config = config;
  this._onAccion = onAccion;
  
  window.RGS.EstilosLobby.inject();
  if (window.RGS.Audio) window.RGS.Audio.iniciarMusicaLobby();
  
  const lobby = document.createElement('div');
  lobby.id = 'rgs-lobby';
  lobby.innerHTML = `
      <div id="rgs-lobby-panorama"></div>
      <div id="rgs-lobby-titulo">
        <div class="serie">${config.serie || ''}</div>
        <div class="titulo">${config.titulo || ''}</div>
        <div class="subtitulo">${config.subtitulo || ''}</div>
      </div>
      <button id="rgs-lobby-mute" title="Mute">
        <i data-lucide="${window.RGS.Audio && window.RGS.Audio.isMuted() ? 'volume-x' : 'volume-2'}"></i>
      </button>
      <button id="rgs-lobby-comenzar">Comenzar</button>
      <div id="rgs-lobby-hint">Desliza para mirar alrededor</div>
    `;
  contenedor.appendChild(lobby);
  
  if (window.lucide) lucide.createIcons();
  
  const btnMute = lobby.querySelector('#rgs-lobby-mute');
  btnMute.addEventListener('click', (e) => {
   e.stopPropagation();
   if (!window.RGS.Audio) return;
   const mute = window.RGS.Audio.toggleMute();
   btnMute.innerHTML = `<i data-lucide="${mute ? 'volume-x' : 'volume-2'}"></i>`;
   if (window.lucide) lucide.createIcons();
  });
  
  const btnComenzar = lobby.querySelector('#rgs-lobby-comenzar');
  btnComenzar.addEventListener('click', (e) => {
   e.stopPropagation();
   if (window.RGS.Audio) window.RGS.Audio.playClick();
   if (this._onAccion) this._onAccion('jugar', 'comenzar');
  });
  
  this._panorama = lobby.querySelector('#rgs-lobby-panorama');
  
  // Intentar cargar desde lobby.txt (base64) con fallback a config.lobby.imagen
  fetch('../assets/img/lobby.txt')
   .then(r => {
    if (!r.ok) throw new Error('No se pudo cargar lobby.txt');
    return r.text();
   })
   .then(b64 => {
    this._panorama.style.backgroundImage = `url('${b64.trim()}')`;
   })
   .catch(() => {
    this._panorama.style.backgroundImage = `url('${config.lobby.imagen}')`;
   });
  
  (config.lobby.zonas || []).forEach(z => {
   const el = document.createElement('div');
   el.className = 'rgs-lobby-zona';
   el.dataset.id = z.id;
   el.style.top = z.top + '%';
   el.style.left = z.left + '%';
   el.style.width = z.width + '%';
   el.style.height = z.height + '%';
   el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this._onAccion) this._onAccion(z.accion, z.id);
   });
   this._panorama.appendChild(el);
  });
  
  this._medir();
  this._bindEventos(lobby);
 },
 
 _medir: function() {
  this._anchoVentana = window.innerWidth;
  this._anchoPanorama = this._panorama.offsetWidth;
  this._desplazamientoMax = Math.max(0, this._anchoPanorama - this._anchoVentana);
  const cfg = this._config.lobby.giro;
  this._posicionActual = cfg.centradoInicial ? this._desplazamientoMax / 2 : 0;
  this._aplicarTransform();
 },
 
 _aplicarTransform: function() {
  const cfg = this._config.lobby.giro;
  const proporcion = this._desplazamientoMax > 0 ? (this._posicionActual / this._desplazamientoMax) : 0.5;
  const angulo = (proporcion - 0.5) * 2 * cfg.maxAngulo;
window.RGS = window.RGS || {};

window.RGS.Lobby = {
 
 _contenedor: null,
 _panorama: null,
 _posicionActual: 0,
 _desplazamientoMax: 0,
 _anchoVentana: 0,
 _anchoPanorama: 0,
 _arrastrando: false,
 _inicioX: 0,
 _inicioPos: 0,
 _config: null,
 _listeners: [],
 _onAccion: null,
 
 montar: function(contenedor, config, onAccion) {
  this._contenedor = contenedor;
  this._config = config;
  this._onAccion = onAccion;
  
  window.RGS.EstilosLobby.inject();
  if (window.RGS.Audio) window.RGS.Audio.iniciarMusicaLobby();
  
  const lobby = document.createElement('div');
  lobby.id = 'rgs-lobby';
  lobby.innerHTML = `
      <div id="rgs-lobby-panorama"></div>
      <div id="rgs-lobby-titulo">
        <div class="serie">${config.serie || ''}</div>
        <div class="titulo">${config.titulo || ''}</div>
        <div class="subtitulo">${config.subtitulo || ''}</div>
      </div>
      <button id="rgs-lobby-mute" title="Mute">
        <i data-lucide="${window.RGS.Audio && window.RGS.Audio.isMuted() ? 'volume-x' : 'volume-2'}"></i>
      </button>
      <button id="rgs-lobby-comenzar">Comenzar</button>
      <div id="rgs-lobby-hint">Desliza para mirar alrededor</div>
    `;
  contenedor.appendChild(lobby);
  
  if (window.lucide) lucide.createIcons();
  
  const btnMute = lobby.querySelector('#rgs-lobby-mute');
  btnMute.addEventListener('click', (e) => {
   e.stopPropagation();
   if (!window.RGS.Audio) return;
   const mute = window.RGS.Audio.toggleMute();
   btnMute.innerHTML = `<i data-lucide="${mute ? 'volume-x' : 'volume-2'}"></i>`;
   if (window.lucide) lucide.createIcons();
  });
  
  const btnComenzar = lobby.querySelector('#rgs-lobby-comenzar');
  btnComenzar.addEventListener('click', (e) => {
   e.stopPropagation();
   if (window.RGS.Audio) window.RGS.Audio.playClick();
   if (this._onAccion) this._onAccion('jugar', 'comenzar');
  });
  
  this._panorama = lobby.querySelector('#rgs-lobby-panorama');

  this._panorama.style.backgroundImage = `url('${config.lobby.imagen}')`;

  fetch('../assets/img/lobby.txt')
   .then(r => r.text())
   .then(b64 => {
    const img = new Image();
    img.onload = () => {
     this._panorama.style.backgroundImage = `url('${b64.trim()}')`;
     this._medir();
    };
    img.src = b64.trim();
   })
   .catch(() => {});
  
  (config.lobby.zonas || []).forEach(z => {
   const el = document.createElement('div');
   el.className = 'rgs-lobby-zona';
   el.dataset.id = z.id;
   el.style.top = z.top + '%';
   el.style.left = z.left + '%';
   el.style.width = z.width + '%';
   el.style.height = z.height + '%';
   el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.RGS.Audio) window.RGS.Audio.playClick();
    if (this._onAccion) this._onAccion(z.accion, z.id);
   });
   this._panorama.appendChild(el);
  });
  
  this._medir();
  this._bindEventos(lobby);
 },
 
 _medir: function() {
  this._anchoVentana = window.innerWidth;
  this._anchoPanorama = this._panorama.offsetWidth;
  this._desplazamientoMax = Math.max(0, this._anchoPanorama - this._anchoVentana);
  const cfg = this._config.lobby.giro;
  this._posicionActual = cfg.centradoInicial ? this._desplazamientoMax / 2 : 0;
  this._aplicarTransform();
 },
 
 _aplicarTransform: function() {
  const cfg = this._config.lobby.giro;
  const proporcion = this._desplazamientoMax > 0 ? (this._posicionActual / this._desplazamientoMax) : 0.5;
  const angulo = (proporcion - 0.5) * 2 * cfg.maxAngulo;
  this._panorama.style.transform = `translateX(${-this._posicionActual}px) rotateY(${-angulo}deg) scale(1.04)`;
 },
 
 _empezar: function(clientX) {
  this._arrastrando = true;
  this._inicioX = clientX;
  this._inicioPos = this._posicionActual;
  this._panorama.style.transition = 'none';
 },
 
 _mover: function(clientX) {
  if (!this._arrastrando) return;
  const cfg = this._config.lobby.giro;
  const delta = clientX - this._inicioX;
  let nuevaPos = this._inicioPos - delta * cfg.sensibilidad;
  nuevaPos = Math.max(0, Math.min(this._desplazamientoMax, nuevaPos));
  this._posicionActual = nuevaPos;
  this._aplicarTransform();
 },
 
 _terminar: function() {
  if (!this._arrastrando) return;
  this._arrastrando = false;
  const cfg = this._config.lobby.giro;
  this._panorama.style.transition = 'transform 0.45s cubic-bezier(0.25, 0.8, 0.25, 1)';
  if (cfg.rebote) {
   const centro = this._desplazamientoMax / 2;
   if (Math.abs(this._posicionActual - centro) < this._desplazamientoMax * 0.15) {
    this._posicionActual = centro;
    this._aplicarTransform();
   }
  }
 },
 
 _bindEventos: function(lobby) {
  const enControl = (target) => target.closest('.rgs-lobby-zona') || target.closest('#rgs-lobby-mute') || target.closest('#rgs-lobby-comenzar');
  
  const onTouchStart = (e) => {
   if (enControl(e.target)) return;
   this._empezar(e.touches[0].clientX);
  };
  const onTouchMove = (e) => {
   if (enControl(e.target)) return;
   this._mover(e.touches[0].clientX);
  };
  const onTouchEnd = () => this._terminar();
  
  const onMouseDown = (e) => {
   if (enControl(e.target)) return;
   this._empezar(e.clientX);
  };
  const onMouseMove = (e) => {
   if (this._arrastrando) this._mover(e.clientX);
  };
  const onMouseUp = () => this._terminar();
  
  const onResize = () => this._medir();
  
  lobby.addEventListener('touchstart', onTouchStart, { passive: true });
  lobby.addEventListener('touchmove', onTouchMove, { passive: true });
  lobby.addEventListener('touchend', onTouchEnd);
  lobby.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('resize', onResize);
  
  this._listeners = [
   { el: lobby, tipo: 'touchstart', fn: onTouchStart },
   { el: lobby, tipo: 'touchmove', fn: onTouchMove },
   { el: lobby, tipo: 'touchend', fn: onTouchEnd },
   { el: lobby, tipo: 'mousedown', fn: onMouseDown },
   { el: window, tipo: 'mousemove', fn: onMouseMove },
   { el: window, tipo: 'mouseup', fn: onMouseUp },
   { el: window, tipo: 'resize', fn: onResize }
  ];
 },
 
 desmontar: function() {
  if (window.RGS.Audio) window.RGS.Audio.detenerMusicaLobby();
  this._listeners.forEach(l => l.el.removeEventListener(l.tipo, l.fn));
  this._listeners = [];
  const lobby = document.getElementById('rgs-lobby');
  if (lobby) lobby.remove();
  this._contenedor = null;
  this._panorama = null;
  this._config = null;
 }
};
