// MU-42 · DOS BOTONES A LA VEZ, Y EL SEGUNDO NO LE BORRA LA RUEDA AL PRIMERO.
//
// Jose, 24/12, con vídeo:
//
//   *"Veo este comportamiento siempre en muchas partes de la app: si aplasto 2
//   botones a la vez, el primero se detiene (por lo menos la animación) justo
//   al terminar el segundo, y es porque los 2 no tienen el mismo tiempo de
//   respuesta. Debemos hacer que cuando un botón termine de calcular o hacer
//   algo eso no interrumpa a los demás botones o listas."*
//
// ── LO QUE PASABA, QUE NO ES LO QUE PARECE ──────────────────────────────────
//
// Ninguna llamada cancelaba a la otra. `_rebuildStockNow` termina, recarga los
// datos, y recargar repinta: `_renderSystemTab` reconstruye la pestaña entera.
// El botón que seguía girando **deja de existir** — en su sitio hay uno nuevo
// con la etiqueta de antes. El trabajo del servidor sigue y termina; lo que se
// pierde es la señal de que está pasando.
//
// La falta de fondo: estar ocupado vivía en el nodo, y el nodo es justo lo que
// una pintada tira. Dos cosas que tenían que coincidir sin que nada lo
// obligara.
//
// ── POR QUÉ ESTA PRUEBA ABRE UN NAVEGADOR ───────────────────────────────────
//
// Porque lo que falla es la COMBINACIÓN de dos cosas que leídas por separado
// están bien: un botón que se pone a girar, y una pintada que reconstruye. El
// archivo no dice en qué orden ocurren. Y porque el stub tiene que dejar que
// las dos llamadas se solapen de verdad: un stub con un solo `ok` compartido
// —el patrón que usan otras pruebas de esta carpeta— haría que la segunda
// llamada se quedara con el manejador de la primera, y entonces la prueba
// estaría midiendo el stub.
//
// ── LAS REGLAS QUE SE MIDEN ─────────────────────────────────────────────────
//
//   1. El botón lento sigue girando después de que el rápido termine y repinte.
//   2. Cuando el lento termina, vuelve a su etiqueta y no se queda girando.
//   3. El registro se vacía solo: un botón que terminó no revive en la próxima
//      pintada, aunque la pintada haya tirado su nodo antes.
//   4. La lista de «Check my data» tampoco se pierde al repintar.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... \
//       node tools/test-dos-cosas-a-la-vez.js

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

/* Un hallazgo de verdad, con la forma que `_dqCard` sabe dibujar: es lo que la
 * pintada tiene que devolver entero, no un hueco. */
const HALLAZGO = {
  kind: 'gap', field: 'supplier', name: 'BACKER ROD', category: 'WINDOW_PARTS',
  rows: 4, value: 'DEMO SUPPLY CO.'
};

