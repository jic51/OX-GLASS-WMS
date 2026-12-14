// LA TARJETA SE SALDA PORQUE LO VIMOS PASAR, NO PORQUE ESTÉ ESCRITO.
//
// EL FALLO ORIGINAL, y por qué esta prueba existe aparte de las que ya hay:
//
// Hasta la v11.70 la tarjeta naranja de "llegó y falta su entrada" no se
// saldaba nunca al guardar una ENTRY. Seguía ahí con su botón "Make the entry",
// que reabría el formulario relleno con lo mismo: guardar otra vez creaba el
// mismo movimiento otra vez, y otra, sin límite. Jose lo demostró con una
// captura de un M-KUNA D-JA +44 PO 2444540 duplicado.
//
// LO QUE HACE ESTO IMPORTANTE NO ES EL FALLO: ES QUE HABÍA UNA PRUEBA EN VERDE
// ENCIMA. Comprobaba que _entryTodoResolve APARECÍA en el texto de
// submitMovement. Y aparecía. Lo que no comprobaba es que llegara a
// ejecutarse — y no llegaba, porque submitMovement sale hacia submitMultiEntry
// en su tercera línea:
//
//     if (currentMoveType === 'ENTRY') { submitMultiEntry(); return; }
//
// La llamada estaba escrita en código que ninguna ENTRY pisa jamás.
//
// POR QUÉ NO SE ARREGLA CON UN DETECTOR. Lo intenté: buscar "código detrás de
// un return incondicional" leyendo el texto da 66 avisos sobre este mismo
// archivo, casi todos falsos (un return que ocupa varias líneas le descuadra
// la cuenta de llaves). Hacerlo bien necesita un analizador de JavaScript de
// verdad, y este repositorio no tiene ni una dependencia declarada.
//
// La respuesta buena es más simple y no necesita detector: EJECUTAR. Una
// llamada en código muerto no ocurre, y aquí se comprueba que ocurre.
//
// Se ejercita submitMultiEntry DE VERDAD, sacada del archivo. Lo único falso es
// el navegador y el servidor: catorce casillas de formulario y un
// google.script.run que contesta como contestaría Apps Script. Doblar
// submitMultiEntry habría medido el doble.
//
// Uso:  node tools/test-entry-todo-corre.js

const fs = require('fs'), path = require('path'), vm = require('vm');
const A = require('./andamio.js');
const RAIZ = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(RAIZ, 'Index_v3_fixed.html'), 'utf8');

let ok = 0, fail = 0;
function check(label, cond, extra) {
  if (cond) { ok++; console.log('  ok  ', label); }
  else { fail++; console.log('  FAIL ', label, extra === undefined ? '' : '→ ' + JSON.stringify(extra)); }
}

function fnSrc(name){
  const ini = HTML.indexOf('function ' + name + '(');
  if (ini === -1) throw new Error('no encontrada: ' + name);
  let d = 0;
  for (let j = HTML.indexOf('{', ini); j < HTML.length; j++) {
    if (HTML[j] === '{') d++;
    else if (HTML[j] === '}') { d--; if (d === 0) return HTML.slice(ini, j + 1); }
  }
  throw new Error('sin cerrar: ' + name);
}

