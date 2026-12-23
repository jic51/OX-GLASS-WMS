// MU-36 · UN CANDADO, DOS ESTADOS, Y VUELTA ATRÁS AL SOLTAR.
//
// Jose, 22/12, con una captura del cajón de un estante:
//
//   *"Quiero que solo aparezca el candado cuando esté activo y haya una reserva
//   y que el icono esté desactivado cuando no lo haya, así cuando está
//   desactivado se le da clic para activarlo. También el texto al hacer hover no
//   debe ser tan largo, solo debe decir 'Reserve' ya que no tendrá nombre, solo
//   el icono. Ahora otra cosa, el Acopio Básico el icono debe aparecer
//   desactivado siempre y al dar clic debe mostrar el toast de Acopio Pro."*
//
// Lo que había eran TRES cosas distintas en el mismo sitio para una cosa que
// sólo tiene dos estados: una insignia cuando había reserva, un botón «Release»
// al lado, y otro botón «🔒 Reserve» cuando no la había.
//
// ── LA DECISIÓN QUE FALTABA, Y LO QUE ARRASTRA ──────────────────────────────
//
// Se le preguntó qué debe hacer el clic con el candado ENCENDIDO, con tres
// opciones. Eligió **que suelte**. Eso lo convierte en un interruptor completo y
// pone una acción destructiva a un toque, en una pantalla que se usa de pie y
// con una mano. No lleva confirmación —en un gesto de todos los días el cuadro
// se acaba pulsando sin leer— así que lleva **vuelta atrás**.
//
// ── LAS REGLAS QUE SE MIDEN ─────────────────────────────────────────────────
//
//   1. Un solo icono, y su estado dice si hay reserva.
//   2. Apagado + clic reserva; encendido + clic suelta, sin preguntar.
//   3. Soltar deja un aviso con «Undo» que vuelve a poner la reserva con su
//      razón y su estante.
//   4. La ayuda es una palabra: `Reserve` / `Release`.
//   5. Quien no puede reservar lo VE igual, y no lo puede pulsar: saber si algo
//      está apartado es la mitad del dato, y esa mitad es de todos.
//   6. En Básico sale apagado y el clic lleva al aviso de Pro.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... \
//       node tools/test-el-candado-es-un-interruptor.js

const fs = require('fs'), os = require('os'), path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'Index_v3_fixed.html'), 'utf8');

let ok = 0, fail = 0;
function check(label, got, want) {
  const bien = JSON.stringify(got) === JSON.stringify(want);
  if (bien) { ok++; console.log('  ok   ' + label); }
  else { fail++; console.log('  FALLA ' + label + '  → ' + JSON.stringify(got) +
                             '   (se esperaba ' + JSON.stringify(want) + ')'); }
}

const STOCK = {
  'MIRRORS|||PANEL A': {
    /* `matId` va DENTRO de la fila, que es de donde lo lee el cajón —no de la
     * clave del objeto—. Sin él, `_findLock` busca por `undefined` y todos los
     * candados salen apagados: la prueba lo cazó antes que nadie. */
    matId: 'MIRRORS|||PANEL A',
    category: 'MIRRORS', name: 'PANEL A', unit: 'UNIT',
    warehouseQty: 12, siteQty: 0, reservedQty: 0, availableQty: 12,
    warehouseLocs: { C1A: 12 }, project: '', supplier: ''
  },
  'MIRRORS|||PANEL B': {
    matId: 'MIRRORS|||PANEL B',
    category: 'MIRRORS', name: 'PANEL B', unit: 'UNIT',
    warehouseQty: 5, siteQty: 0, reservedQty: 5, availableQty: 0,
    warehouseLocs: { C1A: 5 }, project: '', supplier: ''
  }
};

/* La reserva de PANEL B, con razón y destinos: es lo que el «Undo» tiene que
 * devolver entero, no sólo el candado pintado. */
const RESERVA = {
  id: 'LK1', matId: 'MIRRORS|||PANEL B', category: 'MIRRORS', name: 'PANEL B',
  rack: 'C1A', allowedDest: ['B2B'], reason: 'For Yarrow phase 2',
  lockedBy: 'jose@ox.com', lockedAt: '2026-12-20'
};

function datos(extra){
  const d = {
    userRole: 'ADMIN', userEmail: 'jose@ox.com', userName: 'Jose', serverVersion: 't',
    company: { name: 'Demo' }, movements: [], stock: STOCK,
    materialLocks: [RESERVA], monitoredMaterials: null,
    config: { categories: ['MIRRORS'], projects: [], suppliers: [],
              locations: [{ name: 'C1A', type: 'RACK' }, { name: 'B2B', type: 'RACK' }],
              units: ['UNIT'] },
    incoming: [], rackPhotos: {}, systemActivity: [],
    rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
    warehouseRoleLabel: 'Warehouse', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
  };
  Object.keys(extra || {}).forEach(k => { d[k] = extra[k]; });
  return d;
}

