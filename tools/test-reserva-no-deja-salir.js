// UN BOTÓN QUE NO PUEDE FUNCIONAR NO SE OFRECE ENCENDIDO.
//
// Jose, 9/12, después de la v17.4:
//
//   *"al intentar hacer exit de un material reservado me deja ingresar los
//    datos en el exit, aunque la cantidad me dice reservado, y al llenar todos
//    los datos y dar clic en save to system aparece el anillo de carga y luego
//    un mensaje que dice 'error…'. La app no debería siquiera dejar que el
//    botón de exit esté activo en el side panel para un material reservado, y
//    si se intenta hacer el exit por el lado obvio debería abrir una ventana
//    que diga este material está reservado, libéralo para poder hacer exit."*
//
// Es la regla de MU-11, que este proyecto ya tenía escrita para la edición
// básica: **no dejes a alguien hacer todo el trabajo para decirle que no al
// final**. El servidor rechaza igual —es quien manda— pero la pantalla deja de
// ofrecer un camino que sabe cortado.
//
// ── LO QUE ESTA PRUEBA VIGILA DE VERDAD ────────────────────────────────────
//
// **Que las dos listas digan lo mismo.** Qué impide una reserva está escrito
// en `enforceMaterialLock_` (servidor) y en `RESV_BLOQUEA` (navegador), y no se
// pueden compartir: uno corre en Apps Script y el otro en el navegador. Son dos
// cosas que tienen que coincidir sin que nada lo obligue — la avería que este
// archivo lleva un año contando— así que lo que las obliga es esto.
//
// Y el caso que importa de los cinco: **TRANSFER no se bloquea.** Una reserva
// dice «que no se lo lleven»; un traslado no se lleva nada, cambia de estante y
// la reserva va con él (v17.4). Si alguien «arregla» esto metiendo TRANSFER en
// la lista, la mudanza de Jose vuelve a pararse — y esta prueba se pone roja
// antes de que eso llegue a su pantalla.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome|head -1) \
//       node tools/test-reserva-no-deja-salir.js

const fs = require('fs'), path = require('path'), os = require('os');
const A    = require(path.join(__dirname, 'andamio.js'));
const ROOT = path.join(__dirname, '..');
const GS   = A.fuente('gs');
const HTML = A.fuente('html');
const CHROME = process.env.CHROME_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

const m = A.marcador('la reserva no deja salir');
const check = m.check.bind(m);

// ════════════════════════════════════════════════════════════════════════════
m.seccion('1 · las dos listas dicen lo mismo');
{
  const gs   = A.sinComentarios(GS);
  const html = A.sinComentarios(HTML);

  /* DEL SERVIDOR: la línea que decide, tal cual. */
  const guardia = A.fnSrc(gs, 'enforceMaterialLock_') || '';
  const delServidor = (guardia.match(/mt === '([A-Z]+)'/g) || [])
    .map(s => s.replace(/[^A-Z]/g, ''))
    .filter(t => t !== 'TRANSFER')     // el de TRANSFER es otra regla, la de allowedDest
    .sort();

  /* DEL NAVEGADOR: la constante, leída y no interpretada. */
  const linea = /var RESV_BLOQUEA = \{([^}]*)\}/.exec(html);
  const delNavegador = linea
    ? (linea[1].match(/[A-Z]+/g) || []).sort()
    : [];

  check('la lista del navegador existe y no está vacía', delNavegador.length > 0, delNavegador);
  check('el servidor bloquea EXIT, WASTE, ADJUST y REASSIGN',
    delServidor.join(',') === 'ADJUST,EXIT,REASSIGN,WASTE', delServidor);
  check('...y el navegador dice EXACTAMENTE lo mismo — si no, o se ofrece un ' +
        'camino cortado o se apaga un botón que funcionaba',
    delNavegador.join(',') === delServidor.join(','),
    { servidor: delServidor, navegador: delNavegador });
  check('TRANSFER NO está en ninguna de las dos: una reserva dice «que no se lo ' +
        'lleven», y un traslado no se lleva nada — la reserva viaja con él',
    delServidor.indexOf('TRANSFER') === -1 && delNavegador.indexOf('TRANSFER') === -1);
}

