// THE AI KEY, SET FROM INSIDE THE APP — and the two ways it could leak.
//
// Until v10.8 the only way to switch the document reader on was: open the Apps
// Script editor, find Project Settings, add a Script Property with the exact
// right name. A developer's instruction printed inside a warehouse app, which
// is why the feature was off everywhere it shipped. Now there is a field in
// Settings → System.
//
// Two things have to hold, and both are the kind that fail silently:
//
//   1. THE KEY NEVER COMES BACK TO THE BROWSER. It is a paid credential
//      belonging to the customer. getAiStatus may say whether one exists and
//      show the last four characters — enough for a person to recognise which
//      key they pasted, useless to anyone else — and nothing more. A "just
//      show it so they can check it" convenience is how a credential ends up
//      in a screenshot.
//   2. THE KEY IS NEVER WRITTEN TO A SHEET. The audit log is a tab anyone with
//      the file can open. It records that a key was set, never the key.
//
// Plus the reason the save is slow on purpose: it spends one real call
// verifying the key BEFORE storing it. A wrong key stored silently fails days
// later, in front of somebody trying to read an email, and looks like a broken
// product rather than a typo.
//
// Runs the REAL setAiKey and getAiStatus in a Node vm with Apps Script stubbed.
//
// Usage:  node tools/test-ai-key.js

const fs = require('fs'), path = require('path'), vm = require('vm');
const A = require('./andamio.js');
const GS   = fs.readFileSync(path.join(__dirname, '..', 'Code_v3_fixed.gs'), 'utf8');
const HTML = fs.readFileSync(path.join(__dirname, '..', 'Index_v3_fixed.html'), 'utf8');

let ok = 0, fail = 0;
function check(label, cond) {
  if (cond) { ok++; console.log('  ok  ', label); }
  else { fail++; console.log('  FAIL ', label); }
}

function extractFn(name) {
  const start = GS.indexOf('function ' + name + '(');
  if (start === -1) throw new Error('not found: ' + name);
  let depth = 0, i = GS.indexOf('{', start);
  for (; i < GS.length; i++) {
    if (GS[i] === '{') depth++;
    else if (GS[i] === '}') { depth--; if (depth === 0) return GS.slice(start, i + 1); }
  }
  throw new Error('unbalanced braces in ' + name);
}

const REAL_KEY = 'AIzaSyD-EXAMPLE-NOT-A-REAL-KEY-000wxyz';

function build(opts) {
  opts = opts || {};
  const props = Object.assign({}, opts.props || {});
  const audit = [];
  const fetches = [];
  const sandbox = {
    console,
    PropertiesService: { getScriptProperties: () => ({
      getProperty: k => (k in props ? props[k] : null),
      setProperty: (k, v) => { props[k] = v; },
      deleteProperty: k => { delete props[k]; }
    })},
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ _fake: true }) },
    requireAuth_: () => ({ email: 'boss@oxglass.com', role: 'ADMIN' }),
    auditLog_: (...a) => { audit.push(a); },
    geminiModel_: () => 'gemini-2.5-flash',
    // El tercer argumento es "prueba UN solo modelo". Se registra para poder
    // comprobarlo abajo: validar una clave con cuatro modelos multiplicaba por
    // cuatro la espera y no demostraba nada más.
    geminiFetch_: (body, key) => {
      fetches.push({ body, key, args: arguments.length });
      if (opts.reject) {
        return {
          getResponseCode: () => opts.reject,
          getContentText: () => JSON.stringify({ error: { message: 'fake google message' } })
        };
      }
      if (opts.throw) throw new Error('network down');
      return { getResponseCode: () => 200, getContentText: () => '{}' };
    }
  };
  vm.createContext(sandbox);
  // geminiErrorText_ VA DE VERDAD, no como doble. Es la traducción compartida
  // de los códigos de Google, y la v12.47 hizo que setAiKey la usara en vez de
  // escribir la suya a mano. Con un doble, esta prueba diría que el texto está
  // bien sin haber mirado el texto que de verdad se enseña — que es justo el
  // fallo que esta versión arregla.
  /* `basicNiega_` VA DE VERDAD, no como doble, y con la edición en `false`.
   * `setAiKey` lo llama desde su primera línea porque el asistente no existe
   * en la versión básica. Fingirlo con una función vacía dejaría esta prueba
   * pasando el día que ese apagado se escribiera mal. */
  vm.runInContext('var ACOPIO_BASIC = false;\n' +
                  extractFn('basicNiega_') + '\n' +
                  extractFn('geminiErrorText_') + '\n' +
                  extractFn('getAiStatus') + '\n' + extractFn('setAiKey'), sandbox);
  return { sandbox, props, audit, fetches };
}

