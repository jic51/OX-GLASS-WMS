// EL ROBOT · usa la app sin parar, con datos feos a propósito, y cuando algo
// se rompe entrega la secuencia MÁS CORTA que lo rompe.
//
// Idea de Jose (28/09): *"agentes que hagan entries con materiales inventados en
// tiempos aleatorios, agentes que corrijan materiales, agentes que auditen"*. Y
// el 30/12, la pregunta que decidió cómo está hecho esto:
//
//   > *"¿cómo sabremos que es lo que el robot encontró mal y por qué dice que
//   > está mal? Debe haber alguien que haga una segunda evaluación del error,
//   > ¿verdad? Alguien que proponga una respuesta y alguien que evalúe si la
//   > corrección es correcta."*
//
// ── LA RESPUESTA, Y POR QUÉ NINGUNO DE ESOS TRES ES UN AGENTE ───────────────
//
// **1. EL ROBOT NO OPINA.** No dice nunca «esto está mal». Sólo hace cosas. Quien
// dice que algo está mal son LAS INVARIANTES, y lo dicen porque se rompió una
// regla escrita de antemano: «las dos formas de contar las existencias tienen
// que dar lo mismo». Eso no es un juicio, son dos números que deben ser iguales
// y no lo son. No hace falta una segunda opinión sobre una resta.
//
// **2. LA SEGUNDA EVALUACIÓN ES LA REDUCCIÓN, no otro revisor.** Cuando una
// invariante salta después de mil operaciones, la pregunta de Jose —*¿por qué
// dice que está mal?*— no se contesta razonando: se contesta **quitando cosas**.
// El robot vuelve a correr la misma semilla con la mitad de las operaciones, y
// con la mitad de esa mitad, hasta quedarse con la secuencia más corta que
// todavía rompe. Lo que se entrega no es «creo que hay un fallo»: son **tres
// operaciones y un número que no cuadra**. Eso se puede discutir; una opinión
// de un agente, no.
//
//    Y la reducción tiene un efecto que no se ve venir: **la mayoría de los
//    falsos hallazgos se mueren solos ahí**. Si algo no se reproduce al
//    repetirlo, no era un fallo — era ruido, y se ha ido sin que nadie tuviera
//    que debatirlo.
//
// **3. QUIÉN EVALÚA SI LA CORRECCIÓN ES CORRECTA: la prueba.** La regla de este
// proyecto, escrita en `docs/AGENTES-DE-PRUEBA.md` antes de que existiera este
// archivo:
//
//    > Es un ERROR (V1) si se puede escribir una prueba que falle hoy y pase
//    > después. Si no se puede, es una MEJORA (V2).
//
//    Una corrección es correcta cuando la prueba que fallaba pasa **y las otras
//    265 siguen pasando**. Eso no es la opinión de nadie: es una medida. Y
//    funciona — hoy mismo, cuatro cosas de las invariantes las cazaron las
//    pruebas y no yo: que comparaba sólo la bodega, que el disparador era una
//    puerta abierta, que la gratis no puede instalarlo, y que la pestaña nueva
//    salía sin formato.
//
// **DONDE SÍ HACE FALTA ALGUIEN:** decidir si lo encontrado merece arreglarse
// ahora. Eso es de Jose, y ninguna máquina debería quitárselo.
//
// ── CÓMO SE USA ────────────────────────────────────────────────────────────
//
//   node tools/robot.js                    1.000 operaciones, semilla al azar
//   node tools/robot.js --ops 5000         más largo
//   node tools/robot.js --semilla 12345    repite una tanda EXACTA
//   node tools/robot.js --sin-reducir      no reduce (para ver la tanda entera)
//   node tools/robot.js --feo 0            sin datos feos
//
// La semilla sale impresa SIEMPRE, también cuando todo va bien. Una tanda que
// no se puede repetir es una tanda que no sirvió para nada.

const vm = require('vm');
const A  = require('./andamio.js');
const { Hoja, Libro, CABECERA, AC_WIDTH } = require('./hoja-falsa.js');

let GS = A.fuente('gs');

