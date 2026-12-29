// MU-61 · LA DEUDA TIENE QUE SOBREVIVIR EL VIAJE ENTERO, NO SÓLO EXISTIR.
//
// Jose, 29 de diciembre de 2026, con 24 pantallas que salieron de un material
// que nunca tuvo ninguna: *"me dice que sí hay un problema... hay que buscar
// la forma de saber qué es lo que pasa."*
//
// `test-adjust-ve-el-rojo.js` ya mide que la deuda se CALCULA y se apunta como
// número. Este archivo mide la otra mitad, que es donde de verdad se perdía:
// que **llegue a la pantalla**. Son cosas distintas y por eso son dos pruebas.
//
// ── DÓNDE MORÍA, QUE NO ES DONDE YO DIJE PRIMERO ────────────────────────────
//
// Escribí que el total conservaba el −24. No lo conserva: `totalEnEstantes_`
// acaba en `Math.max(0, t)`. Y medí la pantalla montando a mano un
// `warehouseQty: -24` que **el servidor no produce nunca** — una medición
// sobre un estado imposible, que demuestra lo que uno supuso y no lo que hace
// la app. Este archivo existe en parte para que eso no se repita: aquí no se
// monta ningún estado, se monta un HISTORIAL y se deja que el código haga el
// resto del camino él solo.
//
// El camino real, y son cuatro tramos:
//
//   1. `refreshDerivedSheets_` escribe LIVE_STOCK. Tenía `if (q > 0)`, así que
//      **la fila del estante en rojo no se escribía**. Aquí moría.
//   2. `buildStockFromDerivedSheets_` lee esa hoja — y es el camino NORMAL de
//      arranque de la app, no el de respaldo. Sin fila, no hay deuda.
//   3. `applyReservationsAndFinalize_` termina la ficha. Lo llaman los DOS
//      caminos, así que es donde los dos tienen que acabar diciendo lo mismo.
//   4. `_readAdjust`, en la pantalla, que es quien tiene que poder corregirlo.
//
// Con que falte un tramo, la pantalla que arregla cuentas lee 0 y contesta
// «✓ The count matches. There is nothing to correct» sobre un material con 24
// unidades de más fuera del almacén.
//
// ── LO QUE SE MIDE DE PASO, Y VALE TANTO COMO LO DEMÁS ──────────────────────
//
// Que los dos caminos de stock den el MISMO número. Antes de hoy la pregunta
// no se podía ni hacer —LIVE_STOCK no tenía nunca una fila negativa— y en
// cuanto empieza a tenerla, el camino rápido sumaría +10 donde el completo
// suma 0, porque uno se saltaba lo negativo y el otro lo resta y pone suelo.
// Ese desacuerdo es, palabra por palabra, el fallo que este proyecto lleva un
// año desmontando: dos cosas que tienen que coincidir sin que nada lo obligue.
//
// Uso:  node tools/test-la-deuda-llega-a-la-pantalla.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const HT = A.fuente('html');
const m  = A.marcador('la deuda llega a la pantalla');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

// ── Hojas de mentira, éstas con escritura ───────────────────────────────────
// `refreshDerivedSheets_` no sólo lee: vacía LIVE_STOCK y la vuelve a escribir
// de una sola llamada. Sin setValues/clearContents de verdad no hay forma de
// mirar QUÉ se escribió, que es justo lo que aquí hace falta.
/* ── EL APÓSTROFO, QUE CASI ME HACE PERSEGUIR UN FALLO QUE NO EXISTÍA ────────
 *
 * La app escribe estas hojas con `textSafeRow_`, que antepone un apóstrofo a
 * cada celda para que Sheets no reinterprete «07-6329» como una fecha. En
 * Sheets ese apóstrofo **no es parte del valor**: es la marca de «esto es
 * texto», y `getValues()` devuelve `C2B`, no `'C2B`.
 *
 * Un simulacro que lo guarde tal cual miente en la dirección peor: la primera
 * corrida daba `{"'C2B": -24}` y nueve comprobaciones en rojo que parecían un
 * fallo del producto. Lo era del simulacro. Así que aquí se quita al escribir,
 * que es lo que hace la hoja de verdad. */
function sinApostrofo(c){
  return (typeof c === 'string' && c.charAt(0) === "'") ? c.slice(1) : c;
}

