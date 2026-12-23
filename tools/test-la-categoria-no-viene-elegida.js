// MU-38 · LA CATEGORÍA NO PUEDE VENIR ELEGIDA DE ANTEMANO.
//
// Jose, 22/12, con una captura de la ventana de entrada: *"la app pone como
// categoría inicial siempre BONEYARD por ser la primera en la lista, debe no
// elegir nada, para evitar errores, debe decir 'Select one' o algo parecido, y
// el movimiento no debe guardarse si no hay una categoría seleccionada."*
//
// ── POR QUÉ ES PEOR DE LO QUE PARECE ────────────────────────────────────────
//
// Un `<select>` sin opción vacía viene con la primera puesta. Así que un
// movimiento guardado sin tocar ese campo queda clasificado como lo que haya
// salido en el sorteo alfabético — y en su lista es BONEYARD, que es justo la
// categoría de las sobras. Lo que entre ahí por descuido se mezcla con lo que
// de verdad lo es, y nadie lo va a buscar luego.
//
// No da error, no sale un aviso y el dato queda mal escrito para siempre. El
// único fallo peor que el que avisa es el que no.
//
// ── LAS REGLAS QUE SE MIDEN ─────────────────────────────────────────────────
//
//   1. Al abrir cualquier pantalla de movimiento, la categoría está SIN elegir.
//   2. La primera opción dice qué hacer, no qué falta.
//   3. Sin categoría no se puede guardar, y el botón lo dice ANTES del clic.
//   4. Al elegirla, el botón se enciende en ese momento.
//   5. Los FILTROS no cambian: ahí la opción vacía significa «todas», que es
//      una respuesta legítima.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... \
//       node tools/test-la-categoria-no-viene-elegida.js

const fs = require('fs'), os = require('os'), path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'Index_v3_fixed.html'), 'utf8');

let ok = 0, fail = 0;
function check(label, got, want, extra) {
  const bien = JSON.stringify(got) === JSON.stringify(want);
  if (bien) { ok++; console.log('  ok   ' + label); }
  else { fail++; console.log('  FALLA ' + label + '  → ' + JSON.stringify(got) +
                             '   (se esperaba ' + JSON.stringify(want) + ')' +
                             (extra === undefined ? '' : '  ' + JSON.stringify(extra))); }
}

/* BONEYARD PRIMERO, alfabéticamente, que es el caso de Jose: la que salía
 * elegida sola era precisamente la de las sobras. */
const DATA = {
  userRole: 'ADMIN', userEmail: 'j@o.com', userName: 'Jose', serverVersion: 't',
  company: { name: 'Demo' }, movements: [],
  stock: { 'WINDOW|||PANEL A': { matId:'WINDOW|||PANEL A', category:'WINDOW', name:'PANEL A',
    unit:'UNIT', warehouseQty: 10, siteQty: 0, reservedQty: 0, availableQty: 10,
    warehouseLocs: { A1A: 10 }, project:'', supplier:'' } },
  materialLocks: [], monitoredMaterials: null,
  config: { categories: ['BONEYARD', 'MIRRORS', 'WINDOW'], projects: ['ALFA'], suppliers: [],
            locations: [{ name: 'A1A', type: 'RACK' }, { name: 'B2B', type: 'RACK' }],
            units: ['UNIT'] },
  incoming: [], rackPhotos: {}, systemActivity: [],
  rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
  warehouseRoleLabel: 'W', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
};

