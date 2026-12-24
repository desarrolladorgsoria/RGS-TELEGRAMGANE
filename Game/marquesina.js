window.RGS = window.RGS || {};

window.RGS.Marquesina = {
 render: function(contenedor, texto, clase) {
  if (!contenedor) return;
  contenedor.className = 'visible ' + (clase || 'banner-evento');
  contenedor.innerHTML = `
      <div class="marquesina">
        <div class="marquesina__track">
          <span class="marquesina__texto">${texto} ✦</span>
          <span class="marquesina__texto">${texto} ✦</span>
        </div>
      </div>
    `;
 },
 
 limpiar: function(contenedor) {
  if (!contenedor) return;
  contenedor.className = '';
  contenedor.innerHTML = '';
 },
 
 actualizarTop10: function(game) {
  const cont = game.contenedor.querySelector('#evento-banner');
  if (!cont) return;
  
  const lista = window.RGS.Ranking ? window.RGS.Ranking._leer(game) : [];
  const top = lista.slice(0, 10);
  
  let texto = '🏆 TOP 10 SEMANAL: ';
  if (top.length === 0) {
   texto = '🏆 TOP 10 SEMANAL: ¡Sé el primero en el ranking!';
  } else {
   texto += top.map((r, i) => `${i + 1}º ${r.nombre} ${r.ganancia.toFixed(0)} 🪙`).join(' · ');
  }
  
  this.render(cont, texto, 'banner-evento');
 }
};