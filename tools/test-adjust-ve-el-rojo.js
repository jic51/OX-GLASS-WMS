// MU-61 · LA PANTALLA QUE CORRIGE CUENTAS TIENE QUE PODER VER LA QUE ESTÁ MAL.
//
// Jose, 29 de diciembre de 2026, sobre un material suyo en −24: *"me dice que
// sí hay un problema... hay que buscar la forma de saber qué es lo que pasa."*
//
// La app ya traía la herramienta para arreglarlo —⚖ Adjust, «Correct the
// Count»— y no servía. Medido en el navegador ese mismo día, con el material
// en −24 delante:
//
//     «The app says» : 0
//     veredicto      : ✓ The count matches. There is nothing to correct.
//
// ── POR QUÉ, Y SON DOS TAPADERAS EN FILA ────────────────────────────────────
//
//   1. `saldarEstantes_` pone a cero los estantes en rojo, y después se borran
//      del mapa los que quedan en cero. Las dos cosas son CORRECTAS: un
//      negativo suelto contamina todas las sumas de la app, y de hecho
//      `totalEnEstantes_` suma ANTES de saldar justo para no perderlo.
//   2. Y lo que llega a la pantalla ni siquiera pasaba por ahí: el camino
//      rápido de `getInitialData` lee LIVE_STOCK, que se escribía con un
//      `if (q > 0)` que dejaba fuera cualquier deuda. **Esa segunda tapadera
//      ya no está**: desde MU-61 la fila del estante en rojo se escribe, y el
//      viaje entero lo mide `test-la-deuda-llega-a-la-pantalla.js`. Este
//      archivo se queda con la primera mitad — que la deuda EXISTA y sea un
//      número—, que es sobre la que se apoya todo lo demás.
//
// Así que la deuda existía, estaba bien calculada, y no viajaba. Vivía sólo
// dentro de la cadena `'NEG@C2B=-24'` —un número guardado en una frase— que
// nadie podía usar sin volver a sacarlo con una expresión regular.
//
// ── LAS DOS REGLAS QUE ESTA PRUEBA MIDE ─────────────────────────────────────
//
//   1. Un estante en rojo deja su deuda COMO NÚMERO donde se la tapa, y ahí la
//      encuentra quien pueda saldarla.
//   2. Taparla no cambia nada de lo que ya veía el resto de la app: los
//      estantes que se recorren son exactamente los mismos que antes.
//
// La segunda importa tanto como la primera. El dato nuevo va colgado del mapa
// de estantes, que es un objeto que este archivo recorre en veintitantos
// sitios con `for (var k in locs)`. Si apareciera ahí, cada suma, cada pintado
// y cada exportación de la app ganaría un estante fantasma llamado
// `__deudas` — un arreglo que rompe el inventario entero para arreglar una
// pantalla. Por eso va no enumerable, y por eso eso se mide.
//
// Uso:  node tools/test-adjust-ve-el-rojo.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('adjust ve el rojo');

const AC_W = 28;

// ── Una hoja de mentira ─────────────────────────────────────────────────────
function Hoja(nombre, filas){
  this.nombre = nombre;
  this.rows   = filas.map(r => r.slice());
}
Hoja.prototype.getName       = function(){ return this.nombre; };
Hoja.prototype.getMaxColumns = function(){ return AC_W; };
Hoja.prototype.getLastRow    = function(){
  let n = 0; this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n; };
Hoja.prototype.getDataRange  = function(){
  const self = this;
  return { getValues: () => self.rows.map(r => r.slice()) };
};

const CAB = new Array(AC_W).fill('').map((_, i) => 'C' + i);

/** Una fila por las posiciones de AC. */
function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts   || new Date(2026, 0, 1);   // TIMESTAMP
  r[1]  = o.cat  || 'SCREEN';               // CATEGORY
  r[2]  = o.name || 'RIVER MEADOWS 3060 S'; // NAME
  r[5]  = o.qty === undefined ? 1 : o.qty;  // QTY
  r[6]  = 'UNIT';                           // UNIT
  r[7]  = o.ts   || new Date(2026, 0, 1);   // DATE_REC
  r[8]  = o.src  || '';                     // SRC_LOC
  r[13] = o.proj || '';                     // PROJECT
  r[17] = o.dest || '';                     // DEST_LOC
  r[18] = o.type || 'ENTRY';                // MOVETYPE
  return r;
}

