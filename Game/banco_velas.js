/* =========================================================
   banco_velas.js — Banco de velas individuales
   Versión: 1.0
   Ruta: Game/banco_velas.js
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.BancoVelas = {
 velas: [
  /* ===== VELAS ALCISTAS ===== */
  {
   id: 'alcista_impulso',
   nombre: 'Vela Alcista de Impulso',
   direccion: 'alcista',
   tipo: 'impulso',
   contexto: ['alcista_fuerte', 'alcista_debil'],
   morfologia: { cuerpo: 'grande', mechaSup: 'corta', mechaInf: 'corta' },
   significado: 'Fuerza compradora dominante. La tendencia alcista se acelera.',
   fuerza: 4
  },
  {
   id: 'alcista_retroceso',
   nombre: 'Vela Alcista de Retroceso',
   direccion: 'alcista',
   tipo: 'retroceso',
   contexto: ['bajista_fuerte', 'bajista_debil', 'lateral'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'larga', mechaInf: 'corta' },
   significado: 'Rebote débil dentro de una tendencia bajista o lateral.',
   fuerza: 2
  },
  {
   id: 'alcista_agotamiento',
   nombre: 'Vela Alcista de Agotamiento',
   direccion: 'alcista',
   tipo: 'agotamiento',
   contexto: ['alcista_fuerte', 'alcista_debil'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'muy_larga', mechaInf: 'corta' },
   significado: 'Los compradores pierden fuerza. Posible reversión bajista.',
   fuerza: 3
  },
  {
   id: 'alcista_confirmacion',
   nombre: 'Vela Alcista de Confirmación',
   direccion: 'alcista',
   tipo: 'confirmacion',
   contexto: ['alcista_fuerte', 'alcista_debil', 'lateral'],
   morfologia: { cuerpo: 'mediano', mechaSup: 'corta', mechaInf: 'corta' },
   significado: 'Confirma la dirección alcista tras un patrón previo.',
   fuerza: 3
  },
  
  /* ===== VELAS BAJISTAS ===== */
  {
   id: 'bajista_impulso',
   nombre: 'Vela Bajista de Impulso',
   direccion: 'bajista',
   tipo: 'impulso',
   contexto: ['bajista_fuerte', 'bajista_debil'],
   morfologia: { cuerpo: 'grande', mechaSup: 'corta', mechaInf: 'corta' },
   significado: 'Fuerza vendedora dominante. La tendencia bajista se acelera.',
   fuerza: 4
  },
  {
   id: 'bajista_retroceso',
   nombre: 'Vela Bajista de Retroceso',
   direccion: 'bajista',
   tipo: 'retroceso',
   contexto: ['alcista_fuerte', 'alcista_debil', 'lateral'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'corta', mechaInf: 'larga' },
   significado: 'Corrección débil dentro de una tendencia alcista o lateral.',
   fuerza: 2
  },
  {
   id: 'bajista_agotamiento',
   nombre: 'Vela Bajista de Agotamiento',
   direccion: 'bajista',
   tipo: 'agotamiento',
   contexto: ['bajista_fuerte', 'bajista_debil'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'corta', mechaInf: 'muy_larga' },
   significado: 'Los vendedores pierden fuerza. Posible reversión alcista.',
   fuerza: 3
  },
  {
   id: 'bajista_confirmacion',
   nombre: 'Vela Bajista de Confirmación',
   direccion: 'bajista',
   tipo: 'confirmacion',
   contexto: ['bajista_fuerte', 'bajista_debil', 'lateral'],
   morfologia: { cuerpo: 'mediano', mechaSup: 'corta', mechaInf: 'corta' },
   significado: 'Confirma la dirección bajista tras un patrón previo.',
   fuerza: 3
  },
  
  /* ===== VELAS DE INDECISIÓN ===== */
  {
   id: 'doji',
   nombre: 'Doji',
   direccion: 'indecision',
   tipo: 'indecision',
   contexto: ['lateral', 'alcista_debil', 'bajista_debil'],
   morfologia: { cuerpo: 'nulo', mechaSup: 'variable', mechaInf: 'variable' },
   significado: 'Apertura y cierre casi iguales. El mercado está indeciso.',
   fuerza: 2
  },
  {
   id: 'doji_lapida',
   nombre: 'Doji Lápida',
   direccion: 'indecision',
   tipo: 'indecision',
   contexto: ['alcista_fuerte', 'alcista_debil'],
   morfologia: { cuerpo: 'nulo', mechaSup: 'muy_larga', mechaInf: 'nula' },
   significado: 'Los compradores intentaron subir, pero los vendedores lo rechazaron. Posible reversión bajista.',
   fuerza: 3
  },
  {
   id: 'doji_libelula',
   nombre: 'Doji Libélula',
   direccion: 'indecision',
   tipo: 'indecision',
   contexto: ['bajista_fuerte', 'bajista_debil'],
   morfologia: { cuerpo: 'nulo', mechaSup: 'nula', mechaInf: 'muy_larga' },
   significado: 'Los vendedores intentaron bajar, pero los compradores lo rechazaron. Posible reversión alcista.',
   fuerza: 3
  },
  {
   id: 'peonza',
   nombre: 'Peonza (Spinning Top)',
   direccion: 'indecision',
   tipo: 'indecision',
   contexto: ['lateral', 'alcista_debil', 'bajista_debil'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'mediana', mechaInf: 'mediana' },
   significado: 'Cuerpo pequeño con mechas simétricas. Indecisión o pausa en la tendencia.',
   fuerza: 2
  },
  
  /* ===== VELAS DE REVERSIÓN ===== */
  {
   id: 'martillo',
   nombre: 'Martillo (Hammer)',
   direccion: 'alcista',
   tipo: 'agotamiento',
   contexto: ['bajista_fuerte', 'bajista_debil'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'corta', mechaInf: 'muy_larga' },
   significado: 'Los vendedores empujaron abajo, pero los compradores recuperaron. Posible reversión alcista.',
   fuerza: 4
  },
  {
   id: 'martillo_invertido',
   nombre: 'Martillo Invertido',
   direccion: 'alcista',
   tipo: 'agotamiento',
   contexto: ['bajista_fuerte', 'bajista_debil'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'muy_larga', mechaInf: 'corta' },
   significado: 'Los compradores intentaron subir, pero los vendedores rechazaron. Posible reversión alcista (necesita confirmación).',
   fuerza: 3
  },
  {
   id: 'estrella_fugaz',
   nombre: 'Estrella Fugaz (Shooting Star)',
   direccion: 'bajista',
   tipo: 'agotamiento',
   contexto: ['alcista_fuerte', 'alcista_debil'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'muy_larga', mechaInf: 'corta' },
   significado: 'Los compradores empujaron arriba, pero los vendedores rechazaron. Posible reversión bajista.',
   fuerza: 4
  },
  {
   id: 'estrella_verde',
   nombre: 'Estrella Verde (Inverted Hammer)',
   direccion: 'alcista',
   tipo: 'agotamiento',
   contexto: ['bajista_fuerte', 'bajista_debil'],
   morfologia: { cuerpo: 'pequeño', mechaSup: 'larga', mechaInf: 'corta' },
   significado: 'Similar al martillo invertido. Posible reversión alcista.',
   fuerza: 3
  },
  
  /* ===== VELAS DE FUERZA ===== */
  {
   id: 'marubozu_alcista',
   nombre: 'Marubozu Alcista',
   direccion: 'alcista',
   tipo: 'impulso',
   contexto: ['alcista_fuerte'],
   morfologia: { cuerpo: 'muy_grande', mechaSup: 'nula', mechaInf: 'nula' },
   significado: 'Fuerza compradora total, sin mechas. La tendencia alcista es fuerte.',
   fuerza: 5
  },
  {
   id: 'marubozu_bajista',
   nombre: 'Marubozu Bajista',
   direccion: 'bajista',
   tipo: 'impulso',
   contexto: ['bajista_fuerte'],
   morfologia: { cuerpo: 'muy_grande', mechaSup: 'nula', mechaInf: 'nula' },
   significado: 'Fuerza vendedora total, sin mechas. La tendencia bajista es fuerte.',
   fuerza: 5
  },
  {
   id: 'vela_volatil',
   nombre: 'Vela de Alta Volatilidad',
   direccion: 'indecision',
   tipo: 'indecision',
   contexto: ['lateral', 'agotamiento'],
   morfologia: { cuerpo: 'mediano', mechaSup: 'muy_larga', mechaInf: 'muy_larga' },
   significado: 'Mechas muy largas, cuerpo mediano. Incertidumbre y alta volatilidad.',
   fuerza: 2
  }
 ],
 
 /* ===== CONSULTAS ===== */
 get: function(id) {
  return this.velas.find(v => v.id === id) || null;
 },
 
 porContexto: function(contexto) {
  return this.velas.filter(v => v.contexto.includes(contexto));
 },
 
 porDireccion: function(direccion) {
  return this.velas.filter(v => v.direccion === direccion);
 },
 
 porTipo: function(tipo) {
  return this.velas.filter(v => v.tipo === tipo);
 }
};