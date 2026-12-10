// MU-03 · VACIAR UNA LOCACIÓN EN OTRAS, DE CUALQUIERA A CUALQUIERA.
//
// Jose, 24/11, con la mudanza de su bodega encima: *"¿la app actualmente puede
// manejar el movimiento masivo de materiales entre locaciones? ¿O hace falta
// algo más para hacerlo?"*. Y el 27/11, corrigiéndome el alcance, que es la
// mitad de lo que esta prueba vigila:
//
//   *"NO NECESARIAMENTE ES P EN D SINO TAMBIÉN PUEDE SER A1A EN B1A, O P1C EN
//   C3B, O ASÍ, DEBEMOS MANEJAR CUALQUIER MOVIMIENTO ENTRE LOCACIONES."*
//
// ── ES UN «TRANSFER», Y ESO ES LO PRIMERO QUE SE COMPRUEBA ─────────────────
//
// Yo lo escribí mal en `docs/HALLAZGOS.md` —puse «un REASSIGN por línea»— y se
// corrigió el 2/12. REASSIGN contesta *¿de quién es?*; TRANSFER contesta
// *¿dónde está?*. Una mudanza cambia DÓNDE, no DE QUIÉN. Escribirlo como
// REASSIGN habría contado una historia falsa en el historial y habría tocado la
// atribución de proyecto, que es lo único que aquí no cambia. La primera
// comprobación de esta prueba existe para que ese error no pueda volver.
//
// ── POR QUÉ AQUÍ NO SE VUELVE A CORRER EL MOTOR DE STOCK ───────────────────
//
// Porque `moveLocationContents` **no tiene** motor de stock, y eso es el
// diseño, no un atajo: no valida existencias, no mira candados, no lleva el
// coste y no escribe en la hoja. Arma filas y se las da a
// `addMovementsBatch_`, que es por donde pasan las entradas y las salidas de
// varios materiales desde hace versiones y que tiene sus propias pruebas
// (`test-concurrency`, `test-adjust`, `test-el-dinero-no-se-desvia`,
// `test-fractional-qty`).
//
// Así que lo que se mide aquí es **lo único que es nuevo**: qué filas se arman,
// qué se rechaza antes de armarlas, y —la comprobación que de verdad importa—
// que esto NO lleve aritmética de existencias propia. Un segundo motor que
// contestara por su cuenta a «¿cuánto hay en A1A?» sería la peor versión
// posible del fallo que este proyecto repite: dos cosas que tienen que
// coincidir sin que nada lo obligue.
//
// La pantalla sí se prueba en un navegador de verdad, abajo, porque sus avisos
// dependen de teclear, marcar y elegir.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome|head -1) \
//       node tools/test-vaciar-locacion.js

const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm');
const A    = require(path.join(__dirname, 'andamio.js'));
const ROOT = path.join(__dirname, '..');
const GS   = fs.readFileSync(path.join(ROOT, 'Code_v3_fixed.gs'), 'utf8');
const HTML = fs.readFileSync(path.join(ROOT, 'Index_v3_fixed.html'), 'utf8');
const CHROME = process.env.CHROME_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

const m = A.marcador('vaciar una locación');
const check = m.check.bind(m);

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('1 · es un TRANSFER, y no lleva motor propio');