/** La caja, con los lectores de stock de verdad dentro.
 *
 *  `requireAuth_` va de doble a propósito: aquí no se escribe nada y lo que se
 *  mide es la cuenta, no la puerta. Levantarlo de verdad traería la sesión,
 *  los roles y media app detrás. */
function caja(filasArchivo, filasHistorico){
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(filasArchivo || []));
  const history = new Hoja('ARCHIVE_HISTORY',   filasHistorico && filasHistorico.length
                                                  ? [CAB].concat(filasHistorico)
                                                  : [CAB]);
  const hojas = { MASTER_ARCHIVE_V3: archive, ARCHIVE_HISTORY: history };
  const ss = { getSheetByName: (n) => hojas[n] || null };

  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console,
    Logger: { log: () => {} },
    Utilities: { formatDate: () => '01/01/2026 00:00' },
    Session:   { getScriptTimeZone: () => 'UTC' },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    __ss: ss
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC']), ctx);
  vm.runInContext(A.levantar(GS, [
    'movementValues_', 'buildStockSnapshot_', 'saldarEstantes_', 'getMaterialId',
    'normalizeString'
  ], { dobles: ['requireAuth_'] }), ctx);
  vm.runInContext('function requireAuth_(){ return { role:"ADMIN", email:"j@x.com" }; }', ctx);

  return { corre: (expr) => vm.runInContext(expr, ctx) };
}

/* LO QUE SE PREGUNTA, Y POR QUÉ YA NO ES UN ENDPOINT.
 *
 * La primera versión de esto llamaba a `rackTruth`, una acción de servidor que
 * la pantalla pediría por material. Hoy ya no existe: la deuda viaja con el
 * stock por el camino normal (ver `test-la-deuda-llega-a-la-pantalla.js`), así
 * que un endpoint que rehace la foto entera para contestar lo mismo era un
 * quinto lector de stock esperando a desincronizarse — justo lo que este
 * archivo lleva un año cerrando.
 *
 * Lo que se mide aquí no cambia ni un ápice: sigue siendo que la deuda quede
 * como NÚMERO donde se la tapa, y que taparla no le añada un estante fantasma
 * a los veintitantos recorridos del archivo. Sólo se pregunta directamente. */
const PIDE = '(function(){' +
  ' var snap = buildStockSnapshot_(movementValues_(__ss, null));' +
  ' var s = snap[getMaterialId("SCREEN", normalizeString("RIVER MEADOWS 3060 S"))];' +
  ' if (!s) return { found: false, locs: {}, deudas: {} };' +
  ' var deudas = (s.locs && s.locs.__deudas) || {};' +
  ' var locs = {}; for (var k in s.locs) if (s.locs.hasOwnProperty(k)) locs[k] = s.locs[k];' +
  ' for (var d in deudas) if (deudas.hasOwnProperty(d)) locs[d] = deudas[d];' +
  ' return { found: true, locs: locs, deudas: deudas };' +
  '})()';

