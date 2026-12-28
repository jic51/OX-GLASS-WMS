// MU-55 y MU-54 · EL AVISO DE PRO SE PUEDE TOCAR, Y EL NOMBRE NO SE PARTE.
//
// Las dos son de la misma captura de Jose (28/12), y las dos pasan en el único
// momento en que estamos vendiendo algo.
//
// ── MU-55 ──────────────────────────────────────────────────────────────────
//
//   *"TODOS LOS TOAST SE QUEDAN SI SE HACE HOVER EN EL PERO ESTOS SOBRE LA
//   VENTANA DE MOVIMIENTOS NO, Y TAMPOCO SE LES PUEDE HACER CLIC PARA IR A
//   PRO... POR QUE AL ELIMINAR LA VENTANA ANTES DE QUE DESAPAREZCA EL TOAST, SI
//   SE PUEDE HACER HOVER Y SE PUEDE DAR CLIC."*
//
// No era z-index: el aviso se pintaba encima (9999 contra 550) y se veía
// perfecto. Estaba **inerte**, que no es lo mismo — un elemento inerte se sigue
// pintando pero no recibe ratón, ni teclado, ni foco. Se lo ponía
// `_syncModalShield`, que congela todo hijo del `body` que no sea la ventana de
// delante, porque `proToastContainer` no estaba en `_SHIELD_SKIP`.
//
// **Y ESA LISTA YA SE HABÍA ROTO DOS VECES ASÍ**: `sugBox` entró el 22/12
// después de otro vídeo de Jose, `toastContainer` antes. Por eso esta prueba
// NO lee `_SHIELD_SKIP` — leerla sería la misma falta por tercera vez. Abre una
// ventana de verdad, dispara un aviso de verdad y pregunta al navegador qué hay
// en ese punto de la pantalla, que es lo que el ratón de Jose iba a encontrar.
//
// ── MU-54 ──────────────────────────────────────────────────────────────────
//
//   *"DICE ACOPIO PRO PERO EL PRO ESTA EN UNA LINEA ABAJO PORQUE NO ENTRA
//   ARRIBA, DEBEMOS HACER QUE ACOPIO PRO VAYA SIEMPRE JUNTO PORQUE ES EL
//   PRODUCTO."*
//
// Se mide por donde se ve, no por cómo está escrito: el nombre tiene que ocupar
// UNA sola línea. `getClientRects().length` dice exactamente eso — dos
// rectángulos es una palabra en cada renglón. Y se mide en una ventana
// ESTRECHA, porque ancha no se parte nunca y la prueba estaría verde siempre.
//
// Uso:
//   NODE_PATH="$(npm root -g)" CHROME_PATH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome|head -1) \
//     node tools/test-el-aviso-se-puede-tocar.js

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

