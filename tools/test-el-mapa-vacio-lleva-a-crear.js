// MU-56 · DONDE LA APP DICE QUE FALTA ALGO, TIENE QUE LLEVARTE A HACERLO.
//
// Jose, 28/12, con dos capturas del mapa de almacén:
//
//   *"POR QUE NO PONEMOS UN BOTON QUE DIGA 'ADD LOCATION' DEBAJO DEL TEXTO 'NO
//   LOCATIONS YET' Y EL BOTÓN ABRE LA VENTANA DE SETTINGS EN LA PARTE DE
//   LOCATIONS PARA QUE EL USUARIO LAS INGRESE, Y ESTE BOTÓN EN ESTA PARTE DE LA
//   VENTANA SOLO APARECE CUANDO NO HAY NINGUNA LOCACION, PERO EN LA VENTANA CON
//   MÁS LOCACIONES PODEMOS PONERLO AL LADO DEL TÍTULO, WAREHOUSE MAP, Y QUE
//   DIGA +ADD... Y QUE AL HACER HOVER DIGA ADD LOCATION."*
//
// Antes decía *«Add them in ⚙️ Settings → Locations»*: una instrucción, no un
// camino. Hay que leerla, acordarse y buscarlo.
//
// ── LAS DOS COSAS QUE ESTA PRUEBA MIDE Y NO SON OBVIAS ─────────────────────
//
// 1 · **Que el botón lleve a LOCATIONS, no a Ajustes.** Abrir la ventana por su
//     primera pestaña es dejar al usuario en la puerta, que es media ayuda y se
//     parece bastante a ninguna. Por eso no basta con que la ventana se abra:
//     hay que mirar qué pestaña queda marcada.
//
// 2 · **Que no salga cuando no se puede usar.** Ajustes es de ADMIN, o de
//     WAREHOUSE con permiso de catálogo. Un operario sin permiso que ve un
//     botón y lo pulsa sin que pase nada es exactamente lo que Jose lleva tres
//     capturas señalando: *"AL TOCAR LOS BOTONES DESACTIVADOS... LA APP NO DICE
//     NI HACE NADA"*. Para él el texto sigue estando —necesita saber qué falta
//     para pedírselo a alguien— pero sin un botón que no va a abrir nada.
//
// Y una tercera que es de higiene: **nunca los dos a la vez**. Dos botones para
// lo mismo en la misma pantalla no ayudan a nadie.
//
// Uso:
//   NODE_PATH="$(npm root -g)" CHROME_PATH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome|head -1) \
//     node tools/test-el-mapa-vacio-lleva-a-crear.js

const fs   = require('fs');
const os   = require('os');
const path = require('path');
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

