// MU-29 · UN ANILLO QUE DICE CUÁNTO QUEDA DEL ATAJO.
//
// Jose, 14/12: *"los 20 segundos del undo del traslado de una locación a otra
// debe tener un anillo que se vaya llenando hasta que lleguen los 20 segundos y
// desaparezca, ¿qué piensas?"*.
//
// Me parece que sí, y hay un argumento que una semana antes no existía. Hasta la
// v17.11 esos veinte segundos eran *la única* oportunidad de deshacer una
// mudanza: un reloj corriendo encima habría sido una cuenta atrás de verdad, de
// las que hacen decidir con prisa. Desde la v17.11 la mudanza está también en
// Ajustes → Sistema y se puede deshacer mañana.
//
// Así que el anillo ya no dice *"se te acaba el tiempo"*: dice *"este atajo se
// va, el otro camino se queda"*. Por eso SE LLENA en vez de vaciarse.
//
// ── DÓNDE VIVE, Y POR QUÉ IMPORTA ───────────────────────────────────────────
//
// En `showToast`, no en el aviso de la mudanza. Quien conoce la duración es el
// aviso, así que cualquier otro con acción y con tiempo lo hereda sin que nadie
// se acuerde — el de deshacer una importación es el mismo caso.
//
// ── LAS REGLAS QUE SE MIDEN ─────────────────────────────────────────────────
//
//   1. Con acción y con tiempo, hay anillo, y dura exactamente lo que el aviso.
//   2. Sin acción NO hay anillo: un aviso que se va solo no tiene plazo que
//      contar.
//   3. Con una acción pero con poco tiempo tampoco: un anillo que se completa
//      antes de que a nadie le dé tiempo a mirarlo es una cosa más moviéndose.
//   4. Se llena de verdad: se mide el trazo DIBUJADO en dos momentos, en un
//      navegador. Leer el CSS diría que la animación está escrita, no que
//      avance.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... \
//       node tools/test-el-anillo-de-los-veinte-segundos.js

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

const DATA = {
  userRole: 'ADMIN', userEmail: 'j@o.com', userName: 'Jose', serverVersion: 't',
  company: { name: 'Demo' }, movements: [], stock: {}, materialLocks: [],
  monitoredMaterials: null,
  config: { categories: ['WINDOW'], projects: [], suppliers: [], locations: [], units: ['UNIT'] },
  incoming: [], rackPhotos: {}, systemActivity: [],
  rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
  warehouseRoleLabel: 'W', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
};

