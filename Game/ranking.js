window.RGS = window.RGS || {};

window.RGS.Ranking = {
  _semanaActual: function() {
    const d = new Date();
    const unix = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const inicioAnio = Date.UTC(d.getFullYear(), 0, 1);
    return Math.floor((unix - inicioAnio) / (7 * 24 * 3600 * 1000)) + 1;
  },

  _jugadorActual: function() {
    let id = null, nombre = 'Jugador';
    try {
      const u = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.user;
      if (u) { id = u.id; nombre = u.first_name || u.username || 'Jugador'; }
    } catch (e) {}
    if (!id) {
      id = localStorage.getItem('rgs_jugador_id');
      if (!id) {
        id = 'anon-' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('rgs_jugador_id', id);
      }
    }
    return { id: String(id), nombre };
  },

  _sanearLista: function(lista) {
    if (!Array.isArray(lista)) return [];
    return lista
      .filter(x => x && typeof x === 'object' && x.id != null && typeof x.ganancia === 'number' && isFinite(x.ganancia))
      .map(x => ({
        id: String(x.id),
        nombre: String(x.nombre || 'Jugador').slice(0, 32),
        ganancia: Math.max(0, x.ganancia)
      }))
      .sort((a, b) => b.ganancia - a.ganancia);
  },

  _leer: function(game) {
    try {
      const key = game.cfg.ranking.storageKey;
      const raw = localStorage.getItem(key);
      if (!raw) return [];
      const data = JSON.parse(raw);
      if (data.semana !== this._semanaActual()) return [];
      return this._sanearLista(data.lista);
    } catch (e) { return []; }
  },

  _guardar: function(game, lista) {
    try {
      const key = game.cfg.ranking.storageKey;
      localStorage.setItem(key, JSON.stringify({ semana: this._semanaActual(), lista: this._sanearLista(lista) }));
    } catch (e) {}
  },

  sumarGanancia: function(game, montoNeto) {
    if (!montoNeto || montoNeto <= 0) return;
    const jugador = this._jugadorActual();
    const lista = this._leer(game);
    let entry = lista.find(x => x.id === jugador.id);
    if (!entry) { entry = { id: jugador.id, nombre: jugador.nombre, ganancia: 0 }; lista.push(entry); }
    entry.nombre = jugador.nombre;
    entry.ganancia += montoNeto;
    lista.sort((a, b) => b.ganancia - a.ganancia);
    const top = lista.slice(0, game.cfg.ranking.topMax);
    this._guardar(game, top);
  },

  abrirModal: function(game) {
    this._renderizar(game);
    game.contenedor.querySelector('#modal-ranking').classList.add('visible');
    if (window.lucide) lucide.createIcons();
  },

  cerrarModal: function(game) {
    game.contenedor.querySelector('#modal-ranking').classList.remove('visible');
  },

  _renderizar: function(game) {
    const lista = this._leer(game);
    const jugador = this._jugadorActual();
    const top = lista.slice(0, game.cfg.ranking.topMax);
    const cont = game.contenedor.querySelector('#ranking-lista');
    if (!cont) return;

    if (top.length === 0) {
      cont.innerHTML = '<div style="text-align:center;padding:20px;color:#8a99ad;">Aún no hay ganancias esta semana</div>';
      return;
    }

    cont.innerHTML = top.map((r, i) => {
      const esYo = r.id === jugador.id;
      const medalla = i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : (i + 1)));
      return `
        <div class="rank-item ${esYo ? 'rank-yo' : ''}">
          <span class="rank-pos">${medalla}</span>
          <span class="rank-nombre">${r.nombre}</span>
          <span class="rank-ganancia">${r.ganancia.toFixed(0)} 🪙</span>
        </div>
      `;
    }).join('');
  }
};