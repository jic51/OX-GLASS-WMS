// EL TABLERO CONTABA UN TROZO DEL ALMACÉN Y LO ENSEÑABA COMO EL TOTAL.
//
// Jose, 19 de diciembre de 2026: *"mejor analiza las gráficas y los sku y dime
// si lo que muestran es real o se lo inventan y propón el arreglo"*. Nada se
// lo inventaba. Tres tarjetas decían menos de lo que hay:
//
//   · «Waste Cost — N of M waste records priced». El M se contaba sobre
//     `movements`, que es SÓLO la hoja reciente. En la instalación de Jose,
//     514 de 1.068 filas viven en la otra. La tarjeta se escribió precisamente
//     para ser honesta con lo que no sabe —por eso dice «N de M» en vez de
//     fingir que un desperdicio sin precio costó cero— y el M estaba mal.
//   · «Active Projects». Lo mismo, y dos cosas más: contaba `GENERIC` —que era
//     la palabra de la app para «sin asignar», no una obra— y contaba el texto
//     crudo, así que `YARROW PHASE 2` y `Yarrow  Phase 2` eran dos proyectos.
//   · «N with stock», debajo de SKUs Tracked. Contaba `availableQty`, que es lo
//     DISPONIBLE: el almacén MENOS lo reservado. Un material con 43 unidades en
//     el estante y las 43 reservadas no contaba — y está ahí, se puede tocar y
//     se puede trasladar. Su propia ayuda dice «cuántos tienen existencias
//     ahora mismo», que es otra pregunta.
//
// ── LA REGLA QUE SE MIDE AQUÍ ───────────────────────────────────────────────
//
//   Un número del tablero cuenta sobre TODO el archivo, o no se enseña.
//
// Es la misma regla del 8/12 (ver test-stock-mira-las-dos-hojas) vista desde el
// otro lado: allí dos lectores de stock daban números distintos sobre las
// mismas filas; aquí el tablero daba un número sobre la mitad de las filas.
//
// Y se mide ejecutando las dos mitades —el servidor que cuenta al guardar y el
// navegador que lo pinta— porque lo que falló no fue un nombre, fue una cuenta.
// Un `grep` pasaría en verde sobre un `renderStats` que recibe los totales y
// luego no los usa.
//
// Uso:  node tools/test-el-tablero-cuenta-todo-el-archivo.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const H  = A.fuente('html');
const m  = A.marcador('el tablero cuenta todo el archivo');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

/** Una fila del archivo, por las posiciones de AC. */
function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts || new Date(2026, 0, 1);   // TIMESTAMP
  r[1]  = o.cat  || 'MIRRORS';            // CATEGORY
  r[2]  = o.name || 'PANEL A';            // NAME
  r[5]  = o.qty === undefined ? 10 : o.qty; // QTY
  r[6]  = 'UNIT';                         // UNIT
  r[7]  = o.ts || new Date(2026, 0, 1);   // DATE_REC
  r[8]  = o.src  || '';                   // SRC_LOC
  r[13] = o.proj || '';                   // PROJECT
  r[14] = o.matId || '';                  // MAT_ID
  r[17] = o.dest || '';                   // DEST_LOC
  r[18] = o.type || 'ENTRY';              // MOVETYPE
  r[20] = o.unitCost === undefined ? '' : o.unitCost;  // UNIT_COST
  r[21] = o.totalCost === undefined ? '' : o.totalCost; // TOTAL_COST
  return r;
}

