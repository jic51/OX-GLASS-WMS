// UNA FILA MALA NO PUEDE TUMBAR LAS OTRAS TREINTA Y TRES.
//
// Jose, 11/12, vídeo 2, grabado en la app de OX: una mudanza de 34 materiales
// de C3B a A5C se cayó ENTERA porque uno de los 34 no pasó la comprobación de
// existencias. Los 33 buenos se quedaron donde estaban y el aviso sólo habló
// del malo. En una mudanza de verdad eso es el día perdido.
//
// Validar todas las filas antes de escribir ninguna es deliberado y se queda:
// una entrada con su coste, o un ajuste, no se pueden escribir a medias. Lo que
// la v17.9 añade es que **la mudanza puede pedir que las malas se aparten**.
//
// LO QUE ESTA PRUEBA MIDE, ejecutando el motor de verdad:
//   1. con el permiso puesto, las buenas se escriben y la mala se devuelve
//   2. la foto NO se queda a medio mover por la fila que se saltó
//   3. sin el permiso, se sigue rechazando todo — el camino viejo no cambia
//   4. el permiso SÓLO vale para traslados, y eso se comprueba corriendo
//   5. `moveLocationContents` lo pide, y reenvía lo apartado
//
// Uso:  node tools/test-una-mala-no-tumba-las-demas.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('una mala no tumba las demás');

/* ── EL MOTOR, ENTERO ──────────────────────────────────────────────────────
 * `addMovementsBatch_` habla con Sheets, con el candado y con el correo. Se le
 * ponen dobles a eso y a nada más: la aritmética y las validaciones son
 * justamente lo que se mide. */
function motor(filasArchivo, anchoCols) {
  /* La hoja del andamio, no una escrita a mano: imita a Sheets donde importa
   * —parsea lo que se le da, se come la comilla de delante, desplaza al
   * borrar— y ya tiene los métodos que el motor usa de verdad. Una falsa
   * escrita aquí sería ir añadiéndole métodos cada vez que el producto llame a
   * uno nuevo, que es el andamio otra vez a mano. */
  const W = anchoCols || 40;
  const hoja = new A.Hoja('MASTER_ARCHIVE_V3', filasArchivo, W);
  /* UNA HOJA POR NOMBRE, Y NO LA MISMA PARA TODOS. Devolver `hoja` para
   * cualquier nombre hacía que ARCHIVE_HISTORY fuera el archivo otra vez, y
   * `movementValues_` —que lee las DOS, desde la v17.3— contaba cada entrada
   * dos veces: 10 unidades se leían como 20. La prueba lo cantó en la primera
   * corrida con un total de 20 donde tenía que haber 10. */
  const hojas = { 'MASTER_ARCHIVE_V3': hoja };
  const porNombre = n => hojas[n] || (hojas[n] = new A.Hoja(n, [filasArchivo[0] || []], W));
  const ctx = {
    console, Math, Number, String, Object, Array, isFinite, JSON, Date, RegExp,
    Logger: { log(){} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock(){}, releaseLock(){} }) },
    Utilities: { formatDate: d => String(d), getUuid: () => 'U1' },
    Session:   { getScriptTimeZone: () => 'UTC' },
    // Lo que no se mide: hojas, candados, correo, auditoría, costes guardados.
    withStockLock_: f => f(),
    getActiveLocksMap_: () => ({}),
    loadConfig: () => ({ categories: ['SCREEN'], locations: ['B2B', 'A5C'], avgCost: {} }),
    mapaDeUbicaciones_: () => ({ B2B: 'B2B', A5C: 'A5C' }),
    auditLog_: () => {}, logError_: () => {},
    refreshDerivedSheets_: () => {}, refreshOrDefer_: () => {},
    saveAvgCostUpdates_: () => {}, moverReservasDeTraslados_: () => {},
    enviarCorreosDeTanda_: () => null, guardarDocumentos_: () => null,
    dataStamp_: () => '1', nuevoMovId_: () => 'M1',
    parseArchiveRow: () => ({}),
    ensureArchiveHistorySheet_: () => null
  };
  var ss = { getSheetByName: porNombre, insertSheet: porNombre };
  ctx.ss = ss;
  vm.createContext(ctx);
  vm.runInContext([
    A.constantes(GS, ['AC', 'AC_WIDTH', 'SHEETS', 'SHORT_PREFIX']),
    A.levantar(GS, ['addMovementsBatch_'], {
      dobles: ['withStockLock_', 'getActiveLocksMap_', 'loadConfig', 'mapaDeUbicaciones_',
               'auditLog_', 'logError_', 'refreshDerivedSheets_', 'refreshOrDefer_',
               'saveAvgCostUpdates_', 'moverReservasDeTraslados_', 'enviarCorreosDeTanda_',
               'guardarDocumentos_', 'dataStamp_', 'nuevoMovId_', 'parseArchiveRow',
               'ensureArchiveHistorySheet_']
    })
  ].join('\n'), ctx);
  return { ctx, hoja, ss };
}