/* ── EL SABOTAJE · cómo se sabe que el robot sirve para algo ────────────────
 *
 * Seis tandas en verde no demuestran nada si el robot es incapaz de encontrar
 * un fallo. Una alarma que nunca suena y una alarma rota se ven igual.
 *
 * `--sabotaje` vuelve a meter, SÓLO EN MEMORIA y sólo para esa tanda, el fallo
 * de verdad del 29/12: `refreshDerivedSheets_` escribía únicamente las filas
 * con cantidad positiva, así que una deuda de estante se perdía por el camino
 * de las hojas derivadas y valía 0 por un lado y −24 por el otro.
 *
 * Si con el sabotaje el robot sigue diciendo que todo cuadra, **el que está
 * roto es el robot**, y eso hay que saberlo antes de confiar en un verde. */
const LINEA_BUENA =
  "      else if (q < 0) { liveRows.push([item.cat, item.name, item.project, (rotulos[loc] || loc), q, item.unit]); }";

function sabotear(src) {
  if (src.indexOf(LINEA_BUENA) === -1) {
    console.error('\n  No encuentro la línea que sabotear. El código cambió:\n' +
                  '  busca `else if (q < 0)` en refreshDerivedSheets_ y actualiza LINEA_BUENA.\n');
    process.exit(2);
  }
  return src.replace(LINEA_BUENA,
    '      // SABOTEADO a propósito (--sabotaje): el fallo del 29/12, la fila negativa que no se escribía.');
}

if (process.argv.indexOf('--sabotaje') !== -1) GS = sabotear(GS);

