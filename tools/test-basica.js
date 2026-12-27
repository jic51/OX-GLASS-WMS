// LA VERSIÓN GRATIS NO LLEVA EL CÓDIGO DE PRO — y esto es lo que lo demuestra.
//
// Desde el 27/12 el enlace `/copy` está en acopio.net, así que cualquiera se
// lleva el proyecto de Apps Script entero. `tools/build-basica.js` saca de ahí
// lo que la gratis no puede ejecutar; esto comprueba que de verdad salió, que
// no salió de más, y que el archivo sigue siendo una app y no un escombro.
//
// LA COMPROBACIÓN QUE IMPORTA es la segunda: **cero referencias a los
// servicios que la gratis no tiene permiso para usar**. Es binaria y no admite
// interpretación. Si alguien añade mañana una función que llame a `DriveApp` y
// la mete en una ruta viva, esto se pone rojo y hay que decidir a mano.
//
// LA SEGUNDA QUE IMPORTA es la cuarta: que no falte nada que el navegador
// llame. Un recorte que se pasa entrega una app rota a un desconocido que no
// tiene a quién preguntar — y en la primera versión del generador pasó: por
// mirar sólo `Index_v3_fixed.html` daba por huérfano el asistente de
// instalación entero, que es lo único que la gratis necesita sí o sí.
//
// Uso:  NODE_PATH="$(npm root -g)" node tools/test-basica.js

const fs    = require('fs');
const path  = require('path');
const acorn = require('acorn');

const ROOT = path.join(__dirname, '..');
const B    = path.join(ROOT, 'basica');

let ok = 0, fail = 0;
function check(label, cond, extra) {
  if (cond) { ok++; console.log('  ok   ' + label); }
  else { fail++; console.log('  FALLA ' + label + (extra ? '  →  ' + extra : '')); }
}

if (!fs.existsSync(path.join(B, 'Code_v3_fixed.gs'))) {
  console.error('\n  basica/ no existe. Corre: node tools/build-basica.js\n');
  process.exit(2);
}

const gen   = fs.readFileSync(path.join(B, 'Code_v3_fixed.gs'), 'utf8');
const fuente = fs.readFileSync(path.join(ROOT, 'Code_v3_fixed.gs'), 'utf8');

/* El código sin comentarios. TODO lo que mira esta prueba va contra esto: un
 * `DriveApp` dentro de un comentario no es código que se pueda robar ni
 * ejecutar, y prohibirlo habría obligado a borrar los comentarios que explican
 * por qué las cosas son como son — que es el peor intercambio posible. */
const codigo = gen.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

console.log('\n═══ está generado, no editado a mano ═══\n');
{
  /* Se regenera en un sitio aparte y se compara. Si alguien «arregló» algo
   * dentro de basica/, el arreglo se pierde en la siguiente generación sin que
   * nadie se entere — y eso es exactamente la falta que este generador existe
   * para no repetir. Mejor que salte aquí. */
  const { generar } = require('./build-basica.js');
  const antes = gen;
  const { out } = generar();
  check('volver a generarlo da exactamente el mismo archivo', out === antes,
        out === antes ? '' : 'basica/ se editó a mano, o el generador cambió');
}

console.log('\n═══ sigue siendo una aplicación ═══\n');
{
  let bien = true, err = '';
  try { acorn.parse(gen, { ecmaVersion: 2020 }); } catch (e) { bien = false; err = e.message; }
  check('el .gs recortado parsea', bien, err);

  check('el interruptor de la gratis viene encendido',
        /var ACOPIO_BASIC = true;/.test(codigo));
  check('...y el de Pro sigue apagado en la fuente, que es la que se vende',
        /var ACOPIO_BASIC = false;/.test(fuente));

  const v  = (fuente.match(/var APP_VERSION = '([^']+)'/) || [])[1];
  const vg = (gen.match(/var APP_VERSION = '([^']+)'/) || [])[1];
  check('es la MISMA versión que Pro, no una rama congelada — v' + vg, v === vg, v + ' vs ' + vg);
  const b  = (fuente.match(/var APP_BUILD = '([^']+)'/) || [])[1];
  const bg = (gen.match(/var APP_BUILD = '([^']+)'/) || [])[1];
  check('y el mismo sello de compilación', b === bg, b + ' vs ' + bg);
}

