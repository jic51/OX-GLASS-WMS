// MU-60 y MU-62 · LOS DOS MOVIMIENTOS QUE NO PUEDEN SER CIERTOS.
//
// Jose, 29 de diciembre de 2026, mirando su propio registro de todo el año:
// *"también un exit de B6A a B6A"*, y *"muestra un exit de un rack a un bay,
// pero eso no es exit, es transfer, y fue hecho antes de que creemos ese tipo
// de movimiento."*
//
// Son dos cosas distintas con una misma forma —una salida que no sale— y por
// eso van en el mismo archivo:
//
//   MU-60 · `EXIT B6A → B6A`. Las dos puntas son el mismo sitio. No significa
//           nada, y aun así **restó una unidad**: es una de las tres salidas
//           que dejan `ACC STUDENT HOUSING` en −2. Busqué la regla que lo
//           impidiera y NO EXISTÍA, ni en el servidor ni en el formulario.
//           Se podía volver a guardar el mismo día que Jose lo encontró.
//
//   MU-62 · `EXIT C2B → JOE L. BAY`. El destino es un sitio suyo. El material
//           no salió: cambió de estante. Pero en abril la única forma de decir
//           «lo moví» era una salida, así que la app lo apuntó como salida… y
//           en agosto salió de verdad. **22 dentro, 44 fuera, −22.** Salió una
//           vez y está contado dos.
//
// ── LO QUE SE MIDE, Y POR QUÉ CADA UNO ES DE UN TIPO ────────────────────────
//
// MU-60 es una **regla de guardado**: se puede impedir, así que se impide. No
// mira el tipo de movimiento a propósito — atarlo a una lista de tipos sería
// otra lista que mantener al día, y esa lista ya creció una vez (cuando llegó
// TRANSFER), que es justo el origen de MU-62.
//
// MU-62 es un **hallazgo del revisor**: ya está escrito, y nadie puede afirmar
// qué se quería poner. Lo que se mide es que la app **reconozca la firma y la
// nombre**, y que NO ofrezca arreglarlo sola — «esto era un traslado» es una
// afirmación sobre la intención de quien lo escribió hace ocho meses.
//
// Uso:  node tools/test-de-un-sitio-al-mismo-sitio.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const HT = A.fuente('html');
const m  = A.marcador('de un sitio al mismo sitio');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

function Hoja(nombre, filas){
  this.nombre = nombre;
  this.rows   = (filas || []).map(r => r.slice());
}
Hoja.prototype.getName       = function(){ return this.nombre; };
Hoja.prototype.getMaxColumns = function(){ return AC_W; };
Hoja.prototype.getLastColumn = function(){ return AC_W; };
Hoja.prototype.getLastRow    = function(){
  let n = 0;
  this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n;
};
Hoja.prototype.getDataRange  = function(){
  const self = this;
  return { getValues: () => self.rows.map(r => r.slice()) };
};
Hoja.prototype.getRange = function(fila, col, nf, nc){
  const self = this;
  return { getValues: function(){
    const out = [];
    for (let i = 0; i < (nf || 1); i++){
      const r = self.rows[fila - 1 + i] || [];
      const f = [];
      for (let j = 0; j < (nc || 1); j++) f.push(r[col - 1 + j] === undefined ? '' : r[col - 1 + j]);
      out.push(f);
    }
    return out;
  } };
};

function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts   || new Date(2026, 3, 23);
  r[1]  = o.cat  || 'SCREEN';
  r[2]  = o.name || 'LGI DESERT EDGE TOWNHOMES B1';
  r[5]  = o.qty === undefined ? 22 : o.qty;
  r[6]  = 'UNIT';
  r[7]  = o.ts   || new Date(2026, 3, 23);
  r[8]  = o.src  === undefined ? '' : o.src;
  r[13] = o.proj || '';
  r[17] = o.dest === undefined ? '' : o.dest;
  r[18] = o.type || 'EXIT';
  r[22] = o.movId === undefined ? 'MV-ABC123' : o.movId;
  return r;
}

// ════════════════════════════════════════════════════════════════════════════
//  PARTE 1 — MU-60 · la regla que no existía
// ════════════════════════════════════════════════════════════════════════════