// ── EL AZAR, QUE TIENE QUE SER REPETIBLE ────────────────────────────────────
//
// `Math.random()` no sirve aquí ni un segundo: sin poder repetir la tanda, un
// fallo encontrado a las 3 de la mañana es un fallo perdido. Esto es un
// generador con semilla; la misma semilla da exactamente la misma tanda.
function dado(semilla) {
  let s = semilla >>> 0;
  return function () {
    s += 0x6D2B79F5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CATEGORIAS = ['SCREEN', 'BONEYARD', 'WINDOW', 'DOOR', 'GLASS'];
const ESTANTES   = ['A1B', 'A4B', 'A5C', 'B6A', 'C2B', 'C6A', 'D3A'];
const OBRAS      = ['MAPLE STREET REMODEL', 'CEDAR RIDGE LOT 9', 'ELM COURT PHASE 2'];
const BASES      = ['SCREENS - MAPLE STREET', 'ACC STUDENT', 'TRANSOM SH', 'CO1 PANEL',
                    'SH1421', 'ECHO437', 'SWE PANEL', 'A-680 80 SERIES'];

/* ── LOS DATOS FEOS, QUE SON MEDIO ROBOT ─────────────────────────────────────
 *
 * Un robot que teclea nombres bonitos encuentra fallos que ya no existen. Los
 * tres peores de este año salieron de un dato raro que a nadie se le ocurre
 * escribir a propósito: `07-6329` convertido en fecha (y el material
 * desapareciendo del stock), `SREENS` sin la C, y `|||` que es el separador
 * interno del identificador de material.
 *
 * Uno de cada diez, por defecto. Más que eso y el robot deja de parecerse a una
 * bodega; menos, y no llega nunca a la esquina donde vive el fallo. */
const FEOS = [
  '07-6329', '0012', '1/2', '2.5', '=SUM(A1:A2)', 'ÁÉÍÓÚ ÑÑ', "O'BRIEN PANEL",
  'A|||B', '  ESPACIOS  ', 'MUY'.repeat(100), '-5', 'NULL', 'true', '2026-01-01',
  '+1', '0', '00', '1E5', 'SCREENS – MAPLE STREET'   // guion largo, no el normal
];

function texto(r, feo) {
  if (r() < feo) return FEOS[Math.floor(r() * FEOS.length)];
  return BASES[Math.floor(r() * BASES.length)];
}

// ── EL MUNDO: UNA COPIA DE LA APP, ENTERA, EN MEMORIA ───────────────────────
function mundo() {
  const hojas = {
    MASTER_ARCHIVE_V3: new Hoja('MASTER_ARCHIVE_V3', [CABECERA]),
    ARCHIVE_HISTORY:   new Hoja('ARCHIVE_HISTORY',   [CABECERA]),
    LIVE_STOCK:        new Hoja('LIVE_STOCK',
      [['Category', 'Name', 'Project', 'Location', 'Qty', 'Unit']], 6),
    SITE_STOCK:        new Hoja('SITE_STOCK',
      [['Category', 'Name', 'Project', 'Qty', 'Unit']], 5),
    WASTED_STOCK:      new Hoja('WASTED_STOCK',
      [['Category', 'Name', 'Project', 'Qty', 'Unit']], 5)
  };
  const libro = new Libro(hojas);

  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat,
    RegExp, Error, isNaN,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => libro, flush: () => {} },
    Session: { getScriptTimeZone: () => 'UTC',
               getEffectiveUser: () => ({ getEmail: () => 'robot@example.invalid' }),
               getActiveUser:    () => ({ getEmail: () => 'robot@example.invalid' }) },
    Utilities: { formatDate: () => '', getUuid: () => 'uuid',
                 sleep: () => {}, base64Encode: v => String(v) },
    /* EL CANDADO SIEMPRE SE DA. Esta tanda es de un solo hilo, así que medir
     * aquí la concurrencia sería medir una mentira — para eso está
     * `test-concurrency`, que la mide de verdad. */
    LockService: { getScriptLock: () => ({ waitLock: () => true, releaseLock: () => {} }) },
    MailApp: { sendEmail: () => {} },
    PropertiesService: { getDocumentProperties: () => ({ getProperty: () => null,
                                                         setProperty: () => {} }) }
  });

  vm.runInContext(A.constantes(GS, [
    'SHEETS', 'AC', 'AC_WIDTH', 'TR', 'TRASH_WIDTH', 'INV_EJEMPLOS', 'INV_TOLERANCIA'
  ]), ctx);

  vm.runInContext(A.levantar(GS, [
    'addMovementsBatch_', 'runInvariants_',
    'buildStockSnapshot_', 'buildStockFromDerivedSheets_', 'refreshDerivedSheets_',
    'movementValues_', 'historyValues_', 'calculateStock',
    'getMaterialId', 'normalizeString', 'cleanDisplay_', 'safeStr_',
    'tipoDeMovimiento_', 'anotarRotulo_', 'aplicarAEstantes_', 'totalEnEstantes_',
    'saldarEstantes_', 'textCell_', 'textSafeRow_', 'readWidth_', 'ensureArchiveWidth_',
    'newMovId_', 'dedupeMovementIds_', 'uniqueMovId_', 'squashKey_',
    /* BORRAR. Es la operación que hacía falta y no estaba, y sin ella el robot
     * no puede llegar al fallo del 29/12: **la app de hoy no deja dejar un
     * estante en negativo por ninguna vía normal** —la salida sin existencias
     * se rechaza, el ajuste hacia abajo también—, así que una deuda sólo nace
     * de REESCRIBIR EL PASADO: borrar la entrada que puso 10 en un estante y
     * dejar viva la salida que sacó 10. Eso es exactamente lo que pasó en los
     * datos de Jose. Medido, no supuesto. */
    'deleteMovements', 'borrarFilasEnTanda_', 'findMovementById_',
    'ensureTrashSheet_', 'withStockLock_', 'requirePerm_'
  ], { dobles: [
    'ensureArchiveHistorySheet_', 'applyReservationsAndFinalize_', 'auditLog_',
    'refreshOrDefer_', 'loadConfig', 'getActiveLocksMap_', 'sugerirUbicacion_',
    'requireAuth_', 'requireOwnerContext_', 'adminNotifyEmail_', 'companySettings_',
    'logError_', 'notifyOnEntry_', 'guardarDocsCompartidos_'
  ] }), ctx);

  vm.runInContext(`
    function ensureArchiveHistorySheet_(ss){ return ss.getSheetByName('ARCHIVE_HISTORY'); }
    function auditLog_(){}
    function refreshOrDefer_(ss){ try { refreshDerivedSheets_(ss); } catch(e){} }
    /* EL CATÁLOGO DE LA BODEGA DEL ROBOT. Sin esto, la app rechaza TODO con
     * UNKNOWN_CATEGORY y el robot hace mil operaciones que no guardan nada —
     * que es exactamente lo que pasó en la primera tanda: 40 pasos, 0 filas.
     * Una bodega de verdad tiene su catálogo puesto; empezar sin él mediría el
     * primer minuto del producto, no el uso diario. */
    function loadConfig(){ return {
      locations:  __ESTANTES__.map(function(n){ return { name: n, type: 'RACK' }; }),
      categories: __CATEGORIAS__,
      projects:   __OBRAS__.map(function(n){ return { name: n }; }),
      suppliers: [], adminEmail: '' }; }
    function getActiveLocksMap_(){ return {}; }
    function sugerirUbicacion_(){ return null; }
    function requireAuth_(){ return { role:'ADMIN', email:'robot@example.invalid' }; }
    function requireOwnerContext_(){ return true; }
    function adminNotifyEmail_(){ return ''; }
    function companySettings_(){ return { name: 'Robot Warehouse' }; }
    function logError_(){}
    function notifyOnEntry_(){ return null; }
    function guardarDocsCompartidos_(){ return null; }
    function withStockLock_(f){ return f(); }
    function requirePerm_(){ return true; }
    function moverReservasDeTraslados_(){ return 0; }
    var MAX_BORRADO_POR_TANDA = 500;
  `.replace('__ESTANTES__',   JSON.stringify(ESTANTES))
     .replace('__CATEGORIAS__', JSON.stringify(CATEGORIAS))
     .replace('__OBRAS__',      JSON.stringify(OBRAS)), ctx);

  return {
    libro, ctx,
    guardar(movs) {
      return vm.runInContext(
        'addMovementsBatch_(SpreadsheetApp.getActiveSpreadsheet(), ' +
        'SpreadsheetApp.getActiveSpreadsheet().getSheetByName("MASTER_ARCHIVE_V3"), ' +
        JSON.stringify(movs) + ', { role:"ADMIN", email:"robot@example.invalid" }, {})', ctx);
    },
    refrescar() {
      return vm.runInContext('refreshDerivedSheets_(SpreadsheetApp.getActiveSpreadsheet())', ctx);
    },
    borrar(ids) {
      return vm.runInContext('deleteMovements({ movIds: ' + JSON.stringify(ids) +
        ' }, { role:"ADMIN", email:"robot@example.invalid" })', ctx);
    },
    /** Los MOV_ID vivos ahora mismo, para que el guion pueda elegir uno. */
    ids() {
      return vm.runInContext(
        'SpreadsheetApp.getActiveSpreadsheet().getSheetByName("MASTER_ARCHIVE_V3")' +
        '.getDataRange().getValues().slice(1).map(function(r){ return String(r[AC.MOV_ID]||""); })' +
        '.filter(function(v){ return v; })', ctx);
    },
    revisar() {
      return vm.runInContext('runInvariants_(SpreadsheetApp.getActiveSpreadsheet())', ctx);
    }
  };
}