console.log('\n═══ LO QUE NO LLEVA — la comprobación que da sentido a todo esto ═══\n');
{
  const manifiesto = JSON.parse(fs.readFileSync(path.join(B, 'appsscript.json'), 'utf8'));
  const permisos = new Set(manifiesto.oauthScopes || []);
  check('la gratis pide UN permiso y es el de esta hoja',
        permisos.size === 1 && permisos.has('https://www.googleapis.com/auth/spreadsheets.currentonly'),
        [...permisos].join(', '));
  check('y el manifiesto es exactamente el de appsscript.basic.json',
        fs.readFileSync(path.join(B, 'appsscript.json'), 'utf8') ===
        fs.readFileSync(path.join(ROOT, 'appsscript.basic.json'), 'utf8'));

  /* Uno por uno y con su nombre, para que cuando esto se ponga rojo el aviso
   * diga QUÉ se coló y no sólo que algo se coló. */
  const VETADOS = [
    ['DriveApp',                  'Drive: adjuntos, fotos, carpetas, respaldos'],
    ['Drive\\.[A-Z]',             'la API avanzada de Drive'],
    ['DocumentApp',               'Google Docs'],
    ['MailApp',                   'mandar correo'],
    ['GmailApp',                  'leer el correo — el lector de facturas'],
    ['UrlFetchApp',               'salir a internet: Gemini, OAuth, el despliegue'],
    ['ScriptApp\\.newTrigger',    'crear disparadores: respaldo, archivado, informe'],
    ['ScriptApp\\.getProjectTriggers', 'leer los disparadores'],
    ['ScriptApp\\.deleteTrigger', 'borrar los disparadores'],
    ['SpreadsheetApp\\.getUi',    'el menú de la hoja'],
    ['Session\\.getActiveUser',   'saber quién es por Google'],
    ['Session\\.getEffectiveUser', 'saber quién es por Google']
  ];
  VETADOS.forEach(([re, queEs]) => {
    const n = (codigo.match(new RegExp(re, 'g')) || []).length;
    check('no queda una sola llamada a ' + re.replace(/\\/g, '') + ' — ' + queEs,
          n === 0, n ? n + ' quedan' : '');
  });

  /* Y que de verdad se quitó algo. Un generador roto que copiara el archivo tal
   * cual pasaría TODAS las comprobaciones de arriba menos ésta. */
  check('el archivo encogió de verdad', gen.length < fuente.length * 0.95,
        Math.round(gen.length / fuente.length * 100) + '% del original');
}