function pagina(data){
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__DATA=${JSON.stringify(data)};
window.__llamadas=[];
(function(){var ok=null,fail=null;
var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(f){fail=f;return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);},
processMovement:function(a,d){
  window.__llamadas.push({accion:a, datos:d});
  var h=ok;
  setTimeout(function(){
    if(a==='unlockMaterial') return h && h({ ok:true, locksAfter: [] });
    if(a==='lockMaterial')   return h && h({ ok:true, lock: window.__DATA.materialLocks[0] });
    h && h({});
  },15);
}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-cand-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

async function abrirCajon(p){
  await p.evaluate(async () => {
    openRackDrawer('C1A');
    await new Promise(r => setTimeout(r, 200));
  });
}

const leerCandados = () => (p) => p.evaluate(() =>
  [...document.querySelectorAll('#rackDrawerBody .rdw-cand')].map(b => ({
    estado: b.getAttribute('data-estado'),
    title:  b.getAttribute('title'),
    pressed: b.getAttribute('aria-pressed'),
    apagado: b.hasAttribute('disabled'),
    texto: b.textContent.trim()
  })));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const errores = [];

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. Un icono, y su estado dice si hay reserva ═══\n');

  const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + pagina(datos()));
  await p.waitForTimeout(1000);
  await abrirCajon(p);

  const cands = await leerCandados()(p);
  check('hay un candado por material, ni uno más ni uno menos', cands.length, 2);
  check('el que no tiene reserva sale apagado',
    cands.filter(c => c.estado === 'off').length, 1);
  check('...y el que la tiene, encendido',
    cands.filter(c => c.estado === 'on').length, 1);
  /* EL MISMO DATO EN LOS DOS SITIOS. El color lo lee quien mira y `aria-pressed`
   * lo lee un lector de pantalla: si se escribieran por separado, un día dirían
   * cosas distintas. */
  check('lo que dice el color y lo que dice el lector de pantalla coinciden',
    cands.every(c => (c.estado === 'on') === (c.pressed === 'true')), true);

  console.log('\n═══ 2. La ayuda es una palabra ═══\n');
  check('apagado dice «Reserve»',
    cands.filter(c => c.estado === 'off')[0].title, 'Reserve');
  check('encendido dice «Release»',
    cands.filter(c => c.estado === 'on')[0].title, 'Release');
  /* Jose: *"no tendrá nombre, solo el icono"*. Un botón con texto vuelve a
   * empujar el nombre del material, que es lo que se vino a arreglar. */
  check('y no lleva texto, sólo el icono', cands.every(c => c.texto === '🔒'), true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. Apagado reserva, encendido suelta — sin preguntar ═══\n');

  const alPulsarApagado = await p.evaluate(async () => {
    document.querySelector('#rackDrawerBody .rdw-cand[data-estado="off"]').click();
    await new Promise(r => setTimeout(r, 200));
    const ov = document.getElementById('lockMatOverlay');
    return { ventana: !!(ov && ov.classList.contains('show')),
             material: (document.getElementById('lockMatName') || {}).value };
  });
  check('pulsar el apagado abre la ventana de reservar', alPulsarApagado.ventana, true);
  check('...con ESE material, no con otro', alPulsarApagado.material, 'PANEL A');

  await p.evaluate(() => closeModal('lockMatOverlay'));
  await p.waitForTimeout(150);

  const alPulsarEncendido = await p.evaluate(async () => {
    window.__llamadas.length = 0;
    document.querySelector('#rackDrawerBody .rdw-cand[data-estado="on"]').click();
    await new Promise(r => setTimeout(r, 120));
    const conf = document.querySelector('.cconfirm, #confirmOverlay.show');
    return {
      pregunto: !!conf,
      llamo: window.__llamadas.map(l => l.accion),
      /* La fila se va al pulsar, no al contestar el servidor: es la regla de
       * MU-28, y aquí vuelve a hacer falta porque ya no hay cuadro de por medio
       * que tape la espera. */
      candados: [...document.querySelectorAll('#rackDrawerBody .rdw-cand')].map(b => b.getAttribute('data-estado'))
    };
  });
  check('pulsar el encendido NO pregunta', alPulsarEncendido.pregunto, false);
  check('...suelta la reserva', alPulsarEncendido.llamo, ['unlockMaterial']);
  check('...y el candado se apaga en el acto, sin esperar al servidor',
    alPulsarEncendido.candados, ['off', 'off']);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. Y deja vuelta atrás ═══\n');

  const aviso = await p.evaluate(async () => {
    await new Promise(r => setTimeout(r, 250));
    const t = [...document.querySelectorAll('#toastContainer .toast')].pop();
    if (!t) return null;
    const b = t.querySelector('.toast-accion');
    return { texto: t.querySelector('.toast-msg').textContent,
             boton: b ? b.textContent : null,
             anillo: !!t.querySelector('.toast-anillo') };
  });
  check('al soltar queda un aviso', !!aviso, true);
  check('...que dice qué se soltó y de dónde',
    !!(aviso && /PANEL B/.test(aviso.texto) && /C1A/.test(aviso.texto)), true, aviso);
  check('...con un botón de deshacer', aviso && aviso.boton, 'Undo');
  /* El anillo de MU-29 sale solo porque el aviso dura más de seis segundos: no
   * hay nada escrito aquí para que salga, y es justo lo que se quería de él. */
  check('...y con el anillo que dice cuánto queda', aviso && aviso.anillo, true);

  const deshecho = await p.evaluate(async () => {
    window.__llamadas.length = 0;
    [...document.querySelectorAll('#toastContainer .toast-accion')].pop().click();
    await new Promise(r => setTimeout(r, 250));
    return window.__llamadas.map(l => ({ accion: l.accion, datos: l.datos }));
  });
  check('pulsar «Undo» vuelve a crear la reserva',
    deshecho.map(d => d.accion), ['lockMaterial']);
  /* CON LO QUE TENÍA, no sólo con el nombre: una reserva sin su razón es otra
   * reserva, y el motivo lo escribió una persona. */
  const vuelta = deshecho[0] && deshecho[0].datos;
  check('...con su razón', vuelta && vuelta.reason, 'For Yarrow phase 2');
  check('...su estante', vuelta && vuelta.rack, 'C1A');
  check('...y sus destinos permitidos', vuelta && vuelta.allowedDestinations, 'B2B');

  await p.close();

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 5. Quien no puede reservar lo ve igual ═══\n');

  const p2 = await browser.newPage({ viewport: { width: 1300, height: 900 } });
  p2.on('pageerror', e => errores.push(e.message));
  await p2.goto('file://' + pagina(datos({
    userRole: 'WAREHOUSE',
    rolePerms: { canSeeCosts: false, canEditMovements: true, canManageCatalog: false, canExportData: false }
  })));
  await p2.waitForTimeout(1000);
  await abrirCajon(p2);
  const deAlmacen = await leerCandados()(p2);
  check('un operario ve los dos candados', deAlmacen.length, 2);
  check('...con su estado, que es la mitad del dato que sí es suya',
    deAlmacen.map(c => c.estado).sort(), ['off', 'on']);
  check('...y no los puede pulsar', deAlmacen.every(c => c.apagado), true);
  await p2.close();

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 6. En Básico, apagado y con el aviso de Pro ═══\n');

  const p3 = await browser.newPage({ viewport: { width: 1300, height: 900 } });
  p3.on('pageerror', e => errores.push(e.message));
  await p3.goto('file://' + pagina(datos({ basic: true, materialLocks: [] })));
  await p3.waitForTimeout(1000);
  await abrirCajon(p3);

  const basico = await p3.evaluate(async () => {
    const cands = [...document.querySelectorAll('#rackDrawerBody .rdw-cand')];
    const estados = cands.map(b => b.getAttribute('data-estado'));
    cands[0].click();
    await new Promise(r => setTimeout(r, 300));
    const ov = document.getElementById('lockMatOverlay');
    const pro = document.getElementById('proOverlay');
    return {
      estados: estados,
      ventanaDeReservar: !!(ov && ov.classList.contains('show')),
      pro: !!(pro && pro.classList.contains('show')) ||
           [...document.querySelectorAll('#proToastContainer .toast, #toastContainer .toast')]
             .some(t => /Pro/i.test(t.textContent))
    };
  });
  check('en Básico los candados salen apagados',
    basico.estados.every(e => e === 'off'), true, basico);
  check('...y el clic NO abre la ventana de reservar', basico.ventanaDeReservar, false);
  check('...sino que lleva a Acopio Pro', basico.pro, true);
  await p3.close();

  console.log('\n═══ 7. Sin errores de página ═══\n');
  check('ninguno', errores, []);

  await browser.close();
  console.log('\n' + (fail ? '✗ ' + fail + ' fallos · ' : '✓ todo bien · ') +
              (ok + fail) + ' comprobaciones\n');
  process.exit(fail ? 1 : 0);
})();
