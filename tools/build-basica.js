// LA VERSIÓN GRATIS, GENERADA — no mantenida.
//
// Jose, 24/12: *"ya que la app básica no tiene las partes importantes en
// funcionamiento, no es buena idea dejar que cualquiera tenga todo el código
// que hemos pasado meses mejorando. ¿Por qué no mejor cortamos todas esas
// partes que no funcionan en el básico (solo dejamos los toasts y los botones
// y partes desactivadas como un cascarón)?"*
//
// Y el 27/12: *"hagamos mu 43 antes de todo"*.
//
// ── EL RIESGO ES REAL Y NO HABÍA FORMA DE TAPARLO ───────────────────────────
//
// Desde el 27/12 el enlace `/copy` de la plantilla gratis está en acopio.net.
// Quien la copia se queda con el proyecto de Apps Script ENTERO, `.gs`
// incluido, y puede leerlo, copiarlo y venderlo. `docs/PROTEGER-EL-CODIGO.md`
// estudia tres formas de ESCONDER el código y concluye que ninguna sirve hoy.
// Ésta es la cuarta y la única gratis: **no esconderlo — no mandarlo.**
//
// ── DÓNDE LE DIJE QUE NO A JOSE, Y SIGO ─────────────────────────────────────
//
// Él propuso una rama mantenida a mano, *"solo para que se parezca, no para
// que funcione"*. Eso es, literalmente, la falta que este proyecto lleva
// veinte veces encontrando: dos cosas que tienen que coincidir sin que nada lo
// obligue. En semanas la copia gratis enseñaría un producto que ya no existe.
//
// Esto lo GENERA. Una sola fuente, y «se parecen» pasa de ser una promesa a
// ser una consecuencia.
//
// ── Y DÓNDE ME EQUIVOQUÉ YO ─────────────────────────────────────────────────
//
// En `HALLAZGOS.md` escribí que esto era *"un trabajo de semanas"* y recomendé
// dejarlo para después de enero. Medido, no lo es — porque el corte **no hay
// que decidirlo**: ya está decidido en `appsscript.basic.json`.
//
// La gratis se instala con UN permiso: `spreadsheets.currentonly`. No tiene
// `drive`, ni `script.send_mail`, ni `script.scriptapp`, ni
// `script.external_request`, ni `documents`, ni `script.container.ui`. O sea
// que toda función que toque `DriveApp`, `MailApp`, `GmailApp`, `UrlFetchApp`,
// `DocumentApp`, un disparador o el menú de la hoja **no puede ejecutarse en
// la gratis pase lo que pase**. No es una opinión sobre qué es de Pro: es lo
// que Google no le deja hacer.
//
// Por eso el corte se deduce del manifiesto en vez de escribirse a mano. Una
// lista de nombres habría sido otra cosa más que mantener.
//
// ── QUÉ HACE, EXACTAMENTE ───────────────────────────────────────────────────
//
//   1. Lee `appsscript.basic.json` y saca de ahí qué servicios están
//      prohibidos. El manifiesto manda; esta herramienta sólo lo lee.
//   2. Marca para VACIAR toda función que toque uno de ellos.
//   3. Marca para BORRAR toda función que, una vez vaciadas las anteriores, ya
//      no la llama nadie. Ahí va el grueso: los ayudantes que sólo existían
//      para el respaldo, el informe, el lector de correos y Gemini.
//   4. Escribe `basica/` con el `.gs` recortado, el manifiesto de la gratis,
//      las dos pantallas y un parte de lo que salió.
//
// VACIAR Y NO BORRAR, en el paso 2, es lo que hace que sea un cascarón y no una
// app rota: la función sigue existiendo con su nombre, así que el
// `google.script.run.loQueSea(...)` del navegador sigue encontrándola. Lo que
// encuentra es `basicNiega_()`, que ya existe en el archivo desde el 15/10 y
// dice, en inglés y con el motivo, que eso es de Pro. Es exactamente el
// comportamiento que Jose pidió: el botón está, lo pulsas, te dice que no.
//
// ── LO QUE ESTO NO ARREGLA, Y HAY QUE DECIRLO ───────────────────────────────
//
// **El HTML no se puede proteger de ninguna manera.** Se le entrega entero al
// navegador de cualquiera que abra la app — en Pro también. Esto corta el
// servidor, que es lo único que hoy sólo ve quien tiene la copia.
//
// Y el HTML que se sirve lleva los comentarios dentro: el diario de
// desarrollo, con las frases de Jose citadas. Eso ya lo resuelve
// `build-paste.js`, que los quita del archivo que se pega. Aquí se reutiliza.
//
// Uso:
//   NODE_PATH="$(npm root -g)" node tools/build-basica.js
//   NODE_PATH="$(npm root -g)" node tools/build-basica.js --parte   (sólo el informe)

