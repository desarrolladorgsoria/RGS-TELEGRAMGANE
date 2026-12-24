/* =========================================================
   banco_patrones.js — Banco de patrones (conjuntos de velas)
   Versión: 2.0 (nombres técnicos reales, ~90 patrones)
   Ruta: Game/banco_patrones.js
   Referencia velas de RGS.BancoVelas por su id.
   ========================================================= */

window.RGS = window.RGS || {};

window.RGS.BancoPatrones = {
  patrones: [

    /* =========================================
       1. PATRONES DE 1 VELA
       ========================================= */
    { id: 'martillo', nombre: 'Martillo (Hammer)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['martillo'],
      significado: 'Rechazo de mínimos tras caída. Posible giro alcista.', fuerza: 4 },

    { id: 'martillo_invertido', nombre: 'Martillo Invertido (Inverted Hammer)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['martillo_invertido'],
      significado: 'Intento de rebote; necesita confirmación.', fuerza: 3 },

    { id: 'estrella_fugaz', nombre: 'Estrella Fugaz (Shooting Star)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['estrella_fugaz'],
      significado: 'Rechazo de máximos tras subida. Posible giro bajista.', fuerza: 4 },

    { id: 'doji_lapida', nombre: 'Doji Lápida (Gravestone Doji)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['doji_lapida'],
      significado: 'Rechazo fuerte de máximos; presión vendedora.', fuerza: 3 },

    { id: 'doji_libelula', nombre: 'Doji Libélula (Dragonfly Doji)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['doji_libelula'],
      significado: 'Rechazo fuerte de mínimos; presión compradora.', fuerza: 3 },

    { id: 'doji_piernas_largas', nombre: 'Doji de Piernas Largas (Long-Legged Doji)', direccion: 'indecision', tipo: 'indecision',
      contexto: ['lateral', 'alcista_debil', 'bajista_debil'], velas: ['doji'],
      significado: 'Indecisión extrema; alta volatilidad sin dirección.', fuerza: 2 },

    { id: 'doji', nombre: 'Doji', direccion: 'indecision', tipo: 'indecision',
      contexto: ['lateral', 'alcista_debil', 'bajista_debil'], velas: ['doji'],
      significado: 'Indecisión; posible pausa o giro.', fuerza: 2 },

    { id: 'peonza', nombre: 'Peonza (Spinning Top)', direccion: 'indecision', tipo: 'indecision',
      contexto: ['lateral', 'alcista_debil', 'bajista_debil'], velas: ['peonza'],
      significado: 'Duda del mercado; pausa probable.', fuerza: 2 },

    { id: 'marubozu_alcista', nombre: 'Marubozu Alcista', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte', 'ruptura'], velas: ['marubozu_alcista'],
      significado: 'Fuerza compradora total; continuación alcista.', fuerza: 5 },

    { id: 'marubozu_bajista', nombre: 'Marubozu Bajista', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte', 'ruptura'], velas: ['marubozu_bajista'],
      significado: 'Fuerza vendedora total; continuación bajista.', fuerza: 5 },

    { id: 'vela_volatil', nombre: 'Vela de Alta Volatilidad', direccion: 'indecision', tipo: 'indecision',
      contexto: ['lateral', 'agotamiento'], velas: ['vela_volatil'],
      significado: 'Incertidumbre y alta volatilidad.', fuerza: 2 },

    { id: 'alcista_impulso', nombre: 'Vela de Impulso Alcista', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte', 'alcista_debil', 'ruptura'], velas: ['alcista_impulso'],
      significado: 'Aceleración de la tendencia alcista.', fuerza: 4 },

    { id: 'bajista_impulso', nombre: 'Vela de Impulso Bajista', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'ruptura'], velas: ['bajista_impulso'],
      significado: 'Aceleración de la tendencia bajista.', fuerza: 4 },

    { id: 'alcista_agotamiento', nombre: 'Vela de Agotamiento Alcista', direccion: 'bajista', tipo: 'agotamiento',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_agotamiento'],
      significado: 'Compradores sin fuerza; posible reversión bajista.', fuerza: 3 },

    { id: 'bajista_agotamiento', nombre: 'Vela de Agotamiento Bajista', direccion: 'alcista', tipo: 'agotamiento',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_agotamiento'],
      significado: 'Vendedores sin fuerza; posible reversión alcista.', fuerza: 3 },

    /* =========================================
       2. PATRONES DE 2 VELAS
       ========================================= */
    { id: 'envolvente_alcista', nombre: 'Envolvente Alcista (Bullish Engulfing)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['bajista_impulso', 'alcista_impulso'],
      significado: 'La vela alcista engulle a la bajista; giro alcista.', fuerza: 4 },

    { id: 'envolvente_bajista', nombre: 'Envolvente Bajista (Bearish Engulfing)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'bajista_impulso'],
      significado: 'La vela bajista engulle a la alcista; giro bajista.', fuerza: 4 },

    { id: 'cruz_alcista', nombre: 'Cruz Alcista (Bullish Harami Cross)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['bajista_impulso', 'doji_libelula'],
      significado: 'Vela bajista seguida de doji libélula; posible giro alcista.', fuerza: 3 },

    { id: 'cruz_bajista', nombre: 'Cruz Bajista (Bearish Harami Cross)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'doji_lapida'],
      significado: 'Vela alcista seguida de doji lápida; posible giro bajista.', fuerza: 3 },

    { id: 'harami_alcista', nombre: 'Harami Alcista', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'bajista_debil'], velas: ['bajista_impulso', 'doji'],
      significado: 'Cuerpo pequeño dentro del anterior; agotamiento bajista.', fuerza: 3 },

    { id: 'harami_bajista', nombre: 'Harami Bajista', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'alcista_debil'], velas: ['alcista_impulso', 'doji'],
      significado: 'Cuerpo pequeño dentro del anterior; agotamiento alcista.', fuerza: 3 },

    { id: 'tunel_alcista', nombre: 'Túnel Alcista (Bullish Kicker)', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte', 'ruptura'], velas: ['alcista_impulso', 'alcista_confirmacion'],
      significado: 'Dos alcistas consecutivas; continuación alcista.', fuerza: 4 },

    { id: 'tunel_bajista', nombre: 'Túnel Bajista (Bearish Kicker)', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte', 'ruptura'], velas: ['bajista_impulso', 'bajista_confirmacion'],
      significado: 'Dos bajistas consecutivas; continuación bajista.', fuerza: 4 },

    { id: 'pausa_alcista', nombre: 'Pausa Alcista (Bullish Spinning Top)', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte', 'alcista_debil'], velas: ['alcista_impulso', 'peonza'],
      significado: 'Pausa tras impulso alcista; posible continuación.', fuerza: 2 },

    { id: 'pausa_bajista', nombre: 'Pausa Bajista (Bearish Spinning Top)', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte', 'bajista_debil'], velas: ['bajista_impulso', 'peonza'],
      significado: 'Pausa tras impulso bajista; posible continuación.', fuerza: 2 },

    { id: 'rechazo_maximos', nombre: 'Rechazo de Máximos', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'estrella_fugaz'],
      significado: 'Impulso alcista rechazado; giro bajista probable.', fuerza: 4 },

    { id: 'rechazo_minimos', nombre: 'Rechazo de Mínimos', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'martillo'],
      significado: 'Impulso bajista rechazado; giro alcista probable.', fuerza: 4 },

    { id: 'confirmacion_alcista', nombre: 'Confirmación Alcista', direccion: 'alcista', tipo: 'confirmacion',
      contexto: ['alcista_debil', 'lateral'], velas: ['alcista_retroceso', 'alcista_confirmacion'],
      significado: 'Confirmación de reanudación alcista.', fuerza: 3 },

    { id: 'confirmacion_bajista', nombre: 'Confirmación Bajista', direccion: 'bajista', tipo: 'confirmacion',
      contexto: ['bajista_debil', 'lateral'], velas: ['bajista_retroceso', 'bajista_confirmacion'],
      significado: 'Confirmación de reanudación bajista.', fuerza: 3 },

    { id: 'falso_breakout_alcista', nombre: 'Falso Breakout Alcista', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'lateral', 'resistencia'], velas: ['alcista_impulso', 'doji_lapida'],
      significado: 'Ruptura alcista fallida; vuelta a la baja.', fuerza: 3 },

    { id: 'falso_breakout_bajista', nombre: 'Falso Breakout Bajista', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'lateral', 'soporte'], velas: ['bajista_impulso', 'doji_libelula'],
      significado: 'Ruptura bajista fallida; vuelta al alza.', fuerza: 3 },

    { id: 'dos_cuervos', nombre: 'Dos Cuervos (Two Crows)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'bajista_impulso'],
      significado: 'Dos velas bajistas tras subida; posible giro.', fuerza: 3 },

    { id: 'dos_guardias', nombre: 'Dos Guardias (Two Crows invertido)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'alcista_impulso'],
      significado: 'Dos velas alcistas tras caída; posible giro.', fuerza: 3 },

    { id: 'linea_perforante', nombre: 'Línea Perforante (Piercing Line)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'alcista_impulso'],
      significado: 'La alcista cierra por encima del 50% de la bajista; giro alcista.', fuerza: 4 },

    { id: 'nube_oscura', nombre: 'Nube Oscura (Dark Cloud Cover)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'bajista_impulso'],
      significado: 'La bajista cierra por debajo del 50% de la alcista; giro bajista.', fuerza: 4 },

    { id: 'presion_alcista', nombre: 'Presión Alcista', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte', 'alcista_debil'], velas: ['alcista_confirmacion', 'alcista_impulso'],
      significado: 'Continuación tras vela de confirmación.', fuerza: 3 },

    { id: 'presion_bajista', nombre: 'Presión Bajista', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte', 'bajista_debil'], velas: ['bajista_confirmacion', 'bajista_impulso'],
      significado: 'Continuación tras vela de confirmación.', fuerza: 3 },

    { id: 'enganche_alcista', nombre: 'Enganche Alcista', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_debil', 'lateral', 'soporte'], velas: ['bajista_retroceso', 'alcista_impulso'],
      significado: 'Falso retroceso que gira al alza.', fuerza: 3 },

    { id: 'enganche_bajista', nombre: 'Enganche Bajista', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_debil', 'lateral', 'resistencia'], velas: ['alcista_retroceso', 'bajista_impulso'],
      significado: 'Falso retroceso que gira a la baja.', fuerza: 3 },

    /* =========================================
       3. PATRONES DE 3 VELAS
       ========================================= */
    { id: 'estrella_manana', nombre: 'Estrella de la Mañana (Morning Star)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'soporte'], velas: ['bajista_impulso', 'doji', 'alcista_impulso'],
      significado: 'Giro alcista clásico de tres velas.', fuerza: 5 },

    { id: 'estrella_tarde', nombre: 'Estrella de la Tarde (Evening Star)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'doji', 'bajista_impulso'],
      significado: 'Giro bajista clásico de tres velas.', fuerza: 5 },

    { id: 'soldados_alcistas', nombre: 'Tres Soldados Alcistas (Three White Soldiers)', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte', 'alcista_debil', 'ruptura'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_confirmacion'],
      significado: 'Tres alcistas seguidas; continuación fuerte.', fuerza: 5 },

    { id: 'cuervos_bajistas', nombre: 'Tres Cuervos Bajistas (Three Black Crows)', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte', 'bajista_debil', 'ruptura'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_confirmacion'],
      significado: 'Tres bajistas seguidas; continuación fuerte.', fuerza: 5 },

    { id: 'abandonado_alcista', nombre: 'Bebé Abandonado Alcista (Bullish Abandoned Baby)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'doji', 'alcista_impulso'],
      significado: 'Reversión alcista fuerte con gap.', fuerza: 5 },

    { id: 'abandonado_bajista', nombre: 'Bebé Abandonado Bajista (Bearish Abandoned Baby)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'doji', 'bajista_impulso'],
      significado: 'Reversión bajista fuerte con gap.', fuerza: 5 },

    { id: 'triple_confirmacion_alcista', nombre: 'Triple Confirmación Alcista', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_impulso'],
      significado: 'Continuación alcista robusta.', fuerza: 4 },

    { id: 'triple_confirmacion_bajista', nombre: 'Triple Confirmación Bajista', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_impulso'],
      significado: 'Continuación bajista robusta.', fuerza: 4 },

    { id: 'reversion_tres_alcista', nombre: 'Reversión Alcista en Tres', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'doji_libelula', 'alcista_impulso'],
      significado: 'Reversión alcista con doji libélula.', fuerza: 4 },

    { id: 'reversion_tres_bajista', nombre: 'Reversión Bajista en Tres', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'doji_lapida', 'bajista_impulso'],
      significado: 'Reversión bajista con doji lápida.', fuerza: 4 },

    { id: 'indecision_tres_velas', nombre: 'Indecisión en Tres', direccion: 'indecision', tipo: 'indecision',
      contexto: ['lateral', 'alcista_debil', 'bajista_debil'], velas: ['peonza', 'doji', 'peonza'],
      significado: 'Mercado lateral; sin dirección clara.', fuerza: 2 },

    { id: 'agotamiento_tres_velas', nombre: 'Agotamiento en Tres', direccion: 'indecision', tipo: 'agotamiento',
      contexto: ['alcista_fuerte', 'bajista_fuerte'], velas: ['alcista_impulso', 'doji_lapida', 'peonza'],
      significado: 'Posible fin de tendencia; indecisión.', fuerza: 3 },

    { id: 'tres_afuera_alcista', nombre: 'Tres Afuera Alcista (Three Outside Up)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_debil', 'soporte'], velas: ['bajista_impulso', 'alcista_impulso', 'alcista_confirmacion'],
      significado: 'Envolvente alcista confirmada.', fuerza: 4 },

    { id: 'tres_afuera_bajista', nombre: 'Tres Afuera Bajista (Three Outside Down)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'bajista_impulso', 'bajista_confirmacion'],
      significado: 'Envolvente bajista confirmada.', fuerza: 4 },

    { id: 'tres_adentro_alcista', nombre: 'Tres Adentro Alcista (Three Inside Up)', direccion: 'alcista', tipo: 'confirmacion',
      contexto: ['bajista_debil', 'soporte'], velas: ['bajista_impulso', 'doji', 'alcista_confirmacion'],
      significado: 'Harami alcista confirmado.', fuerza: 3 },

    { id: 'tres_adentro_bajista', nombre: 'Tres Adentro Bajista (Three Inside Down)', direccion: 'bajista', tipo: 'confirmacion',
      contexto: ['alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'doji', 'bajista_confirmacion'],
      significado: 'Harami bajista confirmado.', fuerza: 3 },

    { id: 'emparedado_alcista', nombre: 'Emparedado Alcista (Bullish Deliberation)', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'alcista_impulso', 'peonza'],
      significado: 'Dos impulsos alcistas y pausa; posible continuación.', fuerza: 3 },

    { id: 'emparedado_bajista', nombre: 'Emparedado Bajista (Bearish Deliberation)', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'bajista_impulso', 'peonza'],
      significado: 'Dos impulsos bajistas y pausa; posible continuación.', fuerza: 3 },

    { id: 'reversion_tres_lateral_alcista', nombre: 'Reversión Lateral Alcista', direccion: 'alcista', tipo: 'reversion',
      contexto: ['lateral', 'soporte'], velas: ['peonza', 'doji_libelula', 'alcista_impulso'],
      significado: 'Giro alcista en zona lateral.', fuerza: 3 },

    { id: 'reversion_tres_lateral_bajista', nombre: 'Reversión Lateral Bajista', direccion: 'bajista', tipo: 'reversion',
      contexto: ['lateral', 'resistencia'], velas: ['peonza', 'doji_lapida', 'bajista_impulso'],
      significado: 'Giro bajista en zona lateral.', fuerza: 3 },

    { id: 'avance_en_tres', nombre: 'Avance en Tres', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_debil', 'lateral'], velas: ['alcista_confirmacion', 'alcista_confirmacion', 'alcista_impulso'],
      significado: 'Avance escalonado alcista.', fuerza: 3 },

    { id: 'caida_en_tres', nombre: 'Caída en Tres', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_debil', 'lateral'], velas: ['bajista_confirmacion', 'bajista_confirmacion', 'bajista_impulso'],
      significado: 'Caída escalonada bajista.', fuerza: 3 },

    { id: 'rechazo_doble_alcista', nombre: 'Doble Rechazo Alcista en Tres', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['martillo', 'doji_libelula', 'alcista_impulso'],
      significado: 'Doble rechazo de mínimos; giro alcista.', fuerza: 4 },

    { id: 'rechazo_doble_bajista', nombre: 'Doble Rechazo Bajista en Tres', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['estrella_fugaz', 'doji_lapida', 'bajista_impulso'],
      significado: 'Doble rechazo de máximos; giro bajista.', fuerza: 4 },

    /* =========================================
       4. PATRONES DE 4 VELAS
       ========================================= */
    { id: 'cuatro_alcistas', nombre: 'Cuatro Alcistas Seguidas', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_confirmacion', 'alcista_confirmacion'],
      significado: 'Continuación alcista muy fuerte.', fuerza: 5 },

    { id: 'cuatro_bajistas', nombre: 'Cuatro Bajistas Seguidas', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_confirmacion', 'bajista_confirmacion'],
      significado: 'Continuación bajista muy fuerte.', fuerza: 5 },

    { id: 'reversion_cuatro_alcista', nombre: 'Reversión Alcista en Cuatro', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'bajista_impulso', 'doji_libelula', 'alcista_impulso'],
      significado: 'Giro alcista tras dos bajistas.', fuerza: 4 },

    { id: 'reversion_cuatro_bajista', nombre: 'Reversión Bajista en Cuatro', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'alcista_impulso', 'doji_lapida', 'bajista_impulso'],
      significado: 'Giro bajista tras dos alcistas.', fuerza: 4 },

    { id: 'pausa_cuatro_alcista', nombre: 'Pausa y Continuación Alcista', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'peonza', 'peonza', 'alcista_impulso'],
      significado: 'Pausa tras impulso y continuación alcista.', fuerza: 3 },

    { id: 'pausa_cuatro_bajista', nombre: 'Pausa y Continuación Bajista', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'peonza', 'peonza', 'bajista_impulso'],
      significado: 'Pausa tras impulso y continuación bajista.', fuerza: 3 },

    { id: 'cuna_alcista', nombre: 'Cuna Alcista (Bullish Cradle)', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_debil', 'soporte'], velas: ['bajista_impulso', 'martillo', 'doji_libelula', 'alcista_impulso'],
      significado: 'Formación de suelo con rechazo y giro.', fuerza: 4 },

    { id: 'cuna_bajista', nombre: 'Cuna Bajista (Bearish Cradle)', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'estrella_fugaz', 'doji_lapida', 'bajista_impulso'],
      significado: 'Formación de techo con rechazo y giro.', fuerza: 4 },

    { id: 'doble_suelo_simplificado', nombre: 'Doble Suelo Simplificado', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'martillo', 'bajista_impulso', 'alcista_impulso'],
      significado: 'Doble rechazo del mismo soporte; giro alcista.', fuerza: 5 },

    { id: 'doble_techo_simplificado', nombre: 'Doble Techo Simplificado', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'estrella_fugaz', 'alcista_impulso', 'bajista_impulso'],
      significado: 'Doble rechazo del mismo techo; giro bajista.', fuerza: 5 },

    { id: 'bandera_alcista_simplificada', nombre: 'Bandera Alcista Simplificada', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'peonza', 'doji', 'alcista_impulso'],
      significado: 'Consolidación tras impulso; continuación alcista.', fuerza: 4 },

    { id: 'bandera_bajista_simplificada', nombre: 'Bandera Bajista Simplificada', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'peonza', 'doji', 'bajista_impulso'],
      significado: 'Consolidación tras impulso; continuación bajista.', fuerza: 4 },

    { id: 'cuña_ascendente_simplificada', nombre: 'Cuña Ascendente Simplificada', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_debil', 'resistencia'], velas: ['alcista_impulso', 'alcista_confirmacion', 'peonza', 'bajista_impulso'],
      significado: 'Compresión alcista que se agota; giro bajista.', fuerza: 4 },

    { id: 'cuña_descendente_simplificada', nombre: 'Cuña Descendente Simplificada', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_debil', 'soporte'], velas: ['bajista_impulso', 'bajista_confirmacion', 'peonza', 'alcista_impulso'],
      significado: 'Compresión bajista que se agota; giro alcista.', fuerza: 4 },

    /* =========================================
       5. PATRONES DE 5 VELAS
       ========================================= */
    { id: 'cinco_alcistas', nombre: 'Cinco Alcistas Seguidas', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_confirmacion', 'alcista_confirmacion', 'alcista_confirmacion'],
      significado: 'Tendencia alcista muy fuerte.', fuerza: 5 },

    { id: 'cinco_bajistas', nombre: 'Cinco Bajistas Seguidas', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_confirmacion', 'bajista_confirmacion', 'bajista_confirmacion'],
      significado: 'Tendencia bajista muy fuerte.', fuerza: 5 },

    { id: 'reversion_cinco_alcista', nombre: 'Reversión Alcista en Cinco', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'bajista_impulso', 'doji_libelula', 'alcista_impulso', 'alcista_confirmacion'],
      significado: 'Giro alcista con confirmación.', fuerza: 5 },

    { id: 'reversion_cinco_bajista', nombre: 'Reversión Bajista en Cinco', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'alcista_impulso', 'doji_lapida', 'bajista_impulso', 'bajista_confirmacion'],
      significado: 'Giro bajista con confirmación.', fuerza: 5 },

    { id: 'lateral_cinco', nombre: 'Lateral en Cinco', direccion: 'indecision', tipo: 'indecision',
      contexto: ['lateral'], velas: ['peonza', 'doji', 'peonza', 'doji', 'peonza'],
      significado: 'Mercado lateral persistente.', fuerza: 2 },

    { id: 'hch_alcista_simplificado', nombre: 'Hombro-Cabeza-Hombro (Invertido) Simplificado', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'martillo', 'doji_libelula', 'martillo', 'alcista_impulso'],
      significado: 'Hombro izquierdo, cabeza y hombro derecho; giro alcista.', fuerza: 5 },

    { id: 'hch_bajista_simplificado', nombre: 'Hombro-Cabeza-Hombro (Normal) Simplificado', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'estrella_fugaz', 'doji_lapida', 'estrella_fugaz', 'bajista_impulso'],
      significado: 'Hombro izquierdo, cabeza y hombro derecho; giro bajista.', fuerza: 5 },

    { id: 'triple_suelo_simplificado', nombre: 'Triple Suelo Simplificado', direccion: 'alcista', tipo: 'reversion',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'martillo', 'bajista_impulso', 'martillo', 'alcista_impulso'],
      significado: 'Tres rechazos del mismo soporte; giro alcista.', fuerza: 5 },

    { id: 'triple_techo_simplificado', nombre: 'Triple Techo Simplificado', direccion: 'bajista', tipo: 'reversion',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'estrella_fugaz', 'alcista_impulso', 'estrella_fugaz', 'bajista_impulso'],
      significado: 'Tres rechazos del mismo techo; giro bajista.', fuerza: 5 },

    { id: 'taza_con_asa_alcista', nombre: 'Taza con Asa Alcista (Cup and Handle)', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_debil', 'lateral'], velas: ['peonza', 'bajista_retroceso', 'martillo', 'alcista_impulso', 'alcista_confirmacion'],
      significado: 'Consolidación en taza y ruptura con asa; continuación alcista.', fuerza: 5 },

    { id: 'taza_con_asa_bajista', nombre: 'Taza con Asa Bajista (Inverted Cup and Handle)', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_debil', 'lateral'], velas: ['peonza', 'alcista_retroceso', 'estrella_fugaz', 'bajista_impulso', 'bajista_confirmacion'],
      significado: 'Consolidación invertida y ruptura; continuación bajista.', fuerza: 5 },

    { id: 'bandera_alcista_cinco', nombre: 'Bandera Alcista (5 velas)', direccion: 'alcista', tipo: 'continuacion',
      contexto: ['alcista_fuerte'], velas: ['alcista_impulso', 'bajista_retroceso', 'bajista_retroceso', 'alcista_impulso', 'alcista_confirmacion'],
      significado: 'Bandera alcista con mástil y consolidación.', fuerza: 4 },

    { id: 'bandera_bajista_cinco', nombre: 'Bandera Bajista (5 velas)', direccion: 'bajista', tipo: 'continuacion',
      contexto: ['bajista_fuerte'], velas: ['bajista_impulso', 'alcista_retroceso', 'alcista_retroceso', 'bajista_impulso', 'bajista_confirmacion'],
      significado: 'Bandera bajista con mástil y consolidación.', fuerza: 4 },

    { id: 'agotamiento_cinco_alcista', nombre: 'Agotamiento Alcista en Cinco', direccion: 'bajista', tipo: 'agotamiento',
      contexto: ['alcista_fuerte', 'resistencia'], velas: ['alcista_impulso', 'alcista_confirmacion', 'alcista_confirmacion', 'doji_lapida', 'peonza'],
      significado: 'Tendencia alcista perdiendo fuerza; posible giro.', fuerza: 4 },

    { id: 'agotamiento_cinco_bajista', nombre: 'Agotamiento Bajista en Cinco', direccion: 'alcista', tipo: 'agotamiento',
      contexto: ['bajista_fuerte', 'soporte'], velas: ['bajista_impulso', 'bajista_confirmacion', 'bajista_confirmacion', 'doji_libelula', 'peonza'],
      significado: 'Tendencia bajista perdiendo fuerza; posible giro.', fuerza: 4 }

  ],

  /* =========================================
     CONSULTAS
     ========================================= */
  get: function(id) {
    return this.patrones.find(p => p.id === id) || null;
  },

  porDireccion: function(dir) {
    return this.patrones.filter(p => p.direccion === dir);
  },

  porTipo: function(tipo) {
    return this.patrones.filter(p => p.tipo === tipo);
  },

  porContexto: function(ctx) {
    return this.patrones.filter(p => p.contexto.includes(ctx));
  },

  porLongitud: function(n) {
    return this.patrones.filter(p => p.velas.length === n);
  },

  aleatorio: function() {
    return this.patrones[Math.floor(Math.random() * this.patrones.length)];
  },

  queEmpiezanCon: function(velaId) {
    return this.patrones.filter(p => p.velas[0] === velaId);
  },

  compatiblesConSecuencia: function(ids) {
    return this.patrones.filter(p => {
      if (p.velas.length > ids.length) return false;
      const ultimas = ids.slice(ids.length - p.velas.length);
      return p.velas.every((v, i) => v === ultimas[i]);
    });
  }
};