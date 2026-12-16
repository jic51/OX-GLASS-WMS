// SOLTAR UNA RESERVA CONTESTA AL PULSAR, NO AL VOLVER EL SERVIDOR.
//
// Jose, 14/12, vídeo 1: *"al hacer release de una reserva no hay feedback, se
// puede aplastar el botón algunas veces y la app solo le pone x2, x3 al toast."*
//
// Los datos nunca sufrieron —la segunda pulsación no suelta nada y lo dice— pero
// una pantalla que no contesta se vuelve a pulsar. Es lo que hace cualquiera.
//
// Jose dejó especificado el comportamiento entero (MU-28), y esto lo mide
// ejecutándolo, con un servidor de mentira que contesta cuando se le dice:
//
//   1. la fila desaparece ENSEGUIDA, antes de que conteste el servidor
//   2. el aviso se queda
//   3. si falla por sistema ocupado, se reintenta solo
//   4. y si de verdad no se puede, la fila VUELVE, con un texto que lo diga
//
// ── Y LO QUE NO SE PUEDE ROMPER AL HACERLO ─────────────────────────────────
//
// Este archivo tiene desde la v12.59 una nota que dice *«el navegador deja de
// adivinar»*: antes decidía por su cuenta qué candados quedaban y se
// equivocaba. Adelantar la fila NO es volver a aquello —lo que manda sigue
// siendo el `locksAfter` del servidor— pero es exactamente la clase de cosa que
// se rompe por despiste, así que tiene su sección aquí abajo.
//
// Uso:  node tools/test-soltar-contesta-enseguida.js

const vm = require('vm');
const A  = require('./andamio.js');
const m  = A.marcador('soltar contesta enseguida');

const HTML = A.fuente('html');