const fs   = require('fs');
const path = require('path');
const acorn = require('acorn');

const ROOT = path.join(__dirname, '..');
const OUT  = path.join(ROOT, 'basica');

const GS    = 'Code_v3_fixed.gs';
const HTMLS = ['Index_v3_fixed.html', 'SetupWizard.html'];

/* ── QUÉ SERVICIO NECESITA QUÉ PERMISO ───────────────────────────────────────
 *
 * La tabla va en un sentido —de servicio a permiso— y se consulta al revés:
 * si el permiso NO está en `appsscript.basic.json`, el servicio está
 * prohibido. Así, el día que la gratis pida un permiso más, esta herramienta
 * deja de cortar lo que ese permiso habilita, sola y sin tocar nada.
 *
 * `ScriptApp` aparece partido a propósito: `ScriptApp.getService()` y
 * `getScriptId()` no necesitan `scriptapp` —se usan para construir enlaces— y
 * cortar por el nombre entero se habría llevado código vivo. Lo que necesita
 * el permiso es crear, leer y borrar disparadores. */
/* La tercera columna es LO QUE LEE LA PERSONA cuando pulsa un botón apagado.
 *
 * Primero puse el nombre de la función en palabras: `runDailyReport_` →
 * `Daily report`. Se ve bien hasta que le toca a una función con nombre en
 * español —medio archivo— y el aviso sale «Avisar Fallo De Archivo is not part
 * of Acopio Basic», en una app que es 100 % inglés y lo vigila
 * `test-solo-ingles.js`. Y a `_scriptApiRequest_` le salía «_script API
 * Request», que no significa nada para nadie.
 *
 * El permiso que falta sí se puede decir en una frase, y además es la verdad
 * exacta: no es que esa función sea de pago por capricho, es que la gratis no
 * tiene ese permiso. Así que el aviso habla del permiso, no de la función. */
const SERVICIOS = [
  [/\bDriveApp\b/,                  'https://www.googleapis.com/auth/drive',
   'Attachments, photos and documents'],
  [/\bDrive\.[A-Z]/,                'https://www.googleapis.com/auth/drive',
   'Attachments, photos and documents'],
  [/\bDocumentApp\b/,               'https://www.googleapis.com/auth/documents',
   'Making a Google Doc'],
  [/\bMailApp\b/,                   'https://www.googleapis.com/auth/script.send_mail',
   'Sending email'],
  [/\bGmailApp\b/,                  'https://www.googleapis.com/auth/script.send_mail',
   'Reading email — the invoice reader'],
  [/\bUrlFetchApp\b/,               'https://www.googleapis.com/auth/script.external_request',
   'Anything that has to reach the internet'],
  [/ScriptApp\.newTrigger/,         'https://www.googleapis.com/auth/script.scriptapp',
   'Scheduled work — nightly backup, archiving, the daily report'],
  [/ScriptApp\.getProjectTriggers/, 'https://www.googleapis.com/auth/script.scriptapp',
   'Scheduled work — nightly backup, archiving, the daily report'],
  [/ScriptApp\.deleteTrigger/,      'https://www.googleapis.com/auth/script.scriptapp',
   'Scheduled work — nightly backup, archiving, the daily report'],
  [/SpreadsheetApp\.getUi\b/,       'https://www.googleapis.com/auth/script.container.ui',
   'The spreadsheet menu'],
  [/\bSession\.getActiveUser\b/,    'https://www.googleapis.com/auth/userinfo.email',
   'Signing in with Google'],
  [/\bSession\.getEffectiveUser\b/, 'https://www.googleapis.com/auth/userinfo.email',
   'Signing in with Google']
];

