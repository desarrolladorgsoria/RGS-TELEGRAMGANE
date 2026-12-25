/* =========================================================
   imgdb.js — Carga logo.txt y lobby.txt en IndexedDB
   Versión: 1.0 (paso 1)
   Ruta: Game/imgdb.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.ImgDB = {
  _db: null,
  _nombreDB: 'rgs_imgdb',
  _versionDB: 1,
  _store: 'imagenes',

  _abrir: function () {
    if (this._db) return Promise.resolve(this._db);
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB no disponible'));
      const req = indexedDB.open(this._nombreDB, this._versionDB);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this._store)) {
          db.createObjectStore(this._store, { keyPath: 'clave' });
        }
      };
      req.onsuccess = (e) => { this._db = e.target.result; resolve(this._db); };
      req.onerror = (e) => reject(e.target.error || new Error('Error abriendo IndexedDB'));
    });
  },

  _leer: function (clave) {
    return this._abrir().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(this._store, 'readonly');
      const req = tx.objectStore(this._store).get(clave);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error('Error leyendo ' + clave));
    }));
  },

  _escribir: function (clave, base64) {
    return this._abrir().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(this._store, 'readwrite');
      const req = tx.objectStore(this._store).put({ clave: clave, base64: base64 });
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error || new Error('Error escribiendo ' + clave));
    }));
  },

  _descargar: function (url) {
    return fetch(url, { cache: 'no-store' })
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status + ' al cargar ' + url);
        return r.text();
      })
      .then((txt) => txt.trim());
  },

  /* Carga una imagen: si ya está en IndexedDB la devuelve; si no, la descarga y la guarda */
  _cargar: function (clave, url) {
    return this._leer(clave).then((registro) => {
      if (registro && registro.base64) return registro.base64;
      return this._descargar(url).then((base64) => this._escribir(clave, base64).then(() => base64));
    });
  },

  /* API pública: cargarTodo(idJuego) → Promise<{ logo, lobby }> */
  cargarTodo: function (idJuego) {
    const claveLobby = (idJuego || 'juego') + '_lobby';
    return Promise.all([
      this._cargar('logo', './assets/img/logo.txt'),
      this._cargar(claveLobby, './assets/img/lobby.txt')
    ]).then((res) => ({ logo: res[0], lobby: res[1] }));
  },

  /* API pública: obtener(clave) → Promise<base64|null> */
  obtener: function (clave) {
    return this._leer(clave).then((r) => (r && r.base64) ? r.base64 : null).catch(() => null);
  }
};
