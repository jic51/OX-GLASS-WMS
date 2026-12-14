// DESHACER UNA MUDANZA PASADOS LOS VEINTE SEGUNDOS.
//
// Jose, 10/12: *"¿hay forma de crear alguna forma de deshacer después de los 20
// segundos? Así como lo hacemos con los import."*
//
// El motor ya estaba: `undoMoveBatch` acepta cualquier tanda desde la v17.7 y
// `test-deshacer-mudanza` lo mide. Lo que faltaba era **dónde verlas**. Veinte
// segundos es el tiempo de mirar el mapa y decidir; no es el tiempo de ir al
// almacén, ver que el estante no era ése, y volver.
//
// Esta prueba mide la lista: que agrupe por tanda, que diga la verdad sobre a
// dónde fue el material, y que el botón llame a lo que YA existe en vez de
// inventar una segunda forma de deshacer.
//
// Uso:  node tools/test-deshacer-pasados-los-20-segundos.js

const vm = require('vm');
const A  = require('./andamio.js');
const m  = A.marcador('deshacer pasados los 20 segundos');

const GS   = A.fuente('gs');
const HTML = A.fuente('html');

/* ── El agrupador de verdad, sacado del despachador ────────────────────────
 * Vive dentro de `manageMaterialLocked_`, en una rama `op === …`, así que no
 * se puede levantar como una función suelta. Se recorta la rama y se corre tal
 * cual: lo que se mide es ESE código, no una copia que se le parezca. */
function agrupador() {
  const ini = GS.indexOf("} else if (op === 'listMoveBatches') {");
  const fin = GS.indexOf("} else if (op === 'listTrash') {", ini);
  if (ini === -1 || fin === -1) throw new Error('no se encontró la rama listMoveBatches');
  // El cuerpo, sin el `} else if (…) {` de delante ni el de detrás.
  return GS.slice(GS.indexOf('{', ini) + 1, fin);
}

function correr(filas, anchoCols, AC) {
  const hoja = new A.Hoja('MASTER_ARCHIVE_V3', filas, anchoCols);
  const ctx = {
    console, Math, Number, String, Object, Array, JSON, Date,
    AC, AC_WIDTH: anchoCols,
    SHEETS: { ARCHIVE: 'MASTER_ARCHIVE_V3' },
    MAX_FILAS_MUDANZAS: 1500, MAX_MUDANZAS_LISTADAS: 25,
    ss: { getSheetByName: () => hoja },
    Utilities: { formatDate: (d) => d.toISOString().slice(0, 16).replace('T', ' ') },
    Session:   { getScriptTimeZone: () => 'UTC' },
    salida: null
  };
  vm.createContext(ctx);
  vm.runInContext('salida = (function(){' + agrupador() + '})();', ctx);
  return ctx.salida;
}

// Las columnas del producto, no una copia.
const ctxC = vm.createContext({});
vm.runInContext(A.constantes(GS, ['AC', 'AC_WIDTH']), ctxC);
const AC = vm.runInContext('AC', ctxC);
const W  = vm.runInContext('AC_WIDTH', ctxC);

function fila(o) {
  const r = new Array(W).fill('');
  r[AC.TIMESTAMP]  = o.cuando || new Date(Date.now() - 3600 * 1000);
  r[AC.MOVETYPE]   = 'TRANSFER';
  r[AC.CATEGORY]   = 'SCREEN';
  r[AC.NAME]       = o.name || 'M1';
  r[AC.QTY]        = o.qty || 1;
  r[AC.SRC_LOC]    = o.src || '';
  r[AC.DEST_LOC]   = o.dest || '';
  r[AC.USER_EMAIL] = o.quien || 'jose@ox-glass.com';
  r[AC.BATCH_ID]   = o.tanda || '';
  return r;
}
const cab = new Array(W).fill(''); cab[AC.TIMESTAMP] = 'Timestamp';

