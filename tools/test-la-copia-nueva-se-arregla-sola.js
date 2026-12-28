// MU-44 · UNA COPIA RECIÉN HECHA TIENE QUE PODER GUARDAR.
//
// Jose, 28/12, con la primera instalación de verdad de Acopio Básico:
//
//   *"AL RECARGAR LA PAGINA SUCEDIO ESTO, NO ES POSIBLE QUE PASE ESTO, INGRESE
//   MIS DATOS OTRA VEZ Y RECARGUE OTRA VEZ Y LA APP NO ESTA GUARDANDO LOS
//   DATOS, Y NO QUIERO QUE EL CLIENTE LUEGO DE USAR LA APP POR UNAS HORAS VEA
//   QUE NADA DE LO QUE HIZO SE GUARDO."*
//
// Y la captura de su hoja: dos pestañas, `START HERE` y `ERROR_LOG`. No estaba
// `MASTER_ARCHIVE_V3`. Sin ella, `processMovementInner_` —por donde pasa TODA
// acción del cliente— muere en su segunda línea, siempre.
//
// ── LO QUE DE VERDAD FALLÓ, que no es el código ────────────────────────────
//
// La hoja la crea una sola función, `ensureCoreSheets_`, y se llamaba desde dos
// sitios: el asistente de instalación y el menú de la hoja. Los dos están
// cerrados en Básico. O sea que **no había ningún camino**, y eso no lo veía
// ninguna de las 253 pruebas porque todas le daban a la app una hoja ya hecha.
// Ninguna la arrancaba desde cero, que es exactamente lo que le pasa a un
// cliente el primer día.
//
// Por eso esta prueba empieza con un archivo SIN UNA SOLA PESTAÑA. Es la única
// forma de medir esto: cualquier accesorio que le pongas de antemano es el
// accesorio que el cliente no tiene.
//
// Uso:  NODE_PATH="$(npm root -g)" node tools/test-la-copia-nueva-se-arregla-sola.js

const vm   = require('vm');
const path = require('path');
const A    = require('./andamio.js');

const GS = A.fuente('gs');

let ok = 0, fail = 0;
function check(label, cond, extra) {
  if (cond) { ok++; console.log('  ok   ' + label); }
  else { fail++; console.log('  FALLA ' + label +
                             (extra !== undefined ? '  →  ' + JSON.stringify(extra) : '')); }
}

/* Un archivo de Google vacío. Nada de pestañas: así nace una copia del
 * `/copy`, y así estaba la de Jose. `creadas` anota lo que la app se hace a sí
 * misma, que es lo que hay que medir. */
function archivoVacio(conHojas) {
  const hojas = {};
  const creadas = [];
  (conHojas || []).forEach(n => { hojas[n] = new A.Hoja(n, [[]]); });
  return {
    creadas: creadas,
    hojas: hojas,
    getSheetByName: function (n) { return hojas[n] || null; },
    getSheets: function () { return Object.keys(hojas).map(k => hojas[k]); },
    insertSheet: function (n) {
      creadas.push(n);
      return (hojas[n] = new A.Hoja(n, [[]]));
    },
    deleteSheet: function (h) { delete hojas[h.getName()]; },
    getId: function () { return 'FAKE'; },
    getName: function () { return 'Acopio' ; },
    getUrl: function () { return 'https://example.invalid/x'; },
    toast: function () {}
  };
}

