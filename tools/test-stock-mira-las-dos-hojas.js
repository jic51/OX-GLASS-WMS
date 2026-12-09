// EL MATERIAL ESTABA AHÍ Y LA APP DECÍA QUE NO HABÍA NADA.
//
// Jose, 8 de diciembre de 2026, con un vídeo de tres minutos: *"un problema al
// mover materiales, si hay la locación, si hay la cantidad de material, los
// materiales están con el stock calculado, pero la app dice que no hay material
// para mover, ni siquiera mueve un material."*
//
// En su pantalla, GOLDEN ACRE APARTMENTS H: 43 unidades, en
// MIRRORS/SHOWERS WAREHOUSE. En el rechazo del servidor, el mismo material, el
// mismo segundo:
//
//     INSUFFICIENT STOCK for GOLDEN ACRE APARTMENTS H. Available: 0
//
// ── POR QUÉ LOS DOS NÚMEROS ERAN DISTINTOS ──────────────────────────────────
//
// Porque leían hojas distintas. El trabajo nocturno MUEVE los movimientos
// viejos de MASTER_ARCHIVE_V3 a ARCHIVE_HISTORY. Su propia pantalla lo decía en
// el vídeo: «All older history loaded (542)».
//
//     LIVE_STOCK, que es lo que se VE            ← archivo + histórico   ✅
//     buildStockSnapshot_, que es quien DECIDE   ← sólo el archivo       ❌
//
// De todo material cuya entrada ya había cruzado el corte, el validador creía
// que no existía. Y como la tanda es atómica, UNA fila así tumbaba las noventa
// y tres: «ni siquiera mueve un material», literalmente.
//
// No lo trajo ninguna versión: se encendió solo, la noche en que el trabajo
// nocturno archivó las primeras filas. Por eso esta prueba no mide una
// regresión de una versión concreta — mide una REGLA.
//
// ── LA REGLA QUE SE MIDE AQUÍ ───────────────────────────────────────────────
//
//   Los cuatro lectores de stock tienen que contestar lo MISMO sobre las
//   MISMAS filas, y el histórico es parte de las mismas filas.
//
// Y se mide ejecutándolos, no leyéndolos: lo que falló no fue un nombre mal
// escrito, fue una cuenta que daba otro número. Un `grep` habría pasado en
// verde sobre el código que bloqueó la mudanza de Jose.
//
// La última sección SÍ lee el archivo, y es a propósito: comprueba que el
// validador siga pidiendo las filas por la puerta común. Si mañana alguien
// vuelve a escribir `buildStockSnapshot_(archiveValues)` ahí, el producto
// seguiría pasando las secciones de arriba —porque la caja de pruebas le da lo
// que le da— y Jose volvería a no poder mover nada.
//
// Uso:  node tools/test-stock-mira-las-dos-hojas.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('stock mira las dos hojas');

const AC_W = 28;

// ── Una hoja de mentira, con la cuenta de viajes ────────────────────────────
function Hoja(nombre, filas){
  this.nombre = nombre;
  this.rows   = filas.map(r => r.slice());
  this.viajes = [];
}
Hoja.prototype.getName      = function(){ return this.nombre; };
Hoja.prototype.getLastRow   = function(){ this.viajes.push('getLastRow');
  let n = 0; this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n; };
Hoja.prototype.getMaxColumns = function(){ return AC_W; };
Hoja.prototype.getDataRange = function(){
  this.viajes.push('getDataRange');
  const self = this;
  return { getValues: () => self.rows.map(r => r.slice()) };
};

const CAB = new Array(AC_W).fill('').map((_, i) => 'C' + i);

/** Una fila por las posiciones de AC. */
function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts || new Date(2026, 0, 1);       // TIMESTAMP
  r[1]  = o.cat  || 'MIRRORS';                // CATEGORY
  r[2]  = o.name || 'GOLDEN ACRE APARTMENTS H'; // NAME
  r[5]  = o.qty === undefined ? 43 : o.qty;   // QTY
  r[6]  = 'UNIT';                             // UNIT
  r[7]  = o.ts || new Date(2026, 0, 1);       // DATE_REC
  r[8]  = o.src  || '';                       // SRC_LOC
  r[13] = o.proj || '';                       // PROJECT
  r[14] = o.matId || '';                      // MAT_ID
  r[17] = o.dest || '';                       // DEST_LOC
  r[18] = o.type || 'ENTRY';                  // MOVETYPE
  return r;
}