/* Nunca se vacían ni se borran, pase lo que pase.
 *
 * `basicNiega_` es el cuerpo de todas las vaciadas: vaciarla sería dejar al
 * cascarón sin la frase que lo explica. Las otras son las puertas de Apps
 * Script, que nadie «llama» desde el código y por eso ningún recorrido las
 * alcanza. */
const INTOCABLES = ['basicNiega_', 'basicApagado_',
                    'onOpen', 'doGet', 'doPost', 'onEdit', 'onInstall'];

// ─────────────────────────────────────────────────────────────────────────────

function permisosDeLaBasica() {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'appsscript.basic.json'), 'utf8'));
  return new Set(m.oauthScopes || []);
}

function prohibidos(permisos) {
  return SERVICIOS.filter(([, scope]) => !permisos.has(scope));
}

/* ── LA SEGUNDA REGLA: LO QUE EL PROPIO ARCHIVO YA DECLARA MUERTO ────────────
 *
 * Hay veintisiete sitios que empiezan por `if (basicApagado_()) return X;`.
 * Eso ES la declaración de qué hace la gratis, escrita por nosotros y ya
 * probada: en la gratis esa función devuelve X y **nada de lo que viene
 * después se ejecuta jamás**.
 *
 * Así que lo de después tampoco hace falta mandarlo. Lo enseñó `onOpen`: su
 * primera línea es ese guardia, y aun así el menú entero —con los nombres de
 * las diez herramientas de administración— viajaba dentro del archivo gratis.
 * No se podía ejecutar; se podía leer, que es justo lo que Jose quiere evitar.
 *
 * Se exige que sea la PRIMERA sentencia y que no tenga `else`. Un guardia en
 * mitad de una función no dice que el resto esté muerto, dice que hay dos
 * caminos — y cortar ahí sí habría sido una opinión. */
function guardiaDeBasica(fn, src) {
  const b = fn.cuerpo && fn.cuerpo.body;
  if (!b || !b.length) return null;
  const s = b[0];
  if (s.type !== 'IfStatement' || s.alternate) return null;
  const t = s.test;
  if (!(t.type === 'CallExpression' && t.callee.type === 'Identifier' &&
        t.callee.name === 'basicApagado_')) return null;
  /* El bloque puede tener VARIAS sentencias, con tal de que la última sea un
   * `return`. Exigir una sola fue un error con consecuencias: `getUserRole`
   * abre con
   *
   *     if (basicApagado_()) { var yo = basicIdentidad_();
   *                            return { role: 'ADMIN', … }; }
   *
   * —dos sentencias— así que no contaba como guardia, caía en la regla del
   * manifiesto por el `Session.getActiveUser()` de más abajo, y se convertía
   * en una negativa. `processMovement` la llama en TODAS las acciones: la
   * versión gratis no hacía absolutamente nada. Lo que define un guardia es
   * que se SALGA por ahí, no cuántas líneas tarde en salir. */
  let r = s.consequent;
  if (r.type === 'BlockStatement') {
    if (!r.body.length) return null;
    r = r.body[r.body.length - 1];
  }
  if (r.type !== 'ReturnStatement') return null;
  if (b.length === 1) return null;          // ya no hay nada después que cortar
  return src.slice(s.start, s.end);
}

function funcionesDe(src) {
  const ast = acorn.parse(src, { ecmaVersion: 2020, locations: true });
  const fns = {};
  ast.body.forEach(n => {
    if (n.type === 'FunctionDeclaration' && n.id) {
      fns[n.id.name] = { name: n.id.name, start: n.start, end: n.end,
                         lineas: n.loc.end.line - n.loc.start.line + 1,
                         cuerpo: n.body,
                         firma: src.slice(n.start, src.indexOf('{', n.start) + 1) };
    }
  });
  return fns;
}