/* La regla se mide sobre EL CÓDIGO QUE SE GUARDA, no sobre una copia de ella
 * escrita aquí. Levantar `addMovementsBatch_` entero traería el candado, las
 * reservas, el coste medio y media app; lo que importa de esta regla es que
 * esté en el camino de guardado, antes de tocar nada, y que compare claves. */
const cuerpo = A.fnSrc(GS, 'addMovementsBatch_') || '';

m.seccion('MU-60 · la regla está en el camino de guardado');
{
  m.check('existe y rechaza por el mismo sitio',
    /SAME PLACE:/.test(cuerpo));

  /* COMPARA CLAVES, NO TEXTO. `B6A`, `b6a` y `B-6-A` son el mismo estante para
   * el resto de la app —`normalizeString` quita guiones y mayúsculas— así que
   * tienen que serlo también para esto. Comparar el texto crudo dejaría pasar
   * la misma fila escrita con un guion, que es la forma más fácil de colarla. */
  m.check('...comparando las claves normalizadas y no el texto escrito',
    /srcKey\s*&&\s*destKey\s*&&\s*srcKey\s*===\s*destKey/.test(cuerpo));

  /* Y NO MIRA EL TIPO. Si alguien le añade un `mt === 'EXIT'` delante, la regla
   * pasa a ser una lista de tipos que alguien tendrá que acordarse de ampliar
   * la próxima vez que nazca un tipo de movimiento. Ya pasó con TRANSFER. */
  const linea = (/if \(srcKey && destKey && srcKey === destKey\)[\s\S]{0,40}/.exec(cuerpo) || [''])[0];
  m.check('y no está atada a una lista de tipos de movimiento',
    !/mt\s*===/.test(linea), linea.trim().slice(0, 60));

  /* ANTES DE ESCRIBIR NADA. Una regla que rechazara después de mutar la foto
   * del stock dejaría la foto sucia para las filas siguientes del mismo lote. */
  const donde  = cuerpo.indexOf('SAME PLACE:');
  const muta   = cuerpo.indexOf('applyMovementToSnapshot_');
  m.check('y rechaza antes de tocar la foto del stock',
    donde !== -1 && muta !== -1 && donde < muta, { regla: donde, muta: muta });
}