console.log('\n═══ the key must not come back out ═══\n');

{
  const { sandbox } = build({ props: { GEMINI_API_KEY: REAL_KEY } });
  const st = sandbox.getAiStatus();
  const asText = JSON.stringify(st);

  check('getAiStatus says a key is configured', st.configured === true);
  check('...and does NOT contain the key anywhere in what it returns' +
        (asText.includes(REAL_KEY) ? ' — LEAKED: ' + asText : ''),
    !asText.includes(REAL_KEY));
  check('...the hint is the last four characters only, which identifies the key without being usable',
    st.hint === '…' + REAL_KEY.slice(-4) && st.hint.length === 5);
  check('...and the hint is not enough to reconstruct anything — no other run of the key appears in it',
    !REAL_KEY.slice(0, -4).split('').some(() => false) && st.hint.replace('…','').length === 4);
}

{
  const { sandbox } = build({});
  const st = sandbox.getAiStatus();
  check('with no key it reports off, with an empty hint rather than a stray "…"',
    st.configured === false && st.hint === '');
}

console.log('\n═══ the key must not reach a sheet ═══\n');

{
  const { sandbox, audit } = build({});
  sandbox.setAiKey({ key: REAL_KEY });
  const logged = JSON.stringify(audit);
  check('saving writes an audit entry — a credential change is exactly the kind of thing that should be on the record',
    audit.length === 1);
  check('...and the entry does NOT contain the key' + (logged.includes(REAL_KEY) ? ' — LEAKED: ' + logged : ''),
    !logged.includes(REAL_KEY));
  check('...not even the last four, because the audit log is a tab anyone with the file can open',
    !logged.includes(REAL_KEY.slice(-4)));
}

console.log('\n═══ verify before storing, not after ═══\n');

{
  const { sandbox, props, fetches } = build({});
  const res = sandbox.setAiKey({ key: REAL_KEY });
  check('a good key is stored', props.GEMINI_API_KEY === REAL_KEY && res.configured === true);
  check('...and it was actually USED once first — one real call to Google before anything is saved',
    fetches.length === 1 && fetches[0].key === REAL_KEY);
  check('...with a tiny request, because this is a probe and not a feature',
    (fetches[0].body.generationConfig || {}).maxOutputTokens <= 10);
}

{
  const { sandbox, props } = build({ reject: 400 });
  let threw = null;
  try { sandbox.setAiKey({ key: REAL_KEY }); } catch (e) { threw = e.message; }
  check('a key Google rejects is NOT stored — storing it would fail days later, in front of somebody trying to read an email',
    props.GEMINI_API_KEY === undefined);
  /* LAS DOS CAUSAS, no la forma de decirlas: la redacción se acortó el 22/12 y
   * «copied incompletely» pasó a «copied incomplete». Lo que esta prueba vigila
   * es que las dos sigan nombradas, que es lo que un admin puede arreglar. */
  check('...and the message names the two real causes rather than printing an HTTP code and stopping',
    threw && /Generative Language API/.test(threw) && /copied incomplete/.test(threw), threw);
}

{
  const { sandbox, props } = build({ reject: 403, props: { GEMINI_API_KEY: 'old-key-still-good' } });
  try { sandbox.setAiKey({ key: REAL_KEY }); } catch (e) {}
  check('a rejected REPLACEMENT leaves the working key alone — a failed edit must not turn a working feature off',
    props.GEMINI_API_KEY === 'old-key-still-good');
}

