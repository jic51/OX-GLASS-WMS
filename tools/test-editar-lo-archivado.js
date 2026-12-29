// MU-61 · UN MOVIMIENTO ARCHIVADO SE PUEDE CORREGIR, Y SE NOMBRA POR SU ID.
//
// Jose, 29 de diciembre de 2026, con una búsqueda de seis filas de las que sólo
// podía tocar una: *"tampoco me deja corregirlos ni editarlos, ¿por qué?"* Y
// después, cuando le conté el motivo: *"la edición debería poder alcanzar el
// archive ya que todos los movimientos ahora tienen un id, no debe ser un
// problema."*
//
// ── POR QUÉ NO SE PODÍA, QUE NO ERA UNA REGLA DE NEGOCIO ────────────────────
//
// Los movimientos viejos viven en OTRA HOJA (`ARCHIVE_HISTORY`). La edición
// localizaba la fila por su NÚMERO contra `MASTER_ARCHIVE_V3`, así que el
// número de un archivado señalaba a una fila distinta de la hoja equivocada.
// Por eso la tabla ni le pintaba la casilla: no había forma de nombrarlo, y
// ofrecer un botón que no puede cumplir es peor que no ofrecerlo.
//
// Lo que faltaba era nombrarlo por lo que no cambia de sitio. Y la mitad del
// trabajo ya estaba hecha por alguien que pensó en esto antes:
//
//   · `findMovementById_` ya buscaba en LAS DOS hojas — el borrado y la
//     restauración llevaban meses entrando por ahí.
//   · Los ids ya eran únicos ENTRE las dos hojas, a propósito.
//   · Y `deleteMovements` ya trabajaba sólo con ids, barriendo las dos.
//
// O sea que borrar un archivado ya funcionaba por debajo. Lo único que lo
// impedía era la casilla que no se pintaba.
//
// ── LO QUE ESTA PRUEBA MIDE ─────────────────────────────────────────────────
//
//   1. Que una fila archivada se pueda marcar, y que marcarla ENCIENDA los
//      botones. Son dos cosas distintas y la segunda es la que faltaba:
//      `_selectedMovements` recorría sólo `movements`, así que una selección
//      sobre el histórico existía y el que la contaba no la veía — un check
//      puesto encima de dos botones apagados, que es justo lo que Jose
//      fotografió.
//   2. Que la edición viaje con el `movId` y no sólo con el número de fila.
//   3. Que el aviso de antigüedad salga sobre lo viejo y NO sobre lo de ayer.
//      Un aviso que sale siempre deja de leerse a la tercera vez.
//   4. Que una fila archivada SIN id siga sin botones. Es el único caso en que
//      el callejón sin salida sigue siendo real, y prometer lo contrario sería
//      volver al principio.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=… node tools/test-editar-lo-archivado.js

const fs   = require('fs');
const path = require('path');
const os   = require('os');
const { chromium } = require('playwright');

const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'Index_v3_fixed.html'), 'utf8');

let ok = 0, fail = 0;
function check(label, real, esperado) {
  const bien = JSON.stringify(real) === JSON.stringify(esperado);
  if (bien) { ok++; console.log('  ok   ' + label); }
  else { fail++; console.log('  FALLA ' + label + '  →  ' + JSON.stringify(real) +
                             '  (esperado ' + JSON.stringify(esperado) + ')'); }
}

const HOY  = new Date();
const haceMeses = (n) => {
  const d = new Date(HOY.getTime());
  d.setMonth(d.getMonth() - n);
  return d.toISOString().slice(0, 10);
};

/** Un movimiento como lo manda el servidor. */
function mov(o){
  return Object.assign({
    rowIdx: 10, movId: 'MV-0001', moveType: 'EXIT', category: 'SCREEN',
    name: 'RIVER MEADOWS 3060 S', project: '', gc: '', po: '', qty: 24,
    unit: 'UNIT', dateRec: haceMeses(1), sourceLoc: 'C2B', destLoc: '',
    supplier: '', comments: '', status: '', responsible: '', matId: '',
    docLinks: '', userEmail: 'a@x.com', pm: '', unitCost: null, totalCost: null,
    archived: false
  }, o || {});
}

