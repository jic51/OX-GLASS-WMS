// MU-37 · EL CATÁLOGO SE GUARDA EN MAYÚSCULAS. TODO EL CATÁLOGO, POR TODAS LAS
// PUERTAS.
//
// Jose, 22/12, con dos capturas: *"la app solo guarda locaciones y nombres en
// mayúscula, pero si escribo una locación en minúscula y la guardo con el botón
// '+create…' entonces sí se guarda en minúsculas. La app debe mostrar el nombre
// real que se puede guardar… debe decir 'AAA is not a location, +Create AAA',
// porque si no la app no tiene un formato establecido completamente."*
//
// Y la prueba está en su propia lista: entre setenta y dos locaciones en
// mayúsculas hay una `aca`.
//
// ── DÓNDE ESTABA EL AGUJERO, Y POR QUÉ NADIE LO VIO ─────────────────────────
//
// Estaba señalado desde hace versiones, en el comentario del `rename` del
// propio `updateConfig`:
//
//   *"Uppercased, like every other write to this list… `_cfgAdd` uppercases in
//   the browser, the wizard uppercases, the chip inputs uppercase."*
//
// O sea: la regla la cumplían LOS LLAMADORES, cada uno por su cuenta, y el
// `add` del servidor se fiaba. Cuando llegó una puerta nueva —el «+ Create» de
// debajo del campo— nadie se acordó, y no tenía por qué: **la regla no estaba
// escrita donde se aplica**. Es el fallo que este proyecto lleva repitiendo
// desde el principio, otra vez: dos sitios que tienen que coincidir sin que
// nada lo obligue.
//
// ── LAS REGLAS QUE SE MIDEN ─────────────────────────────────────────────────
//
//   1. El servidor guarda limpio, venga de donde venga y escriba quien escriba.
//   2. Renombrar sigue guardando igual que dar de alta.
//   3. Los duplicados se comparan con el valor ya limpio.
//   4. La pantalla enseña ANTES el nombre que va a quedar guardado.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... \
//       node tools/test-el-catalogo-se-guarda-igual.js

const fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm');
const { chromium } = require('playwright');
const A = require('./andamio.js');

const RAIZ = path.join(__dirname, '..');
const GS   = A.fuente('gs');
const HTML = A.fuente('html');

let ok = 0, fail = 0;
function check(label, got, want, extra) {
  const bien = JSON.stringify(got) === JSON.stringify(want);
  if (bien) { ok++; console.log('  ok   ' + label); }
  else { fail++; console.log('  FALLA ' + label + '  → ' + JSON.stringify(got) +
                             '   (se esperaba ' + JSON.stringify(want) + ')' +
                             (extra === undefined ? '' : '  ' + JSON.stringify(extra))); }
}

/* Sheets guarda la comilla de delante como FORMATO, no dentro del valor:
 * `getValue()` devuelve `WINDOW`, nunca `'WINDOW`. Una hoja de mentira que la
 * dejara dentro mediría algo que no pasa. */
function literal(v){
  return (typeof v === 'string' && v.charAt(0) === "'") ? v.slice(1) : v;
}

// ── La hoja CONFIG de mentira, con sus cuatro columnas ──────────────────────
function hojaConfig(filas){
  const rows = filas.map(r => r.slice());
  return {
    getName: () => 'CONFIG',
    getDataRange: () => ({ getValues: () => rows.map(r => r.slice()) }),
    getRange: (fila, col) => ({
      setValue: (v) => {
        while (rows.length < fila) rows.push(['', '', '', '']);
        rows[fila - 1][col - 1] = literal(v);
      },
      getValues: () => [rows[fila - 1] ? rows[fila - 1].slice() : []]
    }),
    _rows: rows
  };
}

