// UN MATERIAL QUE LLEGA A CERO DESAPARECÍA DE LA APP.
//
// Jose, 19/12, al pedir que revisara el tablero: *«SKUs Tracked»* daba un número
// distinto según por dónde hubiera arrancado la app. Tirando de ese hilo, lo que
// había debajo era bastante peor que un número.
//
// La app arranca por el camino rápido —`buildStockFromDerivedSheets_`, que lee
// las tres hojas calculadas— y sólo cae al recorrido completo de los movimientos
// cuando ese camino no puede. Y las tres hojas calculadas **sólo tenían fila
// donde había cantidad**. Un material que se queda a cero en todas partes —y no
// es raro: una corrección de conteo lo deja ahí— no escribía fila en ninguna de
// las tres. Para el camino normal, dejaba de existir:
//
//   · desaparecía de la tabla de Stock. No se podía ver, ni ponerle un mínimo,
//     ni encontrarlo para volver a darle entrada.
//   · desaparecía de «Zero Stock», que es la tarjeta cuyo único trabajo es
//     enseñar los materiales que están a cero.
//   · y volvía a aparecer el día que la app caía al recorrido completo, sin que
//     nada hubiera cambiado en el almacén.
//
// ── LA REGLA QUE SE MIDE AQUÍ ───────────────────────────────────────────────
//
//   Los dos caminos de arranque tienen que conocer los MISMOS materiales.
//
// Es la hermana de la regla del 8/12 (ver test-stock-mira-las-dos-hojas): allí
// dos lectores daban cantidades distintas sobre las mismas filas; aquí dos
// lectores no conocían la misma LISTA de materiales. Y se mide ejecutando los
// dos y comparando las listas, no mirando el código de uno de ellos.
//
// Uso:  node tools/test-un-material-a-cero-sigue-estando.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('un material a cero sigue estando');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts || new Date(2026, 0, 1);
  r[1]  = o.cat  || 'MIRRORS';
  r[2]  = o.name || 'PANEL A';
  r[5]  = o.qty === undefined ? 10 : o.qty;
  r[6]  = o.unit || 'UNIT';
  r[7]  = o.ts || new Date(2026, 0, 1);
  r[8]  = o.src  || '';
  r[13] = o.proj || '';
  r[14] = o.matId || '';
  r[17] = o.dest || '';
  r[18] = o.type || 'ENTRY';
  return r;
}

/** La caja: las hojas de verdad vacías, el archivo con las filas que se le den,
 *  y dentro `refreshDerivedSheets_` (quien escribe) y los dos lectores. */
