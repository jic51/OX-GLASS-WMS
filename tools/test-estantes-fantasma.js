// LA LOCACIÓN QUE APARECÍA SOLA Y SE IBA SOLA.
//
// Jose, 10/12, con un vídeo de dos movimientos de ida y vuelta:
//
//   *"se crean nuevas locaciones por un momento, por ejemplo se creó una
//    locación 'joe l bay' que ya existía, o por un momento hay 2 locaciones con
//    el mismo nombre pero el material dentro se dividió entre ellas, y luego
//    todo regresó a la normalidad. Luego, al regresar los materiales a M, se
//    crea una nueva locación llamada MIRRORS_SHOWERS… Y LUEGO DESAPARECE."*
//
// El guion bajo lo delata, y la cuenta sale exacta:
//
//     normalizeString('MIRRORS/SHOWERS WAREHOUSE') → 'MIRRORS_SHOWERS WAREHOUSE'
//     normalizeString('JOE L. BAY')                → 'JOE L BAY'
//
// ── LAS DOS FORMAS DE ESCRIBIR EL MISMO SITIO ──────────────────────────────
//
// `buildStockSnapshot_` usa claves NORMALIZADAS a propósito: es lo que hace que
// «B1A», « b1a » y «B1A » sean el mismo estante al validar — el fallo que el
// propio archivo marca como CRITICAL, con su historia de un +21 aparcado bajo
// una clave que un −21 nunca cancelaba.
//
// Pero esas claves son para COMPARAR, no para leer. Y `stockAfter` —las cifras
// de después, que el navegador pinta sin esperar a la recarga— las mandaba tal
// cual. Así que aparecía una tarjeta de almacén con un nombre que nadie
// escribió nunca, con parte del material dentro, hasta que la recarga
// silenciosa traía los nombres de verdad y el fantasma se iba solo.
//
// ── NO LO TRAJO LA v17.5, PERO LA v17.5 LO ENCENDIÓ ────────────────────────
//
// Estaba desde la v12.24 en entrada, salida y traslado. La v17.5 conectó la
// mudanza a la misma tubería, y noventa y tres materiales cambiando de estante
// a la vez es donde un fantasma se ve.
//
// ── POR QUÉ ESTA PRUEBA EJECUTA ────────────────────────────────────────────
//
// Porque lo que falló no fue un nombre mal escrito: fue una cuenta que salió
// con la clave equivocada. Un `grep` habría pasado en verde sobre el código que
// pintó la locación fantasma en la pantalla de Jose. Aquí se guarda un
// movimiento de verdad, con un estante cuyo nombre normaliza distinto, y se
// mira QUÉ LLEGA en `stockAfter`.
//
// Uso:  node tools/test-estantes-fantasma.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('estantes fantasma');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

/* LOS NOMBRES QUE LO PROVOCAN, Y NO SON INVENTADOS: son los dos que Jose tiene
 * en su bodega y los dos que salieron en el vídeo. Una barra y un punto, que es
 * todo lo que hace falta. */
const CON_BARRA = 'MIRRORS/SHOWERS WAREHOUSE';
const CON_PUNTO = 'JOE L. BAY';

function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts || new Date(2026, 0, 1);
  r[1]  = 'MIRRORS';
  r[2]  = o.name || 'GOLDEN ACRE H';
  r[5]  = o.qty === undefined ? 43 : o.qty;
  r[6]  = 'UNIT';
  r[7]  = o.ts || new Date(2026, 0, 1);
  r[8]  = o.src  || '';
  r[17] = o.dest || '';
  r[18] = o.type || 'ENTRY';
  return r;
}

function caja(filas){
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console,
    Logger: { log: () => {} }
  });
  vm.runInContext(A.constantes(GS, ['AC']), ctx);
  vm.runInContext(A.levantar(GS, [
    'buildStockSnapshot_', 'locsParaPantalla_', 'anotarRotulo_'
  ]), ctx);
  ctx.__filas = [CAB].concat(filas);
  return {
    corre: (e) => vm.runInContext(e, ctx),
    snap:  () => vm.runInContext('buildStockSnapshot_(__filas)', ctx)
  };
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('la foto sigue comparando normalizado — eso NO cambia');
{
  /* Es la mitad que no se puede tocar: el fallo CRITICAL que este archivo ya
   * tiene contado. «B1A» y « b1a » tienen que ser el mismo estante, o un +21 se
   * queda aparcado bajo una clave que un −21 nunca cancela. */
  const c = caja([
    fila({ type: 'ENTRY', dest: 'B1A',   qty: 21 }),
    fila({ type: 'EXIT',  src:  ' b1a ', qty: 21 })
  ]);
  const s = c.snap();
  const k = Object.keys(s)[0];
  const quedan = Object.keys(s[k].locs).filter(r => s[k].locs[r] > 0);
  m.check('«B1A» y « b1a » siguen siendo el mismo estante al comparar',
    quedan.length === 0, s[k].locs);
}