/* ── El archivo de partida: 10 unidades de BUENO en B2B, y nada de MALO ─────
 * MALO existe en la pantalla del almacén pero no tiene ni una fila: mover algo
 * suyo es exactamente el rechazo que tumbaba la mudanza entera. */
function archivoBase(AC, W) {
  const cab = new Array(W).fill('');
  cab[AC.TIMESTAMP] = 'Timestamp';
  const entrada = new Array(W).fill('');
  /* AYER, NO UNA FECHA ESCRITA. `test-no-caduca` señaló la primera versión de
   * esta prueba: fijaba un día de enero Y ejecutaba `addMovementsBatch_`, que
   * mira el reloj. Tenía razón en la forma aunque aquí el daño no llegaba, y
   * discutirlo habría sido peor que quitarlo: lo único que esta fila necesita
   * es ser VIEJA, y "ayer" lo es siempre. */
  entrada[AC.TIMESTAMP] = new Date(Date.now() - 24 * 60 * 60 * 1000);
  entrada[AC.MOVETYPE]  = 'ENTRY';
  entrada[AC.CATEGORY]  = 'SCREEN';
  entrada[AC.NAME]      = 'BUENO';
  entrada[AC.QTY]       = 10;
  entrada[AC.DEST_LOC]  = 'B2B';
  entrada[AC.UNIT]      = 'UNIT';
  return [cab, entrada];
}

function traslado(nombre, qty) {
  return { moveType: 'TRANSFER', category: 'SCREEN', name: nombre,
           qty: qty, sourceLoc: 'B2B', destLoc: 'A5C', unit: 'UNIT', forceSubmit: true };
}

const auth = { email: 'jose@ox', canEditMovements: true, role: 'ADMIN' };

/* Un motor con su archivo ya puesto. `AC` y `AC_WIDTH` salen de la misma caja,
 * que es la única forma de que las columnas de la prueba sean las del producto
 * y no una copia que mañana se queda corta. */