// ── LAS OPERACIONES, COMO DATOS ─────────────────────────────────────────────
//
// Esto es lo que hace posible repetir y reducir: una operación es un objeto,
// no una llamada. El guion decide QUÉ hacer; `ejecutar` lo hace. Separarlos es
// lo que permite coger un guion de mil pasos, quedarse con tres, y volverlo a
// correr tal cual.
function guion(semilla, cuantas, feo) {
  const r = dado(semilla);
  const pasos = [];
  const conocidos = [];   // lo que el robot cree que ha metido, para sacarlo luego

  function unEstante() { return ESTANTES[Math.floor(r() * ESTANTES.length)]; }
  function unaCat()    { return CATEGORIAS[Math.floor(r() * CATEGORIAS.length)]; }

  for (let i = 0; i < cuantas; i++) {
    const d = r();

    if (d < 0.45 || !conocidos.length) {
      // ENTRADA. Lo más común en una bodega, y lo que crea material para lo demás.
      const m = { cat: unaCat(), name: texto(r, feo),
                  dest: unEstante(), qty: 1 + Math.floor(r() * 20) };
      conocidos.push({ cat: m.cat, name: m.name, loc: m.dest });
      pasos.push({ op: 'ENTRY', ...m });

    } else if (d < 0.65) {
      // SALIDA, a veces de donde no hay — que es justo el caso interesante.
      const c = conocidos[Math.floor(r() * conocidos.length)];
      pasos.push({ op: 'EXIT', cat: c.cat, name: c.name,
                   src: r() < 0.8 ? c.loc : unEstante(),
                   dest: OBRAS[Math.floor(r() * OBRAS.length)],
                   qty: 1 + Math.floor(r() * 25) });

    } else if (d < 0.8) {
      // TRASLADO entre estantes.
      const c = conocidos[Math.floor(r() * conocidos.length)];
      const a = unEstante();
      pasos.push({ op: 'TRANSFER', cat: c.cat, name: c.name,
                   src: c.loc, dest: a, qty: 1 + Math.floor(r() * 10) });
      c.loc = a;

    } else if (d < 0.9) {
      // AJUSTE, en las dos direcciones.
      const c = conocidos[Math.floor(r() * conocidos.length)];
      /* CON MOTIVO. Sin él la app lo rechaza —«ADJUST movements require a
       * reason»— y en la primera versión de este robot **todos** los ajustes
       * se caían ahí: una rama entera que parecía trabajar y no hacía nada.
       * Un robot con una operación muerta es un robot que dice verde sobre un
       * trozo de la app que no ha tocado. */
      /* EL SIGNO DEL AJUSTE NO ESTÁ EN LA CANTIDAD, está en QUÉ PUNTA lleva
       * el estante: `adjustDirection_` devuelve −1 si viene en el origen y +1
       * si viene en el destino. La primera versión de este robot mandaba
       * cantidades negativas con el estante siempre en el destino, así que un
       * `ADJUST −20` sobre un estante con 5 dejaba **25**. Segunda rama muerta
       * que parecía trabajar: todos los ajustes eran hacia arriba. */
      const baja = r() < 0.5;
      pasos.push({ op: 'ADJUST', cat: c.cat, name: c.name,
                   src:  baja ? c.loc : '',
                   dest: baja ? ''    : c.loc,
                   motivo: 'counted on the shelf',
                   qty: 1 + Math.floor(r() * 8) });

    } else if (d < 0.95) {
      /* BORRAR UN MOVIMIENTO, que es la operación que llega donde las otras no.
       *
       * Va por POSICIÓN y no por identificador: los MOV_ID nacen al ejecutar, y
       * un guion que los nombrara no se podría repetir ni reducir. `cual` es un
       * número entre 0 y 1 que al correr se convierte en «el que hace ese
       * tanto por ciento de los que existen ahora». Determinista, porque todo
       * lo anterior lo es. */
      pasos.push({ op: 'DELETE', cual: r() });

    } else {
      // REFRESCAR las hojas derivadas. Va como paso a propósito: el momento en
      // que se refresca es parte del estado, y el fallo del 29/12 vivía
      // exactamente en esa costura.
      pasos.push({ op: 'REFRESH' });
    }
  }
  return pasos;
}