function caja(){
  const cfg = hojaConfig([
    ['Projects', 'Categories', 'Suppliers', 'Locations'],
    ['ALFA', 'WINDOW', 'VITRO', 'A1A'],
    ['', 'MIRRORS', '', 'B2B']
  ]);
  const auditoria = [];
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite,
    Logger: { log: () => {} },
    Utilities: { formatDate: () => '2026-12-24' },
    Session: { getScriptTimeZone: () => 'UTC' },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({
      getSheetByName: (n) => (n === 'CONFIG' ? cfg : null)
    }) },
    __cfg: cfg, __aud: auditoria
  });
  vm.runInContext(A.constantes(GS, ['SHEETS']), ctx);
  vm.runInContext(A.levantar(GS, ['updateConfig'], {
    dobles: ['requireAuth_', 'requirePerm_', 'auditLog_', 'ensureArchiveTrigger_',
             'archiveOldMovements', 'withStockLock_', 'rewriteArchiveColumn_',
             'loadConfig', 'bumpDataStamp_']
  }), ctx);
  vm.runInContext(`
    function requireAuth_(){ return { role:'ADMIN', email:'jose@ox.com' }; }
    function requirePerm_(){ return true; }
    function auditLog_(){ __aud.push([].slice.call(arguments)); }
    function ensureArchiveTrigger_(){}
    function archiveOldMovements(){ return {}; }
    function withStockLock_(f){ return f(); }
    function rewriteArchiveColumn_(){ return 0; }
    function loadConfig(){ return { categories: [], projects: [], suppliers: [], locations: [] }; }
    function bumpDataStamp_(){}
  `, ctx);

  return {
    cfg: cfg,
    add: (type, valor) => vm.runInContext(
      'updateConfig(' + JSON.stringify({ type: type, op: 'add', newValue: valor }) + ', {})', ctx),
    rename: (type, de, a) => vm.runInContext(
      'updateConfig(' + JSON.stringify({ type: type, op: 'rename', value: de, newValue: a }) + ', {})', ctx),
    columna: (col) => cfg._rows.slice(1).map(r => r[col]).filter(v => v)
  };
}