// ════════════════════════════════════════════════════════════════════════════
m.seccion('el caso de Jose: 24 salieron de un material que nunca tuvo nada');
{
  /* La salida de las 24 pantallas se apuntó contra `RIVER MEADOWS 3060 S` en
   * la categoría SCREEN; las entradas estaban bajo otros dos nombres en
   * BONEYARD (ver MU-59). Para ESTE material no hay ni una entrada. */
  const c = caja([], [ fila({ type: 'EXIT', src: 'C2B', qty: 24, proj: 'RIVER MEADOWS' }) ]);

  const snap = c.corre('buildStockSnapshot_(movementValues_(__ss, null))');
  const k    = Object.keys(snap)[0];
  m.check('lo que ve el resto de la app: el estante tapado, en cero',
    snap[k].locs['C2B'] === 0, snap[k].locs);
  m.check('...y el total con suelo en cero, que es lo correcto para una pantalla',
    snap[k].wh === 0, snap[k].wh);

  const v = c.corre(PIDE);
  m.check('y lo que ve ⚖ Adjust: el estante debe 24',
    v.locs['C2B'] === -24, v.locs);
  m.check('la deuda viene aparte y como número, no dentro de una frase',
    v.deudas['C2B'] === -24, v.deudas);
  m.check('el material existe para la app aunque no tenga nada',
    v.found === true, v.found);

  /* LO QUE ESTO HACE POSIBLE, que es el motivo de todo: contar 0 en C2B pasa
   * de «no hay nada que corregir» a un ajuste de +24 que deja el estante a
   * cero. La cuenta la hace la pantalla; aquí se comprueba que le llega el
   * número con el que hacerla. */
  m.check('contar 0 en ese estante da un ajuste de +24, no de 0',
    (0 - v.locs['C2B']) === 24, 0 - v.locs['C2B']);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('un estante que se queda corto y se repone NO es una deuda');
{
  /* La deuda se salda al final y no fila a fila, a propósito: un estante que
   * pasa por rojo a mitad de la historia y se repone después no tiene nada
   * roto. Si esta sección se pusiera roja, ⚖ Adjust empezaría a ofrecer
   * correcciones sobre inventarios que están bien. */
  const c = caja([
    fila({ type: 'EXIT',  src:  'C2B', qty: 10, ts: new Date(2026, 1, 1) }),
    fila({ type: 'ENTRY', dest: 'C2B', qty: 30, ts: new Date(2026, 2, 1) })
  ]);

  const v = c.corre(PIDE);
  m.check('no hay ninguna deuda apuntada',
    Object.keys(v.deudas).length === 0, v.deudas);
  m.check('y el estante dice lo que tiene: 20',
    v.locs['C2B'] === 20, v.locs);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('la deuda no se cuela entre los estantes de nadie');
{
  /* LA MITAD QUE PROTEGE AL RESTO DE LA APP. `__deudas` va colgado del mismo
   * objeto que todo el archivo recorre para sumar, pintar y exportar. Si
   * apareciera al recorrerlo, cada una de esas cuentas ganaría un estante
   * fantasma. */
  const c = caja([], [ fila({ type: 'EXIT', src: 'C2B', qty: 24 }) ]);
  const r = c.corre(`(function(){
    var snap = buildStockSnapshot_(movementValues_(__ss, null));
    var k = Object.keys(snap)[0], locs = snap[k].locs;
    var recorridos = [];
    for (var x in locs) recorridos.push(x);
    var suma = 0;
    for (var y in locs) suma += Number(locs[y]) || 0;
    return { recorridos: recorridos, claves: Object.keys(locs),
             json: JSON.stringify(locs), suma: suma,
             deuda: locs.__deudas ? locs.__deudas['C2B'] : null };
  })()`);

  m.check('al recorrer los estantes no aparece ninguno que no sea un estante',
    r.recorridos.join(',') === 'C2B', r.recorridos);
  m.check('Object.keys tampoco lo ve',
    r.claves.join(',') === 'C2B', r.claves);
  m.check('ni JSON.stringify, que es como viaja el stock a la pantalla',
    r.json === '{"C2B":0}', r.json);
  m.check('sumar los estantes da lo mismo que antes del cambio',
    r.suma === 0, r.suma);
  m.check('...y aun así la deuda está ahí para quien la pida por su nombre',
    r.deuda === -24, r.deuda);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('un material que no existe se contesta sin inventar nada');
{
  /* Sin historial no hay ficha, y lo que importa es que eso NO se conteste con
   * un cero inventado: un material que la app no conoce y uno que conoce a
   * cero son dos cosas distintas, y ⚖ Adjust las tiene que poder distinguir
   * (es la diferencia entre «no hay nada en ese estante» y «te equivocaste de
   * estante»). */
  const c = caja([], []);
  const v = c.corre(PIDE);
  m.check('dice que no lo encontró', v.found === false, v.found);
  m.check('y no devuelve estantes de mentira',
    Object.keys(v.locs).length === 0 && Object.keys(v.deudas).length === 0, v);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('la deuda sale de las DOS hojas, como el resto del stock');
{
  /* El 8/12 costó una tarde: `buildStockSnapshot_` leía sólo el archivo
   * reciente y el histórico de Jose tenía 542 filas. Esta cuenta no puede
   * nacer con el mismo agujero — y el caso de las 24 pantallas es justo así,
   * con la salida ya archivada. */
  const c = caja(
    [ fila({ type: 'ENTRY', dest: 'C2B', qty: 10, ts: new Date(2026, 6, 1) }) ],
    [ fila({ type: 'EXIT',  src:  'C2B', qty: 24, ts: new Date(2026, 1, 1) }) ]
  );
  const v = c.corre(PIDE);
  m.check('10 entraron en el archivo reciente y 24 salieron en el histórico: debe 14',
    v.locs['C2B'] === -14, v.locs);
}

m.fin();