// ───────────────────────────────────────────────────────────────────────────
m.seccion('agrupa por tanda, no por fila');
{
  const res = correr([cab,
    fila({ tanda: 'B1', src: 'C3B', dest: 'A5C', name: 'M1', qty: 4 }),
    fila({ tanda: 'B1', src: 'C3B', dest: 'A5C', name: 'M2', qty: 6 }),
    fila({ tanda: 'B2', src: 'B2B', dest: 'A1A', name: 'M3', qty: 2 })
  ], W, AC);

  m.check('dos mudanzas, no tres movimientos',
    res && res.tandas && res.tandas.length === 2, res && res.tandas);
  m.check('la más nueva primero, que es la que se deshace',
    res.tandas[0].batchId === 'B2', res.tandas.map(t => t.batchId));

  const b1 = res.tandas.filter(t => t.batchId === 'B1')[0];
  m.check('cuenta los materiales de la tanda', b1 && b1.lineas === 2, b1);
  m.check('y suma sus unidades', b1 && b1.unidades === 10, b1);
  m.check('dice de dónde salió', b1 && b1.desde === 'C3B', b1);
  m.check('y a dónde fue', b1 && b1.hacia === 'A5C', b1);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('y no miente sobre a dónde fue el material');
{
  /* Una mudanza puede repartir un estante entre varios destinos. Decir «a A5C»
   * cuando fueron tres sitios es la clase de media verdad que hace que alguien
   * deshaga lo que no era. */
  const res = correr([cab,
    fila({ tanda: 'B9', src: 'C3B', dest: 'A5C' }),
    fila({ tanda: 'B9', src: 'C3B', dest: 'A1A' }),
    fila({ tanda: 'B9', src: 'C3B', dest: 'B2B' })
  ], W, AC);
  m.check('con varios destinos lo dice, en vez de elegir uno',
    res.tandas[0].hacia === '3 locations', res.tandas[0]);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('lo que no es una mudanza no sale');
{
  /* Una entrada, una salida y un ajuste no llevan tanda: `AC.BATCH_ID` se
   * escribe sólo en lo que se hace en bloque. Si alguna vez se escribiera en
   * todo, esta lista se convertiría en un segundo historial y el botón de
   * deshacer ofrecería quitar una entrada, que no es lo que promete. */
  const res = correr([cab,
    fila({ tanda: '',   src: '', dest: 'A5C' }),
    fila({ tanda: 'B3', src: 'C3B', dest: 'A5C' })
  ], W, AC);
  m.check('las filas sin tanda se ignoran',
    res.tandas.length === 1 && res.tandas[0].batchId === 'B3', res.tandas);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('la pantalla llama a lo que YA existe');
{
  const limpio = A.sinComentarios(HTML);
  const pinta  = A.fnSrc(limpio, '_paintMoves') || '';

  /* UNA SOLA FORMA DE DESHACER. `_vacDeshacer` pregunta y `_vacDeshacerAhora`
   * lo hace por lotes; las dos existen desde la v17.8. Una segunda forma sería
   * una segunda respuesta a la misma pregunta, que es el fallo que este
   * proyecto lleva un año persiguiendo. */
  m.check('el botón llama a `_vacDeshacer`, el mismo del aviso de 20 segundos',
    /_vacDeshacer\(/.test(pinta), pinta.slice(0, 200));
  m.check('...y no llama al motor por su cuenta, saltándose la pregunta',
    !/undoMoveBatch/.test(pinta));
  m.check('una lista vacía se dice con palabras, no con un hueco',
    /No moves between racks yet/.test(pinta));

  const carga = A.fnSrc(limpio, '_loadMoves') || '';
  m.check('la caja se carga por `_sysLoad`, como las otras de esa pestaña',
    /_sysLoad\(/.test(carga), carga);
  /* Y CALLADA CUANDO NADA CAMBIÓ: es la caja que Jose vio recalcularse sola
   * cada veinte segundos, en su hermana. Depende del almacén, así que se
   * guarda del sello. */
  m.check('...y con el sello, para no preguntar cada veinte segundos',
    /,\s*true\s*\)/.test(carga), carga);
  m.check('y se pide al abrir Ajustes → Sistema',
    /_loadMoves\(\)/.test(A.fnSrc(limpio, '_renderSystemTab') || ''));
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('MU-22 · el teclado deja de desplazar lo que se toca');
{
  /* Jose, 13/12, vídeo: *"al tocar la pantalla no se tocan los botones donde
   * están"*, y el 14/12: *"cuando el teclado está a la vista sí se comporta
   * bien"*. En Android el teclado encoge lo que se ve y deja quieto lo que mide
   * un `position:fixed`, así que el dibujo y las zonas sensibles dejan de
   * coincidir. `interactive-widget=resizes-content` hace que encoja lo que se
   * mide, no sólo lo que se ve.
   *
   * ESTO NO DEMUESTRA QUE EL PROBLEMA ESTÉ ARREGLADO — eso sólo lo dice el
   * teléfono de Jose, y está escrito así en MU-22. Lo que impide es que la
   * línea desaparezca en un barrido futuro sin que nadie se entere. */
  const meta = (HTML.match(/<meta[^>]*name="viewport"[^>]*>/) || [''])[0];
  m.check('la etiqueta del viewport existe', meta.length > 0);
  m.check('y pide que el teclado encoja el contenido, no sólo la vista',
    /interactive-widget\s*=\s*resizes-content/.test(meta), meta);
}

m.fin();