// ── El mundo ────────────────────────────────────────────────────────────────
function mundo(opciones){
  opciones = opciones || {};
  const visto = {
    resueltas: [],        // cada llamada a _entryTodoResolve, con su argumento
    etiquetas: 0,         // _openLabels
    tambienLlego: 0,      // _offerAlsoArrived
    avisos: 0,            // showToast
    accion: null,         // el botón del aviso, para pulsarlo o dejarlo pasar
    cerrado: [],
    enviado: null,        // el payload que recibiría el servidor
    temporizadores: [],   // lo aplazado con setTimeout, sin disparar
    orden: []             // en qué orden pasaron las cosas
  };

  const casillas = Object.assign({
    mDateRec: '2026-09-14', mSup: 'AMSCO', mGC: '', mPO: '08-4885',
    mProj: 'SUNBRIDGE', mResp: '', mPM: '', mComm: '', mTruck: '',
    mNotifyEmails: '', mNotifyMsg: ''
  }, opciones.casillas || {});

  const ctx = vm.createContext({
    // v11.93: los avisos que sólo confirman llevan una duración corta. A
    // esta caja sólo le hace falta que el nombre EXISTA — aquí no se mide
    // cuánto dura nada. El valor de verdad lo guarda test-tanda-borrado,
    // que lo lee del archivo; éste es un relleno y da igual cuál sea.
    TOAST_QUICK: 0,
    /* El almacén, vacío y a propósito. Desde la v17.10 el guardado de una
     * entrada mira si ya existe un material que SE LEA IGUAL que el tecleado
     * —la O y el cero— antes de mandar nada. Esta prueba no mide eso (lo mide
     * `test-gemelos-que-se-leen-igual`), así que lo que necesita es un almacén
     * donde no haya con qué confundirse. Vacío es exactamente eso.
     *
     * Y va aquí y no en el andamio: `levantar` se trae las CONSTANTES que el
     * código nombra, nunca el ESTADO del módulo. Traerse `var stockData = {}`
     * del archivo pisaría el que ponga cada prueba, y la prueba mediría un
     * almacén que no es el suyo sin enterarse. */
    stockData: {},
    console, String, Number, Math, Array, Object, JSON, Date,
    // El temporizador se guarda en vez de dispararse solo. El bloque de
    // después de guardar —el aviso, las etiquetas, el "¿también llegó esto?"—
    // va dentro de un setTimeout, y una prueba que no lo espera mide medio
    // camino y cree que el resto no pasa. Guardarlo lo hace explícito: se ve
    // QUE se aplaza, y se dispara a mano para ver el orden de dentro.
    setTimeout: (fn) => { visto.temporizadores.push(fn); },
    alert: (m) => { visto.orden.push('alert:' + m); },
    BUSY_LABEL: 'Still saving…',
    currentMoveType: 'ENTRY',
    _entryFromIncId: opciones.incId || 'INC-1',
    _entryTodo: opciones.todo || null,

    // El DOM, tal como lo recorre submitMultiEntry: encuentra las líneas de
    // material por querySelectorAll y luego pide CADA CASILLA por su id,
    // compuesto con el número de la línea. Un doble que devolviera objetos
    // genéricos no habría ejercitado ese camino.
    document: {
      getElementById: (id) => {
        if (id === 'moveSubmit') return { id: 'moveSubmit' };
        if (id === 'mSameEntryInfoChk' || id === 'mNotify') return { checked: false };
        if (id === 'mat-cat-1')  return { value: 'WINDOW' };
        if (id === 'mat-name-1') return { value: opciones.nombre !== undefined ? opciones.nombre : 'MH 145' };
        if (id === 'mat-unit-1') return { value: 'UNIT' };
        if (id === 'mat-locs-1') return {
          querySelectorAll: () => [{
            querySelector: (sel) => /loc-rack/.test(sel) ? { value: 'B2A' } : { value: '44' }
          }]
        };
        return { value: casillas[id] !== undefined ? casillas[id] : '' };
      },
      querySelectorAll: (sel) => /mat-line/.test(sel) ? [{ id: 'mat-line-1' }] : []
    },

    // El servidor. Contesta como Apps Script: el manejador de éxito recibe el
    // objeto que devuelve addMultiEntry.
    google: { script: { run: null } },

    // Lo que no decide nada en esta prueba.
    _collectDocGroups: () => [],
    _entryUnitCost:    () => null,
    _qty:  (v) => Number(v) || 0,
    nt:    (v) => String(v || '').toUpperCase().trim(),
    _btnBusy: () => {}, _btnLabel: () => {}, _setModalBusy: () => {},
    _busyRetry: () => false,
    _showConfirm: () => {},
    loadDataFromGoogle: () => { visto.orden.push('recargar'); },
    /* Desde la v12.24 el guardado ya no repinta desde el caché: pone las cifras
     * que el servidor manda en `res.stockAfter` y pide la foto completa detrás.
     * Las dos se espían, y la recarga con el MISMO nombre en `orden`, porque lo
     * que esta prueba mide es el ORDEN de los pasos —saldar, cerrar, refrescar—
     * y no de qué manera se refresca. */
    _aplicarStockDelServidor: () => { visto.orden.push('cifras'); return 0; },
    /* Desde la v12.49 el guardado también mete las FILAS que el servidor acaba
     * de devolver, para que lo guardado se vea en el mismo segundo en vez de
     * dieciséis después. Se espía con el mismo criterio que las cifras: esta
     * prueba mide el ORDEN de los pasos, no cómo pinta cada uno. */
    _pintarGuardado: () => { visto.orden.push('filas'); return 0; },
    _reloadWhenIdle: () => { visto.orden.push('recargar'); },
    /* EL AVISO GUARDA SU BOTÓN EN VEZ DE DIBUJARLO. Desde la v12.87 es el
     * aviso de guardado el que ofrece las etiquetas —la casilla «🏷 Label» se
     * fue de la línea de cada material— así que este doble tiene que dejar
     * ELEGIR a la prueba, que es justo lo que el aviso le deja elegir a una
     * persona: pulsarlo o dejarlo pasar. */
    showToast: (msg, tipo, dur, accion) => {
      visto.avisos++;
      if (accion) visto.accion = accion;
    },
    closeModal: (id) => { visto.cerrado.push(id); visto.orden.push('cerrar'); },

    // LAS TRES QUE IMPORTAN, espiadas.
    _entryTodoResolve: (tipo) => {
      visto.resueltas.push(tipo);
      visto.orden.push('saldar:' + tipo);
    },
    _labelsFromEntry: () => [{ name: 'MH 145', qty: 44, loc: 'B2A', copies: 1 }],
    _openLabels: (filas, alCerrar) => {
      visto.etiquetas++;
      visto.orden.push('etiquetas');
      if (alCerrar) alCerrar();        // el usuario cierra la ventana de etiquetas
    },
    _offerAlsoArrived: () => { visto.tambienLlego++; visto.orden.push('tambien-llego'); }
  });

  // El encadenado de Apps Script, con el payload capturado por el camino.
  //
  // La llamada de verdad es .processMovement('addMultiEntry', _h(payload)) —
  // un único punto de entrada con la acción por nombre, no un método por
  // acción. Se imita tal cual: inventarme .addMultiEntry(p) habría hecho que
  // esta prueba ejercitara un camino que la app no usa.
  vm.runInContext(
    'var _sessionToken = "tok-123";\n' +
    'google.script.run = {' +
    '  withSuccessHandler: function(f){ this._ok = f; return this; },' +
    '  withFailureHandler: function(f){ this._no = f; return this; },' +
    '  processMovement: function(accion, p){ __capturar(accion, p, this._ok, this._no); }' +
    '};', ctx);
  /* `_primeraUbicacionMala`, DOBLADA, y con la razón escrita.
   *
   * Desde la v15.7 `submitMultiEntry` comprueba el estante **antes de mandar**,
   * para no cerrar la ventana y esperar un viaje por algo que la pantalla ya
   * sabe. Esa comprobación necesita `_esCampoDeUbicacion`, `_esSitioDeFuera` y
   * la lista de ubicaciones, y nada de eso es asunto de esta prueba: lo que
   * aquí se mide es que la tarjeta de «llegó y falta su entrada» se salde
   * cuando la entrada se guarda.
   *
   * Devuelve `null` —«todos los estantes existen»— que es el caso normal y el
   * único que deja llegar al camino que esta prueba sí mide. La comprobación
   * de verdad tiene la suya en `test-lo-del-16-11.js`. */
  vm.runInContext('function _primeraUbicacionMala(){ return null; }', ctx);

  /* Y LO QUE M-04 (v15.2) AÑADIÓ AL CAMINO DE GUARDADO.
   *
   * Esta prueba lleva roja desde aquella versión y no me di cuenta: al cerrar
   * la ventana en cuanto se manda, `submitMultiEntry` pasó a depender de
   * `_cerrarYSeguir`, `_enVuelo` y `_fallóDespuésDeCerrar`, y aquí no existe
   * ninguno. Doblados, porque esta prueba mide otra cosa — cerrar la ventana
   * tiene la suya en `test-cerrar-y-seguir.js`.
   *
   * `_fallóDespuésDeCerrar` devuelve `false` a propósito: así el camino de
   * fallo sigue hasta donde esta prueba lo mira, en vez de cortarse antes. */
  vm.runInContext(
    'var _enVuelo = null;' +
    'function _cerrarYSeguir(){ }' +
    'function _reabrirConLoEscrito(){ }' +
    'function _falloDeEntorno(){ return false; }' +
    'function _fallóDespuésDeCerrar(){ return false; }' +
    /* N-08 (v15.8): el aviso de «guardando» y la fila fantasma. Dobladas por
     * lo mismo que las de arriba — esta prueba mide la tarjeta de pendientes,
     * no el aviso. Y van en ESTE bloque, con las de M-04, para que el día que
     * el camino de guardado gane otra dependencia se añada aquí y no en cinco
     * sitios. */
    'function _marcarGuardando(){ }' +
    'function _limpiarGuardando(){ }', ctx);

  // _h de verdad: es quien cuelga el token de sesión del payload. Doblarla
  // habría dejado sin comprobar que el token viaja.
  vm.runInContext(fnSrc('_h'), ctx);
  // _stripTags de verdad, con su constante: el manejador de error pasa por
  // ella desde la v11.84, y así el camino de fallo se ejercita entero.
  vm.runInContext("var SHORT_PREFIX = 'SHORT_STOCK|';\n" + fnSrc('_stripTags'), ctx);

  ctx.__capturar = (accion, payload, alOk, alNo) => {
    visto.accion  = accion;
    visto.enviado = payload;
    visto.orden.push('enviar');
    if (opciones.falla) alNo(new Error(opciones.falla));
    else alOk({ count: 1, rowCount: 1 });
  };

  /* `_errorConocido` DE VERDAD, con sus tres manejadores dobles. Desde la
   * v12.64 el camino de fallo pasa por ella: es la cadena única que sustituyó
   * a las tres copias que tenía cada guardado —y cuya copia corta en la
   * entrada es la que hacía que el usuario leyera `UNKNOWN_LOCATION|P|B` en
   * pantalla—.
   *
   * Los tres manejadores van dobles y devuelven false a propósito: lo que esta
   * prueba mide es que un error CUALQUIERA llegue hasta el mensaje genérico y
   * que la tarjeta no se salde. Si fueran los de verdad, abrirían ventanas de
   * confirmación que aquí no hay quien cierre. Pero la cadena es la real, así
   * que si alguien la vacía, esta prueba lo nota.
   *
   * Y POR ESO LA CADENA SE LEVANTA CON EL ANDAMIO Y LOS DOBLES SALEN DE ELLA.
   * La v17.5 añadió `_reservaImpide` a la cadena —un `RESERVED:` del servidor
   * dejó de ser un «error…» rojo— y esta prueba amaneció roja con
   * «_reservaImpide is not defined»: midiendo el andamio y no el producto. Es
   * la undécima mordida del mismo perro, y la razón por la que existe
   * `tools/andamio.js`. El primer arreglo escribía los dobles a mano otra vez,
   * sólo que con los nombres sacados del texto; `test-andamio` lo cazó, y tenía
   * razón: lo que se mete en la caja es código que se EJECUTA, y lo que se
   * ejecuta tiene dependencias que nadie debería ir anotando. */
  const enLaCadena = (A.fnSrc(HTML, '_errorConocido').match(/if \(_[A-Za-z0-9_]+\(/g) || [])
    .map(s => s.slice(4, -1));
  enLaCadena.forEach(n => { ctx[n] = () => false; });
  vm.runInContext(A.levantar(HTML, ['_errorConocido'], { dobles: enLaCadena }), ctx);

  /* LA FUNCIÓN DE VERDAD, Y TAMBIÉN CON EL ANDAMIO. Duodécima mordida del
   * mismo perro: la v17.10 le añadió a `submitMultiEntry` una llamada a
   * `_primerGemelo` —el aviso del material que se lee igual que otro— y esta
   * prueba amaneció con «_primerGemelo is not defined», midiendo el andamio y
   * no el producto. El arreglo es el que esta misma prueba predica tres
   * párrafos más arriba y seguía sin aplicarse a sí misma aquí abajo.
   *
   * Los dobles son **lo que la caja ya finge**, sin escribir ni un nombre:
   * `Object.keys(ctx)` es exactamente eso. Así, lo que la prueba decide
   * sustituir se queda sustituido y todo lo demás sale del archivo, hoy y
   * cuando alguien añada la llamada siguiente. */
  vm.runInContext(A.levantar(HTML, ['submitMultiEntry'],
                             { dobles: enLaCadena.concat(Object.keys(ctx)) }), ctx);

  return {
    visto,
    correr: () => vm.runInContext('submitMultiEntry()', ctx),
    // "y entonces salta el temporizador"
    correrTimers: () => { const t = visto.temporizadores.splice(0); t.forEach(f => f()); }
  };
}

console.log('\n═══ guardar una ENTRY salda la tarjeta — ejecutándolo ═══\n');
{
  const m = mundo();
  m.correr();

  // LA ASERCIÓN. Antes de la v11.70 esto era [] y la prueba de al lado seguía
  // en verde, porque miraba el texto.
  check('_entryTodoResolve SE EJECUTÓ al guardar — no "está escrito": ocurrió',
    m.visto.resueltas.length === 1, m.visto.resueltas);
  check('...y con ENTRY, que es el tipo de tarjeta que salda',
    m.visto.resueltas[0] === 'ENTRY', m.visto.resueltas);
  check('el movimiento llegó al servidor antes de saldar nada — saldar una ' +
        'tarjeta por un guardado que aún podía fallar la borraría en falso',
    m.visto.orden.indexOf('enviar') < m.visto.orden.indexOf('saldar:ENTRY'),
    m.visto.orden);
  check('y el PO viaja entero en el payload, con su forma de fecha',
    m.visto.enviado && m.visto.enviado.po === '08-4885', m.visto.enviado && m.visto.enviado.po);
  check('...por la acción addMultiEntry, que es la que el servidor enruta',
    m.visto.accion === 'addMultiEntry', m.visto.accion);
  check('...y con el token de sesión colgado por _h, sin el cual el servidor ' +
        'no sabría quién guarda',
    m.visto.enviado && m.visto.enviado._sessionToken === 'tok-123');
}

console.log('\n═══ si el guardado FALLA, la tarjeta NO se salda ═══\n');
{
  // La otra mitad, y la que de verdad protege los datos: una tarjeta saldada
  // sin movimiento detrás es el mismo agujero al revés — el material llegó,
  // nadie lo registró, y ya nada lo recuerda.
  const m = mundo({ falla: 'SYSTEM_BUSY|inténtalo otra vez' });
  m.correr();
  m.correrTimers();   // aunque salte todo lo aplazado, no debe aparecer nada
  check('con el guardado fallido, la tarjeta sigue viva',
    m.visto.resueltas.length === 0, m.visto.resueltas);
  check('...y no se ofrecieron etiquetas de algo que no se guardó',
    m.visto.etiquetas === 0);
  check('...ni se preguntó por otras entregas', m.visto.tambienLlego === 0);
}

console.log('\n═══ el orden de después de guardar ═══\n');
{
  const m = mundo();
  m.correr();

  // Antes del temporizador no se ofrece nada: el formulario ya se cerró y los
  // números ya se están recargando, pero al usuario todavía no se le pregunta.
  check('nada se ofrece antes de que salte el temporizador',
    m.visto.etiquetas === 0 && m.visto.tambienLlego === 0);
  check('...y hay UN temporizador esperando, no ninguno',
    m.visto.temporizadores.length === 1, m.visto.temporizadores.length);

  m.correrTimers();
  const o = m.visto.orden;

  /* ── LO QUE CAMBIÓ EN LA v12.87 ──────────────────────────────────────────
   * Las etiquetas ya NO se abren solas. La casilla «🏷 Label» se fue de la
   * línea de cada material —imprimir no es un dato de la recepción— y la
   * pregunta se mueve al aviso de guardado, que es donde se puede contestar con
   * los bultos delante. Así que lo que tiene que haber aquí es un aviso CON
   * BOTÓN, y nada abierto todavía. */
  check('el aviso de guardado sale, y lleva botón', m.visto.avisos === 1 && !!m.visto.accion);
  check('...y NO se ha abierto el cuadro de etiquetas por su cuenta',
    m.visto.etiquetas === 0, m.visto.etiquetas);
  check('el formulario se cierra antes de ofrecer nada',
    o.indexOf('cerrar') < o.length, o);

  /* CAMINO 1: alguien pulsa el botón. Salen las etiquetas, y el «¿también llegó
   * esto?» va encadenado a que se cierren — nunca las dos ventanas encima, que
   * es el error que costó la v11.29. */
  m.visto.accion.hacer();
  check('al pulsar el botón se abren las etiquetas', m.visto.etiquetas === 1);
  check('...y el "¿también llegó esto?" DESPUÉS, cuando esa ventana se cierra, ' +
        'nunca las dos encima',
    m.visto.tambienLlego === 1 && o.indexOf('etiquetas') < o.indexOf('tambien-llego'), o);

  /* CAMINO 2: nadie lo pulsa. La pregunta de las entregas NO se puede quedar
   * colgada de un botón que nadie tocó. */
  m.visto.accion.siNo();
  check('y si el aviso se va sin que nadie lo pulse, la pregunta de las ' +
        'entregas corre igual — no puede quedar colgada de un botón',
    m.visto.tambienLlego === 2, m.visto.tambienLlego);
  check('...sin abrir etiquetas que nadie pidió', m.visto.etiquetas === 1);
}

console.log('\n═══ y la razón por la que esta prueba existe ═══\n');
{
  // submitMovement sigue teniendo la llamada escrita, y sigue sin ejecutarla
  // para una ENTRY. Que la tenga no es el fallo; creerle a eso, sí.
  const sm = fnSrc('submitMovement');
  const delega = sm.indexOf("submitMultiEntry(); return;");
  const escrita = sm.indexOf('_entryTodoResolve');
  check('submitMovement TODAVÍA contiene _entryTodoResolve escrita',
    escrita !== -1);
  check('...y TODAVÍA sale hacia submitMultiEntry antes de llegar a ella, así ' +
        'que para una ENTRY esa línea no se ejecuta jamás',
    delega !== -1 && delega < escrita, { delega, escrita });
  check('por eso una aserción de TEXTO sobre submitMovement pasaría hoy mismo ' +
        'aunque el arreglo no existiera — y esta prueba no',
    /_entryTodoResolve/.test(sm));
}

console.log('\n────────────────────────────────────────────────────────────────────────');
console.log('Ejecutar no es más trabajo que leer: son catorce casillas de');
console.log('formulario y un google.script.run de mentira. Lo que cuesta caro');
console.log('es lo otro — una prueba en verde encima de un fallo que duplicaba');
console.log('movimientos en el almacén de Jose.');
console.log('────────────────────────────────────────────────────────────────────────\n');

console.log((fail ? 'entry todo corre: ' + fail + ' FALLO(S)' : 'entry todo corre: ok (' + ok + ')') + '\n');
process.exit(fail ? 1 : 0);
