/* =========================================================
   imgdb.js — Caché de imágenes en IndexedDB (base64)
   Versión: 1.0
   Ruta: Game/imgdb.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.ImgDB = {
  _db: null,
  _nombreDB: 'rgs_imgdb',
  _versionDB: 1,
  _store: 'imagenes',
  _timeoutMs: 5000,

  /* Abre (o crea) la base de datos */
  _abrir: function () {
    if (this._db) return Promise.resolve(this._db);
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        return reject(new Error('IndexedDB no disponible'));
      }
      const req = indexedDB.open(this._nombreDB, this._versionDB);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this._store)) {
          db.createObjectStore(this._store, { keyPath: 'clave' });
        }
      };
      req.onsuccess = (e) => {
        this._db = e.target.result;
        resolve(this._db);
      };
      req.onerror = (e) => reject(e.target.error || new Error('Error abriendo IndexedDB'));
    });
  },

  /* Lee una clave. Devuelve { base64, version } o null */
  _leer: function (clave) {
    return this._abrir().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this._store, 'readonly');
        const store = tx.objectStore(this._store);
        const req = store.get(clave);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error || new Error('Error leyendo ' + clave));
      });
    });
  },

  /* Escribe una clave con { base64, version } */
  _escribir: function (clave, base64, version) {
    return this._abrir().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this._store, 'readwrite');
        const store = tx.objectStore(this._store);
        const req = store.put({ clave: clave, base64: base64, version: version || null });
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error || new Error('Error escribiendo ' + clave));
      });
    });
  },

  /* Descarga un .txt y devuelve su contenido (base64) */
  _descargar: function (url) {
    return fetch(url, { cache: 'no-store' })
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status + ' al cargar ' + url);
        return r.text();
      })
      .then((txt) => txt.trim());
  },

  /* API pública: obtener(clave) → Promise<base64|null> */
  obtener: function (clave) {
    return this._leer(clave)
      .then((registro) => (registro && registro.base64) ? registro.base64 : null)
      .catch(() => null);
  },

  /* API pública: sincronizar(clave, url, version)
     - Si existe en IndexedDB y la versión coincide → devuelve el base64 local.
     - Si no existe o la versión cambió → descarga el .txt, guarda y devuelve.
     - Si falla la descarga → intenta devolver lo que haya en IndexedDB (aunque sea viejo).
     - Timeout de seguridad: si tarda más de _timeoutMs, resuelve con lo que haya (o null). */
  sincronizar: function (clave, url, version) {
    const self = this;
    const trabajo = this._leer(clave)
      .then((registro) => {
        const versionLocal = registro ? registro.version : null;
        const base64Local = registro ? registro.base64 : null;
        const versionCoincide = (versionLocal === (version || null));
        if (base64Local && versionCoincide) {
          return base64Local; // cache hit
        }
        // cache miss o versión distinta → descargar
        return self._descargar(url)
          .then((base64) => self._escribir(clave, base64, version || null).then(() => base64))
          .catch(() => base64Local || null); // fallback: lo que haya
      })
      .catch(() => null);

    // Timeout de seguridad
    return new Promise((resolve) => {
      let resuelto = false;
      const timer = setTimeout(() => {
        if (resuelto) return;
        resuelto = true;
        // último intento: leer lo que haya en IndexedDB sin esperar más
        self._leer(clave)
          .then((r) => resolve(r && r.base64 ? r.base64 : null))
          .catch(() => resolve(null));
      }, self._timeoutMs);

      trabajo.then((resultado) => {
        if (resuelto) return;
        resuelto = true;
        clearTimeout(timer);
        resolve(resultado);
      }).catch(() => {
        if (resuelto) return;
        resuelto = true;
        clearTimeout(timer);
        resolve(null);
      });
    });
  },

  /* API pública: borrar(clave) */
  borrar: function (clave) {
    return this._abrir().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this._store, 'readwrite');
        const store = tx.objectStore(this._store);
        const req = store.delete(clave);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error || new Error('Error borrando ' + clave));
      });
    }).catch(() => false);
  },

  /* API pública: limpiar() — borra todo el store */
  limpiar: function () {
    return this._abrir().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this._store, 'readwrite');
        const store = tx.objectStore(this._store);
        const req = store.clear();
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error || new Error('Error limpiando'));
      });
    }).catch(() => false);
  },

  /* Utilidad: construir clave de lobby por juego */
  claveLobby: function (idJuego) {
    return (idJuego || 'juego') + '_lobby';
  },

  /* Utilidad: clave fija del logo */
  claveLogo: function () {
    return 'logo';
  }
};