/** La caja con los lectores de stock de verdad dentro. */
function caja(filasArchivo, filasHistorico){
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(filasArchivo   || []));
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
    __ss: ss
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC']), ctx);
  vm.runInContext(A.levantar(GS, [
    'movementValues_', 'historyValues_', 'buildStockSnapshot_',
    'calculateStock', 'parsedHistoryMovements_', 'getCurrentStockForItem'
  ]), ctx);

  return { ctx, ss, archive, history,
           corre: (expr) => vm.runInContext(expr, ctx) };
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('el fallo del 8/12, tal cual: la entrada vive en el histórico');
{
  // Exactamente la situación de Jose, en pequeño: la ENTRADA de las 43
  // unidades ya cruzó el corte y está en ARCHIVE_HISTORY. El archivo reciente
  // no tiene NI UNA fila de este material.
  const c = caja([], [ fila({ type: 'ENTRY', dest: 'MIRRORS/SHOWERS WAREHOUSE', qty: 43 }) ]);

  const soloArchivo = c.corre(
    'buildStockSnapshot_(__ss.getSheetByName(SHEETS.ARCHIVE).getDataRange().getValues())');
  m.check('con SÓLO el archivo el validador dice 0 — éste es el fallo, reproducido, ' +
          'y si algún día esta línea deja de dar 0 es que la prueba dejó de medirlo',
    Object.keys(soloArchivo).length === 0, soloArchivo);

  const lasDos = c.corre('buildStockSnapshot_(movementValues_(__ss, null))');
  const k = Object.keys(lasDos)[0];
  m.check('con las dos hojas hay 43 en el almacén, que es lo que Jose tenía delante',
    k && lasDos[k].wh === 43, lasDos);
  m.check('...y en SU estante, con el nombre normalizado',
    k && lasDos[k].locs['MIRRORS_SHOWERS WAREHOUSE'] === 43, k && lasDos[k].locs);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('los lectores contestan lo mismo sobre las mismas filas');
{
  /* LA REGLA, EJECUTADA. Tres lectores distintos, el mismo almacén, el mismo
   * número. Es la comprobación que no existía y por eso se pudo escribir un
   * cuarto lector ciego sin que nada chillara. */
  const hist = [
    fila({ type: 'ENTRY', dest: 'A1', qty: 100, ts: new Date(2025, 0, 1) }),
    fila({ type: 'EXIT',  src:  'A1', qty: 30,  ts: new Date(2025, 1, 1), proj: 'DECK A' })
  ];
  const arch = [
    fila({ type: 'TRANSFER', src: 'A1', dest: 'B2', qty: 20, ts: new Date(2026, 5, 1) }),
    fila({ type: 'ENTRY',    dest: 'A1', qty: 5,              ts: new Date(2026, 6, 1) })
  ];
  const c = caja(arch, hist);

  // 100 − 30 + 5 = 75 en el almacén; A1 = 100 − 30 − 20 + 5 = 55, B2 = 20.
  const snap = c.corre('buildStockSnapshot_(movementValues_(__ss, null))');
  const kk = Object.keys(snap)[0];
  m.check('buildStockSnapshot_ (quien aprueba un guardado): 75 en el almacén',
    snap[kk].wh === 75, snap[kk]);
  m.check('...55 en A1 y 20 en B2',
    snap[kk].locs['A1'] === 55 && snap[kk].locs['B2'] === 20, snap[kk].locs);

  const st = c.corre(
    'calculateStock(parsedHistoryMovements_(__ss).concat(' +
    '  (function(){ var d = __ss.getSheetByName(SHEETS.ARCHIVE).getDataRange().getValues(), o = [];' +
    '     for (var i = 1; i < d.length; i++) o.push(parseArchiveRow(d[i], i + 1)); return o; })()' +
    '), null)');
  const ks = Object.keys(st)[0];
  m.check('calculateStock (el camino de respaldo del arranque) dice lo mismo: 75',
    st[ks].warehouseQty === 75, st[ks].warehouseQty);
  m.check('...y reparte igual los estantes',
    st[ks].warehouseLocs['A1'] === 55 && st[ks].warehouseLocs['B2'] === 20,
    st[ks].warehouseLocs);
  m.check('...y lo que se fue a la obra son los 30 de la salida vieja',
    st[ks].siteQty === 30, st[ks].siteQty);

  const uno = c.corre('getCurrentStockForItem(__ss, ' + JSON.stringify(kk) + ')');
  m.check('getCurrentStockForItem (un material suelto) dice lo mismo: 75',
    uno.warehouseQty === 75, uno.warehouseQty);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('en orden de reloj, que es lo que no era');
{
  /* EL HISTÓRICO VA DELANTE. Sus filas son por definición las más viejas.
   *
   * Con la salida contada ANTES que la entrada, `wh` toca su suelo de cero y se
   * come unidades que sí existían. Aquí el daño es visible: entrada de 10 en el
   * histórico, salida de 10 en el archivo. En orden correcto quedan 0 y en la
   * obra 10. Al revés, la salida no encuentra nada, el suelo la traga, y la
   * entrada deja 10 en el almacén que ya no están — material fantasma, que es
   * peor que un error, porque se puede vender. */
  const c = caja(
    [ fila({ type: 'EXIT',  src:  'A1', qty: 10, proj: 'DECK A', ts: new Date(2026, 6, 1) }) ],
    [ fila({ type: 'ENTRY', dest: 'A1', qty: 10,                 ts: new Date(2025, 0, 1) }) ]);

  const vals = c.corre('movementValues_(__ss, null)');
  m.check('la primera fila con datos es la del HISTÓRICO, no la del archivo',
    String(vals[1][18]) === 'ENTRY', vals.slice(1).map(r => r[18]));

  const snap = c.corre('buildStockSnapshot_(movementValues_(__ss, null))');
  const k = Object.keys(snap)[0];
  m.check('la entrada vieja se cuenta antes que la salida nueva: queda 0, no 10',
    snap[k].wh === 0, snap[k]);
  m.check('...y el estante queda a cero, no en negativo tapado',
    (snap[k].locs['A1'] || 0) === 0, snap[k].locs);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('leer el histórico cuesta, y sólo se paga cuando hay algo que leer');
{
  const vacio = caja([ fila({ type: 'ENTRY', dest: 'A1', qty: 4 }) ], []);
  vacio.corre('movementValues_(__ss, null)');
  m.check('con el histórico VACÍO no se pide su contenido — son los ~400 ms ' +
          'medidos en la hoja de Jose el 2026-09-10, y se pagarían en CADA guardado',
    vacio.history.viajes.indexOf('getDataRange') === -1, vacio.history.viajes);
  m.check('...pero sí se le pregunta cuántas filas tiene, que es de lo barato',
    vacio.history.viajes.indexOf('getLastRow') !== -1, vacio.history.viajes);

  const lleno = caja([], [ fila({ type: 'ENTRY', dest: 'A1', qty: 4 }) ]);
  lleno.corre('movementValues_(__ss, null)');
  m.check('con filas dentro sí se lee', lleno.history.viajes.indexOf('getDataRange') !== -1);
}

{
  /* EL ARCHIVO NO SE LEE DOS VECES. `addMovementsBatch_` ya lo tiene en memoria
   * dentro del candado, y volver a pedirlo sería pagar el viaje caro por
   * gusto — justo el precio que este archivo lleva un año contando. */
  const c = caja([ fila({ type: 'ENTRY', dest: 'A1', qty: 4 }) ], []);
  const yaLeido = c.archive.getDataRange().getValues();
  const antes = c.archive.viajes.filter(v => v === 'getDataRange').length;
  c.ctx.__ya = yaLeido;
  c.corre('movementValues_(__ss, __ya)');
  const despues = c.archive.viajes.filter(v => v === 'getDataRange').length;
  m.check('si quien llama ya tiene las filas del archivo, no se vuelven a pedir',
    despues === antes, { antes, despues });
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('y quien decide pide por la puerta común');
{
  /* ESTA SECCIÓN LEE EL CÓDIGO, Y ES LA QUE EVITA QUE LAS DE ARRIBA MIENTAN.
   *
   * Las secciones anteriores le pasan a `buildStockSnapshot_` lo que ellas
   * quieren. Si mañana `addMovementsBatch_` vuelve a pasarle sólo el archivo,
   * todas seguirían en verde y Jose volvería a no poder mover nada. Lo que hay
   * que fijar es la LLAMADA, y eso se lee. */
  const limpio = A.sinComentarios(GS);
  const cuerpo = A.fnSrc(limpio, 'addMovementsBatch_');
  m.check('addMovementsBatch_ construye la foto desde movementValues_',
    /buildStockSnapshot_\(\s*movementValues_\(/.test(cuerpo),
    (cuerpo.match(/buildStockSnapshot_\([^)]*\)/) || [])[0]);
  m.check('...y no vuelve a pasarle el archivo a secas, que es el fallo del 8/12',
    !/buildStockSnapshot_\(\s*archiveValues\s*\)/.test(cuerpo));

  // Los otros dos que estaban igual de ciegos y nadie miraba.
  ['getOutstandingBySite', 'getCurrentStockForItem'].forEach(function(n){
    const f = A.fnSrc(limpio, n);
    m.check(n + ' lee las dos hojas', /movementValues_\(/.test(f));
    m.check('...y ya no lee el archivo por su cuenta',
      !/archive\.getDataRange\(\)/.test(f));
  });

  /* Y LA OTRA MITAD: que la pantalla y el validador cuenten las mismas filas en
   * el mismo orden. Si `refreshDerivedSheets_` vuelve a poner el histórico
   * detrás, los dos números se separan otra vez y el fallo vuelve con otra
   * cara. */
  const rds = A.fnSrc(limpio, 'refreshDerivedSheets_');
  m.check('refreshDerivedSheets_ lee el histórico por la misma puerta',
    /historyValues_\(\s*ss\s*\)/.test(rds));
  m.check('...y lo pone DELANTE del archivo, como el validador',
    /historyData\.concat\(\s*archiveData\.slice\(1\)\s*\)/.test(rds));
}

m.fin();