function ejecutar(pasos) {
  const w = mundo();
  for (let i = 0; i < pasos.length; i++) {
    const p = pasos[i];
    try {
      if (p.op === 'REFRESH') { w.refrescar(); continue; }
      if (p.op === 'DELETE') {
        const ids = w.ids();
        if (ids.length) w.borrar([ids[Math.floor(p.cual * ids.length)]]);
        continue;
      }
      w.guardar([{
        moveType: p.op, category: p.cat, name: p.name, qty: p.qty,
        sourceLoc: p.src || '', destLoc: p.dest || '', project: '',
        comments: p.motivo || ''
      }]);
    } catch (e) {
      /* UNA NEGATIVA DEL SERVIDOR NO ES UN FALLO. La app rechaza salidas sin
       * existencias, sitios iguales en las dos puntas y categorías que no
       * conoce: eso es que funciona. Lo que importa es lo que queda DESPUÉS, y
       * de eso se encargan las invariantes. */
    }
  }
  const veredicto = w.revisar();
  return { mundo: w, veredicto };
}

/* ── LA REDUCCIÓN · la «segunda evaluación» que preguntaba Jose ──────────────
 *
 * Mil pasos no son un informe. Se corta por la mitad y se vuelve a correr; si
 * sigue rompiendo, la mitad sobraba. Se repite hasta que quitar cualquier cosa
 * lo arregla — y lo que queda es la respuesta a *«¿por qué dices que está mal?»*.
 *
 * Y aquí es donde se mueren solos los falsos hallazgos: lo que no se reproduce
 * al repetirlo no era un fallo, y se va sin que nadie lo discuta. */