function Hoja(nombre, filas){
  this.nombre = nombre;
  this.rows   = (filas || []).map(r => r.slice());
}
Hoja.prototype.getName       = function(){ return this.nombre; };
Hoja.prototype.getMaxColumns = function(){ return AC_W; };
Hoja.prototype.getLastRow    = function(){
  let n = 0;
  this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n;
};
Hoja.prototype.getLastColumn = function(){ return AC_W; };
Hoja.prototype.clearContents = function(){ this.rows = []; return this; };
Hoja.prototype.getDataRange  = function(){
  const self = this;
  return {
    getValues: () => self.rows.map(r => r.slice()),
    setValues: (v) => { self.rows = v.map(r => r.map(sinApostrofo)); }
  };
};
Hoja.prototype.getRange = function(fila, col, nf, nc){
  const self = this;
  return {
    getValues: function(){
      const out = [];
      for (let i = 0; i < (nf || 1); i++){
        const r = self.rows[fila - 1 + i] || [];
        const f = [];
        for (let j = 0; j < (nc || 1); j++) f.push(r[col - 1 + j] === undefined ? '' : r[col - 1 + j]);
        out.push(f);
      }
      return out;
    },
    setValues: function(v){
      v.forEach(function(r, i){
        const destino = fila - 1 + i;
        while (self.rows.length <= destino) self.rows.push(new Array(AC_W).fill(''));
        r.forEach(function(c, j){ self.rows[destino][col - 1 + j] = sinApostrofo(c); });
      });
      return this;
    },
    setValue: function(x){ return this.setValues([[x]]); },
    setNumberFormat: function(){ return this; },
    setFontWeight:   function(){ return this; },
    setBackground:   function(){ return this; }
  };
};

/** Una fila del archivo, por las posiciones de AC. */
function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts   || new Date(2026, 0, 1);
  r[1]  = o.cat  || 'SCREEN';
  r[2]  = o.name || 'RIVER MEADOWS 3060 S';
  r[5]  = o.qty === undefined ? 1 : o.qty;
  r[6]  = 'UNIT';
  r[7]  = o.ts   || new Date(2026, 0, 1);
  r[8]  = o.src  || '';
  r[13] = o.proj || '';
  r[17] = o.dest || '';
  r[18] = o.type || 'ENTRY';
  r[22] = o.movId || ('MV-' + Math.random().toString(36).slice(2, 8).toUpperCase());
  return r;
}

/** La caja del servidor: las hojas, y los tres tramos de servidor de verdad. */
function servidor(filasArchivo){
  const live    = new Hoja('LIVE_STOCK',        []);
  const site    = new Hoja('SITE_STOCK',        []);
  const waste   = new Hoja('WASTE_STOCK',       []);
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(filasArchivo || []));
  const history = new Hoja('ARCHIVE_HISTORY',   [CAB]);

  const hojas = {
    LIVE_STOCK: live, SITE_STOCK: site, WASTE_STOCK: waste,
    MASTER_ARCHIVE_V3: archive, ARCHIVE_HISTORY: history,
    RESERVATIONS: new Hoja('RESERVATIONS', []), MATERIAL_LOCKS: new Hoja('MATERIAL_LOCKS', [])
  };
  const ss = { getSheetByName: (n) => hojas[n] || null, getSheets: () => Object.keys(hojas).map(k => hojas[k]) };

  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat, parseInt,
    Logger: { log: () => {} },
    Utilities: { formatDate: () => '01/01/2026 00:00' },
    Session:   { getScriptTimeZone: () => 'UTC' },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    __ss: ss, __live: live
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC']), ctx);

  /* Los dobles son todos de ESCRITURA EN OTRAS HOJAS o de configuración, nunca
   * de la cuenta: `auditLog_` escribe un registro, los `ensure*Sheet_` crean
   * hojas que aquí ya existen, y `getActiveLocksMap_`/`reservedQtyFromRacks_`
   * son las reservas, que son otra pregunta. Lo que se mide —qué filas se
   * escriben y qué números salen— corre entero. */
  vm.runInContext(A.levantar(GS, [
    'refreshDerivedSheets_', 'buildStockFromDerivedSheets_',
    'applyReservationsAndFinalize_', 'aplicarAEstantes_', 'totalEnEstantes_',
    'saldarEstantes_', 'historyValues_', 'getMaterialId', 'normalizeString',
    'round2_', 'textCell_', 'textSafeRow_', 'anotarRotulo_'
  ], {
    dobles: ['auditLog_', 'ensureWasteSheet_', 'ensureArchiveHistorySheet_',
             'describeMatIdFixes_', 'getActiveLocksMap_', 'reservedQtyFromRacks_',
             'loadConfig', 'companySettings_']
  }), ctx);
  vm.runInContext(`
    function auditLog_(){}
    function describeMatIdFixes_(){ return ''; }
    function ensureWasteSheet_(ss){ return ss.getSheetByName('WASTE_STOCK'); }
    function ensureArchiveHistorySheet_(ss){ return ss.getSheetByName('ARCHIVE_HISTORY'); }
    function getActiveLocksMap_(){ return {}; }
    function reservedQtyFromRacks_(){ return 0; }
    function loadConfig(){ return {}; }
    function companySettings_(){ return {}; }
  `, ctx);

  return {
    corre: (expr) => vm.runInContext(expr, ctx),
    filasLive: () => live.rows.map(r => r.slice())
  };
}