// ════════════════════════════════════════════════════════════════════════════
(async () => {
  m.seccion('2 · el cajón del estante, en un navegador de verdad');

  let chromium;
  try { chromium = require('playwright').chromium; }
  catch (e) { console.error('playwright is not installed'); process.exit(2); }

  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
Object.assign(window.google,{script:{run:new Proxy({},{get:function(t,k){return function(){
 if(k==='withSuccessHandler'){t._ok=arguments[0];return window.google.script.run;}
 if(k==='withFailureHandler'){t._no=arguments[0];return window.google.script.run;}
 var ok=t._ok; setTimeout(function(){ok&&ok({config:{projects:[],categories:[],
   suppliers:[],locations:[],trucks:[],minStock:{}}});},5);};}})}});
<\/script>`;

  const file = path.join(os.tmpdir(), 'acopio-resv-salir.html');
  fs.writeFileSync(file, HTML.replace('</head>', stub + '</head>'));

  const browser = await chromium.launch({ executablePath: CHROME });
  const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await p.route('**www.gstatic.com**', r => r.fulfill({
    status: 200, contentType: 'application/javascript', body: ''
  }));
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', c => { if (c.type() === 'error') errs.push('console: ' + c.text()); });
  await p.goto('file://' + file, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(600);

  await p.evaluate(() => {
    userRole = 'ADMIN';
    config = { locations: [{name:'A1A',type:'RACK'},{name:'B1A',type:'RACK'}], projects: [] };
    stockData = {
      'MIRRORS|||LAKESHORE F': { matId:'MIRRORS|||LAKESHORE F', category:'MIRRORS',
        name:'LAKESHORE F', unit:'UNIT', warehouseQty:33, warehouseLocs:{ A1A:33 } },
      'MIRRORS|||ELM COURT B': { matId:'MIRRORS|||ELM COURT B', category:'MIRRORS',
        name:'ELM COURT B', unit:'UNIT', warehouseQty:26, warehouseLocs:{ A1A:26 } }
    };
    // Reservado sólo el primero, y sólo en A1A: así se ve que la regla es por
    // (material, estante) y no por material ni por estante.
    materialLocks = [{ id:'LOCK-1', matId:'MIRRORS|||LAKESHORE F', category:'MIRRORS',
                       name:'LAKESHORE F', rack:'A1A', allowedDest:[],
                       reason:'Change in the size of the project.',
                       lockedBy:'ana@ox.test', lockedAt:'10/24/2026 00:25' }];
    _rebuildLocksIndex();
    openRackDrawer('A1A');
  });
  await p.waitForTimeout(200);

  const botones = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll('.rdw-item-wrap').forEach((w, i) => {
      const nombre = w.querySelector('.rdw-name').textContent.trim();
      const bs = [...w.querySelectorAll('.rdw-actions button')].map(b => ({
        texto: b.textContent.trim(), apagado: b.disabled, motivo: b.title || ''
      }));
      out.push({ nombre, bs });
    });
    return out;
  });
  const reservado = botones.find(x => /LAKESHORE/.test(x.nombre));
  const libre     = botones.find(x => /ELM COURT/.test(x.nombre));

  const apagados = (x) => x.bs.filter(b => b.apagado).map(b => b.texto.replace(/^\S+\s/, '')).sort();
  check('en el material RESERVADO, Exit va apagado',
    apagados(reservado).indexOf('Exit') !== -1, apagados(reservado));
  check('...y Waste, Adjust y Reassign también',
    apagados(reservado).join(',') === 'Adjust,Exit,Reassign,Waste', apagados(reservado));
  check('...pero Transfer NO: mover de estante sí se puede, y la reserva va con él',
    reservado.bs.some(b => /Transfer/.test(b.texto) && !b.apagado), reservado.bs);
  check('...y el botón apagado DICE POR QUÉ — apagar sin motivo es un callejón',
    /Reserved: Change in the size of the project\./.test(
      (reservado.bs.find(b => /Exit/.test(b.texto)) || {}).motivo || ''),
    (reservado.bs.find(b => /Exit/.test(b.texto)) || {}).motivo);
  check('...con el nombre de quien la puso',
    /ana@ox\.test/.test((reservado.bs.find(b => /Exit/.test(b.texto)) || {}).motivo || ''));

  check('en el material LIBRE no se apaga nada',
    apagados(libre).length === 0, apagados(libre));

  /* EL CINTURÓN. Un botón apagado es una pantalla, no una regla: basta un clic
     que llegue justo cuando la lista se repinta con datos nuevos. */
  const forzado = await p.evaluate(async () => {
    _rdwMoveFromDrawer('EXIT', 0);
    await new Promise(r => setTimeout(r, 120));
    return {
      ventana: document.getElementById('confirmOverlay').classList.contains('show'),
      titulo:  document.getElementById('confirmTitle').textContent,
      texto:   document.getElementById('confirmMessage').textContent,
      boton:   document.getElementById('confirmOkBtn').textContent,
      abrioElFormulario: document.getElementById('moveOverlay').classList.contains('show')
    };
  });
  check('forzar la llamada NO abre el formulario de salida',
    !forzado.abrioElFormulario, forzado);
  check('...abre una ventana que lo explica', forzado.ventana, forzado);
  check('...nombrando el material', /LAKESHORE F/.test(forzado.titulo), forzado.titulo);
  check('...diciendo quién la puso y por qué, con sus palabras',
    /ana@ox\.test/.test(forzado.texto) &&
    /"Change in the size of the project\."/.test(forzado.texto), forzado.texto);
  check('...y recordando que mover SÍ se puede, que es la salida que existe',
    /move it to another rack/i.test(forzado.texto), forzado.texto);
  check('...y a un admin le ofrece soltarla ahí mismo, sin mandarle a otra pantalla',
    /Release it/i.test(forzado.boton), forzado.boton);

  /* QUIEN NO PUEDE SOLTARLA NO VE UN «Cancel»: cancelar QUÉ, si no se le ha
     propuesto nada. Es la regla que ya lleva `soloAviso` en `_showConfirm`. */
  const deBodega = await p.evaluate(async () => {
    _confirmCancel();
    userRole = 'WAREHOUSE';
    _rdwMoveFromDrawer('EXIT', 0);
    await new Promise(r => setTimeout(r, 120));
    return { boton: document.getElementById('confirmOkBtn').textContent,
             cancelOculto: document.getElementById('confirmCancelBtn').hidden };
  });
  check('a quien no puede soltarla se le dice y ya, sin ofrecerle un botón que no es suyo',
    /^OK$/i.test(deBodega.boton.trim()) && deBodega.cancelOculto, deBodega);

  /* UN TRASLADO SÍ ABRE SU FORMULARIO, aunque esté reservado. Es la mitad que
     se rompería si alguien metiera TRANSFER en la lista. */
  const traslado = await p.evaluate(async () => {
    _confirmCancel();
    userRole = 'ADMIN';
    openRackDrawer('A1A');
    _rdwMoveFromDrawer('TRANSFER', 0);
    await new Promise(r => setTimeout(r, 120));
    return { abrio: document.getElementById('moveOverlay').classList.contains('show'),
             ventana: document.getElementById('confirmOverlay').classList.contains('show') };
  });
  check('un TRASLADO de material reservado sí abre su formulario',
    traslado.abrio && !traslado.ventana, traslado);

  // ══════════════════════════════════════════════════════════════════════════
  m.seccion('3 · y si el rechazo llega del servidor, no es un «error…» rojo');
  /* Jose vio *"un mensaje que dice error…"*. El servidor contestaba bien
     —«RESERVED: …»— y el navegador lo pintaba como un fallo de la app. Ahora
     entra por la MISMA puerta que las otras tres respuestas con salida. */
  const delServidor = await p.evaluate(async () => {
    closeModal('moveOverlay'); _confirmCancel();
    var atendido = _errorConocido({ message:
      'RESERVED: This material is reserved at A1A — Change in the size of the project. ' +
      '(by ana@ox.test). Cannot EXIT. Ask an admin to release it first.' });
    await new Promise(r => setTimeout(r, 120));
    return { atendido: atendido,
             ventana: document.getElementById('confirmOverlay').classList.contains('show'),
             titulo:  document.getElementById('confirmTitle').textContent };
  });
  check('la puerta compartida se hace cargo del rechazo', delServidor.atendido, delServidor);
  check('...y sale una ventana con nombre, no un error rojo',
    delServidor.ventana && /LAKESHORE F/.test(delServidor.titulo), delServidor);

  check('la página no lanzó ningún error', errs.length === 0, errs);
  await browser.close();
  m.fin();
})();