function escenario() {
  const vacio = motor([[]]);
  const Ac = vm.runInContext('AC', vacio.ctx);
  const W  = vm.runInContext('AC_WIDTH', vacio.ctx);
  const mot = motor(archivoBase(Ac, W), W);
  mot.AC = Ac; mot.W = W;
  mot.filasEscritas = () => mot.hoja.rows.length - 2;   // menos cabecera y la entrada
  mot.correr = (movs, opts) =>
    vm.runInContext('addMovementsBatch_', mot.ctx)(mot.ss, mot.hoja, movs, auth, opts);
  return mot;
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('con el permiso puesto: van las buenas y vuelve la mala');
{
  const mot = escenario();
  const res = mot.correr(
    [traslado('BUENO', 4), traslado('MALO', 1), traslado('BUENO', 2)],
    { saltarFilasMalas: true });

  m.check('no lanza: la mudanza llega al final', !!res && res.status === 'success', res && res.status);
  m.check('se escriben las DOS buenas, no las tres ni ninguna',
    res && res.rowCount === 2, res && res.rowCount);
  m.check('y la mala vuelve, una sola', res && (res.rechazadas || []).length === 1,
    res && res.rechazadas);
  m.check('...nombrada, para poder buscarla',
    res && res.rechazadas[0] && /MALO/.test(res.rechazadas[0].name), res && res.rechazadas[0]);
  m.check('...y con el motivo dentro',
    res && res.rechazadas[0] && String(res.rechazadas[0].motivo).length > 0,
    res && res.rechazadas[0] && res.rechazadas[0].motivo);

  /* LA FOTO NO SE QUEDA A MEDIO MOVER. Es la parte que no se ve y la que de
   * verdad podía hacer daño: las filas que vienen DESPUÉS de la saltada se
   * validan contra esa misma foto, así que un apunte a medias ahí decide mal
   * sobre material bueno. Las seis unidades buenas (4 + 2) tienen que haber
   * salido de B2B y haber llegado a A5C, ni una más ni una menos. */
  const trasFoto = res && res.stockAfter && res.stockAfter['SCREEN|||BUENO'];
  m.check('la foto queda exacta: 6 movidas de las 10',
    trasFoto && trasFoto.warehouseLocs &&
    trasFoto.warehouseLocs['A5C'] === 6 && trasFoto.warehouseLocs['B2B'] === 4,
    trasFoto && trasFoto.warehouseLocs);
  m.check('y el total de la bodega no cambia por un traslado',
    trasFoto && trasFoto.warehouseQty === 10, trasFoto && trasFoto.warehouseQty);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('sin el permiso: el camino de siempre, intacto');
{
  const mot = escenario();
  let lanzo = false, cuantasEscritas = null;
  try {
    const r = mot.correr([traslado('BUENO', 4), traslado('MALO', 1)]);
    cuantasEscritas = r && r.rowCount;
  } catch (e) { lanzo = true; }
  m.check('una fila mala rechaza la tanda entera, como hasta ahora', lanzo, cuantasEscritas);
  m.check("...y no escribe ninguna", mot.filasEscritas() === 0, mot.filasEscritas());
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('y el rechazo dice un nombre que se puede buscar');
{
  /* ── POR QUÉ ESTO VIVE AQUÍ ────────────────────────────────────────────
   *
   * Es el mismo momento: una fila que no se puede guardar. Lo de arriba mide
   * qué pasa con las OTRAS; esto mide qué le dice al que mira. Y corre sobre
   * el mismo motor, así que separarlo serían sesenta líneas de andamio
   * repetidas para medir la misma llamada.
   *
   * ── EL CALLEJÓN SIN SALIDA ────────────────────────────────────────────
   *
   * Jose, 13/12, vídeo 2: el rechazo decía "Someone else took the last of
   * LGILOT1001 2W", lo buscó en Movimientos y en Stock, y no encontró nada.
   * Ese nombre no existe en ninguna parte: es lo que sale de
   * `normalizeString`, que se come los puntos para poder comparar. La app le
   * daba, para buscar, lo único que no se puede buscar. */
  const mot = escenario();
  let msg = '';
  try {
    mot.correr([{ moveType: 'TRANSFER', category: 'SCREEN', name: 'LGI.LOT1001 2W',
                  qty: 5, sourceLoc: 'B2B', destLoc: 'A5C', unit: 'UNIT', forceSubmit: true }],
               {});
  } catch (e) { msg = String(e && e.message || e); }

  m.check('el rechazo llega', msg.length > 0);
  m.check('y nombra el material CON su punto, tal como se escribe',
    msg.indexOf('LGI.LOT1001 2W') !== -1, msg);
  m.check('...y no la versión aplastada, que no existe en ninguna parte',
    msg.indexOf('LGILOT1001 2W') === -1, msg);

  /* La etiqueta que viaja al navegador lleva el mismo nombre: es de donde sale
   * el texto que Jose leyó. Sin esto, el mensaje diría una cosa y el aviso de
   * la pantalla otra. */
  const i = msg.indexOf('SHORT_STOCK|');
  m.check('la etiqueta para la pantalla también lo lleva', i !== -1, msg);
  if (i !== -1) {
    let eti = null;
    try { eti = JSON.parse(msg.slice(i + 'SHORT_STOCK|'.length)); } catch (e) {}
    m.check('...y es el mismo nombre, no otro', eti && eti.name === 'LGI.LOT1001 2W', eti);
  }
}

m.seccion('el permiso sólo vale para traslados');
{
  /* POR QUÉ ESTO IMPORTA, y no es una regla por gusto: apartar una fila exige
   * poder deshacer lo que ya tocó. Un traslado no toca nada fuera de la foto.
   * Una salida sí —el coste medio, lo que queda en obra— y un «deshacer» a
   * medias ahí es peor que un rechazo limpio. */
  const mot = escenario();
  let lanzo = false;
  try {
    mot.correr([{ moveType: 'EXIT', category: 'SCREEN', name: 'MALO', qty: 5,
                  sourceLoc: 'B2B', destLoc: '', unit: 'UNIT', forceSubmit: true }],
               { saltarFilasMalas: true });
  } catch (e) { lanzo = true; }
  m.check('una SALIDA imposible sigue lanzando aunque el permiso esté puesto', lanzo);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('y la envoltura lo pide y lo reenvía');
{
  const limpio = A.sinComentarios(GS);
  const env = limpio.slice(limpio.indexOf('function moveLocationContents'),
                           limpio.indexOf('function moveLocationContents') + 6000);
  m.check('`moveLocationContents` pide apartar las malas',
    /saltarFilasMalas:\s*true/.test(env));
  m.check('...y devuelve lo apartado, para que la ventana pueda decirlo',
    /rechazadas:/.test(env));
  m.check('...y cuenta como movido lo que SE MOVIÓ, no lo que se pidió',
    /moved:\s*filas\.length\s*-\s*apartadas\.length/.test(env));

  const HTML = A.sinComentarios(A.fuente('html'));
  const sub = HTML.slice(HTML.indexOf('function _vacSubmit'),
                         HTML.indexOf('function _vacSubmit') + 8000);
  m.check('la ventana lee lo apartado', /res\.rechazadas/.test(sub));
  m.check('...y NO marca como movido lo que no se movió',
    /apartada\[/.test(sub) && /return;/.test(sub));
  m.check('...y el aviso no canta victoria a secas',
    /could not move/.test(sub));
}

m.fin();