m.seccion('y ahora también sabe cómo se escribe cada uno');
{
  const c = caja([
    fila({ type: 'ENTRY', dest: CON_BARRA, qty: 43 }),
    fila({ type: 'ENTRY', dest: CON_PUNTO, qty: 7, name: 'ELM COURT B' })
  ]);
  const s = c.snap();
  const rot = c.corre('buildStockSnapshot_(__filas).__rotulos');

  m.check('la clave de la foto va normalizada, con el guion bajo y todo — ' +
          'es lo que hace que comparar funcione',
    Object.keys(s['MIRRORS|||GOLDEN ACRE H'].locs)[0] === 'MIRRORS_SHOWERS WAREHOUSE',
    Object.keys(s['MIRRORS|||GOLDEN ACRE H'].locs));
  m.check('...y el rótulo guarda la barra de verdad',
    rot['MIRRORS_SHOWERS WAREHOUSE'] === CON_BARRA, rot);
  m.check('...y el punto de «JOE L. BAY», que normalizar se come',
    rot['JOE L BAY'] === CON_PUNTO, rot);
  m.check('los rótulos NO salen al recorrer la foto — es un dato colgado, no un ' +
          'material más (misma forma que `__imposibles` en calculateStock)',
    Object.keys(s).indexOf('__rotulos') === -1, Object.keys(s));
}

m.seccion('LO QUE SE MANDA A LA PANTALLA: el nombre, no la clave');
{
  const c = caja([ fila({ type: 'ENTRY', dest: CON_BARRA, qty: 43 }) ]);
  const paraPantalla = c.corre(
    'var s = buildStockSnapshot_(__filas);' +
    'locsParaPantalla_(s["MIRRORS|||GOLDEN ACRE H"].locs, s.__rotulos)');

  m.check('el estante llega con su nombre de verdad',
    Object.keys(paraPantalla)[0] === CON_BARRA, paraPantalla);
  m.check('...y NO con «MIRRORS_SHOWERS WAREHOUSE», que es la locación ' +
          'fantasma que Jose vio aparecer y desaparecer',
    paraPantalla['MIRRORS_SHOWERS WAREHOUSE'] === undefined, paraPantalla);
  m.check('...con su cantidad intacta', paraPantalla[CON_BARRA] === 43, paraPantalla);
}

{
  /* EL CASO DE LA IDA Y VUELTA, que es lo que Jose hizo. Un estante que se
   * vacía no debe viajar: la pantalla ya limpia los ceros, y mandarlo en cero
   * deja una tarjeta vacía donde ya no hay nada. */
  const c = caja([
    fila({ type: 'ENTRY',    dest: CON_BARRA, qty: 43 }),
    fila({ type: 'TRANSFER', src: CON_BARRA, dest: 'M', qty: 43 })
  ]);
  const paraPantalla = c.corre(
    'var s = buildStockSnapshot_(__filas);' +
    'locsParaPantalla_(s["MIRRORS|||GOLDEN ACRE H"].locs, s.__rotulos)');
  m.check('al vaciarse, el estante de origen no viaja en cero',
    paraPantalla[CON_BARRA] === undefined, paraPantalla);
  m.check('...y el destino sí, con todo dentro', paraPantalla['M'] === 43, paraPantalla);
}

{
  /* UN ESTANTE SIN RÓTULO CONOCIDO no se pierde: se manda su clave, que es lo
   * único que se sabe de él. Media verdad es mejor que un hueco — y pasar de
   * largo dejaría material sin sitio en la pantalla. */
  const c = caja([ fila({ type: 'ENTRY', dest: 'A1A', qty: 5 }) ]);
  const sinRotulos = c.corre(
    'locsParaPantalla_({ "RARO 1": 9 }, {})');
  m.check('un estante del que no se sabe el rótulo se manda igual, con su clave',
    sinRotulos['RARO 1'] === 9, sinRotulos);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('y el guardado usa la traducción, no la foto cruda');
{
  /* Esta sección LEE, y es la que impide que lo de arriba mienta: la cuenta
   * vive dentro de `addMovementsBatch_`, mil líneas con un candado de Sheets
   * dentro. Si mañana alguien vuelve a escribir `warehouseLocs: snapshot[m2].locs`,
   * todo lo anterior seguiría verde y el fantasma volvería a la pantalla. */
  const limpio = A.sinComentarios(GS);
  const cuerpo = A.fnSrc(limpio, 'addMovementsBatch_');

  m.check('stockAfter manda los estantes traducidos',
    /warehouseLocs:\s*locsParaPantalla_\(/.test(cuerpo),
    (cuerpo.match(/warehouseLocs:[^,\n]*/) || [])[0]);
  m.check('...y ya no manda la foto cruda, que es el fallo del 10/12',
    !/warehouseLocs:\s*snapshot\[[^\]]+\]\.locs/.test(cuerpo));
  m.check('y los estantes que nacen EN ESTA TANDA también se apuntan — mover ' +
          'algo a un estante nuevo lo enseñaría con su clave si no',
    /anotarRotulo_\(snapshot\.__rotulos, src\)/.test(cuerpo) &&
    /anotarRotulo_\(snapshot\.__rotulos, dest\)/.test(cuerpo));
}

m.fin();