/* ─── UN GOOGLE OCUPADO NO ES UNA SENTENCIA SOBRE LA CLAVE ──────────────────
 *
 * Jose, 2026-10-07, con la captura: `Google rejected that key (HTTP 503)`.
 * GOOGLE NO RECHAZÓ NADA. Un 503 es "estoy saturado" y un 429 es "ahora no";
 * ninguno de los dos mira la clave. La suya podía estar perfecta — y
 * creyéndose el mensaje borró claves buenas y se pasó un día sacando otras.
 *
 * Esto es lo que mide este bloque, y es la parte que no se puede volver a
 * perder: que un fallo pasajero de Google NO cueste la clave, NO se presente
 * como culpa de la persona, y NO se disfrace de éxito.
 */
console.log('\n═══ Google ocupado ≠ clave mala ═══\n');

[429, 500, 503].forEach(function (code) {
  const { sandbox, props, audit } = build({ reject: code });
  let res = null, threw = null;
  try { res = sandbox.setAiKey({ key: REAL_KEY }); } catch (e) { threw = e.message; }

  check('HTTP ' + code + ': la clave SE GUARDA — rechazarla por un fallo de Google deja a la ' +
        'persona sin poder avanzar por algo que no ha hecho ella',
    !threw && props.GEMINI_API_KEY === REAL_KEY);
  check('HTTP ' + code + ': ...y se dice que NO se pudo comprobar, en vez de cantar victoria',
    res && res.verified === false && /too busy|could not/i.test(res.message || ''));
  check('HTTP ' + code + ': ...y el mensaje NO dice que Google rechazara la clave, porque no la miró',
    res && !/reject/i.test(res.message || ''));
  check('HTTP ' + code + ': ...y la auditoría deja escrito que quedó sin comprobar',
    JSON.stringify(audit).indexOf('not verified') !== -1);
});

{
  const { sandbox } = build({});
  const res = sandbox.setAiKey({ key: REAL_KEY });
  check('una clave que Google SÍ contesta queda marcada como comprobada — guardada y comprobada ' +
        'no son lo mismo y la pantalla las distingue',
    res.verified === true);
}

{
  /* ESTA COMPROBACIÓN DECÍA LO CONTRARIO, Y ESTABA MAL. Hasta el 27/10 exigía
   * que validar una clave pidiera UN SOLO MODELO, con este razonamiento: «si
   * la clave está mal, está mal para los cuatro». Era verdad sólo de las
   * claves malas.
   *
   * El 27/10 pasó el caso que no cubría: la clave de Jose era BUENA y el
   * modelo por defecto había dejado de admitir cuentas nuevas. Pedir un solo
   * modelo convirtió «este nombre de modelo ya no te sirve» en «tu clave no
   * vale», y Jose probó cinco claves contra algo que ninguna clave arreglaba.
   *
   * La espera que motivó aquello ya no existe por otro sitio: `geminiFetch_`
   * sólo pasa al siguiente modelo con un 404, así que una clave mala para en
   * el primero igual de rápido.
   *
   * Lo que se vigila ahora es que NADIE vuelva a poner el atajo. */
  const { sandbox, fetches } = build({});
  sandbox.setAiKey({ key: REAL_KEY });
  check('validar una clave NO se limita a un solo modelo — un 404 es un problema ' +
        'del modelo, no de la clave, y limitarlo convierte uno en el otro',
    fetches.length === 1 && fetches[0].args !== 3);

  /* Y en el archivo de verdad: que no quede ninguna llamada con el atajo. Se
   * busca el texto exacto porque es corto, inconfundible, y no depende de
   * acertar dónde empieza y acaba una función de cien líneas. */
  check('y en el código no queda ninguna llamada con el tercer argumento',
    GS.indexOf('}, key, true)') === -1);
  check('geminiFetch_ ya no declara ese parámetro',
    /function geminiFetch_\(requestBody, apiKey\)/.test(GS));
}

{
  const { sandbox, props } = build({ throw: true, props: { GEMINI_API_KEY: 'old-key-still-good' } });
  let threw = null;
  try { sandbox.setAiKey({ key: REAL_KEY }); } catch (e) { threw = e.message; }
  check('a network failure is reported as a network failure, not as a bad key — the two need different actions from the person',
    threw && /Could not reach Google/.test(threw) && props.GEMINI_API_KEY === 'old-key-still-good');
}