function caja(ss, props) {
  const guardado = props || {};
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, Set, RegExp, Error,
    isFinite, parseFloat, parseInt, isNaN, encodeURIComponent, decodeURIComponent,
    Logger: { log: (x) => { if (process.env.RUIDO) console.log('LOG:', x); } },
    Utilities: {
      formatDate: () => '01/01/2026 00:00',
      getUuid: () => 'uuid-1',
      sleep: () => {},
      base64Encode: (s) => String(s),
      base64EncodeWebSafe: (s) => String(s),
      base64Decode: (s) => String(s),
      base64DecodeWebSafe: (s) => String(s),
      newBlob: (s) => ({ getDataAsString: () => String(s) }),
      computeHmacSha256Signature: () => [1, 2, 3],
      computeDigest: () => [1, 2, 3],
      DigestAlgorithm: { MD5: 'MD5', SHA_256: 'SHA_256' },
      Charset: { UTF_8: 'UTF_8' }
    },
    Session: {
      getScriptTimeZone: () => 'UTC',
      /* COMO EN BÁSICO: sin el permiso `userinfo.email`, esto revienta. Es lo
       * que de verdad pasa en la copia del cliente, y fingir que contesta
       * sería medir una app que él no tiene. */
      getActiveUser: () => { throw new Error('no scope'); },
      getEffectiveUser: () => { throw new Error('no scope'); }
    },
    SpreadsheetApp: {
      flush: () => {},
      getActiveSpreadsheet: () => ss,
      getActive: () => ss
    },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (k) => (k in guardado ? guardado[k] : null),
      setProperty: (k, v) => { guardado[k] = String(v); return this; },
      deleteProperty: (k) => { delete guardado[k]; },
      getProperties: () => guardado
    }) },
    CacheService: { getScriptCache: () => ({ get: () => null, put: () => {}, remove: () => {} }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {},
                                           waitLock: () => {} }) },
    __ss: ss, __guardado: guardado
  });
  return ctx;
}

console.log('\n═══ 1. El muro sigue en pie — no se arregla quitando la guarda ═══\n');
{
  /* Lo primero, porque es la tentación obvia y sería el arreglo equivocado: el
   * servidor TIENE que seguir negándose a escribir si no hay dónde. Lo que se
   * arregla es que llegue a faltar, no lo que pasa cuando falta. */
  const inner = A.fnSrc(GS, 'processMovementInner_') || '';
  check('`processMovementInner_` sigue muriendo si no hay hoja de archivo',
        /if \(!archive\) throw new Error\('Archive sheet not found\.'\)/.test(inner));
}

console.log('\n═══ 2. Una copia SIN UNA SOLA PESTAÑA se arregla sola al abrirla ═══\n');
{
  const ss  = archivoVacio([]);
  const ctx = caja(ss, { BASIC_USER_NAME: 'Jose Castro', BASIC_USER_EMAIL: 'jose@ox.com' });

  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH', 'PRODUCT_NAME',
                                    'APP_VERSION', 'ACOPIO_BASIC']), ctx);
  vm.runInContext(A.levantar(GS, ['getInitialData'], {
    dobles: ['heartbeat', 'getIncoming', 'logError_', 'auditLog_',
             'avisarDeStockImposible_', 'oauthCfg_', 'redirectUri_']
  }), ctx);
  vm.runInContext(`
    function heartbeat(){ return []; }
    function getIncoming(){ return []; }
    function logError_(){}
    function auditLog_(){}
    function avisarDeStockImposible_(){}
    function oauthCfg_(){ return { clientId: '' }; }
    function redirectUri_(){ return ''; }
  `, ctx);
  /* DESPUÉS de levantar, y no antes: `levantar` vuelve a declarar el
   * `var ACOPIO_BASIC = false` del archivo y se comía el cambio. La primera
   * versión de esta prueba medía la edición de pago creyendo que medía la
   * gratis — y en la de pago el asistente existe, así que no medía nada.
   *
   * La gratis es donde esto era mortal: ahí no hay asistente ni menú, o sea
   * que no había NINGÚN otro camino hacia `ensureCoreSheets_`. */
  vm.runInContext('ACOPIO_BASIC = true;', ctx);

  check('antes de abrir la app no hay NADA — como la copia de Jose',
        Object.keys(ss.hojas).length === 0, Object.keys(ss.hojas));

  let datos = null, error = null;
  try { datos = vm.runInContext('getInitialData("")', ctx); }
  catch (e) { error = e.message; }

  check('la app abre sin reventar', error === null, error);
  check('...y al abrirla se ha hecho su hoja de archivo',
        ss.creadas.indexOf('MASTER_ARCHIVE_V3') !== -1, ss.creadas);
  check('...y la de configuración', ss.creadas.indexOf('CONFIG') !== -1, ss.creadas);

  /* LA COMPROBACIÓN QUE CIERRA EL CASO, y no es «existe la hoja»: es que la
   * condición exacta por la que el servidor se negaba a guardar ya no se
   * cumple. Lo que Jose perdía no era una pestaña, era cada movimiento. */
  check('y la condición por la que NADA se guardaba ya no se cumple',
        !!ss.getSheetByName('MASTER_ARCHIVE_V3'));

  check('la app devuelve datos, no un hueco', !!datos && typeof datos === 'object');
  if (datos) {
    check('...con la lista de movimientos vacía, que es la verdad de una copia nueva',
          Array.isArray(datos.movements) && datos.movements.length === 0);
  }
}