/** La caja de la pantalla: `_readAdjust` y `_syncAdjustCount` de verdad, con
 *  el stock que acabe de salir del servidor. */
function pantalla(stock, cat, name, rack, contado){
  const campos = {
    mType: { value: cat }, mName: { value: name },
    adjRack: { value: rack }, adjCounted: { value: contado },
    adjReason: { value: 'A movement was never recorded' }, mComm: { value: '' },
    adjSays:  { textContent: '', className: '' },
    adjDelta: { textContent: '', className: '' }
  };
  const ctx = vm.createContext({
    String, Number, Object, Math, JSON, console, isFinite, parseFloat, parseInt,
    stockData: stock,
    currentMoveType: 'ADJUST',
    document: { getElementById: (id) => campos[id] || null },
    campos
  });
  vm.runInContext(A.levantar(HT, ['_readAdjust', '_syncAdjustCount', '_normKey'],
    { dobles: ['_syncMoveMatTotal'] }), ctx);
  vm.runInContext('function _syncMoveMatTotal(){}', ctx);
  return {
    lee:  () => vm.runInContext('_readAdjust()', ctx),
    pinta: () => { vm.runInContext('_syncAdjustCount()', ctx); return campos; }
  };
}

/* El caso de Jose, y el único historial que hace falta: una salida de 24 de un
 * estante donde nunca entró nada. Las entradas estaban bajo otros dos nombres
 * — ver MU-59; para ESTE material no hay ni una. */
const HISTORIAL_DE_JOSE = [ fila({ type: 'EXIT', src: 'C2B', qty: 24, proj: 'RIVER MEADOWS' }) ];
const MAT = 'SCREEN|||RIVER MEADOWS 3060 S';