// ════════════════════════════════════════════════════════════════════════════
// EL SERVIDOR: cuenta mientras recorre LAS DOS hojas, que es el único sitio
// donde las tiene delante sin pagar un viaje de más.
// ════════════════════════════════════════════════════════════════════════════
m.seccion('el servidor cuenta sobre las dos hojas al guardar');
{
  /* La mitad de la historia en cada hoja, a propósito: un proyecto y un
   * desperdicio con precio SÓLO en el histórico. Antes de esto, los dos
   * desaparecían de las tarjetas. */
  const hist = [
    fila({ type: 'ENTRY', dest: 'A1', qty: 100, ts: new Date(2025, 0, 1) }),
    fila({ type: 'EXIT',  src: 'A1', qty: 20, proj: 'YARROW PHASE 2', ts: new Date(2025, 1, 1) }),
    fila({ type: 'WASTE', src: 'A1', qty: 5,  unitCost: 4, totalCost: 20, ts: new Date(2025, 2, 1) }),
    fila({ type: 'WASTE', src: 'A1', qty: 1,  ts: new Date(2025, 2, 2) })  // sin precio, a propósito
  ];
  const arch = [
    fila({ type: 'EXIT', src: 'A1', qty: 3, proj: 'Yarrow  Phase 2', ts: new Date(2026, 5, 1) }),
    fila({ type: 'EXIT', src: 'A1', qty: 2, proj: 'GENERIC',         ts: new Date(2026, 5, 2) }),
    fila({ type: 'EXIT', src: 'A1', qty: 1, proj: 'DECK B',          ts: new Date(2026, 5, 3) }),
    fila({ type: 'WASTE', src: 'A1', qty: 2, unitCost: 4, totalCost: 8, ts: new Date(2026, 6, 1) })
  ];

  const hojas = {};
  function hoja(nombre, filas){
    const h = new A.Hoja(nombre, [CAB].concat(filas || []), AC_W);
    hojas[nombre] = h;
    return h;
  }
  hoja('MASTER_ARCHIVE_V3', arch);
  hoja('ARCHIVE_HISTORY',   hist);
  hoja('LIVE_STOCK',        []);
  hoja('SITE_STOCK',        []);
  hoja('WASTED_STOCK',      []);

  const ss = {
    getSheetByName: (n) => hojas[n] || null,
    insertSheet:    (n) => hoja(n, []),
    getSheets:      () => Object.keys(hojas).map(k => hojas[k])
  };

  const guardado = {};
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat, parseInt,
    Logger: { log: (x) => { if (process.env.RUIDO) console.log('LOG:', x); } },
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
  vm.runInContext(A.levantar(GS, ['refreshDerivedSheets_', 'totalesDelTablero_'],
    { dobles: ['auditLog_'] }), ctx);
  vm.runInContext('function auditLog_(){}', ctx);

  vm.runInContext('refreshDerivedSheets_(__ss)', ctx);

  const t = vm.runInContext('totalesDelTablero_()', ctx);
  m.check('al guardar quedan escritos los totales del tablero', !!t, t);

  m.check('los proyectos se cuentan sobre LAS DOS hojas — YARROW (histórico) y ' +
          'DECK B (archivo) son dos, no uno',
    t && t.proyectos === 2, t && t.proyectos);
  /* Tres cosas en ese 2: `GENERIC` no cuenta, `YARROW PHASE 2` del histórico y
   * `Yarrow  Phase 2` del archivo son LA MISMA obra, y la del histórico no se
   * pierde por estar archivada. Si mañana da 3 es que volvió una de las tres. */

  m.check('los desperdicios también: tres filas WASTE, dos de ellas en el histórico',
    t && t.wasteRows === 3, t && t.wasteRows);
  m.check('...y sólo dos llevan precio — la tercera sigue sin inventarse un cero',
    t && t.wastePriced === 2, t && t.wastePriced);
  m.check('...y el dinero es la suma de las dos hojas: 20 del histórico + 8 del archivo',
    t && t.wasteCost === 28, t && t.wasteCost);
}

// ════════════════════════════════════════════════════════════════════════════
// EL NAVEGADOR: que los use. Lo caro ya está contado; aquí sólo se pinta.
// ════════════════════════════════════════════════════════════════════════════

/** Una caja con `renderStats` de verdad dentro y un DOM de mentira. */
function pantalla(datos){
  const nodos = {};
  function nodo(id){
    return (nodos[id] = nodos[id] || {
      id: id, innerHTML: '', style: {},
      classList: { add: () => {}, remove: () => {}, contains: () => false },
      querySelectorAll: () => [], querySelector: () => null,
      addEventListener: () => {}, appendChild: () => {}, dataset: {},
      getBoundingClientRect: () => ({ width: 0, height: 0 })
    });
  }
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, Set, isFinite,
    document: { getElementById: nodo, querySelectorAll: () => [], querySelector: () => null,
                createElement: () => nodo('x'), body: nodo('body') },
    window: {}, localStorage: { getItem: () => null, setItem: () => {} }
  });
  vm.runInContext(A.levantar(H, ['renderStats'], {
    dobles: ['_buildStockDetailPanel', '_statLabel', '_canSeeCosts', '_reservasResumen',
             '_alertasDeStock', '_he']
  }), ctx);
  // Los dobles: esta prueba mide los NÚMEROS, no el adorno. `_statLabel` se
  // reduce al título para poder leer qué tarjeta es cada cosa.
  vm.runInContext(`
    function _statLabel(t){ return '[['+t+']]'; }
    function _canSeeCosts(){ return true; }
    function _reservasResumen(){ return { n:0, unidades:0, estantes:0, lista:[], vacias:0 }; }
    function _alertasDeStock(){ return { zero:[], below:[], mirados:0, total:0 }; }
    function _buildStockDetailPanel(){}
    function _he(s){ return String(s); }
    var stockData = ${JSON.stringify(datos.stock || {})};
    var movements = ${JSON.stringify(datos.movements || [])};
    var config = { avgCost: {}, minStock: {} };
    var monitoredMaterials = null;
    var totalesTablero = ${JSON.stringify(datos.totales === undefined ? null : datos.totales)};
  `, ctx);
  vm.runInContext('renderStats()', ctx);
  return nodos['statsRow'].innerHTML;
}