function pagina(){
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__DATA={
  userRole:'ADMIN',userEmail:'jose@demo.com',userName:'Jose',serverVersion:'t',
  company:{name:'Demo Glass LLC.'},movements:[],stock:{},materialLocks:[],
  monitoredMaterials:null,incoming:[],rackPhotos:{},systemActivity:[],
  config:{categories:[],projects:[],suppliers:[],locations:[],units:['UNIT']},
  rolePerms:{canSeeCosts:true,canEditMovements:true,canManageCatalog:true,canExportData:true},
  warehouseRoleLabel:'Warehouse',archiveCutoffMonths:12,oauthClientId:'',oauthRedirectUri:''
};
window.__HALLAZGO=${JSON.stringify(HALLAZGO)};
window.__cargas=0;
/* CADA CADENA CON SUS PROPIOS MANEJADORES. Es como se comporta Apps Script, y
   es imprescindible aquí: la gracia de la prueba es que dos llamadas estén en
   el aire a la vez. */
(function(){
  function despachar(metodo, args, st){
    var tarde = function(ms, res){ setTimeout(function(){ st.ok && st.ok(res); }, ms); };
    /* EL SELLO CAMBIA EN CADA CARGA, y sin eso esta prueba no mide nada.
       Ajustes sólo se repinta si su firma —el sello del almacén más los datos
       de ajustes— cambió (MU-02), y un reconcile cambia el almacén: por eso en
       el vídeo de Jose la pantalla se repintó y el botón desapareció. Con un
       sello fijo la pintada no ocurre, y la prueba daría verde sobre el fallo.
       Dio: así salió la primera versión contra el código viejo. */
    if (metodo === 'getInitialData'){
      var d = {}; Object.keys(window.__DATA).forEach(function(k){ d[k] = window.__DATA[k]; });
      d.dataStamp = 'S' + (++window.__cargas);
      return tarde(20, d);
    }
    if (metodo === 'processMovement'){
      if (args[0] === 'adminAction')        return tarde(150, { message:'Stock totals rebuilt.' });
      if (args[0] === 'runDataQualityScan') return tarde(900, {
        findings:[window.__HALLAZGO], total:1, scannedRows:1398 });
    }
    return tarde(10, {});
  }
  function runner(){
    var st = { ok:null, fail:null }, r;
    var base = {
      withSuccessHandler: function(f){ st.ok = f; return r; },
      withFailureHandler: function(f){ st.fail = f; return r; }
    };
    r = new Proxy(base, { get: function(t,k){
      if (k in t) return t[k];
      return function(){ despachar(k, [].slice.call(arguments), st); };
    }});
    return r;
  }
  window.google.script = {};
  Object.defineProperty(window.google.script, 'run', { get: runner });
})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-dos-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

const estado = (id) => (p) => p.evaluate((i) => {
  const b = document.getElementById(i);
  if (!b) return { existe:false };
  return { existe:true, gira: b.innerHTML.indexOf('btn-spin') !== -1,
           apagado: !!b.disabled, texto: b.textContent.replace(/\s+/g,' ').trim() };
}, id);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const errores = [];
  const p = await browser.newPage({ viewport: { width: 1300, height: 950 } });
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + pagina());
  await p.waitForTimeout(900);

  /* Abrir la ventana dispara su propia carga, y esa carga repinta la pestaña
   * que toque. Pedir «system» antes de que llegue sería pedirla dos veces y
   * medir la segunda: se abre, se espera, y después se pide. */
  await p.evaluate(() => { openSettingsModal(); });
  await p.waitForTimeout(400);
  await p.evaluate(() => { switchSettingsTab('system'); });
  await p.waitForFunction(() => !!document.getElementById('btnRebuildStock'),
                          null, { timeout: 5000 }).catch(() => {});

  check('la pestaña de Sistema está pintada',
    await p.evaluate(() => !!document.getElementById('btnRebuildStock') &&
                           !!document.getElementById('btnDataCheck')), true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. El rápido termina y el lento sigue girando ═══\n');

  /* El orden del vídeo: primero el que tarda poco, y encima el que tarda
   * mucho. Es el caso malo — el rápido es el que repinta. */
  await p.evaluate(() => { _rebuildStockNow(); });
  await p.waitForTimeout(40);
  await p.evaluate(() => { _runDataCheck(); });

  const alPrincipio = await estado('btnDataCheck')(p);
  check('el lento arranca girando', alPrincipio.gira, true);

  /* 150 ms del reconcile + 20 de la recarga + el repintado. A 450 ya pasó
   * todo, y el lento (900) todavía no ha contestado. */
  await p.waitForTimeout(450);

  const rapido = await estado('btnRebuildStock')(p);
  const lento  = await estado('btnDataCheck')(p);
  check('el rápido ya terminó', rapido.gira, false);
  check('…y recuperó su etiqueta', /Rebuild Stock Totals Now/.test(rapido.texto), true);
  check('EL LENTO SIGUE GIRANDO', lento.gira, true);
  /* No basta con la rueda: un botón que parece ocupado y se deja pulsar
   * mandaría un segundo barrido encima del primero. */
  check('…y sigue sin dejarse pulsar', lento.apagado, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. Y cuando termina, termina ═══\n');

  await p.waitForTimeout(700);
  const alFinal = await estado('btnDataCheck')(p);
  check('el lento dejó de girar', alFinal.gira, false);
  check('…y se puede volver a pulsar', alFinal.apagado, false);
  check('el registro quedó vacío',
    await p.evaluate(() => Object.keys(_botonesEnVuelo)), []);

  /* LA MITAD QUE SE OLVIDA SIEMPRE: que no revivan. Si la baja del registro
   * no funcionara sobre un nodo ya desprendido, la próxima pintada volvería a
   * poner a girar un botón que no está haciendo nada — y ésa es la mentira
   * contraria, que es igual de mala. */
  await p.evaluate(() => { _renderSettingsTab('system'); });
  await p.waitForTimeout(150);
  check('y una pintada más no resucita a nadie',
    (await estado('btnDataCheck')(p)).gira, false);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. Lo que «Check my data» ya contestó sigue contestado ═══\n');

  /* AQUÍ ME EQUIVOQUÉ AL DIAGNOSTICAR, y la prueba lo cazó. Dije que una
   * pintada se llevaba la lista de hallazgos; no es cierto: se devuelve desde
   * el 9/9, dentro de `_renderSystemTab`. Lo que sí se perdía es **el otro
   * resultado** — el barrido que no encuentra nada —, porque la guarda miraba
   * si había hallazgos en vez de si había barrido. En pantalla, «lo revisé y
   * está limpio» volvía a ser «todavía no lo has revisado», que es la misma
   * mentira que el botón que deja de girar. */
  const hay = () => p.evaluate(() => {
    const b = document.getElementById('dqBox');
    return b ? b.textContent.replace(/\s+/g,' ').trim() : '';
  });
  check('el hallazgo está en pantalla', /BACKER ROD/.test(await hay()), true);

  await p.evaluate(() => { _renderSettingsTab('system'); });
  await p.waitForTimeout(150);
  check('y sigue ahí después de repintar', /BACKER ROD/.test(await hay()), true);
  check('…con la cuenta de lo revisado, no sólo la tarjeta',
    /1,398 movements/.test(await hay()), true);

  /* Y el caso que faltaba: un barrido limpio. Se fuerza el resultado en vez de
   * pedir otro barrido al stub, porque lo que se está midiendo es la pintada,
   * no el barrido. */
  await p.evaluate(() => {
    _dqFindings = [];
    _dqLast = { findings: [], total: 0, scannedRows: 1398 };
    _drawDataCheck(_dqLast);
  });
  check('un barrido limpio lo dice', /Nothing to correct/.test(await hay()), true);
  await p.evaluate(() => { _renderSettingsTab('system'); });
  await p.waitForTimeout(150);
  check('Y LO SIGUE DICIENDO DESPUÉS DE REPINTAR',
    /Nothing to correct/.test(await hay()), true);
  check('…sin volver a ofrecer el botón como si no se hubiera mirado',
    /Check my data/.test(await hay()), false);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. El registro, por dentro ═══\n');

  const reg = await p.evaluate(() => {
    const b = document.getElementById('btnRebuildStock');
    _btnBusy(b, 'Rebuilding…');
    const puesto = Object.keys(_botonesEnVuelo).slice();
    /* `_btnLabel` es la otra puerta de salida —un botón que termina y vuelve
     * con otro nombre— y no llama a nada propio: pasa por `_btnReset`. Si
     * algún día dejara de hacerlo, esto se pondría rojo. */
    _btnLabel(b, 'Done');
    return { puesto: puesto, despues: Object.keys(_botonesEnVuelo) };
  });
  check('ponerse a girar deja constancia', reg.puesto, ['btnRebuildStock']);
  check('y terminar con otro nombre también da de baja', reg.despues, []);

  /* Un botón sin `id` no se puede devolver, y conviene que esté escrito: no es
   * un olvido, es el límite del mecanismo. */
  check('un botón sin id no entra en el registro',
    await p.evaluate(() => {
      const b = document.createElement('button');
      b.textContent = 'x'; document.body.appendChild(b);
      _btnBusy(b, 'Saving…');
      const n = Object.keys(_botonesEnVuelo).length;
      b.remove();
      return n;
    }), 0);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 5. Las dos puertas por las que pasa toda pintada ═══\n');

  /* Leído del archivo, porque lo que se afirma es que NO hay que acordarse en
   * cada sitio: una envoltura para los trece paneles de Ajustes y una línea al
   * final de `renderAll`. */
  const envoltura = html.match(/function _renderSettingsTab\(tab\)\s*\{[\s\S]{0,200}?\n\}/);
  check('Ajustes lo hace en una envoltura, no panel por panel',
    !!envoltura && /_pintarAjustes\(tab\)/.test(envoltura[0]) &&
                   /_devolverLosQueSiguen\(\)/.test(envoltura[0]), true);
  const pintaTodo = html.match(/function renderAll\(\)\{[\s\S]*?\n\}/);
  check('y «los datos cambiaron, repinta» termina devolviéndolos',
    !!pintaTodo && /_devolverLosQueSiguen\(\);\s*\n\}/.test(pintaTodo[0]), true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 6. Ningún nombre global escrito dos veces ═══\n');

  /* ESTA COMPROBACIÓN EXISTE POR UN FALLO MÍO, y es el único de esta versión
   * que no cazó una prueba escrita a propósito sino tres que iban a otra cosa.
   *
   * El registro se llamaba `_enVuelo`… y `_enVuelo` YA EXISTÍA en el archivo:
   * es la ventana que se cerró mientras el servidor contestaba («cerrar y
   * seguir»). Dos `var` con el mismo nombre en el mismo archivo no avisan de
   * nada — gana el último— así que el mío le vació la suya y rompió una
   * función que no tenía nada que ver.
   *
   * Un nombre repetido es la versión más corta de la falta de siempre: dos
   * cosas que tienen que ser distintas sin que nada lo obligue. Así que ahora
   * lo obliga esto, para todo el archivo y no sólo para este nombre. */
  const nombres = {}, repes = [];
  (html.match(/^var\s+([A-Za-z_$][\w$]*)\s*=/gm) || []).forEach(l => {
    const n = l.replace(/^var\s+/, '').replace(/\s*=$/, '');
    if (nombres[n]) { if (repes.indexOf(n) === -1) repes.push(n); }
    nombres[n] = 1;
  });
  check('no hay dos `var` de primer nivel con el mismo nombre', repes, []);

  console.log('');
  check('la página no soltó errores', errores, []);

  await browser.close();
  console.log('\n' + (fail ? '✗ ' + fail + ' fallo(s) · ' + ok + ' ok'
                           : '✓ ' + ok + ' comprobaciones en verde') + '\n');
  process.exit(fail ? 1 : 0);
})();