console.log('\n═══ y no se llevó por delante nada que el navegador llame ═══\n');
{
  const htmls = ['Index_v3_fixed.html', 'SetupWizard.html']
    .map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');

  const declaradas = new Set();
  acorn.parse(gen, { ecmaVersion: 2020 }).body.forEach(n => {
    if (n.type === 'FunctionDeclaration' && n.id) declaradas.add(n.id.name);
  });

  /* Las puertas de verdad: lo que el navegador invoca por su nombre. Se sacan
   * del HTML, no de una lista — una lista sería otra cosa que mantener. */
  const puertas = new Set();
  (htmls.match(/google\.script\.run[\s\S]{0,600}?\.([A-Za-z_]\w*)\s*\(/g) || [])
    .forEach(m => { const k = m.match(/\.([A-Za-z_]\w*)\s*\($/); if (k) puertas.add(k[1]); });

  const enFuente = new Set();
  acorn.parse(fuente, { ecmaVersion: 2020 }).body.forEach(n => {
    if (n.type === 'FunctionDeclaration' && n.id) enFuente.add(n.id.name);
  });

  const perdidas = [...puertas].filter(p => enFuente.has(p) && !declaradas.has(p));
  check('toda puerta que el navegador llama sigue existiendo (' + puertas.size + ' puertas)',
        perdidas.length === 0, perdidas.join(', '));

  /* Y LA PUERTA QUE DE VERDAD IMPORTA, que no se ve contando puertas.
   *
   * La app no llama a cincuenta funciones del servidor: llama a UNA,
   * `processMovement('loQueSea', …)`, y el servidor reparte dentro con una
   * cadena de `action === '…'`. Por eso la comprobación de arriba sólo
   * encuentra cuatro, y por eso sola no vale: un recorte podría llevarse
   * cuarenta ramas del repartidor y ella seguiría en verde.
   *
   * Esto cuenta las acciones que el navegador pide y exige que cada una tenga
   * todavía su rama. Es lo que está midiendo de verdad si la gratis funciona. */
  const acciones = new Set();
  (htmls.match(/processMovement\(\s*'([A-Za-z_]\w*)'/g) || [])
    .forEach(m => acciones.add(m.match(/'([A-Za-z_]\w*)'/)[1]));
  const sinRama = [...acciones].filter(a =>
    fuente.indexOf("action === '" + a + "'") !== -1 &&
    gen.indexOf("action === '" + a + "'") === -1);
  check('las ' + acciones.size + ' acciones que pide el navegador conservan su rama ' +
        'en el repartidor', sinRama.length === 0, sinRama.join(', '));
  check('...y el repartidor en sí sigue entero',
        /function processMovementInner_/.test(codigo) &&
        (gen.match(/action === '/g) || []).length ===
        (fuente.match(/action === '/g) || []).length);

  /* El asistente, nombrado a mano y a propósito. Es lo ÚNICO que la gratis
   * tiene que saber hacer entera, y es lo que la primera versión del generador
   * se llevó por delante sin que nada chillara. Una comprobación general que
   * ya pasó por encima de este fallo no basta para este fallo. */
  ['getSetupState', 'saveSetupWizard', 'ensureCoreSheets_', 'aplicarFormatoEstandar_']
    .forEach(n => check('el asistente de instalación conserva ' + n,
                        !enFuente.has(n) || declaradas.has(n)));

  /* Y el motor, que es lo que la gratis SÍ hace: movimientos, existencias,
   * locaciones. Si esto se cortara, la versión gratis no sería un cascarón:
   * sería nada. */
  ['submitMovement', 'getInitialData', 'manageMaterial']
    .forEach(n => check('el motor conserva ' + n, !enFuente.has(n) || declaradas.has(n)));

  /* MIRAR QUE EXISTA NO BASTA, y esto lo aprendí rompiéndolo.
   *
   * Hubo una versión del generador que convirtió `getUserRole` en una
   * negativa: su primera línea es `if (basicApagado_()) { … }` con dos
   * sentencias dentro, y por exigir una sola no la contaba como guardia; caía
   * entonces en la regla del manifiesto por un `Session.getActiveUser()` de
   * más abajo. `processMovement` la llama en TODAS las acciones, así que la
   * versión gratis se negaba a hacer absolutamente nada: no abría, no
   * guardaba, no leía.
   *
   * Las 37 comprobaciones pasaron en verde. Porque todas preguntaban si la
   * función ESTABA, y estaba — vacía. Así que aquí se pregunta lo otro: que
   * el camino por el que pasa cualquier cosa que haga el cliente siga vivo. */
  const esNegativa = {};
  acorn.parse(gen, { ecmaVersion: 2020 }).body.forEach(n => {
    if (n.type !== 'FunctionDeclaration' || !n.id) return;
    esNegativa[n.id.name] = n.body.body.length === 1 &&
      /basicNiega_\(/.test(gen.slice(n.start, n.end));
  });
  ['processMovement', 'processMovementInner_', 'getUserRole', 'setVerifiedAuth_',
   'requireAuth_', 'getInitialData', 'getSetupState', 'basicIdentidad_']
    .forEach(n => check('y ' + n + ' HACE su trabajo, no es una negativa',
                        !esNegativa[n]));
}

console.log('\n═══ lo apagado dice por qué, en vez de romperse ═══\n');
{
  check('`basicNiega_` sobrevive — es el cuerpo de todo lo apagado',
        /function basicNiega_/.test(codigo));

  const vacias = (gen.match(/\n  basicNiega_\("/g) || []).length;
  check('hay funciones apagadas, y dicen que son de Pro (' + vacias + ')', vacias > 20);

  /* Que el aviso esté en inglés, como toda la app. `test-solo-ingles.js` mira
   * las pantallas; esto mira los avisos que genera esta herramienta, que no
   * existían cuando se escribió aquélla. */
  const avisos = (gen.match(/basicNiega_\("([^"]+)"\)/g) || [])
    .map(s => s.match(/"([^"]+)"/)[1]);
  const conAcento = avisos.filter(a => /[áéíóúñ¿¡]/i.test(a));
  check('y los avisos están en inglés, como el resto de la app',
        conAcento.length === 0, conAcento.join(', '));

  /* La firma entera, no sólo el nombre: una función apagada que perdiera sus
   * argumentos rompería la llamada del navegador con un error de Google en vez
   * de con nuestro mensaje. */
  const firma = s => (s.match(/function\s+\w+\s*\(([^)]*)\)/) || [])[1];
  const fnsGen = {}, fnsFte = {};
  acorn.parse(gen, { ecmaVersion: 2020 }).body.forEach(n => {
    if (n.type === 'FunctionDeclaration' && n.id) fnsGen[n.id.name] = n.params.length; });
  acorn.parse(fuente, { ecmaVersion: 2020 }).body.forEach(n => {
    if (n.type === 'FunctionDeclaration' && n.id) fnsFte[n.id.name] = n.params.length; });
  const distintas = Object.keys(fnsGen).filter(n => fnsGen[n] !== fnsFte[n]);
  check('ninguna función apagada perdió sus argumentos', distintas.length === 0,
        distintas.join(', '));
}

console.log('\n═══ el parte de lo que salió ═══\n');
{
  const parte = path.join(B, 'QUE-FALTA.md');
  check('se escribe qué salió, para poder mirarlo sin leer el diff',
        fs.existsSync(parte));
  if (fs.existsSync(parte)) {
    const t = fs.readFileSync(parte, 'utf8');
    check('...y nombra las cuatro que más valen',
          ['Backup', 'Daily Report', 'Checkin', 'Archive'].every(k => new RegExp(k, 'i').test(t)));
  }
}

console.log('');
console.log(fail ? '✗ ' + fail + ' falla(s) · ' + ok + ' ok'
                 : '✓ todo bien · ' + ok + ' comprobaciones');
process.exit(fail ? 1 : 0);