const src = A.sinComentarios(A.fnSrc(GS, 'moveLocationContents') || '');
check('la función existe', !!src);
check('escribe filas de tipo TRANSFER', /moveType:\s*'TRANSFER'/.test(src));
check('...y NO de tipo REASSIGN, que contesta otra pregunta', !/REASSIGN/.test(src));
check('se lo da a `addMovementsBatch_`, el motor de siempre',
      /addMovementsBatch_\s*\(/.test(src));

/* LA COMPROBACIÓN QUE EVITA UN QUINTO LECTOR DE EXISTENCIAS. Si mañana alguien
 * «mejora» esto metiéndole su propia cuenta de lo que hay en un estante,
 * habrá dos respuestas a la misma pregunta y se separarán. */
check('no construye su propia foto del almacén', !/buildStockSnapshot_/.test(src));
check('no lee las existencias por su cuenta',
      !/calculateStock|getCurrentStockForItem|LIVE_STOCK/.test(src));
check('no mira los candados por su cuenta: eso es del motor',
      !/getActiveLocksMap_|enforceMaterialLock_/.test(src));

/* EL PROYECTO VA EN BLANCO, Y ESTO ES LO QUE LO HACE HONESTO.
 * La app no guarda el proyecto por (material + estante) en ningún sitio: los
 * cuatro lectores agrupan por material. Mandarlo desde la pantalla sería
 * inventarlo. Se manda vacío y lo rellena el motor con el que el material
 * tiene — la misma línea que ya usa el TRANSFER de uno. */
check('manda el proyecto en blanco, para que lo lleve el motor',
      /project:\s*''/.test(src));

const batch = A.sinComentarios(A.fnSrc(GS, 'addMovementsBatch_') || '');
check('y el motor de verdad SIGUE llevándolo en un TRANSFER — si se quitara, ' +
      'este blanco pasaría a ser un hueco', /mt === 'TRANSFER' && \(!proj/.test(batch));

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('2 · qué filas arma, y qué rechaza antes de armarlas');

function mundo(){
  const escritas = [];
  const auditadas = [];
  const ctx = {
    console, Math, Number, String, Object, Array, JSON, Date, isFinite,
    normalizeString: s => String(s || '').trim().toUpperCase().replace(/\s+/g, ' '),
    requireAuth_: () => ({ email: 'jose@ox.test', role: 'ADMIN' }),
    addMovementsBatch_: (ss, archive, filas) => {
      escritas.push.apply(escritas, filas);
      return { status: 'success', rowCount: filas.length, firstRowIdx: 10 };
    },
    auditLog_: function(){ auditadas.push(Array.prototype.slice.call(arguments, 1)); },
    Utilities: { formatDate: () => '2026-12-02' },
    Session:   { getScriptTimeZone: () => 'UTC' }
  };
  vm.createContext(ctx);
  vm.runInContext([
    A.constantes(GS, ['MOVE_CONTENTS_MAX']),
    A.levantar(GS, ['moveLocationContents'], {
      dobles: ['requireAuth_', 'normalizeString', 'addMovementsBatch_', 'auditLog_']
    })
  ].join('\n'), ctx);
  return { ctx, escritas, auditadas };
}

const L = (o) => Object.assign(
  { category: 'WINDOWS', name: 'WINDOW SCREEN', unit: 'UNIT', qty: 10,
    sourceLoc: 'A1A', destLoc: 'B1A' }, o || {});

function mover(lineas, extra){
  const w = mundo();
  const res = w.ctx.moveLocationContents({}, {}, Object.assign({ lines: lineas }, extra || {}), null);
  return { w, res };
}

function falla(lineas, extra){
  try { mover(lineas, extra); return null; }
  catch (e) { return e.message; }
}

{
  /* LOS DOS PARES DE JOSE, PALABRA POR PALABRA. No «origen → destino»: A1A en
     B1A y P1C en C3B, que es lo que él escribió cuando me corrigió. */
  const { w } = mover([
    L({ sourceLoc: 'A1A', destLoc: 'B1A', qty: 117 }),
    L({ name: 'MIRRORS 4 CONSTRUCTIONS', category: 'MIRRORS',
        sourceLoc: 'P1C', destLoc: 'C3B', qty: 8 })
  ]);
  check('se arman las dos filas en UNA sola escritura — media mudanza ' +
        'registrada es peor que ninguna', w.escritas.length === 2, w.escritas.length);
  check('A1A → B1A llega entero',
        w.escritas[0].sourceLoc === 'A1A' && w.escritas[0].destLoc === 'B1A',
        [w.escritas[0].sourceLoc, w.escritas[0].destLoc]);
  check('P1C → C3B también: cualquier par, sin reglas sobre qué letra va a cuál',
        w.escritas[1].sourceLoc === 'P1C' && w.escritas[1].destLoc === 'C3B',
        [w.escritas[1].sourceLoc, w.escritas[1].destLoc]);
  check('las dos son TRANSFER',
        w.escritas.every(f => f.moveType === 'TRANSFER'));
  check('las dos llevan el proyecto en blanco',
        w.escritas.every(f => f.project === ''));
  check('cada una lleva SU cantidad, no la misma para todas',
        w.escritas[0].qty === 117 && w.escritas[1].qty === 8,
        w.escritas.map(f => f.qty));
}

{
  const { w } = mover([L({ sourceLoc: 'a1a', destLoc: ' b1a ' })]);
  check('los nombres de estante se guardan en mayúsculas y sin espacios — el ' +
        'motor compara así, y «a1a» sería otro estante',
        w.escritas[0].sourceLoc === 'A1A' && w.escritas[0].destLoc === 'B1A',
        [w.escritas[0].sourceLoc, w.escritas[0].destLoc]);
}

{
  /* MISMO ORIGEN Y MISMO DESTINO ES LO QUE MÁS FÁCIL SE CUELA EN UNA MUDANZA,
     porque media lista SÍ se queda igual. Y no es un movimiento: es una fila
     de historial que dice que algo se quedó donde estaba. */
  const e = falla([L({ sourceLoc: 'A1A', destLoc: 'a1a' })]);
  check('A1A → a1a se rechaza, comparando como compara el motor', !!e, e);
  check('...y el mensaje dice el nombre del material y qué hacer',
        /WINDOW SCREEN/.test(e || '') && /Untick it/.test(e || ''), e);
}

check('una lista vacía se rechaza', !!falla([]));
check('sin destino se rechaza, nombrando el material',
      /WINDOW SCREEN/.test(falla([L({ destLoc: '' })]) || ''));
check('sin cantidad se rechaza', !!falla([L({ qty: 0 })]));
check('una cantidad negativa se rechaza', !!falla([L({ qty: -5 })]));

{
  /* El servidor SIGUE negándose por encima del tope, y eso no cambia: es la
     frontera de verdad y la pantalla puede equivocarse. Lo que cambió en la
     v17.2 es que la pantalla ya no manda de más — parte en lotes — así que
     esto es la red, no el camino. */
  const muchas = [];
  for (let i = 0; i < 301; i++) muchas.push(L({ name: 'MAT ' + i }));
  const e = falla(muchas);
  check('más del tope se rechaza antes de llamar al motor', !!e, e);
  check('...y el mensaje dice cuántas son y cuál es el tope',
        /301/.test(e || '') && /300/.test(e || ''), e);
}

{
  /* LA TANDA VIAJA EN TODAS LAS FILAS, incluidas las de un segundo lote. Es lo
     único que hará posible deshacerlas juntas, y por eso el servidor NO la
     inventa: si la generara él, cada lote tendría la suya. */
  const { w } = mover([L(), L({ name: 'OTRO' })], { batchId: 'B123' });
  check('cada fila lleva el identificador de la tanda',
        w.escritas.every(f => f.batchId === 'B123'), w.escritas.map(f => f.batchId));
  const { w: w2 } = mover([L()]);
  check('...y sin tanda va en blanco, no inventada', w2.escritas[0].batchId === '',
        w2.escritas[0].batchId);
}

{
  const { w } = mover([L()], { sourceLabel: 'A1A' });
  check('queda registrado en la auditoría', w.auditadas.length === 1);
  check('...diciendo de qué locación salió y cuántas líneas fueron',
        JSON.stringify(w.auditadas[0]).indexOf('A1A') !== -1 &&
        JSON.stringify(w.auditadas[0]).indexOf('1 line') !== -1,
        w.auditadas[0]);
}

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('2 bis · el reparto en lotes');

/* Jose, 7/12: *"eso debe hacerlo la app, no el usuario: el usuario elige 100
 * materiales y la app los parte en 2 tandas"*. Y preguntó por el caso raro:
 * *"si el número es 99, ¿cuántos hace el primero y cuántos el segundo? No debe
 * intentar 49,5 ¿verdad?"*.
 *
 * No, y no por el redondeo: se parten LÍNEAS DE MATERIAL, no unidades. Una
 * línea es indivisible — partir «30 ventanas» en 15 y 15 serían dos
 * movimientos del mismo material en el mismo instante, que en el historial se
 * lee como un error.
 *
 * La fórmula es suya más una división mía: `lotes = ceil(total ÷ tope)` y
 * luego `tamaño = ceil(total ÷ lotes)`, para repartir IGUAL en vez de llenar
 * hasta el tope. El lote que va justo en el máximo es el que más
 * probabilidades tiene de no caber. */
{
  const lotes = A.levantar(HTML, ['_vacLotes']);
  const ctx2 = {};
  require('vm').createContext(ctx2);
  require('vm').runInContext(lotes, ctx2);
  const L2 = ctx2._vacLotes;

  check('99 con tope 60 → 50 y 49, nunca 49,5',
        JSON.stringify(L2(99, 60)) === JSON.stringify([50, 49]), L2(99, 60));
  check('100 → 50 y 50, no 60 y 40: repartir igual, no llenar hasta el tope',
        JSON.stringify(L2(100, 60)) === JSON.stringify([50, 50]), L2(100, 60));
  check('61 → 31 y 30', JSON.stringify(L2(61, 60)) === JSON.stringify([31, 30]), L2(61, 60));
  check('60 → un solo lote', JSON.stringify(L2(60, 60)) === JSON.stringify([60]), L2(60, 60));
  check('121 → 41, 41 y 39', JSON.stringify(L2(121, 60)) === JSON.stringify([41, 41, 39]), L2(121, 60));

  /* LAS DOS COSAS QUE SIEMPRE TIENEN QUE CUMPLIRSE, que es donde esta clase de
     fórmula se rompe. Se comprueban sobre MUCHOS casos y no sobre los cinco de
     arriba: cinco ejemplos elegidos a mano demuestran los cinco. */
  let sumaMal = null, pasaMal = null, enteroMal = null;
  for (let tope = 1; tope <= 40 && !sumaMal; tope++) {
    for (let n = 1; n <= 400; n++) {
      const r = L2(n, tope);
      if (r.reduce((a, b) => a + b, 0) !== n) { sumaMal = { n, tope, r }; break; }
      if (r.some(x => x > tope))              { pasaMal = { n, tope, r }; break; }
      if (r.some(x => !Number.isInteger(x) || x <= 0)) { enteroMal = { n, tope, r }; break; }
    }
  }
  check('la suma de los lotes es SIEMPRE el total (16.000 casos)', !sumaMal, sumaMal);
  check('...y ningún lote pasa del tope', !pasaMal, pasaMal);
  check('...y todos son enteros positivos: nunca medio material', !enteroMal, enteroMal);
}

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('3 · el tope está escrito dos veces y los dos tienen que decir lo mismo');

/* Es la clase de pareja con la que este proyecto tropieza. El servidor es el
 * que manda; el del navegador existe para avisar ANTES de mandar sesenta y una
 * líneas y esperar a que las rechacen. Si se separan, la pantalla deja pasar
 * algo que el servidor va a rechazar — o avisa de algo que sí cabía. */
const topeGS   = (GS.match(/var MOVE_CONTENTS_MAX\s*=\s*(\d+)/)   || [])[1];
const topeHTML = (HTML.match(/var MOVE_CONTENTS_MAX\s*=\s*(\d+)/) || [])[1];
check('el tope existe en Code.gs', !!topeGS, topeGS);
check('...y en Index.html', !!topeHTML, topeHTML);
check('...y los dos dicen lo mismo', topeGS === topeHTML, { gs: topeGS, html: topeHTML });

// ─────────────────────────────────────────────────────────────────────────────
(async () => {
  m.seccion('4 · la pantalla, en un navegador de verdad');

  let chromium;
  try { chromium = require('playwright').chromium; }
  catch (e) { console.error('playwright is not installed'); process.exit(2); }

  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__enviado=null;
Object.assign(window.google,{script:{run:new Proxy({},{get:function(t,k){return function(){
 if(k==='withSuccessHandler'){t._ok=arguments[0];return window.google.script.run;}
 if(k==='withFailureHandler'){t._no=arguments[0];return window.google.script.run;}
 if(k==='processMovement'&&arguments[0]==='moveLocationContents'){
   var carga=arguments[1];
   window.__enviado={accion:arguments[0],carga:carga};
   window.__llamadas=window.__llamadas||[]; window.__llamadas.push(carga);
   /* Para poder hacer fallar UN lote concreto y mirar qué queda: es el caso
      peligroso de toda esta pantalla y no se puede probar si el doble siempre
      dice que sí. */
   var n=window.__llamadas.length, ok=t._ok, no=t._no;
   setTimeout(function(){
     if(n===window.__fallarEn){ no&&no({message:'Boom'}); }
     else { ok&&ok({status:'success',moved:carga.lines.length}); } },5);
   return; }
 if(k==='processMovement'){ window.__enviado={accion:arguments[0],carga:arguments[1]};
   var ok2=t._ok; setTimeout(function(){ok2&&ok2({status:'success',moved:2});},5); return; }
 /* Las demás contestan con una carga MÍNIMA PERO VÁLIDA, no con un objeto
 vacío: con {} el _applyData de la carga inicial dejaba config sin definir y
 refreshDropdowns reventaba en la consola — ruido del andamiaje que tapaba los
 errores de verdad. Y no contestar nada tampoco vale: la app se queda en la
 pantalla de arranque y no hay nada que pulsar. */
 var ok=t._ok; setTimeout(function(){ok&&ok({config:{projects:[],categories:[],
   suppliers:[],locations:[],trucks:[],minStock:{}}});},5);};}})}});
<\/script>`;

  const file = path.join(os.tmpdir(), 'acopio-vaciar.html');
  fs.writeFileSync(file, HTML.replace('</head>', stub + '</head>'));

  const browser = await chromium.launch({ executablePath: CHROME });
  const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  /* LA LIBRERÍA DE GRÁFICAS NO SE BAJA DE INTERNET EN UNA PRUEBA.
   *
   * Desde la v17.5 el final de una mudanza llama a `renderAll()` —para que el
   * material se vea movido en el mismo instante en que el aviso lo dice— y eso
   * puede tocar el panel, que pide las gráficas a gstatic. En esta caja no hay
   * salida a internet, así que llegaba un ERR_TUNNEL_CONNECTION_FAILED a la
   * consola y la prueba acusaba al producto por no tener red.
   *
   * Se contesta con un guion VACÍO en vez de cortar la petición: `google.charts`
   * ya está fingido arriba, así que no hace falta nada dentro, y un `abort`
   * dejaría su propio error en la consola. Lo que esta prueba mide es la
   * ventana de mudanza; la falta de red no es un hallazgo. */
  await p.route('**www.gstatic.com**', r => r.fulfill({
    status: 200, contentType: 'application/javascript', body: ''
  }));
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', c => { if (c.type() === 'error') errs.push('console: ' + c.text()); });
  await p.goto('file://' + file, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(600);

  const sembrar = () => p.evaluate(() => {
    userRole = 'ADMIN';
    /* `config.locations` y NO `_settingsData`: es la lista contra la que el
       servidor valida, llega con la carga normal y no hace falta abrir
       Ajustes. Se deja `_settingsData` VACÍO a propósito — así, si alguien
       vuelve a meter el respaldo que ofrecía estantes sacados de los
       movimientos, esta prueba se queda sin destinos y falla. */
    config = { locations: [{name:'A1A',type:'RACK'},{name:'A1B',type:'RACK'},
                           {name:'B1A',type:'RACK'},{name:'C3B',type:'RACK'},
                           {name:'P1C',type:'RACK'},{name:'VIEJO',type:'ARCHIVED'}],
               projects: [] };
    _settingsData = {};
    stockData = {
      'WINDOWS|||WINDOW SCREEN': { matId:'WINDOWS|||WINDOW SCREEN', category:'WINDOWS',
        name:'WINDOW SCREEN', unit:'UNIT', warehouseQty:237, warehouseLocs:{ A1A:117, C3B:120 } },
      'MIRRORS|||MIRRORS 4 CONSTRUCTIONS': { matId:'MIRRORS|||MIRRORS 4 CONSTRUCTIONS',
        category:'MIRRORS', name:'MIRRORS 4 CONSTRUCTIONS', unit:'UNIT',
        warehouseQty:152, warehouseLocs:{ A1A:152 } }
    };
    materialLocks = [];
  });

  /* SE ENTRA PULSANDO EL BOTÓN DE VERDAD, Y NO LLAMANDO A LA FUNCIÓN.
   *
   * La primera versión de esta prueba hacía `openMoveContents('A1A')` a secas,
   * y pasó en verde sobre una v16.7 que **no se podía abrir**: un renombrado
   * dejó el `onclick` del cajón llamando a `_mcAbrirDesdeEstante` mientras la
   * función ya se llamaba `_vacAbrirDesdeEstante`. Jose lo encontró en treinta
   * segundos, con la pantalla roja: *«Uncaught ReferenceError»*.
   *
   * Es el fallo de siempre —dos cosas que tienen que coincidir sin que nada lo
   * obligue— y la prueba estaba justo en el único sitio desde el que se podía
   * ver, mirando para otro lado: medía la ventana, no el camino hasta ella.
   * Por eso ahora abre el cajón del estante y PULSA. */
  const abrirPorElBoton = async (rack) => {
    await p.evaluate((r) => { openRackDrawer(r); }, rack);
    await p.waitForTimeout(150);
    await p.click('.rdw-mover-barra button');
    await p.waitForTimeout(200);
  };

  await sembrar();
  await abrirPorElBoton('A1A');

  check('el cajón del estante ofrece el botón de mover todo',
        await p.evaluate(() => !!document.querySelector('.rdw-mover-barra button')));
  check('...y pulsarlo ABRE la ventana — el camino entero, no sólo la función',
        await p.evaluate(() =>
          document.getElementById('moveContentsOverlay').classList.contains('show')));
  /* Y el botón no repite el nombre del estante: con «MIRRORS/SHOWERS
   * WAREHOUSE» dentro, el texto se desbordaba. La cabecera ya lo dice. */
  check('el botón no mete el nombre del estante dentro, que es lo que lo desbordaba',
        !/A1A/.test(await p.textContent('.rdw-mover-barra button')),
        await p.textContent('.rdw-mover-barra button'));

  /* LA ✕ NO SE PUEDE IR DE LA CAJA. Jose, 2/12, con «MIRRORS/SHOWERS
   * WAREHOUSE» en la cabecera: *"el símbolo que se sale"*. El título no tenía
   * corte ni `min-width:0`, así que un nombre largo empujaba fuera la ✕ — y la
   * ✕ es lo único con lo que se cierra el cajón. Se prueba con un nombre
   * largo DE VERDAD, no con «A1A», porque con tres letras no pasa nunca. */
  const largo = await p.evaluate(() => {
    const N = 'MIRRORS/SHOWERS WAREHOUSE';
    stockData[N] = { matId:'X|||Y', category:'WINDOWS', name:'QUAIL RUN RESIDENCE',
                     unit:'UNIT', warehouseQty:63, warehouseLocs:{ [N]: 63 } };
    closeModal('moveContentsOverlay');
    openRackDrawer(N);
    const d = document.getElementById('rackDrawer').getBoundingClientRect();
    const x = document.querySelector('.rack-drawer-hdr button').getBoundingClientRect();
    const b = document.querySelector('.rdw-mover-barra button').getBoundingClientRect();
    const h = document.getElementById('rackDrawerTitle');
    return { equisDentro: x.right <= d.right + 1 && x.left >= d.left - 1,
             botonDentro: b.right <= d.right + 1 && b.left >= d.left - 1,
             tituloEntero: h.title };
  });
  check('con un nombre largo la ✕ del cajón sigue dentro de la caja',
        largo.equisDentro, largo);
  check('...y el botón de mover todo también', largo.botonDentro, largo);
  check('...y el nombre completo no se pierde: queda al pasar por encima',
        /MIRRORS\/SHOWERS WAREHOUSE/.test(largo.tituloEntero || ''), largo.tituloEntero);

  await abrirPorElBoton('A1A');

  const abierto = await p.evaluate(() => ({
    filas:    document.querySelectorAll('#vacList .vac-row').length,
    titulo:   document.getElementById('vacTitle').textContent,
    destinos: [...document.querySelectorAll('#vacDestAll option')].map(o => o.value),
    aviso:    document.getElementById('vacWarn').textContent,
    apagado:  document.getElementById('vacGo').disabled
  }));
  check('lista lo que hay en A1A, y sólo eso', abierto.filas === 2, abierto);
  check('el título dice de dónde sale', /A1A/.test(abierto.titulo), abierto.titulo);
  /* EL ORIGEN NO SE OFRECE COMO DESTINO. Mover A1A a A1A no es un movimiento,
     y ofrecerlo sería ofrecer el error que más fácil se cuela. */
  check('A1A no está entre los destinos que se ofrecen',
        abierto.destinos.indexOf('A1A') === -1, abierto.destinos);
  /* Jose, 9/12: *"el texto rojo debe decir Destination is needed"*. Decía
     «Pick a new destination — above for all of them, or one line at a time»,
     que es una instrucción de uso en el sitio donde van los errores. */
  check('sin destino elegido el botón está apagado y dice por qué',
        abierto.apagado && /Destination is needed/.test(abierto.aviso), abierto);

  await p.selectOption('#vacDestAll', 'B1A');
  await p.waitForTimeout(120);
  check('elegir arriba pone el destino en todas las líneas',
        (await p.evaluate(() => [...document.querySelectorAll('#vacList select[data-vacdest]')]
          .map(s => s.value))).join(',') === 'B1A,B1A');

  /* EL REPARTO, que es lo que Jose describía como arrastrar de un panel a otro:
     un bay que se abre en varios. Con el desplegable de cada línea ya se puede. */
  await p.selectOption('#vacList select[data-vacdest="1"]', 'C3B');
  await p.fill('#vacList input[data-vacqty="0"]', '50');
  await p.waitForTimeout(120);
  /* EL BOTÓN DICE «MOVE» Y YA. Jose, 9/12: *"quiero que sólo diga MOVE"*.
     Decía «Move 2 materials», con la cifra repetida del contador de arriba y
     cambiando de ancho con cada casilla que se tocaba. Cuántos se mueven lo
     dice la lista; el botón dice qué pasa al pulsarlo. */
  check('el botón dice «Move», sin repetir la cuenta que ya está arriba',
        (await p.textContent('#vacGo')).trim() === 'Move',
        await p.textContent('#vacGo'));
  check('...y el contador es quien lleva la cuenta',
        /2 of 2 selected/.test(await p.textContent('#vacCount')),
        await p.textContent('#vacCount'));

  /* PEDIR MÁS DE LO QUE HAY: el aviso tiene que saltar MIENTRAS se teclea. Con
     `onchange` no saltaba hasta soltar la casilla, así que se podía pulsar
     Move con un número imposible y el clic iba por delante del aviso. Lo
     encontró esta prueba. */
  await p.fill('#vacList input[data-vacqty="0"]', '999');
  await p.waitForTimeout(120);
  const demas = await p.evaluate(() => ({
    aviso: document.getElementById('vacWarn').textContent,
    apagado: document.getElementById('vacGo').disabled
  }));
  check('pedir 999 donde hay 152 se avisa al teclear, sin salir de la casilla',
        /999/.test(demas.aviso) && /152/.test(demas.aviso), demas);
  check('...y el botón se apaga', demas.apagado, demas);

  /* Y EL CINTURÓN: aunque se fuerce el clic con el aviso puesto, no se manda. */
  await p.evaluate(() => { document.getElementById('vacGo').disabled = false; _vacSubmit(); });
  await p.waitForTimeout(200);
  check('forzar el clic con un número imposible NO manda nada',
        (await p.evaluate(() => window.__enviado)) === null);

  await p.fill('#vacList input[data-vacqty="0"]', '50');
  await p.waitForTimeout(120);
  await p.click('#vacGo');
  await p.waitForTimeout(300);

  const env = await p.evaluate(() => window.__enviado);
  check('se manda la acción nueva', env && env.accion === 'moveLocationContents', env && env.accion);
  check('con las dos líneas', env && env.carga.lines.length === 2, env && env.carga.lines.length);
  check('cada una con su destino: una a B1A y otra a C3B — el reparto llega entero',
        env && env.carga.lines.map(l => l.destLoc).sort().join(',') === 'B1A,C3B',
        env && env.carga.lines.map(l => l.destLoc));
  check('y con la cantidad parcial que se tecleó',
        env && env.carga.lines.some(l => l.qty === 50), env && env.carga.lines.map(l => l.qty));
  /* `hay` es de la pantalla y NO viaja: el servidor tiene su propia cuenta y es
     la que manda. Mandarlo sería invitarle a creerse la nuestra. */
  check('la pantalla NO le manda al servidor su propia cuenta de lo que hay',
        env && env.carga.lines.every(l => l.hay === undefined), env && env.carga.lines[0]);

  /* UNA LOCACIÓN VACÍA NO PUEDE DEJAR UN CUADRO QUE PAREZCA USABLE. */
  /* A1B no tiene nada, así que su cajón no pinta el botón: se entra por la
     función, que es el único camino que queda. Lo que se mide aquí es que el
     cuadro no parezca usable, no cómo se llegó. */
  await p.evaluate(() => { closeModal('moveContentsOverlay'); openMoveContents('A1B'); });
  await p.waitForTimeout(150);
  const vacio = await p.evaluate(() => ({
    lead: document.getElementById('vacLead').textContent,
    filas: document.querySelectorAll('#vacList .vac-row').length,
    apagado: document.getElementById('vacGo').disabled
  }));
  check('una locación vacía lo dice y deja el botón apagado',
        vacio.filas === 0 && vacio.apagado && /nothing in A1B/.test(vacio.lead), vacio);

  /* ── LA LISTA DE DESTINOS SALE DE DONDE EL SERVIDOR VALIDA ────────────
   *
   * Jose, 2/12, en su primer intento de mover algo de verdad:
   *
   *     UNKNOWN_LOCATION|BLUE A FRAME|
   *
   * BLUE A FRAME sale en su mapa y tiene material dentro, **y no está en la
   * lista de locaciones** — lo confirmó él mirando Ajustes. La v16.7 caía a
   * los estantes sacados de los MOVIMIENTOS cuando Ajustes no se había
   * abierto, así que ofrecía un camino que el servidor corta. Es la regla que
   * este archivo ya llevaba escrita desde la v12.43: «una lista que propone lo
   * que luego se rechaza es peor que una lista corta». */
  console.log('\n═══ 5 · LOS DESTINOS, Y LA ARCHIVADA QUE NO SE OFRECE ═══\n');
  /* Se vuelve a sembrar: las secciones de antes dejaron en `stockData` el
     estante de nombre largo y A1A sin nada. Un cajón vacío no pinta el botón,
     y la prueba se quedaría esperándolo treinta segundos. */
  await p.evaluate(() => { closeModal('moveContentsOverlay'); closeRackDrawer(); });
  await sembrar();
  await abrirPorElBoton('A1A');
  const dest = await p.evaluate(() => ({
    ops: [...document.querySelectorAll('#vacDestAll option')].map(o => o.value).filter(Boolean),
    etiqueta: document.querySelector('label[for="vacDestAll"]').textContent.trim().split('\n')[0],
    hint: document.getElementById('vacHint').hidden
  }));
  check('los destinos salen del catálogo, no de los estantes con material',
        dest.ops.indexOf('P1C') !== -1 && dest.ops.indexOf('A1B') !== -1, dest.ops);
  check('...el origen no se ofrece', dest.ops.indexOf('A1A') === -1, dest.ops);
  /* Archivar es «se queda su historia y deja de ofrecerse para movimientos
     nuevos». Meter material en una archivada sería deshacer eso sin decirlo. */
  check('...y una locación ARCHIVADA tampoco', dest.ops.indexOf('VIEJO') === -1, dest.ops);

  /* Jose, 2/12: *"cambia SEND EVERYTHING TO por new destination, y reemplaza
     las palabras en rojo por un icono de información"*. */
  check('la etiqueta dice «New destination»', /New destination/i.test(dest.etiqueta), dest.etiqueta);
  check('...y la explicación empieza escondida, detrás del icono', dest.hint, dest);
  await p.click('#vacInfoBtn');
  await p.waitForTimeout(100);
  check('...el icono la enseña', await p.evaluate(() => !document.getElementById('vacHint').hidden));
  await p.click('#vacInfoBtn');
  await p.waitForTimeout(100);
  check('...y la vuelve a esconder', await p.evaluate(() => document.getElementById('vacHint').hidden));

  /* El aviso de pedir de más, con las palabras que pidió Jose: *"debe decir
     trying to move 64 of QUAIL RUN RESIDENCE A, only 63 AVAILABLE"*. */
  await p.selectOption('#vacDestAll', 'B1A');
  await p.fill('#vacList input[data-vacqty="0"]', '999');
  await p.waitForTimeout(120);
  const texto = await p.textContent('#vacWarn');
  check('el aviso de pedir de más dice «trying to move N of NOMBRE, only M available»',
        /^Trying to move 999 of .+, only \d+ available\.$/.test((texto || '').trim()), texto);
  check('...y ya NO repite el nombre de la locación, que está en el título',
        !/A1A/.test(texto || ''), texto);

    /* ── 6 · EL FALLO PARCIAL, QUE ES EL CASO PELIGROSO ──────────────────
   *
   * Jose, 7/12: *"si algo sale mal se abre la ventana con el material que no
   * se pudo mover… los que sí se movieron están desactivados y tienen un texto
   * que dice «already moved to X», y al reintentar la app sólo mueve los que
   * faltan"*.
   *
   * LO QUE SE PERSIGUE AQUÍ es el error caro: que un reintento vuelva a mover
   * lo que ya se movió. Por eso la prueba **fuerza TODAS las casillas a
   * marcadas** antes de reintentar. Si lo que decidiera qué se manda fuera la
   * casilla y no la marca de ya-movido, aquí se mandarían las siete. */
  console.log('\n═══ 6 · UN LOTE ENTRA, EL SIGUIENTE FALLA ═══\n');
  await p.evaluate(() => {
    closeModal('moveContentsOverlay'); closeRackDrawer();
    stockData = {};
    for (let i = 0; i < 7; i++) stockData['W|||M' + i] = { matId:'W|||M' + i,
      category:'WINDOWS', name:'M' + i, unit:'UNIT', warehouseQty:10,
      warehouseLocs:{ A1A:10 } };
    materialLocks = []; _vacMovidas = {}; _vacElegido = {};
    window.__llamadas = []; window.__fallarEn = -1;
    MOVE_CONTENTS_MAX = 3;   // tope pequeño para forzar tres lotes con siete líneas
    openMoveContents('A1A');
  });
  await p.waitForTimeout(200);
  await p.selectOption('#vacDestAll', 'B1A');
  await p.waitForTimeout(150);
  check('con 7 y tope 3, la ventana avisa de que se parte',
        /3 batches/.test(await p.textContent('#vacCount')),
        await p.textContent('#vacCount'));

  await p.evaluate(() => { window.__fallarEn = 2; });
  await p.click('#vacGo');
  await p.waitForTimeout(700);

  const roto = await p.evaluate(() => ({
    llamadas: window.__llamadas.map(c => c.lines.length),
    tandas:   [...new Set(window.__llamadas.map(c => c.batchId))].length,
    abierta:  document.getElementById('moveContentsOverlay').classList.contains('show'),
    hechas:   document.querySelectorAll('.vac-row.vac-hecha').length,
    aviso:    document.getElementById('vacWarn').textContent,
    yaTexto:  (document.querySelector('.vac-hecha .vac-sub') || {}).textContent,
    destino:  (document.querySelector('#vacList select[data-vacdest]') || {}).value
  }));
  check('se mandaron dos lotes antes de romperse', roto.llamadas.length === 2, roto);
  check('...y los dos llevan LA MISMA tanda — es lo que las hará deshacerse juntas',
        roto.tandas === 1, roto);
  check('la ventana vuelve', roto.abierta, roto);
  check('...con las ya movidas apagadas', roto.hechas === 3, roto);
  check('...diciendo A DÓNDE fueron, que en un reparto no es obvio',
        /Already moved to B1A/.test(roto.yaTexto || ''), roto.yaTexto);
  check('...y el aviso cuenta cuántas sí y qué pasó con el resto',
        /3 of 7 moved/.test(roto.aviso) && /Boom/.test(roto.aviso), roto.aviso);
  /* «Con todos los datos otra vez» incluye el destino: sin esto, después de
     mover 50 de 100 había que volver a elegirlo para las otras 50. */
  check('...y el destino que se había elegido sigue puesto',
        roto.destino === 'B1A', roto.destino);

  const reintento = await p.evaluate(async () => {
    window.__fallarEn = -1; window.__llamadas = [];
    // A PROPÓSITO: se fuerzan TODAS las casillas. La marca tiene que ganar.
    document.querySelectorAll('#vacList input[data-vac]').forEach(c => { c.checked = true; });
    _vacSubmit();
    await new Promise(r => setTimeout(r, 600));
    return { nombres: window.__llamadas.reduce((a, c) =>
               a.concat(c.lines.map(l => l.name)), []).sort(),
             cerrada: !document.getElementById('moveContentsOverlay').classList.contains('show') };
  });
  check('al reintentar se mandan SÓLO las cuatro que faltaban',
        JSON.stringify(reintento.nombres) === JSON.stringify(['M3','M4','M5','M6']),
        reintento.nombres);
  check('...aunque se hayan forzado todas las casillas ← el error caro',
        reintento.nombres.indexOf('M0') === -1, reintento.nombres);
  check('...y al acabar la ventana se cierra', reintento.cerrada, reintento);

  await p.evaluate(() => { MOVE_CONTENTS_MAX = 300; });

  /* ═══ 7 · EL DESTINO DE ARRIBA NO PUEDE MENTIR (v17.5) ══════════════════
   *
   * Jose, 9/12, con la imagen 3 delante: *"está seleccionada la locación para
   * todos, pero no todos están seleccionados, y los que están seleccionados
   * tienen diferentes locaciones; eso no tiene sentido"*.
   *
   * La causa no era de pintado: el de arriba estaba DIBUJADO como un campo y
   * por dentro era una ACCIÓN («pon esto en todas»). En cuanto destildabas una
   * fila o cambiabas un destino a mano, seguía enseñando A1A, que ya no era
   * verdad de nadie.
   *
   * Jose propuso apagarlo cuando no estuvieran todas tildadas. Se hizo lo otro
   * —que DIGA LA VERDAD— porque apagarlo cobra un precio que le tocaba a él:
   * dejar un material fuera de una mudanza de 93 obligaría a poner los otros
   * 92 destinos a mano. Esta sección vigila las dos mitades. */
  console.log('\n═══ 7 · EL DESTINO DE ARRIBA NO MIENTE ═══\n');
  await p.evaluate(() => { closeModal('moveContentsOverlay'); closeRackDrawer(); });
  await sembrar();
  await abrirPorElBoton('A1A');

  await p.selectOption('#vacDestAll', 'B1A');
  await p.waitForTimeout(120);
  check('con todas tildadas y el mismo destino, arriba se lee ese destino',
        await p.evaluate(() => document.getElementById('vacDestAll').value) === 'B1A');

  await p.selectOption('#vacList select[data-vacdest="1"]', 'C3B');
  await p.waitForTimeout(120);
  const mezcla = await p.evaluate(() => ({
    arriba: document.getElementById('vacDestAll').value,
    rotulo: (document.getElementById('vacDestAll').selectedOptions[0] || {}).textContent || '',
    esMixto: _vacEstaMixto()
  }));
  check('cambiando una línea a otro sitio, arriba deja de decir B1A',
        mezcla.arriba !== 'B1A', mezcla);
  check('...y dice «mixed», que es una respuesta y no un hueco',
        mezcla.esMixto && /mixed/i.test(mezcla.rotulo), mezcla);
  /* «mixed» SE LEE Y NO SE ORDENA. No lleva `disabled` —el navegador no deja
     seleccionada una opción deshabilitada ni poniéndole el valor a mano, así
     que nunca se habría podido enseñar—; lo que la hace inofensiva es que
     elegirla no haga nada: «que vayan a sitios distintos» no es una orden. */
  const mixNoOrdena = await p.evaluate(() => {
    const antes = [...document.querySelectorAll('#vacList select[data-vacdest]')].map(s => s.value);
    _vacOpcionMixta().selected = true;
    _vacDestAllChanged();
    const dsp = [...document.querySelectorAll('#vacList select[data-vacdest]')].map(s => s.value);
    return { antes: antes.join(','), dsp: dsp.join(',') };
  });
  check('...y elegir «mixed» no cambia ningún destino: se lee, no se ordena',
        mixNoOrdena.antes === mixNoOrdena.dsp, mixNoOrdena);

  /* Y VUELVE SOLO. Si las dos vuelven a coincidir, arriba vuelve a decirlo:
     un campo que se queda en «mixed» para siempre sería otra forma de mentir. */
  await p.selectOption('#vacList select[data-vacdest="1"]', 'B1A');
  await p.waitForTimeout(120);
  check('si vuelven a coincidir, arriba vuelve a decir el destino',
        await p.evaluate(() => document.getElementById('vacDestAll').value) === 'B1A');
  check('...y «mixed» se esconde cuando no hay mezcla',
        await p.evaluate(() => _vacOpcionMixta().hidden));

  /* APLICA A LO TILDADO, NO A TODO. Ésta es la mitad que un «apágalo» habría
     perdido: con una fila fuera, el de arriba sigue sirviendo para las demás. */
  await p.evaluate(() => {
    document.querySelector('#vacList input[data-vac="1"]').checked = false;
    _vacRedibujar();
  });
  await p.selectOption('#vacDestAll', 'P1C');
  await p.waitForTimeout(120);
  const soloTildadas = await p.evaluate(() => ({
    uno: document.querySelector('#vacList select[data-vacdest="0"]').value,
    dos: document.querySelector('#vacList select[data-vacdest="1"]').value,
    dosApagado: document.querySelector('#vacList select[data-vacdest="1"]').disabled
  }));
  check('elegir arriba con una fila destildada sólo toca la tildada',
        soloTildadas.uno === 'P1C' && soloTildadas.dos !== 'P1C', soloTildadas);
  check('...y el destino de la que no se mueve va apagado — elegir a dónde va ' +
        'algo que se queda es contestar una pregunta que nadie hizo',
        soloTildadas.dosApagado, soloTildadas);

  /* LA CASILLA DE ARRIBA, QUE SUSTITUYE A LOS DOS BOTONES. Jose: *"quiero que
     haya un checkbox para seleccionar todos y para deseleccionarlos y quita los
     botones Select all y Select none"*. Y el estado intermedio, que es lo que
     de verdad pasa y lo que dos botones nunca pudieron enseñar. */
  const casilla = await p.evaluate(() => ({
    hayBotones: !!document.querySelector('.vac-toolbar-btns'),
    medias: document.getElementById('vacTodos').indeterminate,
    marcada: document.getElementById('vacTodos').checked
  }));
  check('ya no hay botones «Select all» / «Select none»', !casilla.hayBotones, casilla);
  check('con unas sí y otras no, la casilla va a medias', casilla.medias, casilla);
  check('...y no marcada', !casilla.marcada, casilla);

  /* SÓLO LA CASILLA MARCA. Jose, 10/12: *"al tocar cualquier lugar de cada
     casilla se activa/desactiva… haz que sólo se activen si se toca el
     checkbox, sólo ahí"*. Era un `<label>`, así que pinchar en el NOMBRE —que
     es donde uno pincha para leerlo o copiarlo— marcaba y desmarcaba la fila.
     Se pulsa de verdad, no se simula: lo que fallaba era el comportamiento por
     defecto del navegador, y eso no se ve llamando a una función. */
  const soloCasilla = await p.evaluate(async () => {
    _vacAll(true);
    const fila  = document.querySelector('#vacList .vac-row');
    const antes = fila.querySelector('input[data-vac]').checked;
    fila.querySelector('.vac-name').click();
    await new Promise(r => setTimeout(r, 60));
    const trasNombre = fila.querySelector('input[data-vac]').checked;
    fila.querySelector('.vac-sub').click();
    await new Promise(r => setTimeout(r, 60));
    const trasSub = fila.querySelector('input[data-vac]').checked;
    fila.querySelector('input[data-vac]').click();
    await new Promise(r => setTimeout(r, 60));
    return { antes, trasNombre, trasSub,
             trasCasilla: fila.querySelector('input[data-vac]').checked,
             etiqueta: fila.tagName };
  });
  check('la fila ya no es una etiqueta, así que el nombre no marca nada',
    soloCasilla.etiqueta === 'DIV', soloCasilla);
  check('...pulsar el nombre no cambia la casilla',
    soloCasilla.trasNombre === soloCasilla.antes, soloCasilla);
  check('...ni pulsar la categoría y la cantidad de debajo',
    soloCasilla.trasSub === soloCasilla.antes, soloCasilla);
  check('...y la casilla sí la cambia, que es lo único que debía hacerlo',
    soloCasilla.trasCasilla !== soloCasilla.antes, soloCasilla);
  await p.evaluate(() => { _vacAll(false); });
  await p.waitForTimeout(80);

  await p.evaluate(() => { document.getElementById('vacTodos').checked = true; _vacAll(true); });
  await p.waitForTimeout(120);
  check('marcarla marca todas',
        await p.evaluate(() => [...document.querySelectorAll('#vacList input[data-vac]')]
          .every(c => c.checked)));
  await p.evaluate(() => { document.getElementById('vacTodos').checked = false; _vacAll(false); });
  await p.waitForTimeout(120);
  const ninguna = await p.evaluate(() => ({
    ninguna: [...document.querySelectorAll('#vacList input[data-vac]')].every(c => !c.checked),
    cuenta: document.getElementById('vacCount').textContent,
    apagado: document.getElementById('vacGo').disabled
  }));
  check('desmarcarla desmarca todas', ninguna.ninguna, ninguna);
  check('...el contador lo dice', /Nothing selected/.test(ninguna.cuenta), ninguna);
  check('...y el botón se apaga', ninguna.apagado, ninguna);

  /* ═══ 8 · AL GUARDAR: SE CIERRA, CUENTA, Y SE VE MOVIDO ═════════════════ */
  console.log('\n═══ 8 · AL GUARDAR SE CIERRA Y SE VE ═══\n');
  /* Cajón de avisos vacío antes de empezar: aquí se mide CUÁL es el aviso, y
     los de las secciones de arriba siguen apilados. */
  await p.evaluate(() => { document.getElementById('toastContainer').innerHTML = ''; });
  await p.evaluate(() => { closeModal('moveContentsOverlay'); closeRackDrawer(); });
  await sembrar();
  await abrirPorElBoton('A1A');
  await p.selectOption('#vacDestAll', 'B1A');
  await p.waitForTimeout(120);

  const alMandar = await p.evaluate(async () => {
    window.__fallarEn = -1; window.__llamadas = [];
    _vacSubmit();
    /* SIN ESPERAR. El doble contesta en 5 ms, así que cualquier pausa aquí
       mediría el aviso FINAL y no el de «estoy trabajando» — que es justo el
       que Jose pidió. Y se mira el ÚLTIMO del cajón, no el primero: los avisos
       se apilan y los de las secciones de arriba siguen ahí. */
    var ts = document.querySelectorAll('#toastContainer .toast');
    var t  = ts[ts.length - 1];
    return { cerradaYa: !document.getElementById('moveContentsOverlay').classList.contains('show'),
             aviso: t ? t.getAttribute('data-msg') : '' };
  });
  check('la ventana se cierra AL MANDAR, no al terminar — como las demás',
        alMandar.cerradaYa, alMandar);
  /* Jose: *"el toast debe ser MOVING… / 93 materials from WINDOW W… to
     MIRRORS/S…"*. Dos renglones, y los nombres recortados si no caben. */
  check('el aviso va en dos renglones, con MOVING… arriba',
        /^MOVING…\n/.test(alMandar.aviso), alMandar.aviso);
  check('...y el de abajo dice cuántos, de dónde y a dónde',
        /2 materials from A1A to B1A/.test(alMandar.aviso), alMandar.aviso);

  await p.waitForTimeout(400);
  const alTerminar = await p.evaluate(() => ({
    avisos: [...document.querySelectorAll('#toastContainer .toast')]
              .map(t => t.getAttribute('data-msg')),
    enA1A: Object.keys(stockData).filter(k =>
             (stockData[k].warehouseLocs || {})['A1A'] > 0)
  }));
  check('al terminar queda el aviso verde de hecho',
        alTerminar.avisos.some(t => /^Moved 2 materials from A1A to B1A/.test(t)),
        alTerminar.avisos);
  check('...y no se queda el de MOVING… encima',
        !alTerminar.avisos.some(t => /^MOVING…/.test(t)), alTerminar.avisos);

  /* LO QUE JOSE GRABÓ: *"aparece el toast verde de done, pero los materiales
     aún no se mueven de su locación original"*. El servidor manda `stockAfter`
     con las cifras de después y la pantalla las pone ANTES de decir «hecho».
     El doble de arriba contesta sin `stockAfter`, así que lo que se comprueba
     aquí es que la pantalla lo PIDA — que es lo que faltaba. */
  const pidioStock = await p.evaluate(() => {
    var f = String(window._vacSubmit || '');
    return /_aplicarStockDelServidor/.test(f);
  });
  check('el guardado aplica las cifras que el servidor ya mandó, antes del verde',
        pidioStock);

  /* Y QUE NO SALGA EL SEGUNDO AVISO. Jose: *"cuando ya se mueven de verdad los
     materiales, aparece otro toast de confirmación azul, como que el verde no
     fue suficiente"*. Era «A1A is now empty.», de `_refreshOpenRackDrawer`. */
  /* La recarga de después del movimiento deja `stockData` como lo manda el
     doble —vacío—, así que se vuelve a sembrar y se vacía A1A a mano: lo que
     se mide aquí es el AVISO, no de dónde salen los números. */
  await sembrar();
  const segundo = await p.evaluate(async () => {
    stockData['WINDOWS|||WINDOW SCREEN'].warehouseLocs = { C3B: 237 };
    delete stockData['MIRRORS|||MIRRORS 4 CONSTRUCTIONS'].warehouseLocs['A1A'];
    document.getElementById('toastContainer').innerHTML = '';
    openRackDrawer('A1A');
    _vacRecienVaciado = 'A1A';
    _refreshOpenRackDrawer();
    await new Promise(r => setTimeout(r, 50));
    return [...document.querySelectorAll('#toastContainer .toast')]
             .map(t => t.getAttribute('data-msg'));
  });
  check('si lo vaciaste tú, no se repite «A1A is now empty»',
        !segundo.some(t => /is now empty/.test(t)), segundo);

  const ajeno = await p.evaluate(async () => {
    openRackDrawer('A1A');
    _vacRecienVaciado = '';                 // lo vació otro
    _refreshOpenRackDrawer();
    await new Promise(r => setTimeout(r, 50));
    return [...document.querySelectorAll('#toastContainer .toast')]
             .map(t => t.getAttribute('data-msg'));
  });
  check('...pero si lo vació otro, sí se avisa — para eso se escribió',
        ajeno.some(t => /A1A is now empty/.test(t)), ajeno);

  check('la página no lanzó ningún error', errs.length === 0, errs);

  await browser.close();
  m.fin();
})();