/* ── EL PRIMER CORTE, QUE ES EL QUE HACE VIABLE TODO LO DEMÁS ───────────────
 *
 * Reducir a ciegas con un oráculo de 5 segundos no llega: la primera tanda se
 * quedó en 99 pasos tras dos minutos y medio, y 99 pasos no son un informe.
 *
 * Pero el hallazgo **dice de qué material habla**: «WINDOW|||ACC STUDENT @ C6A:
 * movements say 0, derived sheets say −2». Así que no hay que adivinar: se
 * tiran de golpe todos los pasos que no tocan ni ese material ni ese estante, y
 * se comprueba con UNA repetición que sigue rompiendo. De 150 a un puñado en un
 * intento, y la reducción ciega empieza ya desde algo pequeño.
 *
 * Si el corte no rompe, no se pierde nada: se sigue con la lista entera. Un
 * atajo que se comprueba no es un atajo, es una medida. */
function pistas(veredicto) {
  const nombres = {}, estantes = {};
  (veredicto.findings || []).forEach(f => {
    (f.examples || []).forEach(x => {
      const m = String(x).match(/^([^|]+)\|\|\|([^:@]+?)(?:\s+@\s+([^:]+))?:/);
      if (!m) return;
      nombres[m[2].trim().toUpperCase()] = true;
      if (m[3]) estantes[m[3].trim().toUpperCase()] = true;
    });
  });
  return { nombres, estantes };
}

function tocaLaPista(p, pis) {
  if (p.op === 'DELETE' || p.op === 'REFRESH') return true;   // posicionales: no se juzgan
  if (pis.nombres[String(p.name || '').toUpperCase()]) return true;
  if (pis.estantes[String(p.src || '').toUpperCase()]) return true;
  if (pis.estantes[String(p.dest || '').toUpperCase()]) return true;
  return false;
}

function reducir(pasos, rompe, segundos, avisar) {
  let actual = pasos.slice();
  const hasta = Date.now() + (segundos || 120) * 1000;
  let repeticiones = 0;

  /* CON PRESUPUESTO, y esto no es pereza. Cada intento vuelve a correr la tanda
   * entera: unos 5 segundos para 150 pasos. Una reducción perfecta de mil pasos
   * son horas, y una respuesta de 20 pasos en dos minutos sirve mucho más que
   * una de 3 pasos mañana. Cuando se acaba el tiempo se entrega lo más corto
   * que se encontró, DICIENDO que no se terminó — una reducción a medias que se
   * presenta como completa haría creer que los pasos que quedan hacen falta. */
  if (avisar && avisar.pistas) {
    const corte = actual.filter(p => tocaLaPista(p, avisar.pistas));
    repeticiones++;
    if (corte.length && corte.length < actual.length && rompe(corte)) {
      actual = corte;
      if (avisar) avisar(actual.length, repeticiones);
    }
  }

  let trozo = Math.max(1, Math.floor(actual.length / 2));
  while (trozo >= 1 && Date.now() < hasta) {
    let i = 0, cambio = false;
    while (i < actual.length && Date.now() < hasta) {
      const prueba = actual.slice(0, i).concat(actual.slice(i + trozo));
      repeticiones++;
      if (prueba.length && rompe(prueba)) {
        actual = prueba; cambio = true;
        if (avisar) avisar(actual.length, repeticiones);
      } else i += trozo;
    }
    if (!cambio || trozo === 1) trozo = Math.floor(trozo / 2);
  }
  return { pasos: actual, repeticiones, completa: Date.now() < hasta };
}