function analizar() {
  const src   = fs.readFileSync(path.join(ROOT, GS), 'utf8');
  const htmls = HTMLS.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
  const fns   = funcionesDe(src);
  const nombres = Object.keys(fns);
  const veto  = prohibidos(permisosDeLaBasica());

  const cuerpo = n => src.slice(fns[n].start, fns[n].end);

  // 1 · las que tocan algo que la gratis no puede
  /* EL ORDEN DE ESTAS DOS REGLAS NO ES INDIFERENTE, Y ME COSTÓ UNA ROTURA.
   *
   * Primero poda, después vacía. Si una función EMPIEZA por
   * `if (basicApagado_()) return X;`, el archivo ya dice qué hace en la
   * gratis, y eso manda sobre lo que yo deduzca del manifiesto: devuelve X.
   *
   * Al revés —vaciando primero— pasó esto: `getUserRole` usa
   * `Session.getActiveUser()` más abajo, así que la regla del manifiesto la
   * marcaba, y se convertía en «Signing in with Google is not part of Acopio
   * Basic». Pero su PRIMERA línea es `if (basicApagado_()) return 'basic';`.
   * Y `processMovement` llama a `getUserRole` en TODAS las acciones, así que
   * la versión gratis se negaba a hacer absolutamente nada. Pasó las 37
   * comprobaciones: la prueba miraba que la función existiera, y existía.
   *
   * Dicho corto: lo que el archivo declara, gana. Lo que yo deduzco, rellena. */
  const podar = new Map();
  nombres.forEach(n => {
    const g = guardiaDeBasica(fns[n], src);
    if (g) podar.set(n, g);
  });

  const vaciar = new Set(), porQue = new Map();
  nombres.forEach(n => {
    if (INTOCABLES.indexOf(n) !== -1 || podar.has(n)) return;
    const c = cuerpo(n);
    const hit = veto.find(([re]) => re.test(c));
    if (hit) { vaciar.add(n); porQue.set(n, hit[2]); }
  });

  // 2 · quién llama a quién
  const llama = {};
  nombres.forEach(n => {
    const c = cuerpo(n);
    llama[n] = nombres.filter(m => m !== n && new RegExp('\\b' + m + '\\s*\\(').test(c));
  });

  /* 3 · LAS RAÍCES, Y POR QUÉ SE COGEN DE SOBRA.
   *
   * Raíz es CUALQUIER nombre de función del servidor que aparezca en alguna de
   * las dos pantallas, aunque sea dentro de un comentario. Pasarse guarda
   * código de más —feo, y nada más—; quedarse corto entrega una app rota a un
   * desconocido que no tiene a quién preguntar.
   *
   * La primera versión de esto buscaba `google.script.run…​.nombre(` y dio 25
   * raíces en vez de 104: se dejaba fuera `SetupWizard.html` entero, así que
   * marcaba como huérfano el asistente de instalación — lo único que la gratis
   * necesita sí o sí. Lo enseñó el recuento, no una prueba. */
  const raices = new Set(nombres.filter(n => new RegExp('\\b' + n + '\\b').test(htmls)));
  INTOCABLES.forEach(n => { if (fns[n]) raices.add(n); });

  // 4 · lo que sigue vivo sin entrar por las vaciadas
  const vivo = new Set();
  const cola = [...raices].filter(n => !vaciar.has(n));
  while (cola.length) {
    const n = cola.pop();
    if (vivo.has(n)) continue;
    vivo.add(n);
    (llama[n] || []).forEach(m => { if (!vaciar.has(m) && !vivo.has(m)) cola.push(m); });
  }
  const borrar = new Set(nombres.filter(n => !vivo.has(n) && !vaciar.has(n)));

  // 5 · una podada que acabó siendo huérfana ya no hay que podarla
  [...podar.keys()].forEach(n => { if (borrar.has(n)) podar.delete(n); });

  return { src, fns, nombres, vaciar, borrar, podar, porQue, raices, veto };
}

/* El nombre de la función, en algo que una persona pueda leer en un aviso.
 * `runDailyReport_` → `Daily report`. No es cosmético: es lo que sale en
 * pantalla cuando alguien pulsa un botón apagado. */
function enCristiano(n) {
  return n.replace(/_$/, '')
          .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
          .replace(/^./, c => c.toUpperCase())
          .replace(/\b(Srv|Api|Pdf|Csv|Ui)\b/gi, s => s.toUpperCase());
}