function pagina(extra) {
  const d = {
    movements: [], incoming: [], stock: [], reservations: [], users: [],
    config: { projects: [], categories: ['GLASS'], suppliers: [], locations: [],
              users: [], trucks: [], minStock: {}, avgCost: {} },
    role: 'ADMIN', email: 'j@x.com', name: 'J', basic: false, setupComplete: true,
    rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
    warehouseRoleLabel: 'Warehouse', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
  };
  Object.keys(extra || {}).forEach(k => { d[k] = extra[k]; });
  const stub = `<script>
window.google={charts:{load:function(){},setOnLoadCallback:function(){}}};
window.__DATA=${JSON.stringify(d)};
(function(){var ok=null;var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(){return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];
return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-mapa-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

/* Lo que se ve en el mapa, sea cual sea el usuario.
 *
 * Se ABRE la pestaña de verdad, no sólo se pinta. Mi primera versión llamaba a
 * `renderWarehouseMap()` a secas y preguntaba por `offsetParent`: los botones
 * estaban bien puestos y salían invisibles, porque la sección entera seguía en
 * `display:none`. La prueba decía «no hay botón» sobre un botón que sí estaba.
 * Medir si algo se ve exige que la pantalla esté abierta. */
const MIRAR = `(async () => {
  showTab('warehouse', 'btn-warehouse');
  await new Promise(r => setTimeout(r, 150));
  renderWarehouseMap();
  await new Promise(r => setTimeout(r, 200));
  const cont  = document.getElementById('rackGrid') ||
                document.querySelector('#warehouse .card > div:last-child');
  const vacio = document.querySelector('#warehouse .rack-empty');
  const enElCentro = document.querySelector('#warehouse .vacio-accion');
  const enElTitulo = document.getElementById('mapAddLoc');
  const visible = el => !!(el && el.offsetParent !== null);
  return {
    texto: vacio ? vacio.textContent.replace(/\\s+/g, ' ').trim() : null,
    botonCentro: visible(enElCentro),
    botonTitulo: visible(enElTitulo),
    ayudaTitulo: enElTitulo ? (enElTitulo.getAttribute('data-tip') || '') : null,
    tituloConTitle: enElTitulo ? enElTitulo.hasAttribute('title') : null
  };
})()`;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. Sin locaciones y pudiendo crearlas: el camino está ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    const p = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await p.goto('file://' + pagina({}));
    await p.waitForTimeout(900);

    const v = await p.evaluate(MIRAR);
    check('el mapa dice que no hay locaciones', /No locations yet/.test(v.texto || ''), true);
    check('...y ya no manda a buscarlo a mano en Ajustes',
          /Add them in/.test(v.texto || ''), false);
    check('hay un botón para crearla, ahí mismo', v.botonCentro, true);
    check('...y el `+ Add` del título NO está, para no ofrecer lo mismo dos veces',
          v.botonTitulo, false);

    /* LA COMPROBACIÓN QUE DECIDE SI ESTO SIRVE: no que la ventana se abra, sino
     * en qué parte se abre. Dejarlo en la primera pestaña es dejarlo en la
     * puerta. */
    /* El `if` no es cortesía: sin él, un día en que el botón no esté esta
     * prueba revienta en vez de contar, y una prueba que revienta no dice cuál
     * de las once cosas que mide se rompió. */
    const r = await p.evaluate(async () => {
      const b = document.querySelector('#warehouse .vacio-accion');
      if (!b) return { abierta: 'no hay botón', pestana: 'no hay botón' };
      b.click();
      await new Promise(r => setTimeout(r, 350));
      const ov  = document.getElementById('settingsOverlay');
      const act = document.querySelector('.settings-tab.active');
      return { abierta: !!(ov && ov.classList.contains('show')),
               pestana: act ? act.dataset.tab : null };
    });
    check('al pulsarlo se abre Ajustes', r.abierta, true);
    check('...y se abre EN Locations, no en la primera pestaña', r.pestana, 'locations');
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. Con locaciones: el `+ Add` se muda al título ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    const p = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await p.goto('file://' + pagina({
      config: { projects: [], categories: ['GLASS'],
                locations: [{ name: 'A1A' }, { name: 'B2B' }],
                suppliers: [], users: [], trucks: [], minStock: {}, avgCost: {} }
    }));
    await p.waitForTimeout(900);

    const v = await p.evaluate(MIRAR);
    check('ya no hay cartel de vacío', v.texto, null);
    check('el `+ Add` está al lado del título', v.botonTitulo, true);
    check('...y el del centro no, porque no hay centro vacío', v.botonCentro, false);
    check('...su ayuda dice qué hace', v.ayudaTitulo, 'Add location');
    /* Con la ayuda propia de la app y no un `title=`: ese globo lo pinta el
     * sistema, no se puede dar forma y la app dejó de usarlo hace tiempo. */
    check('...y es la ayuda de la app, no el globo del navegador',
          v.tituloConTitle, false);

    const r = await p.evaluate(async () => {
      const b = document.getElementById('mapAddLoc');
      if (!b) return 'no hay botón';
      b.click();
      await new Promise(r => setTimeout(r, 350));
      const act = document.querySelector('.settings-tab.active');
      return act ? act.dataset.tab : null;
    });
    check('y también abre en Locations', r, 'locations');
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. Sin permiso: se dice qué falta, pero no se ofrece un botón muerto ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    /* Esto es la mitad que se olvida. Un botón que no puede dar resultado es
     * peor que no tenerlo: el usuario lo pulsa, no pasa nada, y aprende que la
     * app a veces no responde. */
    const p = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await p.goto('file://' + pagina({
      role: 'WAREHOUSE',
      rolePerms: { canSeeCosts: false, canEditMovements: false,
                   canManageCatalog: false, canExportData: true }
    }));
    await p.waitForTimeout(900);

    const v = await p.evaluate(MIRAR);
    check('sigue diciendo que no hay locaciones', /No locations yet/.test(v.texto || ''), true);
    check('...y a quién pedírselo', /Ask an admin/.test(v.texto || ''), true);
    check('pero NO hay botón que no pueda abrir nada', v.botonCentro, false);
    check('...ni en el título', v.botonTitulo, false);

    // Y si alguien lo llama a mano, tampoco abre.
    const abrio = await p.evaluate(async () => {
      if (typeof abrirAjustesEn !== 'function') return 'no existe';
      abrirAjustesEn('locations');
      await new Promise(r => setTimeout(r, 250));
      const ov = document.getElementById('settingsOverlay');
      return !!(ov && ov.classList.contains('show'));
    });
    check('y llamarlo a mano tampoco abre Ajustes — la puerta está cerrada de verdad',
          abrio, false);
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. En el archivo: una sola respuesta, un solo atajo ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    check('existe `_puedeAbrirAjustes`', /function _puedeAbrirAjustes/.test(html), true);
    check('...y `applyRoleUI` la usa en vez de repetir la regla',
          /var canOpenSettings = _puedeAbrirAjustes\(\)/.test(html), true);
    check('existe `abrirAjustesEn`, que abre YA en su sección',
          /function abrirAjustesEn\(seccion\)/.test(html), true);
    /* El atajo de categorías existía antes y hacía esto mismo a mano. Pasa por
     * aquí: dos formas de abrir la misma ventana es el principio de que una se
     * quede atrás. */
    const cat = html.slice(html.indexOf('function openCategorySettings'),
                           html.indexOf('function openCategorySettings') + 120);
    check('...y el atajo de categorías pasa por ella, no se la salta',
          /abrirAjustesEn\('categories'\)/.test(cat), true);
    check('...y ya no pone `_settingsTab` por su cuenta',
          /_settingsTab = 'categories'/.test(cat), false);
  }

  await browser.close();
  console.log('');
  console.log(fail ? '✗ ' + fail + ' FALLOS · ' + (ok + fail) + ' comprobaciones'
                   : '✓ todo bien · ' + ok + ' comprobaciones');
  process.exit(fail ? 1 : 0);
})();