// ── EL PROGRAMA ─────────────────────────────────────────────────────────────
function main() {
  const arg = (n, d) => {
    const i = process.argv.indexOf('--' + n);
    return i === -1 ? d : process.argv[i + 1];
  };
  const ops     = Number(arg('ops', 1000));
  const feo     = Number(arg('feo', 0.1));
  const reduce  = process.argv.indexOf('--sin-reducir') === -1;
  const semilla = Number(arg('semilla', (Math.random() * 1e9) | 0));

  console.log('\n\u001b[1mEL ROBOT\u001b[0m');
  console.log('  semilla   ' + semilla + '   \u001b[2m(--semilla ' + semilla +
              ' repite esta tanda exacta)\u001b[0m');
  console.log('  pasos     ' + ops);
  console.log('  datos feos ' + Math.round(feo * 100) + '%\n');

  const pasos = guion(semilla, ops, feo);
  const t0 = Date.now();
  const { veredicto } = ejecutar(pasos);
  const seg = ((Date.now() - t0) / 1000).toFixed(1);

  if (veredicto.ok) {
    console.log('  \u001b[32m\u2713\u001b[0m ' + ops + ' operaciones, ' +
                veredicto.rows + ' movimientos, ' + veredicto.checked +
                ' invariantes \u2014 todo cuadra  \u001b[2m(' + seg + 's)\u001b[0m');
    console.log('\n  \u001b[2mQue no encuentre nada no demuestra que no haya nada:' +
                ' demuestra que esta tanda no llegó allí.\n' +
                '  Otra semilla va por otro camino.\u001b[0m\n');
    process.exit(0);
  }

  console.log('  \u001b[31m\u2717 ' + veredicto.findings.length +
              ' invariante(s) rota(s)\u001b[0m  \u001b[2m(' + seg + 's)\u001b[0m\n');
  veredicto.findings.forEach(f => {
    console.log('  \u2500\u2500 ' + f.invariant + '  [' + f.severity + ']');
    console.log('     ' + f.summary);
    (f.examples || []).forEach(x => console.log('       \u2022 ' + x));
  });

  if (!reduce) { process.exit(1); }

  // La segunda evaluación: ¿se repite con menos?
  const rotas = v => (v.findings || []).map(f => f.invariant).sort().join(',');
  const firma = rotas(veredicto);
  const rompe = p => { try { return rotas(ejecutar(p).veredicto) === firma; }
                       catch (e) { return false; } };

  const presup = Number(arg('presupuesto', 120));
  console.log('\n  \u001b[2mreduciendo ' + pasos.length + ' pasos (hasta ' +
              presup + 's)\u2026\u001b[0m');
  const avisar = n => process.stdout.write('\r  \u001b[2m  ' + n + ' pasos\u2026     \u001b[0m');
  avisar.pistas = pistas(veredicto);
  const red = reducir(pasos, rompe, presup, avisar);
  const corto = red.pasos;

  console.log('\r\u001b[1m  ' + (red.completa
      ? 'LA SECUENCIA MÁS CORTA QUE LO ROMPE: '
      : 'LO MÁS CORTO QUE DIO TIEMPO A ENCONTRAR (se acabó el presupuesto): ') +
    corto.length + ' paso(s)\u001b[0m  \u001b[2m' + red.repeticiones +
    ' repeticiones\u001b[0m\n');
  corto.forEach((p, i) => {
    console.log('   ' + String(i + 1).padStart(3) + '. ' +
      (p.op === 'REFRESH' ? 'REFRESH'
        : p.op === 'DELETE' ? 'DELETE   borra el movimiento que hace el ' +
            Math.round(p.cual * 100) + '% de los que haya'
        : p.op.padEnd(9) + (p.cat + ' / ' + p.name).padEnd(44) +
          ' x' + String(p.qty).padStart(4) + '  ' +
          (p.src || '\u2014') + ' \u2192 ' + (p.dest || '\u2014')));
  });

  console.log('\n  \u001b[2mPara repetirlo tal cual:  node tools/robot.js --semilla ' +
              semilla + ' --ops ' + ops + ' --feo ' + feo + '\u001b[0m\n');
  process.exit(1);
}

if (require.main === module) main();
module.exports = { guion, ejecutar, reducir, dado, mundo, pistas, tocaLaPista };