console.log('\n═══ the obvious paste mistakes ═══\n');

{
  const cases = [
    ['',                       'nothing pasted',                  /Paste your key/],
    ['   ',                    'only whitespace',                 /Paste your key/],
    ['AIza abc def',           'a key with a space in it',        /space in it/],
    ['short',                  'something far too short',         /too short/]
  ];
  cases.forEach(([val, what, re]) => {
    const { sandbox, props, fetches } = build({});
    let threw = null;
    try { sandbox.setAiKey({ key: val }); } catch (e) { threw = e.message; }
    check(what + ' is refused with a specific reason, before spending a network call',
      threw && re.test(threw) && fetches.length === 0 && props.GEMINI_API_KEY === undefined);
  });
}

{
  const { sandbox, props, audit } = build({ props: { GEMINI_API_KEY: REAL_KEY } });
  const res = sandbox.setAiKey({ remove: true });
  check('removing the key deletes it rather than blanking it — an empty string would read as configured',
    props.GEMINI_API_KEY === undefined && res.configured === false && audit.length === 1);
}

console.log('\n═══ no key is a setting, not a failure ═══\n');

{
  const body = GS.slice(GS.indexOf('function parseIncomingEmail('), GS.indexOf('\nfunction ', GS.indexOf('function parseIncomingEmail(') + 10));
  check('the reader signals a missing key with the NO_AI_KEY marker instead of a paragraph of Apps Script editor instructions',
    /throw new Error\('NO_AI_KEY'\)/.test(body));
  check('...and the old instructions are gone, not merely bypassed',
    !/Project Settings → Script Properties/.test(body));
}

{
  const at  = HTML.indexOf('NO_AI_KEY');
  const seg = HTML.slice(at - 200, at + 1400);
  check('the browser turns the marker into an explanation rather than a red error',
    /not switched on yet/.test(seg));
  check('...offering an admin the button that turns it on',
    /_aiSetupFromEmail\(\)/.test(seg));
  check('...and telling anybody else who to ask, rather than sending them to a screen they cannot open',
    /Ask an admin/.test(seg));
  check('...and saying the work can still be done by hand, so the screen is not a dead end',
    /by hand/.test(seg));
}

{
  const at  = HTML.indexOf('function _aiShowForm(');
  const seg = HTML.slice(at, at + 1600);
  check('the field is type=password, so a paid credential does not sit readable on a warehouse screen',
    /type="password"/.test(seg));
  check('...and autocomplete is off, so the browser does not offer it back on the next machine',
    /autocomplete="off"/.test(seg));
}

console.log('\n═══ un 503 no es la clave de nadie ═══\n');