function pagina(){
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__DATA=${JSON.stringify(DATA)};
window.__guardados=[];
(function(){var ok=null;var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(){return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);},
processMovement:function(a,d){ window.__guardados.push(a);
  var h=ok,v=(a==='getPmDirectory')?[]:{};setTimeout(function(){h&&h(v);},10);}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-cat-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
  const errores = [];
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + pagina());
  await p.waitForTimeout(1000);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. Al abrir, nada elegido — en las cinco pantallas ═══\n');

  for (const tipo of ['ENTRY', 'EXIT', 'TRANSFER', 'RETURN', 'WASTE', 'ADJUST']) {
    const r = await p.evaluate(async (t) => {
      openMoveModal(t);
      await new Promise(r => setTimeout(r, 300));
      /* El de la fila, si la pantalla las usa; si no, el de arriba. Es la misma
       * pregunta en los dos sitios y tiene que contestarse igual. */
      const sel = document.querySelector('select[id^="mat-cat-"], select[id^="exit-cat-"]')
               || document.getElementById('mType');
      return { valor: sel.value, primera: sel.options[0] ? sel.options[0].textContent : null };
    }, tipo);
    check(tipo + ': la categoría empieza sin elegir', r.valor, '', r);
  }

  const primera = await p.evaluate(() => {
    const sel = document.getElementById('mType');
    return sel.options[0].textContent;
  });
  /* DICE QUÉ HACER, NO QUÉ FALTA. «None» o «—» es un hueco con nombre; esto es
   * una instrucción, y es lo que Jose pidió («debe decir Select one o algo
   * parecido»). */
  check('y la primera opción es una instrucción', /^Select a category/.test(primera), true, primera);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. Sin categoría no se guarda, y se dice antes del clic ═══\n');

  const sinCat = await p.evaluate(async () => {
    openMoveModal('WASTE');
    await new Promise(r => setTimeout(r, 300));
    document.getElementById('mName').value = 'PANEL A';
    document.getElementById('mName').dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('mQty').value = '3';
    document.getElementById('mQty').dispatchEvent(new Event('input', { bubbles: true }));
    _updateMoveSubmitState();
    await new Promise(r => setTimeout(r, 150));
    const b = document.getElementById('moveSubmit');
    const h = document.getElementById('moveSubmitHint');
    return { apagado: b.disabled, dice: (h ? h.textContent : '').trim(),
             enElBoton: (b.title || '').trim() };
  });
  check('con todo lo demás lleno y sin categoría, guardar está apagado', sinCat.apagado, true);
  /* Y LO DICE AL LADO DEL BOTÓN, que es donde está mirando quien va a pulsar —
   * la misma línea donde sale «Material 1 needs a name». Un botón apagado sin
   * motivo es un callejón. */
  check('...diciendo que la elija', /category/i.test(sinCat.dice), true, sinCat);

  const alElegir = await p.evaluate(async () => {
    const sel = document.getElementById('mType');
    sel.value = 'WINDOW';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    await new Promise(r => setTimeout(r, 200));
    const b = document.getElementById('moveSubmit');
    return { apagado: b.disabled, dice: (b.textContent || '').trim() };
  });
  check('al elegirla, el botón se enciende en ese momento', alElegir.apagado, false, alElegir);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. Y el guardado no sale aunque se fuerce ═══\n');

  /* El botón apagado es la pantalla; esto es la puerta. Se llama al guardado
   * directamente —como haría un Enter o un doble clic que se cuele— y no tiene
   * que salir nada hacia el servidor. */
  const forzado = await p.evaluate(async () => {
    openMoveModal('WASTE');
    await new Promise(r => setTimeout(r, 300));
    document.getElementById('mName').value = 'PANEL A';
    document.getElementById('mQty').value = '3';
    window.__guardados.length = 0;
    try { submitMovement(); } catch (e) {}
    await new Promise(r => setTimeout(r, 250));
    return window.__guardados.filter(a => /addMovement|processMovement/i.test(a));
  });
  check('llamar al guardado sin categoría no manda nada', forzado, []);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. Los filtros no cambian ═══\n');

  /* En un filtro la opción vacía significa «todas», y eso es una respuesta
   * legítima: si también bloqueara algo, no se podría volver a mirarlo todo.
   * Por eso son dos funciones y no una con un parámetro. */
  const filtros = await p.evaluate(() => {
    closeModal('moveOverlay');
    return ['stockFilter', 'movCatFilter', 'mapCatFilter'].map(id => {
      const s = document.getElementById(id);
      return s ? { id: id, valor: s.value, primera: s.options[0].textContent } : null;
    });
  });
  filtros.forEach(f => {
    check(f.id + ': sigue empezando en «todas»', /All Categories/i.test(f.primera), true, f);
    check('...y eso no es «sin contestar»', f.valor, '');
  });

  console.log('\n═══ 5. Sin errores de página ═══\n');
  check('ninguno', errores, []);

  await browser.close();
  console.log('\n' + (fail ? '✗ ' + fail + ' fallos · ' : '✓ todo bien · ') +
              (ok + fail) + ' comprobaciones\n');
  process.exit(fail ? 1 : 0);
})();