function generar() {
  const a = analizar();
  let out = a.src;

  // De atrás hacia delante, para que los índices de las demás no se muevan.
  const tocadas = [...a.vaciar, ...a.borrar, ...a.podar.keys()]
    .map(n => a.fns[n]).sort((x, y) => y.start - x.start);

  tocadas.forEach(f => {
    let nuevo;
    if (a.vaciar.has(f.name)) {
      nuevo = f.firma + '\n  basicNiega_(' + JSON.stringify(a.porQue.get(f.name)) + ');\n}';
    } else if (a.borrar.has(f.name)) {
      nuevo = '';
    } else {
      /* Podada: se queda el guardia que el archivo ya traía, tal cual, y nada
       * más. Lo que devuelve es lo que devolvía antes en la gratis. */
      nuevo = f.firma + '\n  ' + a.podar.get(f.name) + '\n}';
    }
    out = out.slice(0, f.start) + nuevo + out.slice(f.end);
  });

  /* El interruptor. Es lo que enciende `basicNiega_` y todo el comportamiento
   * de la gratis que ya está escrito en el archivo desde el 15/10. */
  out = out.replace(/^var ACOPIO_BASIC = false;/m,
    'var ACOPIO_BASIC = true;   // generado por tools/build-basica.js — no editar a mano');

  out = out.replace(/\n{4,}/g, '\n\n\n');

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, GS), out);
  fs.copyFileSync(path.join(ROOT, 'appsscript.basic.json'), path.join(OUT, 'appsscript.json'));
  HTMLS.forEach(f => fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f)));

  return { a, out };
}

function parte(a, out) {
  const L = s => [...s].reduce((t, n) => t + a.fns[n].lineas, 0);
  const antes = a.src.split('\n').length, ahora = out.split('\n').length;
  const lineas = [];
  lineas.push('# Lo que NO lleva la versión gratis');
  lineas.push('');
  lineas.push('Generado por `tools/build-basica.js`. No se edita a mano.');
  lineas.push('');
  lineas.push('El corte sale de `appsscript.basic.json`: la gratis se instala con');
  lineas.push('**un** permiso, `spreadsheets.currentonly`, así que todo lo que necesite');
  lineas.push('otro no puede ejecutarse ahí pase lo que pase.');
  lineas.push('');
  lineas.push('| | Funciones | Líneas |');
  lineas.push('|---|---:|---:|');
  lineas.push('| Vaciadas (el nombre queda, el cuerpo dice que es de Pro) | ' +
              a.vaciar.size + ' | ' + L(a.vaciar) + ' |');
  lineas.push('| Borradas (ya no las llamaba nadie) | ' + a.borrar.size + ' | ' + L(a.borrar) + ' |');
  lineas.push('| Podadas (el archivo ya devolvía antes de llegar) | ' + a.podar.size +
              ' | ' + L([...a.podar.keys()]) + ' |');
  lineas.push('| **El archivo** | de ' + antes + ' | a ' + ahora + ' líneas |');
  lineas.push('');
  lineas.push('## Vaciadas');
  lineas.push('');
  [...a.vaciar].sort().forEach(n => lineas.push('- `' + n + '` — ' + a.porQue.get(n)));
  lineas.push('');
  lineas.push('## Podadas — `if (basicApagado_()) return …` y nada más');
  lineas.push('');
  [...a.podar.keys()].sort().forEach(n => lineas.push('- `' + n + '`'));
  lineas.push('');
  lineas.push('## Borradas');
  lineas.push('');
  [...a.borrar].sort().forEach(n => lineas.push('- `' + n + '`'));
  lineas.push('');
  return lineas.join('\n');
}

if (require.main === module) {
  const soloParte = process.argv.indexOf('--parte') !== -1;
  const { a, out } = generar();
  const txt = parte(a, out);
  fs.writeFileSync(path.join(OUT, 'QUE-FALTA.md'), txt);
  const antes = a.src.split('\n').length, ahora = out.split('\n').length;
  if (soloParte) { console.log(txt); process.exit(0); }
  console.log('');
  console.log('  basica/ — la versión gratis, generada');
  console.log('');
  console.log('    vaciadas  ' + String(a.vaciar.size).padStart(4) + ' funciones');
  console.log('    borradas  ' + String(a.borrar.size).padStart(4) + ' funciones');
  console.log('    podadas   ' + String(a.podar.size).padStart(4) + ' funciones');
  console.log('    el .gs    ' + antes + ' → ' + ahora + ' líneas  (−' +
              Math.round((1 - ahora / antes) * 100) + '%)');
  console.log('');
  console.log('    Comprueba con: node tools/test-basica.js');
  console.log('');
}

module.exports = { analizar, generar, enCristiano, SERVICIOS, INTOCABLES, GS, HTMLS, OUT };