m.seccion('MU-60 · lo que el mensaje tiene que decir');
{
  const msg = (/throw new Error\('SAME PLACE:[\s\S]{0,320}?\);/.exec(cuerpo) || [''])[0];

  m.check('dice CUÁL es el sitio, no sólo que coinciden',
    /\+\s*src\s*\+/.test(msg), msg.slice(0, 120));

  /* LAS DOS SALIDAS, porque son dos cosas distintas y la app no sabe cuál era:
   * o querías otro estante, o querías una obra. Un mensaje que sólo diga «no
   * puede ser» deja a alguien mirando un formulario sin saber qué tocar. */
  m.check('ofrece las dos salidas: otro estante, o decir a dónde va',
    /another rack/.test(msg) && /leaving the warehouse/.test(msg), msg.slice(0, 200));

  /* Sin id de error en el texto. Jose, 24/10: *"no debemos poner un id en el
   * mensaje porque no significa nada para el usuario."* */
  /* Y SE LEE BIEN SIN LA ETIQUETA. La pantalla le quita el «SAME PLACE:» antes
   * de enseñarla, así que la frase se usa de las dos formas: con etiqueta en el
   * registro y sin ella delante del usuario. La primera versión empezaba en
   * minúscula y el aviso quedaba «📍 the source and…», que se lee como una
   * frase cortada. Lo vi en el navegador, no aquí. */
  m.check('y se lee bien también sin la etiqueta, que es como la ve el usuario',
    /SAME PLACE: [A-Z]/.test(msg), msg.slice(0, 60));

  m.check('y no lleva ningún id dentro del texto',
    !/\[ID:/.test(msg) && !/\bID\b/.test(msg.replace('SAME PLACE:', '')), msg.slice(0, 80));
}

m.seccion('MU-60 · la pantalla lo cuenta como respuesta, no como avería');
{
  const manejador = A.fnSrc(HT, '_mismoSitio') || '';
  const puerta    = A.fnSrc(HT, '_errorConocido') || '';

  m.check('entra por la puerta única de los rechazos conocidos',
    /_mismoSitio\(err\)/.test(puerta), puerta);
  m.check('...y antes de `_shortStockFix`, que es más general',
    puerta.indexOf('_mismoSitio') < puerta.indexOf('_shortStockFix'));

  /* ÁMBAR Y NO ROJO. El 13/10 Jose grabó `UNKNOWN_LOCATION|P|B` en un toast
   * rojo y la app parecía rota cuando acababa de rechazar bien. Un rechazo
   * correcto no se pinta como un fallo. */
  m.check('avisa en ámbar, no en rojo',
    /'warn'/.test(manejador) && !/'error'/.test(manejador), manejador);
  m.check('y le quita la etiqueta de dentro antes de enseñarlo',
    /replace\(\/\^SAME PLACE/.test(manejador), manejador);
}

// ════════════════════════════════════════════════════════════════════════════
//  PARTE 2 — MU-62 · la firma que el revisor tiene que reconocer
// ════════════════════════════════════════════════════════════════════════════

/** El revisor de verdad, con las dos hojas y el catálogo dentro. */
function revisor(filas, ubicacionesDelCatalogo){
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(filas || []));
  const history = new Hoja('ARCHIVE_HISTORY',   [CAB]);
  const hojas = { MASTER_ARCHIVE_V3: archive, ARCHIVE_HISTORY: history };
  const ss = { getSheetByName: (n) => hojas[n] || null };

  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    __ubic: (ubicacionesDelCatalogo || []).map(n => ({ name: n, type: 'RACK' }))
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH', 'DQ_SIMILAR_CAP']), ctx);
  vm.runInContext(A.levantar(GS, [
    'runDataQualityScan', 'dqReadRows_', 'dqId_', 'getMaterialId', 'normalizeString',
    'tipoDeMovimiento_', 'squashKey_'
  ], {
    dobles: ['requireAuth_', 'loadConfig', 'getActiveLocksMap_', 'canSeeCosts_']
  }), ctx);
  vm.runInContext(`
    function requireAuth_(){ return { role:'ADMIN', email:'j@x.com' }; }
    function loadConfig(){ return { locations: __ubic, projects: [], categories: [], suppliers: [] }; }
    function getActiveLocksMap_(){ return {}; }
    function canSeeCosts_(){ return true; }
  `, ctx);

  const res = vm.runInContext('runDataQualityScan({})', ctx);
  const todos = (res && res.findings) || res || [];
  return (todos.filter ? todos : []).filter(f => f.kind === 'salidaacasa');
}

m.seccion('MU-62 · el caso de Jose, reconocido por su firma');
{
  /* El historial exacto de LGI DESERT EDGE TOWNHOMES B1, los tres movimientos.
   * JOE L. BAY está en el catálogo, que es lo que lo convierte en «mío». */
  const hallados = revisor([
    fila({ type: 'ENTRY', dest: 'C2B', ts: new Date(2026, 3, 16), movId: 'MV-ENT' }),
    fila({ type: 'EXIT',  src: 'C2B', dest: 'JOE L. BAY', ts: new Date(2026, 3, 23), movId: 'MV-MUDANZA' }),
    fila({ type: 'EXIT',  src: 'JOE L. BAY', dest: 'LGI DESERT EDGE TOWNHOMES',
           ts: new Date(2026, 7, 14), movId: 'MV-SALIDA' })
  ], ['C2B', 'JOE L. BAY', 'B6A']);

  m.check('señala UNA salida, no las dos',
    hallados.length === 1, hallados.map(f => f.movId));
  m.check('...y es la que iba a un sitio suyo, no la que salió de verdad',
    hallados.length === 1 && hallados[0].movId === 'MV-MUDANZA', hallados[0]);
  m.check('dice de dónde salió y a dónde iba',
    hallados.length === 1 && hallados[0].from === 'C2B' && hallados[0].to === 'JOE L. BAY',
    hallados[0]);

  /* EL ID VIAJA CON EL HALLAZGO, y es lo que lo separa de un informe que sólo
   * da pena: desde MU-61 ese id alcanza las dos hojas, así que el hallazgo
   * señala una fila que de verdad se puede ir a corregir. */
  m.check('y lleva el id, que es por donde se corrige',
    hallados.length === 1 && hallados[0].movId === 'MV-MUDANZA');
}

m.seccion('MU-62 · de dónde sale «esto es una locación mía»');
{
  /* FUENTE 2 · LAS PUNTAS DE LOS TRASLADOS. Si alguien borró la ubicación del
   * catálogo después —y ocho meses dan para eso—, el lío más viejo sería justo
   * el que se volviera invisible. Un traslado sólo va de estante a estante, así
   * que sus dos puntas son tuyas por construcción. */
  const sinCatalogo = revisor([
    fila({ type: 'TRANSFER', src: 'B6A', dest: 'JOE L. BAY', movId: 'MV-TR' }),
    fila({ type: 'EXIT', src: 'C2B', dest: 'JOE L. BAY', movId: 'MV-MUDANZA' })
  ], []);   // catálogo vacío a propósito
  m.check('un traslado delata la locación aunque el catálogo ya no la tenga',
    sinCatalogo.length === 1 && sinCatalogo[0].movId === 'MV-MUDANZA',
    sinCatalogo.map(f => f.movId));

  /* LO QUE NO SE USA COMO FUENTE, y es la parte que se piensa mal: «aparece
   * como origen de una salida» parecía la tercera fuente obvia. No lo es: el
   * origen de un RETORNO es una OBRA, y eso metería nombres de clientes en la
   * lista de locaciones propias — y entonces cada salida a esa obra se
   * señalaría como si fuera una mudanza. */
  const conRetorno = revisor([
    fila({ type: 'RETURN', src: 'OBRA DEL CLIENTE', dest: 'B6A', movId: 'MV-RET' }),
    fila({ type: 'EXIT',   src: 'B6A', dest: 'OBRA DEL CLIENTE', movId: 'MV-NORMAL' })
  ], ['B6A']);
  m.check('una obra NO se vuelve locación propia por un retorno',
    conRetorno.length === 0, conRetorno.map(f => f.to));
}

m.seccion('MU-62 · lo que no se señala');
{
  const normal = revisor([
    fila({ type: 'EXIT', src: 'B6A', dest: 'RIVER MEADOWS 3060 S', movId: 'MV-OK' })
  ], ['B6A', 'C2B']);
  m.check('una salida a una obra de verdad no se señala',
    normal.length === 0, normal);

  /* EL `EXIT B6A → B6A` ENCAJA EN LAS DOS FIRMAS, y se deja a MU-60: aquél no
   * es un traslado mal escrito, es una fila que no dice nada. Contarlo aquí
   * también sería el mismo problema con dos explicaciones distintas, y quien
   * lee el informe tendría que decidir cuál de las dos se cree. */
  const mismoSitio = revisor([
    fila({ type: 'EXIT', src: 'B6A', dest: 'B6A', qty: 1, movId: 'MV-IGUAL' })
  ], ['B6A']);
  m.check('el de origen igual a destino no se cuenta dos veces',
    mismoSitio.length === 0, mismoSitio);

  const entrada = revisor([
    fila({ type: 'ENTRY', dest: 'B6A', movId: 'MV-E' })
  ], ['B6A']);
  m.check('y una entrada a un estante propio tampoco, que es lo normal',
    entrada.length === 0, entrada);
}

m.seccion('MU-62 · no se ofrece arreglarlo solo');
{
  /* La misma razón que la familia 4: la app sabe QUÉ pasó y no puede afirmar
   * qué se quería escribir. Un botón que reclasificara solo estaría afirmando
   * algo sobre la intención de alguien hace ocho meses. */
  const tarjeta = A.fnSrc(HT, '_dqCard') || HT;
  const trozo = (/f\.kind === 'salidaacasa'[\s\S]{0,2200}?\} else/.exec(tarjeta) || [''])[0];
  m.check('la tarjeta existe en la pantalla', trozo.length > 0);
  m.check('...y no pinta botón de aplicar',
    !/_dqApply/.test(trozo), trozo.slice(0, 80));
  m.check('dice que la app no cambia nada',
    /changes nothing/.test(trozo), trozo.slice(0, 120));
  m.check('explica el daño: que se cuenta dos veces',
    /twice/.test(trozo));
  m.check('y manda al movimiento por su id, no al sheet',
    /movId/.test(trozo) && !/MASTER_ARCHIVE/.test(trozo));
}

m.fin();