function pagina(recientes, archivados){
  const d = {
    movements: recientes, incoming: [], stock: {}, reservations: [], users: [],
    config: { projects: [], categories: ['SCREEN'], suppliers: [], locations: ['C2B'],
              users: [], trucks: [], minStock: {}, avgCost: {} },
    role: 'ADMIN', email: 'j@x.com', name: 'J', basic: false, setupComplete: true,
    rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
    warehouseRoleLabel: 'Warehouse', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
  };
  const stub = `<script>
window.google={charts:{load:function(){},setOnLoadCallback:function(){}}};
window.__DATA=${JSON.stringify(d)};
window.__VIEJOS=${JSON.stringify(archivados || [])};
window.__ENVIADO=[];
(function(){var ok=null;
var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(){return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);},
processMovement:function(accion,payload){var h=ok;
  window.__ENVIADO.push({accion:accion,payload:payload});
  var r=window.__RESPUESTA||{status:'success',changes:1};
  setTimeout(function(){h&&h(r);},15);}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];
return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-arch-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

/* El histórico se mete como lo deja «Load older history»: en su propia lista y
 * con la marca puesta. Se pinta de verdad, no se simula — lo que falló era
 * justamente lo que la tabla dibuja. */
const CARGAR_VIEJOS = `(async () => {
  oldMovements = window.__VIEJOS.slice();
  _oldHistoryLoaded = true;
  showTab('movements', 'btn-movements');
  await new Promise(r => setTimeout(r, 120));
  renderMovements();
  await new Promise(r => setTimeout(r, 250));
})()`;

const FILAS = `(() => {
  var out = [];
  document.querySelectorAll('#tableContainer tbody tr').forEach(function(tr){
    var cb  = tr.querySelector('.mov-select-cb');
    out.push({
      id:       cb ? cb.getAttribute('data-movid') : null,
      casilla:  !!cb,
      apagada:  cb ? !!cb.disabled : null,
      editar:   !!tr.querySelector('[data-rowact="edit"]'),
      borrar:   !!tr.querySelector('[data-rowact="del"]'),
      rollo:    tr.innerHTML.indexOf('archived history') !== -1
    });
  });
  return out;
})()`;

const BOTONES = `(() => {
  var e = document.getElementById('btnMovEdit'), d = document.getElementById('btnMovDel');
  return { edit: e ? !e.disabled : null, del: d ? !d.disabled : null,
           cuenta: (document.getElementById('movSelCount')||{}).textContent || '' };
})()`;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. La fila archivada se marca, y marcarla enciende los botones ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + pagina(
      [ mov({ rowIdx: 10, movId: 'MV-NUEVO' }) ],
      [ mov({ rowIdx: 4, movId: 'MV-VIEJO', archived: true, dateRec: haceMeses(8) }) ]
    ));
    await p.waitForTimeout(700);
    await p.evaluate(CARGAR_VIEJOS);

    const filas = await p.evaluate(FILAS);
    check('se pintan las dos filas', filas.length, 2);

    const vieja = filas.find(f => f.id === 'MV-VIEJO');
    check('la archivada trae casilla', !!vieja && vieja.casilla, true);
    check('...y no está apagada', !!vieja && vieja.apagada === false, true);
    check('...y trae sus dos botones de fila', !!vieja && vieja.editar && vieja.borrar, true);
    check('...y sigue marcada como del histórico', !!vieja && vieja.rollo, true);

    check('antes de marcar, los botones de la barra están apagados',
      await p.evaluate(BOTONES), { edit: false, del: false, cuenta: '' });

    /* ÉSTA ES LA COMPROBACIÓN QUE HABRÍA CAZADO EL FALLO DE JOSE: marcar y que
     * la barra se entere. Antes la casilla ni existía; si mañana alguien la
     * pinta pero vuelve a contar sólo `movements`, esto se pone rojo. */
    await p.evaluate(() => {
      var cb = document.querySelector('.mov-select-cb[data-movid="MV-VIEJO"]');
      cb.checked = true; toggleMovSelect(cb);
    });
    check('marcada la archivada, Edit y Delete se encienden',
      await p.evaluate(BOTONES), { edit: true, del: true, cuenta: '1 selected' });

    check('sin errores de página', errs, []);
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. La edición viaja con el id, no con el número de fila ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + pagina(
      [ mov({ rowIdx: 10, movId: 'MV-NUEVO' }) ],
      [ mov({ rowIdx: 4, movId: 'MV-VIEJO', archived: true, dateRec: haceMeses(8) }) ]
    ));
    await p.waitForTimeout(700);
    await p.evaluate(CARGAR_VIEJOS);

    const abierto = await p.evaluate(async () => {
      openEditMovModal('MV-VIEJO');
      await new Promise(r => setTimeout(r, 200));
      var aviso = document.getElementById('editMovAviso');
      return {
        etiqueta: (document.getElementById('editMovRowTag') || {}).textContent || '',
        fila:     (document.getElementById('em_rowIdx') || {}).value || '',
        avisoVisible: !!(aviso && aviso.style.display !== 'none'),
        avisoTexto:   aviso ? aviso.textContent.replace(/\s+/g, ' ').trim() : ''
      };
    });
    check('la ventana nombra el movimiento, no la fila', abierto.etiqueta, 'MV-VIEJO');
    check('...y la fila que lleva dentro es la SUYA, la 4 del histórico', abierto.fila, '4');
    check('sale el aviso de antigüedad', abierto.avisoVisible, true);
    check('...y dice que viene del histórico',
      /archived history/i.test(abierto.avisoTexto), true);
    check('...y dice cuántos meses tiene',
      /8 months old/.test(abierto.avisoTexto), true);

    const enviado = await p.evaluate(async () => {
      document.getElementById('em_reason').value = 'Era un traslado, no una salida';
      saveEditMov();
      await new Promise(r => setTimeout(r, 300));
      var e = (window.__ENVIADO || []).filter(function(x){ return x.accion === 'modifyMovement'; });
      if (!e.length) return { nada: true };
      var pl = e[0].payload || {};
      // `_h` envuelve el payload con el token de sesión; el contenido va dentro.
      var d = pl && pl.movId !== undefined ? pl : (pl.data || pl.payload || pl);
      return { movId: d.movId, rowIdx: d.rowIdx, razon: !!d.reason };
    });
    check('el guardado manda el movId', enviado.movId, 'MV-VIEJO');
    check('...y también la fila, que es lo único que tiene una fila sin id',
      enviado.rowIdx, 4);
    check('...y la razón, que sigue siendo obligatoria', enviado.razon, true);

    check('sin errores de página', errs, []);
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. El aviso NO sale sobre un movimiento de anteayer ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
    await p.goto('file://' + pagina([ mov({ rowIdx: 10, movId: 'MV-HOY', dateRec: haceMeses(0) }) ], []));
    await p.waitForTimeout(700);
    await p.evaluate(`showTab('movements','btn-movements')`);
    await p.waitForTimeout(150);

    const r = await p.evaluate(async () => {
      openEditMovModal('MV-HOY');
      await new Promise(r => setTimeout(r, 200));
      var a = document.getElementById('editMovAviso');
      return { visible: !!(a && a.style.display !== 'none'),
               etiqueta: (document.getElementById('editMovRowTag')||{}).textContent || '' };
    });
    check('un movimiento reciente no lleva aviso', r.visible, false);
    check('...y aun así se nombra por su id', r.etiqueta, 'MV-HOY');
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. Una fila archivada SIN id sigue sin prometer nada ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
    await p.goto('file://' + pagina(
      [ mov({ rowIdx: 10, movId: 'MV-NUEVO' }) ],
      [ mov({ rowIdx: 4, movId: '', archived: true, dateRec: haceMeses(8) }) ]
    ));
    await p.waitForTimeout(700);
    await p.evaluate(CARGAR_VIEJOS);

    const filas = await p.evaluate(FILAS);
    const sinId = filas.find(f => f.id === '');
    check('la fila sin id lleva casilla pero apagada', !!sinId && sinId.casilla && sinId.apagada, true);
    check('...y no ofrece editar ni borrar', !!sinId && !sinId.editar && !sinId.borrar, true);

    const pista = await p.evaluate(() =>
      (document.querySelector('.mov-select-cb:disabled') || {}).title || '');
    check('...y dice qué hacer para arreglarlo',
      /Movement IDs/i.test(pista), true);
    await p.close();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 5. Guardada, la fila archivada se ve cambiada — y sigue siendo archivada ═══\n');
  {
    /* Una edición que dice «guardado» y deja el valor viejo en pantalla es
     * indistinguible de una que no guardó. La fila archivada vive en
     * `oldMovements`, así que buscarla sólo en `movements` —que es lo que
     * hacía— la dejaba igual hasta que alguien volviera a cargar el histórico.
     *
     * Y LA MARCA TIENE QUE SOBREVIVIR. El servidor devuelve la fila con
     * `parseArchiveRow`, que no sabe de qué hoja salió, así que viene sin
     * `archived`. Perderla sacaría la fila del histórico a ojos de la pantalla:
     * sin su 📜, y otra vez dentro de las búsquedas por número de fila. */
    const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + pagina(
      [ mov({ rowIdx: 10, movId: 'MV-NUEVO' }) ],
      [ mov({ rowIdx: 4, movId: 'MV-VIEJO', archived: true, dateRec: haceMeses(8) }) ]
    ));
    await p.waitForTimeout(700);
    await p.evaluate(CARGAR_VIEJOS);

    const r = await p.evaluate(async () => {
      // Lo que contestaría el servidor: la fila como quedó, sin saber de qué
      // hoja es — por eso se le quita `archived` a propósito.
      var devuelta = Object.assign({}, oldMovements[0], { qty: 99, moveType: 'TRANSFER' });
      delete devuelta.archived;
      window.__RESPUESTA = { status: 'success', changes: 2, movimiento: devuelta };

      openEditMovModal('MV-VIEJO');
      await new Promise(r => setTimeout(r, 150));
      document.getElementById('em_reason').value = 'Era un traslado';
      saveEditMov();
      await new Promise(r => setTimeout(r, 500));

      var fila = null;
      document.querySelectorAll('#tableContainer tbody tr').forEach(function(tr){
        var cb = tr.querySelector('.mov-select-cb');
        if (cb && cb.getAttribute('data-movid') === 'MV-VIEJO') fila = tr;
      });
      return {
        enLista:   oldMovements[0] ? oldMovements[0].qty : null,
        sigueVieja: oldMovements[0] ? !!oldMovements[0].archived : null,
        recienteIntacta: movements[0] ? movements[0].qty : null,
        pintada:   !!fila,
        textoFila: fila ? fila.textContent.replace(/\s+/g, ' ').trim() : '',
        rollo:     fila ? fila.innerHTML.indexOf('archived history') !== -1 : null
      };
    });

    check('la fila archivada se actualiza en SU lista', r.enLista, 99);
    check('...y sigue marcada como archivada', r.sigueVieja, true);
    check('...y la lista reciente no se tocó', r.recienteIntacta, 24);
    check('la tabla la vuelve a pintar', r.pintada, true);
    /* `(?!\\d)` y no `\\b`: la celda escribe «+99UNIT», y entre el 9 y la U no
     * hay frontera de palabra. La primera versión de esta línea se puso roja
     * sobre una fila que decía 99 perfectamente. */
    check('...con la cifra nueva', /[+\-]?99(?!\d)/.test(r.textoFila), true);
    check('...y con su 📜 todavía puesto', r.rollo, true);
    check('sin errores de página', errs, []);
    await p.close();
  }

  await browser.close();

  console.log('\n' + (fail
    ? '✗ ' + fail + ' fallo(s), ' + ok + ' ok'
    : 'editar lo archivado: ok (' + ok + ')') + '\n');
  process.exit(fail ? 1 : 0);
})();