(async () => {
  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. El servidor guarda limpio, escriba quien escriba ═══\n');

  {
    const c = caja();
    c.add('locations', 'aaa');
    check('una locación en minúsculas queda en mayúsculas',
      c.columna(3).indexOf('AAA') !== -1, true, c.columna(3));
    check('...y no queda además la versión en minúsculas',
      c.columna(3).indexOf('aaa'), -1);
  }

  {
    const c = caja();
    c.add('locations', '  rack   4  ');
    /* Los espacios de sobra también: `RACK   4` y `RACK 4` se leen igual y son
     * dos filas distintas en el desplegable. Es la misma regla que ya usa el
     * archivo para el nombre que se lee (`cleanDisplay_`). */
    check('los espacios de sobra se juntan y se recortan',
      c.columna(3).indexOf('RACK 4') !== -1, true, c.columna(3));
  }

  {
    /* LAS CUATRO LISTAS, no sólo las locaciones: Jose habló de locaciones
     * porque es lo que vio, pero el agujero estaba en el `add` que las cuatro
     * comparten. */
    const c = caja();
    c.add('projects',   'yarrow phase 2');
    c.add('suppliers',  'alside');
    c.add('categories', 'igu');
    check('los proyectos también', c.columna(0).indexOf('YARROW PHASE 2') !== -1, true, c.columna(0));
    check('los proveedores también', c.columna(2).indexOf('ALSIDE') !== -1, true, c.columna(2));
    check('las categorías también', c.columna(1).indexOf('IGU') !== -1, true, c.columna(1));
  }

  {
    const c = caja();
    let err = '';
    try { c.add('locations', '   '); } catch (e) { err = e.message; }
    /* Un valor de sólo espacios LLEGA con texto y se queda en nada al limpiar.
     * Una fila en blanco en el catálogo es una opción invisible que nadie puede
     * ni borrar, así que se comprueba DESPUÉS de limpiar. */
    check('un valor de sólo espacios se rechaza', /Value required/i.test(err), true, err);
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. Renombrar guarda igual que dar de alta ═══\n');

  {
    const c = caja();
    c.rename('locations', 'A1A', '  a1a  norte ');
    check('renombrar también deja el valor limpio',
      c.columna(3).indexOf('A1A NORTE') !== -1, true, c.columna(3));
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. Los duplicados se comparan con el valor limpio ═══\n');

  {
    const c = caja();
    let err = '';
    try { c.add('locations', '  b2b  '); } catch (e) { err = e.message; }
    check('«  b2b  » choca con el B2B que ya existe', /already exists/i.test(err), true, err);
    /* Y EL MENSAJE DICE EL NOMBRE LIMPIO, que es el que la persona va a
     * encontrar en la lista si lo busca. Decirle «"  b2b  " already exists» la
     * manda a buscar algo que no está escrito así en ninguna parte. */
    check('...y lo dice con el nombre tal como está en la lista',
      /"B2B"/.test(err), true, err);
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. La pantalla enseña lo que se va a guardar ═══\n');

  const DATA = {
    userRole: 'ADMIN', userEmail: 'j@o.com', userName: 'Jose', serverVersion: 't',
    company: { name: 'Demo' }, movements: [],
    stock: {}, materialLocks: [], monitoredMaterials: null,
    config: { categories: ['WINDOW'], projects: [], suppliers: [],
              locations: [{ name: 'A1A', type: 'RACK' }], units: ['UNIT'] },
    incoming: [], rackPhotos: {}, systemActivity: [],
    rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
    warehouseRoleLabel: 'W', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
  };
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__DATA=${JSON.stringify(DATA)};
window.__enviado=[];
(function(){var ok=null;var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(){return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);},
processMovement:function(a,d){ window.__enviado.push({a:a,d:d});
  var h=ok;setTimeout(function(){h&&h({status:'success'});},15);}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-cat2-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, HTML.replace('</head>', stub + '</head>'));

  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
  const errores = [];
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + f);
  await p.waitForTimeout(1000);

  const aviso = await p.evaluate(async () => {
    openMoveModal('EXIT');
    await new Promise(r => setTimeout(r, 300));
    const inp = document.querySelector('.el-rack');
    inp.focus();
    inp.value = 'aaa';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 1500));
    const fila = inp.closest('.exit-loc-row');
    const r = fila.querySelector('.ubic-hint');
    return { texto: r ? r.textContent.trim() : null,
             boton: r && r.querySelector('button') ? r.querySelector('button').textContent : null };
  });
  check('el aviso nombra la locación como va a quedar guardada',
    /📍 AAA is not a location yet/.test(aviso.texto || ''), true, aviso);
  check('...y el botón ofrece crear ESE nombre', aviso.boton, '+ Create AAA');

  const creada = await p.evaluate(async () => {
    window.__enviado.length = 0;
    const inp = document.querySelector('.el-rack');
    inp.closest('.exit-loc-row').querySelector('.ubic-hint button').click();
    await new Promise(r => setTimeout(r, 300));
    return {
      mandado: window.__enviado.map(x => x.d && x.d.newValue),
      enLaLista: (config.locations || []).map(l => l.name),
      campo: inp.value
    };
  });
  check('lo que se manda al servidor es el nombre limpio',
    creada.mandado.filter(v => v === 'AAA').length, 1, creada);
  /* La copia local tiene que decir lo mismo que acaba de recibir la hoja: si
   * no, el desplegable sigue ofreciendo `aaa` hasta la siguiente recarga. */
  check('...y la lista local se queda con ese mismo nombre',
    creada.enLaLista.indexOf('AAA') !== -1, true, creada.enLaLista);
  /* Y EL CAMPO. Si se quedara con `aaa`, el formulario llevaría hacia el
   * guardado una locación que acaba de crearse con otro nombre. */
  check('...y el campo del formulario también', creada.campo, 'AAA');

  console.log('\n═══ 5. Sin errores de página ═══\n');
  check('ninguno', errores, []);

  await browser.close();
  console.log('\n' + (fail ? '✗ ' + fail + ' fallos · ' : '✓ todo bien · ') +
              (ok + fail) + ' comprobaciones\n');
  process.exit(fail ? 1 : 0);
})();