function caja(filasArchivo){
  const hojas = {};
  function hoja(nombre, filas){
    return (hojas[nombre] = new A.Hoja(nombre, [CAB].concat(filas || []), AC_W));
  }
  hoja('MASTER_ARCHIVE_V3', filasArchivo);
  hoja('ARCHIVE_HISTORY',   []);
  hojas['LIVE_STOCK']   = new A.Hoja('LIVE_STOCK',   [], 8);
  hojas['SITE_STOCK']   = new A.Hoja('SITE_STOCK',   [], 8);
  hojas['WASTED_STOCK'] = new A.Hoja('WASTED_STOCK', [], 8);

  const ss = {
    getSheetByName: (n) => hojas[n] || null,
    insertSheet:    (n) => (hojas[n] = new A.Hoja(n, [], 8)),
    getSheets:      () => Object.keys(hojas).map(k => hojas[k])
  };

  const guardado = {};
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat, parseInt,
    Logger: { log: () => {} },
    Utilities: { formatDate: () => '01/01/2026 00:00' },
    Session:   { getScriptTimeZone: () => 'UTC' },
    SpreadsheetApp: { flush: () => {} },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (k) => (k in guardado ? guardado[k] : null),
      setProperty: (k, v) => { guardado[k] = v; }
    }) },
    __ss: ss
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH']), ctx);
  vm.runInContext(A.levantar(GS, [
    'refreshDerivedSheets_', 'buildStockFromDerivedSheets_', 'calculateStock',
    'parsedHistoryMovements_', 'locationUsage_'
  ], { dobles: ['auditLog_'] }), ctx);
  vm.runInContext('function auditLog_(){}', ctx);

  return {
    hojas: hojas,
    guardar: () => vm.runInContext('refreshDerivedSheets_(__ss)', ctx),
    rapido:  () => vm.runInContext('buildStockFromDerivedSheets_(__ss)', ctx),
    completo: () => vm.runInContext(
      'calculateStock(parsedHistoryMovements_(__ss).concat(' +
      '  (function(){ var d = __ss.getSheetByName(SHEETS.ARCHIVE).getDataRange().getValues(), o = [];' +
      '     for (var i = 1; i < d.length; i++) o.push(parseArchiveRow(d[i], i + 1)); return o; })()' +
      '), null)', ctx),
    corre: (e) => vm.runInContext(e, ctx)
  };
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('una corrección de conteo deja el material a cero — y ahí sigue');
{
  /* Entraron 10, un conteo los dejó en 0. Nada en estantes, nada en obra, nada
   * desperdiciado: el material existe y está vacío, que es un estado normal de
   * un almacén y es justo el que la app perdía. */
  /* CON OTRO MATERIAL QUE SÍ TIENE EXISTENCIAS, a propósito. Si el almacén
   * entero estuviera vacío, `buildStockFromDerivedSheets_` devuelve `null`
   * —su forma de decir «esta hoja no se ha escrito nunca, usa el recorrido
   * completo»— y la app caería al otro camino sola. El fallo de verdad es
   * éste: un almacén que funciona, con un material vaciado dentro. */
  const c = caja([
    fila({ type: 'ENTRY',  name: 'OTRO',    dest: 'A1', qty: 7,  ts: new Date(2026, 0, 1) }),
    fila({ type: 'ENTRY',  name: 'PANEL A', dest: 'A1', qty: 10, ts: new Date(2026, 0, 2) }),
    fila({ type: 'ADJUST', name: 'PANEL A', src:  'A1', qty: 10, ts: new Date(2026, 1, 1) })
  ]);
  c.guardar();

  const rapido   = c.rapido() || {};
  const completo = c.completo();
  const k = Object.keys(completo).filter(x => x.indexOf('PANEL A') !== -1)[0];

  m.check('el recorrido completo conoce el material vaciado', !!k, Object.keys(completo));
  m.check('EL CAMINO RÁPIDO TAMBIÉN — la regla entera de esta prueba',
    !!(k && rapido[k]), Object.keys(rapido));
  m.check('...y las dos listas son exactamente la misma',
    JSON.stringify(Object.keys(rapido).sort()) === JSON.stringify(Object.keys(completo).sort()),
    { rapido: Object.keys(rapido).sort(), completo: Object.keys(completo).sort() });

  m.check('está a cero en los dos, que es lo que de verdad hay',
    !!(k && rapido[k] && rapido[k].warehouseQty === 0 && completo[k].warehouseQty === 0),
    k && { rapido: rapido[k] && rapido[k].warehouseQty, completo: completo[k].warehouseQty });
  m.check('...con su nombre y su categoría, para poder encontrarlo y darle entrada',
    !!(k && rapido[k] && rapido[k].name === 'PANEL A' && rapido[k].category === 'MIRRORS'),
    k && rapido[k] && { name: rapido[k].name, cat: rapido[k].category });
  m.check('...y su unidad de medida, que es suya y no se pierde al vaciarse',
    !!(k && rapido[k] && rapido[k].unit === 'UNIT'), k && rapido[k] && rapido[k].unit);
  m.check('y el material que sí tiene existencias sigue con las suyas',
    Object.keys(rapido).some(x => x.indexOf('OTRO') !== -1 && rapido[x].warehouseQty === 7),
    Object.keys(rapido).map(x => [x, rapido[x].warehouseQty]));
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('la fila que lo sostiene no inventa un estante');
{
  const c = caja([
    fila({ type: 'ENTRY',  name: 'PANEL A', dest: 'A1', qty: 10, ts: new Date(2026, 0, 1) }),
    fila({ type: 'ADJUST', name: 'PANEL A', src:  'A1', qty: 10, ts: new Date(2026, 1, 1) })
  ]);
  c.guardar();

  const live = c.hojas['LIVE_STOCK'].rows.filter(r => r[1] === 'PANEL A');
  m.check('hay UNA fila del material en LIVE_STOCK', live.length === 1, live);
  m.check('...con la locación EN BLANCO: no hay nada suyo en ningún estante',
    live.length === 1 && String(live[0][3] || '') === '', live[0]);
  m.check('...y cantidad 0', live.length === 1 && Number(live[0][4]) === 0, live[0]);

  /* EL OTRO LECTOR DE ESTA HOJA. Si la fila a cero contara como uso de un
   * estante, el mapa del almacén se llenaría de estantes que no existen —y
   * `locationUsage_` es quien decide si una locación se puede borrar. */
  const uso = c.corre('locationUsage_(__ss)');
  m.check('locationUsage_ no ve ningún estante nuevo por esa fila',
    Object.keys(uso).length === 0, uso);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('y no se cuela una fila de más donde ya había cantidad');
{
  /* La fila de cero es SÓLO para el material que no aparece en ninguna de las
   * tres hojas. Un material con existencias, uno en obra y uno desperdiciado ya
   * tenían su fila, y duplicarla contaría doble en cada pantalla. */
  const c = caja([
    fila({ type: 'ENTRY', name: 'CON STOCK',  dest: 'A1', qty: 10, ts: new Date(2026, 0, 1) }),
    fila({ type: 'ENTRY', name: 'EN OBRA',    dest: 'A1', qty: 10, ts: new Date(2026, 0, 2) }),
    fila({ type: 'EXIT',  name: 'EN OBRA',    src:  'A1', qty: 10, proj: 'DECK A', ts: new Date(2026, 0, 3) }),
    fila({ type: 'ENTRY', name: 'ROTO',       dest: 'A1', qty: 10, ts: new Date(2026, 0, 4) }),
    fila({ type: 'WASTE', name: 'ROTO',       src:  'A1', qty: 10, ts: new Date(2026, 0, 5) }),
    fila({ type: 'ENTRY', name: 'A CERO',     dest: 'A1', qty: 10, ts: new Date(2026, 0, 6) }),
    fila({ type: 'ADJUST', name: 'A CERO', src: 'A1', qty: 10, ts: new Date(2026, 0, 7) })
  ]);
  c.guardar();

  const live = c.hojas['LIVE_STOCK'].rows.slice(1).filter(r => r[1]);
  const porNombre = {};
  live.forEach(r => { porNombre[r[1]] = (porNombre[r[1]] || 0) + 1; });
  m.check('cada material aparece UNA vez en LIVE_STOCK',
    Object.keys(porNombre).every(n => porNombre[n] === 1), porNombre);
  m.check('el que tiene existencias conserva su estante y su cantidad',
    live.some(r => r[1] === 'CON STOCK' && String(r[3]) === 'A1' && Number(r[4]) === 10), live);
  m.check('el que está en obra NO recibe fila de cero — ya tenía la suya en SITE_STOCK',
    !live.some(r => r[1] === 'EN OBRA'), live.map(r => r[1]));
  m.check('el desperdiciado tampoco — ya tenía la suya en WASTED_STOCK',
    !live.some(r => r[1] === 'ROTO'), live.map(r => r[1]));

  const rapido   = c.rapido();
  const completo = c.completo();
  m.check('los cuatro materiales existen por los dos caminos, y son los mismos',
    JSON.stringify(Object.keys(rapido).sort()) === JSON.stringify(Object.keys(completo).sort()) &&
    Object.keys(rapido).length === 4,
    { rapido: Object.keys(rapido).sort(), completo: Object.keys(completo).sort() });
  m.check('...y los dos cuentan lo mismo en el almacén, material por material',
    Object.keys(completo).every(k => rapido[k] && rapido[k].warehouseQty === completo[k].warehouseQty),
    Object.keys(completo).map(k => [k, rapido[k] && rapido[k].warehouseQty, completo[k].warehouseQty]));
}

m.fin();