// ════════════════════════════════════════════════════════════════════════════
m.seccion('tramo 1 · la hoja derivada escribe el estante en rojo');
{
  const s = servidor(HISTORIAL_DE_JOSE);
  s.corre('refreshDerivedSheets_(__ss)');
  const filas = s.filasLive();

  /* La fila negativa es el tramo que faltaba. Sin ella no hay nada que medir
   * más adelante, así que si esto se pone rojo, lo de abajo miente. */
  const neg = filas.filter(r => Number(r[4]) < 0);
  m.check('LIVE_STOCK tiene la fila del estante en deuda',
    neg.length === 1, filas);
  m.check('...y dice CUÁL estante y cuánto debe',
    neg.length === 1 && String(neg[0][3]).toUpperCase() === 'C2B' && Number(neg[0][4]) === -24,
    neg[0]);

  /* Y AQUÍ NO TOCA FILA DE CERO, que es lo que yo escribí mal la primera vez.
   * La salida de 24 fue a una obra, así que este material SÍ está en algún
   * sitio: su constancia está en SITE_STOCK y `enObra` lo sabe. La fila de
   * cero es para el material que no tiene nada en ninguna parte. */
  const cero = filas.filter(r => Number(r[4]) === 0 && !String(r[3] || '').trim());
  m.check('y no se le inventa una fila de cero: está en obra, y eso ya consta',
    cero.length === 0, filas);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('tramo 1 bis · la deuda no le quita al material su fila de cero');
{
  /* LA DECISIÓN DEL 19/12 SIGUE EN PIE, y ésta es la que la pone a prueba: un
   * ajuste a la baja sobre un estante vacío deja deuda y NADA más — ni obra ni
   * merma. El material no tiene nada en ninguna parte, así que le toca su fila
   * de «existo y no tengo nada», la que sostiene «Zero Stock» y `SKUs
   * Tracked`.
   *
   * Si la fila de la deuda se hubiera llevado el `puesto`, este material
   * desaparecería de las dos — que es exactamente el fallo que aquella nota
   * vino a cerrar. Lleva DOS filas, y las dos dicen algo distinto y cierto. */
  const s = servidor([ fila({ type: 'ADJUST', src: 'C2B', qty: 24 }) ]);
  s.corre('refreshDerivedSheets_(__ss)');
  const filas = s.filasLive();

  const neg  = filas.filter(r => Number(r[4]) < 0);
  const cero = filas.filter(r => Number(r[4]) === 0 && !String(r[3] || '').trim());
  m.check('está la fila de la deuda', neg.length === 1, filas);
  m.check('...y también la de «existo y no tengo nada»', cero.length === 1, filas);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('tramo 2 · el camino normal de arranque la encuentra');
{
  const s = servidor(HISTORIAL_DE_JOSE);
  s.corre('refreshDerivedSheets_(__ss)');
  const stock = s.corre('buildStockFromDerivedSheets_(__ss)');

  m.check('el material existe aunque no tenga nada en ningún estante',
    !!stock[MAT], Object.keys(stock));
  m.check('la deuda llega como número y por estante',
    stock[MAT] && stock[MAT].warehouseDebts && stock[MAT].warehouseDebts['C2B'] === -24,
    stock[MAT] && stock[MAT].warehouseDebts);

  /* Y NO como estante. Un estante en rojo no es un sitio donde haya algo: es
   * la prueba de que salió más de lo que entró. Si entrara en
   * `warehouseLocs`, lo recorrería media app —cada suma, cada pintado, cada
   * exportación— como si fuera una ubicación con existencias. */
  m.check('...y no se cuela entre los estantes con existencias',
    stock[MAT] && !Object.prototype.hasOwnProperty.call(stock[MAT].warehouseLocs, 'C2B'),
    stock[MAT] && stock[MAT].warehouseLocs);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('tramo 3 · los dos caminos dicen el mismo número');
{
  /* EL TRAMO QUE NADIE PEDÍA Y QUE HABRÍA DOLIDO. Con un estante bueno y otro
   * en deuda, el camino rápido se saltaba lo negativo (+10) y el completo lo
   * resta y pone suelo (0). Mientras LIVE_STOCK no tuvo nunca una fila
   * negativa la pregunta no se podía hacer; desde que la tiene, hay que
   * contestarla, y la respuesta tiene que ser la misma por los dos lados. */
  const conLasDos = [
    fila({ type: 'ENTRY', dest: 'B6A', qty: 10 }),
    fila({ type: 'EXIT',  src:  'C2B', qty: 24 })
  ];
  const s = servidor(conLasDos);
  s.corre('refreshDerivedSheets_(__ss)');

  const total = s.corre('(function(){ var st = buildStockFromDerivedSheets_(__ss);' +
                        ' applyReservationsAndFinalize_(st, {});' +
                        ' return st["' + MAT + '"]; })()');

  m.check('el total queda en 0 y no en 10: la deuda se resta antes del suelo',
    total.warehouseQty === 0, total.warehouseQty);
  m.check('el estante bueno sigue entero',
    total.warehouseLocs['B6A'] === 10, total.warehouseLocs);
  m.check('y la deuda sobrevive a `applyReservationsAndFinalize_`',
    total.warehouseDebts['C2B'] === -24, total.warehouseDebts);

  /* El merge y no el pisotón: esta función la llaman los dos caminos, y el
   * rápido trae las deudas ya separadas, con lo que `saldarEstantes_` no
   * encuentra nada que saldar. Pisar el campo las borraría justo en el camino
   * normal de arranque — el que usa la app el 99 % de las veces. */
  m.check('...que es el camino por el que arranca la app, no el de respaldo',
    Object.keys(total.warehouseDebts).length === 1, total.warehouseDebts);

  /* Y el número imposible se sigue apuntando donde alguien lo mire. Esto es
   * C-02 y no se toca: el arreglo de hoy le da a la deuda un camino propio, no
   * le quita el recibo. */
  m.check('el informe de calidad sigue teniendo su constancia',
    (total._errors || []).join(' ').indexOf('NEG@C2B=-24') !== -1 ||
    (total._errors || []).join(' ').indexOf('NEG_TOTAL_WAREHOUSE') !== -1,
    total._errors);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('tramo 4 · ⚖ Adjust lee el rojo y ofrece la corrección entera');
{
  const s = servidor(HISTORIAL_DE_JOSE);
  s.corre('refreshDerivedSheets_(__ss)');
  const stock = s.corre('(function(){ var st = buildStockFromDerivedSheets_(__ss);' +
                        ' applyReservationsAndFinalize_(st, {}); return st; })()');

  const p = pantalla(stock, 'SCREEN', 'RIVER MEADOWS 3060 S', 'C2B', '0');
  const a = p.lee();

  m.check('«The app says» dice −24, no 0',
    a.says === -24, a.says);
  m.check('contar 0 da un ajuste de +24',
    a.delta === 24, a.delta);

  /* LA MENTIRA QUE SE QUITA. `knownRack` en false dispara «the app has no X at
   * that rack at all — check the rack before saving», que manda a revisar el
   * número de estante. Aquí el estante está BIEN: lo que falta es una entrada
   * que nadie apuntó. Gastar en eso el único aviso de la pantalla es peor que
   * no avisar. */
  m.check('la app NO dice que no conozca ese estante: lo conoce, y sabe qué pasó',
    a.knownRack === true, a.knownRack);
  m.check('y marca el caso como deuda, que es lo que cambia la frase',
    a.debt === true, a.debt);

  const c = p.pinta();
  m.check('el veredicto ya no es «✓ The count matches»',
    c.adjDelta.textContent.indexOf('matches') === -1, c.adjDelta.textContent);
  m.check('dice que va a sumar 24',
    /\+\s*24\b/.test(c.adjDelta.textContent), c.adjDelta.textContent);
  m.check('explica por qué el estante está en rojo, sin mandar a revisar el estante',
    /left it than ever arrived/.test(c.adjDelta.textContent) &&
    c.adjDelta.textContent.indexOf('check the rack') === -1,
    c.adjDelta.textContent);
  m.check('y el número se pinta en rojo: el signo menos solo se pierde',
    /\bdeuda\b/.test(c.adjSays.className), c.adjSays.className);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('un estante normal no cambia en nada');
{
  /* La otra mitad del trabajo de esta prueba: que el arreglo no se note en el
   * caso de siempre, que es el 99 %. */
  const s = servidor([ fila({ type: 'ENTRY', dest: 'B6A', qty: 40 }) ]);
  s.corre('refreshDerivedSheets_(__ss)');
  const stock = s.corre('(function(){ var st = buildStockFromDerivedSheets_(__ss);' +
                        ' applyReservationsAndFinalize_(st, {}); return st; })()');

  const p = pantalla(stock, 'SCREEN', 'RIVER MEADOWS 3060 S', 'B6A', '38');
  const a = p.lee();
  m.check('«The app says» sigue siendo lo que hay en el estante',
    a.says === 40, a.says);
  m.check('contar 38 sigue dando −2',
    a.delta === -2, a.delta);
  m.check('y no hay ninguna deuda que marcar',
    a.debt === false && Object.keys(stock[MAT].warehouseDebts).length === 0,
    stock[MAT].warehouseDebts);

  const c = p.pinta();
  m.check('el aviso de «esto no es Waste» sigue en su sitio',
    /use Waste/.test(c.adjDelta.textContent), c.adjDelta.textContent);
  m.check('y el número no se pinta en rojo',
    !/\bdeuda\b/.test(c.adjSays.className), c.adjSays.className);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('un estante que no existe sigue avisando de que no existe');
{
  /* El aviso que había tiene que seguir funcionando donde SÍ es verdad, o el
   * arreglo de hoy habría cambiado una mentira por otra. */
  const s = servidor([ fila({ type: 'ENTRY', dest: 'B6A', qty: 40 }) ]);
  s.corre('refreshDerivedSheets_(__ss)');
  const stock = s.corre('(function(){ var st = buildStockFromDerivedSheets_(__ss);' +
                        ' applyReservationsAndFinalize_(st, {}); return st; })()');

  const p = pantalla(stock, 'SCREEN', 'RIVER MEADOWS 3060 S', 'Z9Z', '5');
  const a = p.lee();
  m.check('un estante sin nada de este material no se conoce',
    a.knownRack === false && a.debt === false, { k: a.knownRack, d: a.debt });
  m.check('...y la pantalla sigue mandando a revisar el estante',
    /check the rack/.test(p.pinta().adjDelta.textContent));
}

m.fin();