function mundo() {
  const avisos = [];
  const pintados = [];
  let pendiente = null;                 // el servidor, esperando a que se le diga

  const ctx = {
    console, Object, Array, String, Number, Math, JSON, Date,
    materialLocks: [
      { id: 'L1', matId: 'WINDOW|||A', name: 'GOLDEN ACRE A', rack: 'MIRRORS/SHOWERS', reason: 'job' },
      { id: 'L2', matId: 'WINDOW|||B', name: 'ELM COURT B',   rack: 'C1A',             reason: 'qc' }
    ],
    _locksByKey: {},
    _vacOrigen: null,
    showToast: (txt, tipo) => avisos.push({ txt: String(txt), tipo: tipo }),
    _humanErr: (e) => String((e && e.message) || e),
    _stripTags: (x) => String(x),
    _h: (x) => x,
    _normKey: (x) => String(x || '').trim().toUpperCase(),
    // Lo que se repinta: aquí sólo se cuenta que se repintó.
    _repintarCajonSiProcede: () => pintados.push('cajon'),
    renderStock:       () => pintados.push('stock'),
    renderWarehouseMap:() => pintados.push('mapa'),
    openMoveContents:  () => {},
    document: { getElementById: () => null },
    /* El servidor, de mentira y A MANO: `_acWrite` de verdad arrastra la cola
     * entera, los reintentos con reloj y la línea de progreso — todo eso tiene
     * sus propias pruebas. Lo que ESTA mide es el orden: qué pasa ANTES de que
     * conteste nadie. Así que la llamada se queda guardada y la prueba decide
     * cuándo contesta, que es la única forma de mirar el instante de en medio. */
    _acWrite: (o) => { pendiente = o; }
  };
  vm.createContext(ctx);
  vm.runInContext(A.levantar(HTML, ['_doUnlockMaterial'], {
    dobles: ['showToast', '_humanErr', '_stripTags', '_h', '_normKey',
             '_repintarCajonSiProcede', 'renderStock', 'renderWarehouseMap',
             'openMoveContents', '_acWrite']
  }), ctx);

  return {
    ctx, avisos, pintados,
    soltar: (id) => vm.runInContext('_doUnlockMaterial', ctx)(id),
    ids:    () => ctx.materialLocks.map(l => l.id),
    contestaBien: (res) => pendiente.ok(res),
    contestaMal:  (err, ocupado) => pendiente.fail(err, !!ocupado),
    hayLlamada:   () => !!pendiente,
    ultimoAviso:  () => avisos.length ? avisos[avisos.length - 1] : null
  };
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('1 · la fila se va al pulsar, sin esperar a nadie');
{
  const w = mundo();
  w.soltar('L1');

  m.check('la reserva sale de la lista ANTES de que conteste el servidor',
    w.ids().join(',') === 'L2', w.ids());
  m.check('...y la pantalla se repintó, que es lo que la hace desaparecer',
    w.pintados.indexOf('mapa') !== -1, w.pintados);
  m.check('...y la llamada sí salió, no se quedó en la pantalla',
    w.hayLlamada(), w.hayLlamada());

  /* NO HAY AVISO TODAVÍA, y es a propósito: el aviso dice lo que PASÓ, y
   * todavía no ha pasado. Lo que contesta al dedo es la fila yéndose. */
  m.check('y todavía no se ha dicho nada: la respuesta aún no ha llegado',
    w.avisos.length === 0, w.avisos);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('2 · cuando el servidor confirma, queda el aviso');
{
  const w = mundo();
  w.soltar('L1');
  w.contestaBien({ locksAfter: [{ id: 'L2', matId: 'WINDOW|||B', name: 'ELM COURT B', rack: 'C1A' }] });

  m.check('el aviso dice qué se soltó, con su nombre',
    /Released/.test(w.ultimoAviso().txt) && /GOLDEN ACRE A/.test(w.ultimoAviso().txt),
    w.ultimoAviso());
  m.check('y la lista queda como dice el servidor, no como la dejó el clic',
    w.ids().join(',') === 'L2', w.ids());
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('4 · si de verdad no se puede, la fila vuelve y lo dice');
{
  const w = mundo();
  w.soltar('L1');
  m.check('se fue', w.ids().join(',') === 'L2', w.ids());

  w.contestaMal(new Error('No permission'), false);

  m.check('VUELVE A LA LISTA', w.ids().indexOf('L1') !== -1, w.ids());
  /* Y DONDE ESTABA. Devolverla al final sería otra cosa cambiando sin que
   * nadie la tocara, y en una lista larga parece que se movió sola. */
  m.check('...y en el sitio que ocupaba, no al final',
    w.ids().join(',') === 'L1,L2', w.ids());
  m.check('...y el aviso dice que sigue reservada y por qué',
    /still reserved/.test(w.ultimoAviso().txt) &&
    /No permission/.test(w.ultimoAviso().txt), w.ultimoAviso());
  m.check('...y lo dice como aviso, no como si no hubiera pasado nada',
    w.ultimoAviso().tipo === 'warn', w.ultimoAviso());
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('3 · y si fue porque el sistema estaba ocupado, se dice distinto');
{
  /* El reintento lo hace `_acWrite` y tiene su propia prueba; aquí se mide que
   * cuando se RINDE, la persona entiende que no hizo nada mal. Son dos frases
   * distintas porque son dos cosas distintas, y confundirlas deja a quien lee
   * sin saber si volver a intentarlo sirve de algo. */
  const w = mundo();
  w.soltar('L2');
  w.contestaMal(new Error('System busy'), true);

  m.check('la fila vuelve igual', w.ids().join(',') === 'L1,L2', w.ids());
  m.check('y el aviso habla del sistema ocupado, no de un permiso',
    /busy/.test(w.ultimoAviso().txt) && !/could not be released/.test(w.ultimoAviso().txt),
    w.ultimoAviso());
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('y el navegador NO vuelve a adivinar — la nota de la v12.59 sigue en pie');
{
  const limpio = A.sinComentarios(HTML);
  const fn = A.fnSrc(limpio, '_doUnlockMaterial') || '';

  /* Lo que se adelanta es lo que se VE mientras viaja la pregunta. La lista
   * definitiva la sigue poniendo el servidor: `_aplicarCandados` con su
   * `locksAfter`. Si alguien quitara esa llamada creyendo que ya no hace falta
   * —porque «la fila ya se quitó»— volveríamos al fallo del 05/10, donde el
   * cartel ofrecía soltar cosas ya sueltas. */
  m.check('al contestar el servidor, su lista sigue pisando la local',
    /_aplicarCandados\(res/.test(fn), fn.length);
  m.check('y el adelanto vive sólo en el camino del clic, no en la respuesta',
    (fn.indexOf('materialLocks.splice') < fn.indexOf('_acWrite')), fn.length);
}

m.fin();