/** Lo que dice una tarjeta, buscándola por su título. */
function tarjeta(html, titulo){
  const i = html.indexOf('[[' + titulo + ']]');
  if (i === -1) return null;
  const fin = html.indexOf('</div></div>', i);
  return html.slice(i, fin === -1 ? html.length : fin);
}

m.seccion('el navegador pinta los números del servidor, no los suyos');
{
  /* Un navegador que sólo ve la hoja reciente —dos proyectos, un desperdicio—
   * y un servidor que vio las dos: nueve proyectos y veinte desperdicios.
   * Lo que tiene que salir en pantalla es lo del servidor. */
  const html = pantalla({
    stock: { 'A|||B': { cat:'A', name:'B', warehouseQty: 5, availableQty: 5, siteQty: 0, wasted: 0 } },
    movements: [ { moveType:'EXIT', project:'DECK A', totalCost: 3 },
                 { moveType:'WASTE', project:'DECK B', totalCost: 7 } ],
    totales: { proyectos: 9, wasteRows: 20, wastePriced: 11, wasteCost: 1234 }
  });

  const proj = tarjeta(html, 'Active Projects');
  m.check('Active Projects enseña los 9 del servidor, no los 2 que ve el navegador',
    proj && /<div class="val">9</.test(proj), proj);

  const waste = tarjeta(html, 'Waste Cost');
  m.check('Waste Cost enseña «11 of 20», contado sobre las dos hojas',
    waste && waste.indexOf('11 of 20 waste records priced') !== -1, waste);
  m.check('...y el dinero es el del servidor',
    waste && waste.indexOf('$1,234') !== -1, waste);
}

m.seccion('y si no han llegado, cuenta como antes — corto, no roto');
{
  /* Entre desplegar un archivo y el otro, y hasta el primer guardado, los
   * totales llegan en `null`. La tarjeta no puede quedarse vacía. */
  const html = pantalla({
    stock: { 'A|||B': { cat:'A', name:'B', warehouseQty: 5, availableQty: 5, siteQty: 0, wasted: 0 } },
    movements: [ { moveType:'EXIT',  project:'DECK A' },
                 { moveType:'EXIT',  project:'deck  a' },   // la misma obra, escrita por otra persona
                 { moveType:'EXIT',  project:'GENERIC' },    // no es una obra
                 { moveType:'WASTE', project:'DECK B', totalCost: 7 },
                 { moveType:'WASTE', project:'DECK B' } ],
    totales: null
  });

  const proj = tarjeta(html, 'Active Projects');
  m.check('sin totales se cuenta aquí, y sale 2 — GENERIC fuera, y las dos ' +
          'formas de escribir DECK A son una',
    proj && /<div class="val">2</.test(proj), proj);

  const waste = tarjeta(html, 'Waste Cost');
  m.check('y el respaldo sigue siendo honesto con lo que no sabe: «1 of 2»',
    waste && waste.indexOf('1 of 2 waste records priced') !== -1, waste);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('«with stock» es lo que hay, no lo que se puede sacar');
{
  /* Los tres casos que importan, y el del medio es el fallo:
   *   · 5 en el estante, nada reservado      → cuenta
   *   · 43 en el estante, las 43 reservadas  → CUENTA. Está ahí.
   *   · 0 en el estante                      → no cuenta */
  const html = pantalla({
    stock: {
      'A|||LIBRE':    { cat:'A', name:'LIBRE',    warehouseQty: 5,  availableQty: 5,  siteQty: 0, wasted: 0 },
      'A|||RESERVADO':{ cat:'A', name:'RESERVADO',warehouseQty: 43, availableQty: 0,  siteQty: 0, wasted: 0 },
      'A|||VACIO':    { cat:'A', name:'VACIO',    warehouseQty: 0,  availableQty: 0,  siteQty: 0, wasted: 0 }
    },
    movements: [], totales: null
  });

  const sku = tarjeta(html, 'SKUs Tracked');
  m.check('de tres materiales, dos tienen existencias — el reservado entero también',
    sku && sku.indexOf('2 with stock') !== -1, sku);
  m.check('...y SKUs Tracked sigue contándolos todos, incluido el que está a cero',
    sku && /<div class="val">3</.test(sku), sku);
}

m.fin();