console.log('\n═══ 3. En una copia sana no se escribe nada de más ═══\n');
{
  /* Esto corre en CADA apertura de CADA cliente. Si se pusiera a crear o a
   * repasar pestañas siempre, el arreglo de hoy sería el problema de mañana. */
  const ss  = archivoVacio(['MASTER_ARCHIVE_V3', 'CONFIG', 'LIVE_STOCK', 'SITE_STOCK',
                            'RESERVATIONS', 'AUDIT_LOG']);
  const ctx = caja(ss, { BASIC_USER_NAME: 'Jose', BASIC_USER_EMAIL: 'jose@ox.com' });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH', 'PRODUCT_NAME',
                                    'APP_VERSION', 'ACOPIO_BASIC']), ctx);
  vm.runInContext(A.levantar(GS, ['getInitialData'], {
    dobles: ['heartbeat', 'getIncoming', 'logError_', 'auditLog_',
             'avisarDeStockImposible_', 'oauthCfg_', 'redirectUri_']
  }), ctx);
  vm.runInContext(`
    function heartbeat(){ return []; }
    function getIncoming(){ return []; }
    function logError_(){}
    function auditLog_(){}
    function avisarDeStockImposible_(){}
    function oauthCfg_(){ return { clientId: '' }; }
    function redirectUri_(){ return ''; }
  `, ctx);
  vm.runInContext('ACOPIO_BASIC = true;', ctx);

  try { vm.runInContext('getInitialData("")', ctx); } catch (e) {}
  check('no se creó ninguna pestaña que ya estuviera', ss.creadas, []);
}

console.log('\n═══ 4. Sin hoja de configuración, listas vacías — no un hueco ═══\n');
{
  /* El segundo daño de la misma falta, y el que hace reventar la pantalla:
   * `loadConfig()` devolvía `{}`, o sea `config.categories === undefined`. Hay
   * 147 `.filter(` en el navegador y ninguna tiene por qué saber que esta
   * función tenía dos formas de contestar. */
  const ss  = archivoVacio([]);
  const ctx = caja(ss, {});
  vm.runInContext(A.constantes(GS, ['SHEETS']), ctx);
  vm.runInContext(A.levantar(GS, ['loadConfig'], { dobles: ['requireAuth_'] }), ctx);
  vm.runInContext('function requireAuth_(){}', ctx);

  const cfg = vm.runInContext('loadConfig()', ctx);
  ['projects', 'categories', 'suppliers', 'locations', 'users', 'trucks'].forEach(k =>
    check('`config.' + k + '` es una lista vacía, no `undefined`',
          Array.isArray(cfg && cfg[k]), cfg && cfg[k]));
}

console.log('\n═══ 5. Y en la versión gratis generada, el arreglo sigue ahí ═══\n');
{
  /* Porque la gratis se GENERA, y un generador que se llevara por delante
   * `ensureCoreSheets_` devolvería a los clientes nuevos exactamente al mismo
   * sitio — sin que nadie se enterase, porque la fuente estaría bien. */
  const fs = require('fs');
  const f  = path.join(__dirname, '..', 'basica', 'Code_v3_fixed.gs');
  if (!fs.existsSync(f)) {
    console.log('  (no hay basica/ — corre antes: node tools/build-basica.js)');
    fail++;
  } else {
    const b = fs.readFileSync(f, 'utf8');
    const ens = A.fnSrc(b, 'ensureCoreSheets_') || '';
    check('`ensureCoreSheets_` sobrevive entera en la gratis',
          ens.length > 500 && !/basicNiega_/.test(ens), ens.length);
    const ini = A.fnSrc(b, 'getInitialData') || '';
    check('...y `getInitialData` la sigue llamando ahí',
          /ensureCoreSheets_\(ss\)/.test(ini));
  }
}

console.log('');
console.log(fail ? '✗ ' + fail + ' FALLOS · ' + (ok + fail) + ' comprobaciones'
                 : '✓ todo bien · ' + ok + ' comprobaciones');
process.exit(fail ? 1 : 0);