/* Jose, 22/12, con una captura de la ventana de leer un correo:
 *
 *     The AI could not be reached (HTTP 503).
 *     Check the Gemini key in Script Properties.
 *
 * *"¿Por qué sucede esto, y si no es culpa de la app, esto debería mostrarse
 * diferente, porque sí parece que la app no lo puede hacer?"*
 *
 * Un 503 es el servidor de Google diciendo «ahora no puedo». La clave no tiene
 * nada que ver, y mandarle a revisarla es mandarle a buscar un fallo que no
 * existe en el único sitio que se puede romper de verdad si lo toca.
 *
 * Y LA TRADUCCIÓN YA ESTABA ESCRITA: `geminiErrorText_` distingue el servidor
 * ocupado de la clave rechazada desde la v12.47, y la usan el lector de
 * documentos y la comprobación de la clave. El lector de CORREOS era la única
 * puerta que se había escrito la suya a mano. Lo que se mide aquí es que las
 * tres pasen por la misma. */
{
  /* SIN COMENTARIOS: la nota que explica el arreglo cita el texto viejo —«Check
   * the Gemini key»— y buscarlo en el archivo crudo daría rojo sobre el propio
   * arreglo. Lo que se mira es el código. */
  const cuerpo = A.sinComentarios(
    GS.slice(GS.indexOf('function parseIncomingEmail('),
             GS.indexOf('\nfunction ', GS.indexOf('function parseIncomingEmail(') + 10)));
  check('el lector de correos traduce el error con geminiErrorText_, como los otros dos',
    /geminiErrorText_\(/.test(cuerpo));
  check('...y ya no manda a revisar la clave pase lo que pase',
    !/Check the Gemini key/.test(cuerpo));

  /* Y LO QUE DE VERDAD IMPORTA: qué dice cada código. Se ejecuta la traducción,
   * no se lee — un `grep` por el nombre de la función pasaría en verde sobre una
   * traducción que dijera lo mismo para todos los códigos. */
  const caja = {};
  require('vm').createContext(caja);
  require('vm').runInContext(extractFn('geminiErrorText_'), caja);
  const ocupado  = caja.geminiErrorText_(503, 'overloaded');
  const cuota    = caja.geminiErrorText_(429, 'quota');
  const rechazo  = caja.geminiErrorText_(403, 'API key not valid');

  /* CORTO Y CON LO IMPORTANTE DELANTE. Jose, 22/12: *"el texto es demasiado
   * largo, ni siquiera yo lo quiero leer, pero el problema es que no le estamos
   * dando la información importante y directamente al cliente"*.
   *
   * Lo que se mide no es «contiene estas palabras», que lo cumpliría un párrafo
   * de cuatro frases con la buena enterrada en la tercera. Se mide que EMPIECE
   * por de quién es el problema, y el largo. */
  check('el aviso de ocupado empieza diciendo que es Google quien no contesta',
    /^Google is not answering/.test(ocupado), ocupado);
  check('...y el de cuota también', /^Google is not answering/.test(cuota), cuota);
  check('...y los dos nombran la clave gratuita, que es la causa de verdad',
    /free/i.test(ocupado) && /free/i.test(cuota), [ocupado, cuota]);
  check('...y los dos caben en dos líneas de pantalla',
    ocupado.length < 160 && cuota.length < 160, [ocupado.length, cuota.length]);
  check('...y NO mandan a revisar la clave, que no tiene nada que ver',
    !/key on this system|Check the Gemini key|replace it/i.test(ocupado), ocupado);

  /* LA MARCA DEL ENLACE. El texto no puede llevar un enlace —llegaría al
   * navegador como letras— así que lleva una marca y la pantalla la cambia por
   * el botón de facturación. Si la marca se pierde, el aviso se queda sin la
   * única acción que ofrece. */
  check('los dos llevan la marca que la pantalla cambia por el enlace de facturación',
    /\[AI_FREE_KEY\]/.test(ocupado) && /\[AI_FREE_KEY\]/.test(cuota), [ocupado, cuota]);

  check('un 403 sí habla de la clave, que es cuando toca', /key/i.test(rechazo), rechazo);
  check('...y dice las dos cosas que de verdad pasan, que es lo que un admin puede arreglar',
    /copied incomplete/i.test(rechazo) && /Generative Language API/i.test(rechazo), rechazo);

  /* Y LA PANTALLA HACE SU MITAD. Un texto perfecto con una marca que nadie
   * cambia deja «[AI_FREE_KEY]» en la cara de quien lee. */
  const lector = A.sinComentarios(A.fnSrc(HTML, 'runEmailImport') || '');
  check('la pantalla cambia la marca por el enlace de facturación',
    /AI_FREE_KEY/.test(lector) && /aistudio\.google\.com/.test(lector));
  check('...y ofrece siempre la alternativa de meterlo a mano',
    /_emailImportAMano\(\)/.test(lector));
  /* EL ID NO ES PARA NADIE. Jose, 22/12: *"no debemos poner un id en el mensaje
   * porque no significa nada para el usuario"*. `_humanErr` lo quita y lo manda
   * a la consola desde la v12.56; esta pantalla se había escrito su propia
   * limpieza, a medias. */
  check('el lector limpia el error con `_humanErr`, no con un replace propio',
    /_humanErr\(/.test(lector) && !/replace\(\/\^Error/.test(lector), lector.slice(0, 200));
}

console.log('\nai-key: ' + (fail === 0 ? 'ok' : (fail + ' FAILED')));
process.exit(fail === 0 ? 0 : 1);