function pagina(){
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__DATA=${JSON.stringify(DATA)};
(function(){var ok=null;var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(){return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);},
processMovement:function(a){var h=ok,v=(a==='getPmDirectory')?[]:{};setTimeout(function(){h&&h(v);},10);}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-anillo-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const p = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const errores = [];
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + pagina());
  await p.waitForTimeout(1000);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. Con acción y con tiempo, hay anillo ═══\n');

  const conAccion = await p.evaluate(() => {
    const id = showToast('Moved 9 lines', 'ok', 20000,
      { texto: 'Undo', hacer: function(){} });
    const el = document.getElementById(id);
    const anillo = el.querySelector('.toast-anillo');
    const llena  = anillo && anillo.querySelector('.llena');
    return {
      hay: !!anillo,
      dur: anillo ? anillo.style.getPropertyValue('--anillo-dur') : null,
      /* La duración de la animación de VERDAD, no la variable: si mañana el CSS
       * deja de leerla, la variable seguiría ahí diciendo 20000ms sobre un
       * anillo que se llena en lo que quiera el navegador. */
      animacion: llena ? getComputedStyle(llena).animationDuration : null,
      modo: llena ? getComputedStyle(llena).animationFillMode : null,
      // El botón sigue siendo el que se pulsa; el anillo no le quita el sitio.
      boton: !!el.querySelector('.toast-accion')
    };
  });
  check('el aviso de 20 s con «Undo» lleva anillo', conAccion.hay, true);
  check('...y dura exactamente lo que el aviso', conAccion.dur, '20000ms');
  check('...y esa duración es la que corre de verdad', conAccion.animacion, '20s');
  check('...y se queda lleno al terminar, no vuelve a cero', conAccion.modo, 'forwards');
  check('...y el botón de deshacer sigue ahí', conAccion.boton, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. Se llena de verdad, medido en dos momentos ═══\n');

  /* LA COMPROBACIÓN QUE NO SE PUEDE HACER LEYENDO EL ARCHIVO. Se mide el trazo
   * dibujado —`stroke-dashoffset`, que va de la vuelta entera a cero— al
   * principio y un segundo después. Un CSS con la animación escrita pero sin
   * efecto daría verde en todo lo de arriba. */
  const avance = await p.evaluate(async () => {
    const llena = document.querySelector('.toast-anillo .llena');
    const leer = () => parseFloat(getComputedStyle(llena).strokeDashoffset);
    const a = leer();
    await new Promise(r => setTimeout(r, 1200));
    const b = leer();
    return { a, b, vuelta: parseFloat(getComputedStyle(llena).strokeDasharray) };
  });
  check('el anillo avanza: queda menos por dibujar que un segundo antes',
    avance.b < avance.a, true);
  check('...y empieza prácticamente vacío, no a medias',
    avance.a > avance.vuelta * 0.9, true);
  check('...y a un segundo de veinte todavía le falta casi todo — se LLENA, ' +
        'no se vacía de golpe', avance.b > avance.vuelta * 0.8, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. Sin acción no hay plazo que contar ═══\n');

  const sinAccion = await p.evaluate(() => {
    const id = showToast('Saved', 'ok', 20000);
    const el = document.getElementById(id);
    return !!el.querySelector('.toast-anillo');
  });
  check('un aviso largo SIN botón no lleva anillo: se va solo y no hay nada ' +
        'que decidir', sinAccion, false);

  const corto = await p.evaluate(() => {
    const id = showToast('Hecho', 'ok', 3500, { texto: 'Undo', hacer: function(){} });
    const el = document.getElementById(id);
    return !!el.querySelector('.toast-anillo');
  });
  check('un aviso CON botón pero de 3,5 s tampoco: el anillo se completaría ' +
        'antes de que nadie lo mire', corto, false);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. Vive en showToast, no en el aviso de la mudanza ═══\n');

  /* Si el anillo se hubiera escrito dentro del aviso de la mudanza, lo de
   * arriba pasaría igual y el de deshacer una importación seguiría sin él. Se
   * comprueba con OTRA llamada cualquiera, que es lo que hace cualquier otra
   * parte de la app. */
  const otro = await p.evaluate(() => {
    const id = showToast('Imported 40 rows', 'ok', 15000,
      { texto: 'Undo import', hacer: function(){} });
    const el = document.getElementById(id);
    const an = el.querySelector('.toast-anillo');
    return { hay: !!an, dur: an ? an.style.getPropertyValue('--anillo-dur') : null };
  });
  check('cualquier otro aviso con acción y con tiempo lo hereda', otro.hay, true);
  check('...con SU duración, no con veinte segundos escritos a mano',
    otro.dur, '15000ms');

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 5. Pulsar el botón se lleva el anillo con el aviso ═══\n');

  const traPulsar = await p.evaluate(async () => {
    let hecho = false;
    const id = showToast('Moved 2 lines', 'ok', 20000,
      { texto: 'Undo', hacer: function(){ hecho = true; } });
    document.getElementById(id).querySelector('.toast-accion').click();
    await new Promise(r => setTimeout(r, 450));
    return { hecho: hecho, sigue: !!document.getElementById(id) };
  });
  check('al pulsar, la acción corre', traPulsar.hecho, true);
  check('...y el aviso se va, anillo incluido', traPulsar.sigue, false);

  console.log('\n═══ 6. Sin errores de página ═══\n');
  check('ninguno', errores, []);

  await browser.close();
  console.log('\n' + (fail ? '✗ ' + fail + ' fallos · ' : '✓ todo bien · ') +
              (ok + fail) + ' comprobaciones\n');
  process.exit(fail ? 1 : 0);
})();