function pagina(basic) {
  const data = {
    movements: [], incoming: [], stock: [], reservations: [], users: [],
    config: { projects: [], categories: ['GLASS'], suppliers: [], locations: ['A1A'],
              users: [], trucks: [], minStock: {}, avgCost: {} },
    role: 'ADMIN', email: 'j@x.com', name: 'J', basic: basic, setupComplete: true,
    rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
    warehouseRoleLabel: 'Warehouse', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
  };
  const stub = `<script>
window.google={charts:{load:function(){},setOnLoadCallback:function(){}}};
window.__DATA=${JSON.stringify(data)};
(function(){var ok=null;var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(){return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];
return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-aviso-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. MU-55 · con una ventana abierta, el aviso sigue siendo tocable ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    const p = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await p.goto('file://' + pagina(true));
    await p.waitForTimeout(900);

    const r = await p.evaluate(async () => {
      const out = {};
      openMoveModal('ENTRY');
      await new Promise(r => setTimeout(r, 350));
      out.ventana = [...document.querySelectorAll('.overlay')]
        .filter(o => getComputedStyle(o).display !== 'none').map(o => o.id);

      _proToast('fotos');
      await new Promise(r => setTimeout(r, 350));

      const t = document.querySelector('#proToastContainer .toast');
      if (!t) { out.hayAviso = false; return out; }
      out.hayAviso = true;

      /* LA COMPROBACIÓN QUE IMPORTA, y no es «el aviso existe» ni «su z-index es
       * alto»: las dos eran verdad mientras el fallo estaba vivo. Es dónde
       * aterriza el ratón. */
      const c = t.getBoundingClientRect();
      const centro = document.elementFromPoint(Math.round(c.x + c.width / 2),
                                               Math.round(c.y + c.height / 2));
      out.elCentroEsElAviso = !!(centro && t.contains(centro));

      // Y el enlace a Pro, que es lo que Jose quería pulsar.
      const a = t.querySelector('a.toast-pro');
      if (a) {
        const ca = a.getBoundingClientRect();
        const sobreEnlace = document.elementFromPoint(Math.round(ca.x + ca.width / 2),
                                                      Math.round(ca.y + ca.height / 2));
        out.elEnlaceRecibeElClic = !!(a === sobreEnlace || a.contains(sobreEnlace));
      } else out.elEnlaceRecibeElClic = 'no hay enlace';

      // Y la ✕, que también estaba muerta y nadie lo había dicho.
      const x = t.querySelector('.toast-close');
      if (x) {
        const cx = x.getBoundingClientRect();
        const sobreX = document.elementFromPoint(Math.round(cx.x + cx.width / 2),
                                                 Math.round(cx.y + cx.height / 2));
        out.laEquisRecibeElClic = !!(x === sobreX || x.contains(sobreX));
      } else out.laEquisRecibeElClic = 'no hay ✕';

      out.inerte = document.getElementById('proToastContainer').hasAttribute('inert');

      /* EL BARRIDO, que es lo que impide que esto vuelva por otra puerta: NADA
       * que pinte por encima de la ventana puede quedar congelado. Aquí salieron
       * `topToasts` y `progWrap` además del de Jose, sin que nadie los hubiera
       * mirado nunca. */
      const topEl = document.getElementById(out.ventana[out.ventana.length - 1]);
      const topZ = parseInt(getComputedStyle(topEl).zIndex, 10) || 0;
      out.congeladosPorEncima = [...document.body.children]
        .filter(e => e.tagName !== 'SCRIPT' && e.hasAttribute('inert'))
        .filter(e => {
          const s = getComputedStyle(e);
          const z = parseInt(s.zIndex, 10);
          return s.position !== 'static' && !isNaN(z) && z > topZ;
        })
        .map(e => e.id || ('.' + String(e.className).slice(0, 20)));
      return out;
    });

    check('la ventana de movimientos está abierta', r.ventana, ['moveOverlay']);
    check('y hay un aviso de Pro en pantalla', r.hayAviso, true);
    check('el ratón sobre el aviso encuentra el AVISO, no la ventana de debajo',
          r.elCentroEsElAviso, true);
    check('...el enlace a Acopio Pro recibe el clic', r.elEnlaceRecibeElClic, true);
    check('...y la ✕ también', r.laEquisRecibeElClic, true);
    check('el contenedor de avisos no está inerte', r.inerte, false);
    check('NADA que pinte por encima de la ventana queda congelado',
          r.congeladosPorEncima, []);

    // Y la otra mitad: la ventana de detrás SÍ tiene que estar congelada, que
    // es para lo que existe el escudo. Soltar de más sería romperlo al revés.
    const atras = await p.evaluate(() => {
      // El trozo de `body` que contiene la barra de arriba: la app de verdad.
      const barra = document.querySelector('.topbar');
      let caja = barra; while (caja && caja.parentElement !== document.body) caja = caja.parentElement;
      // Y una ventana que está detrás de la de delante.
      const otra = document.getElementById('settingsOverlay');
      const nav = document.getElementById('btn-projects');
      let golpe = null;
      if (nav) { const c = nav.getBoundingClientRect();
                 const e = document.elementFromPoint(Math.round(c.x + c.width/2),
                                                     Math.round(c.y + c.height/2));
                 golpe = (e === nav || (e && nav.contains(e))); }
      return { app: caja ? caja.hasAttribute('inert') : null,
               otraVentana: otra ? otra.hasAttribute('inert') : null,
               sobreLaNav: golpe };
    });
    check('y la app de detrás sigue congelada — el escudo sigue haciendo su trabajo',
          atras.app, true);
    check('...y una ventana que está detrás, también', atras.otraVentana, true);
    /* El contraste: lo de arriba suelta el aviso, esto comprueba que no suelta
     * de más. Un escudo que deja pulsar la barra de atrás está tan roto como
     * uno que congela el aviso, sólo que al revés y más difícil de ver. */
    check('...y el ratón sobre la barra de arriba ya no la alcanza',
          atras.sobreLaNav, false);
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. MU-54 · «Acopio Pro» ocupa una sola línea, también estrecho ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    /* 380 px de ancho: el teléfono de Jose, y el caso en que el nombre se parte.
     * A 1200 px no se parte nunca y la prueba daría verde sobre el fallo. */
    const p = await browser.newPage({ viewport: { width: 380, height: 740 } });
    await p.goto('file://' + pagina(true));
    await p.waitForTimeout(900);

    const r = await p.evaluate(async () => {
      const out = {};
      const lineas = el => el ? el.getClientRects().length : -1;

      _proPitch('avisarcorreo');            // la frase más larga de la tabla
      await new Promise(r => setTimeout(r, 300));
      const ov = document.getElementById('proOverlay');
      out.ventanaAbierta = !!(ov && ov.classList.contains('show'));

      const enVentana = [...document.querySelectorAll('#proOverlay .marca-pro')];
      out.marcasEnLaVentana = enVentana.length;
      out.lineasEnLaVentana = enVentana.map(lineas);
      out.textoDelTitulo = (document.getElementById('proTitulo') || {}).textContent;

      if (ov) ov.classList.remove('show');
      _proToast('avisarcorreo');
      await new Promise(r => setTimeout(r, 300));
      const enAviso = [...document.querySelectorAll('#proToastContainer .marca-pro')];
      out.marcasEnElAviso = enAviso.length;
      out.lineasEnElAviso = enAviso.map(lineas);

      /* EL BARRIDO DEL NOMBRE: cualquier trozo de texto pintado que diga el
       * nombre del producto tiene que estar en algo que no se parta. Así no hace
       * falta acordarse de envolverlo: si alguien lo escribe suelto, esto se
       * pone rojo. */
      const sueltos = [];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        if (!/Acopio[ \u00a0](Pro|Basic)/.test(n.nodeValue)) continue;
        const el = n.parentElement;
        if (!el || !el.offsetParent) continue;          // no se está pintando
        if (/\u00a0/.test(n.nodeValue)) continue;       // espacio que no se parte
        if (getComputedStyle(el).whiteSpace.indexOf('nowrap') !== -1) continue;
        sueltos.push((el.id || el.className || el.tagName) + ': ' +
                     n.nodeValue.trim().slice(0, 40));
      }
      out.sueltos = sueltos;
      return out;
    });

    check('la ventana de Pro está abierta', r.ventanaAbierta, true);
    check('el nombre aparece envuelto en la ventana', r.marcasEnLaVentana > 0, true);
    check('...y cada vez ocupa UNA línea, no dos',
          r.lineasEnLaVentana.every(n => n === 1), true);
    /* El texto no cambia al envolverlo, y eso es a propósito: nueve pruebas leen
     * esta frase y ninguna tiene que enterarse de cómo se pinta. */
    check('...y el título sigue diciendo lo mismo que antes',
          /is part of Acopio Pro$/.test(r.textoDelTitulo || ''), true);
    check('el nombre aparece envuelto en el aviso corto', r.marcasEnElAviso > 0, true);
    check('...y también ocupa una línea',
          r.lineasEnElAviso.every(n => n === 1), true);
    check('no queda ningún «Acopio Pro» pintado que se pueda partir', r.sueltos, []);
    await p.close();
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. En el archivo: la regla, no la lista ═══\n');
  // ══════════════════════════════════════════════════════════════════════════
  {
    check('existe `_flotaEncima_`, que saca la regla del z-index',
          /function _flotaEncima_/.test(html), true);
    const escudo = html.slice(html.indexOf('function _syncModalShield'),
                              html.indexOf('function _syncModalShield') + 3000);
    check('...y el escudo la usa', /_flotaEncima_\(el, topZ\)/.test(escudo), true);
    check('el nombre del producto se escribe UNA vez, en `MARCA_PRO`',
          /var MARCA_PRO = '<span class="marca-pro">Acopio Pro<\/span>'/.test(html), true);
    check('...y la ventana de Pro lo usa en vez de escribirlo suelto',
          /' is part of ' \+ MARCA_PRO/.test(html), true);
    check('la clase existe y no deja partir', /\.marca-pro\{white-space:nowrap/.test(html), true);
  }

  await browser.close();
  console.log('');
  console.log(fail ? '✗ ' + fail + ' FALLOS · ' + (ok + fail) + ' comprobaciones'
                   : '✓ todo bien · ' + ok + ' comprobaciones');
  process.exit(fail ? 1 : 0);
})();
