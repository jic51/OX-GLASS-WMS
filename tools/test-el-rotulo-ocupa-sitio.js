// MU-41 · EL RÓTULO DE «ACOPIO PRO» OCUPA SITIO, Y POR ESO NO TAPA NADA.
//
// Jose, 24/12, con dos capturas:
//
//   *"Hay algunas partes donde 2 cosas se ponen una sobre la otra; no debemos
//   dejar que eso pase. En esta parte en particular, 'acopio pro' debe ir
//   arriba de toda la franja para que se vea el botón, aunque todo siga
//   desactivado. (…) creo que poner acopio pro y el candado sobre el objeto o
//   cosa es una buena idea, aunque debamos poner más espacio entre cada cosa
//   para que se vea bien."*
//
// ── LO QUE SE MIDE, Y POR QUÉ ASÍ ───────────────────────────────────────────
//
// «No se solapa» se puede comprobar de dos formas, y una de ellas no sirve
// aquí: `elementFromPoint` sobre una zona apagada devuelve SIEMPRE el
// contenedor, porque `.pro-off *{pointer-events:none!important}` deja a los
// hijos fuera del reparto de clics. Mediría el apagado, no el solape.
//
// Así que se mide la propiedad de verdad, que además es la que el arreglo
// afirma: **poner la clase hace crecer la caja**. Un rótulo que ocupa sitio
// añade su altura y empuja a lo de dentro hacia abajo; uno `position:absolute`
// no añadía nada —de ahí que cayera encima—. La diferencia entre antes y
// después es, literalmente, cero contra la altura de una línea.
//
// Se mide sobre las TRES cajas distintas que la app apaga hoy, porque cada una
// coloca a sus hijos de una forma distinta y una sola regla tiene que valer
// para las tres:
//
//   · `.alert-banner`   — fila flex con `flex-wrap:wrap`  (la franja de avisos)
//   · `.field`          — columna flex                    (las tarjetas de Ajustes)
//   · `.notify-section` — caja normal                     (el aviso por correo)
//
// Y la franja lleva una comprobación propia, que es la de la captura 1: el
// botón del monitor tiene que BAJAR. En una fila, que el rótulo exista no basta
// —si no ocupa el ancho entero se queda a su lado, en la misma línea, y vuelve
// a competir por la esquina.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... \
//       node tools/test-el-rotulo-ocupa-sitio.js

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

/* La altura mínima que tiene que añadir el rótulo. Una línea de .7rem con su
 * relleno pasa de 20 px; se pide 12 para no atarse a la tipografía del
 * navegador, y sigue siendo infinitamente más que el 0 de antes. */
const MINIMO = 12;

function pagina(){
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
(function(){var ok=null;
var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(){return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h({
  userRole:'ADMIN',userEmail:'jose@demo.com',userName:'Jose',serverVersion:'t',
  company:{name:'Demo Glass LLC.'},movements:[],stock:{},materialLocks:[],
  monitoredMaterials:null,incoming:[],rackPhotos:{},systemActivity:[],
  config:{categories:[],projects:[],suppliers:[],locations:[],units:['UNIT']},
  rolePerms:{canSeeCosts:true,canEditMovements:true,canManageCatalog:true,canExportData:true},
  warehouseRoleLabel:'Warehouse',archiveCutoffMonths:12,oauthClientId:'',oauthRedirectUri:''
});},20);}};
var proxy=new Proxy(api,{get:function(t,k){if(k in t)return t[k];return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-rot-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

/* Monta una caja de la clase que se le pida, con dos hijos, y devuelve cuánto
 * baja el primero al apagar la zona. Antes del arreglo: 0, en las tres. */
const MEDIR = (clase) => `(() => {
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;left:0;top:0;width:640px';
  host.innerHTML = '<div class="' + ${JSON.stringify(clase)} + '" id="__zona">' +
    '<label id="__uno">Daily movement report</label>' +
    '<div id="__dos">An email at the end of the day with everything that moved.</div>' +
  '</div>';
  document.body.appendChild(host);
  const z = document.getElementById('__zona');
  /* Sin redondear aquí. Redondear cada borde por separado y restar después
   * mete un píxel de ruido que haría fallar «bajan todos por igual» sobre una
   * caja perfectamente alineada — y lo hizo, la primera vez que corrió. */
  const arriba = () => {
    const cz = z.getBoundingClientRect();
    return [...z.children].map(c => c.getBoundingClientRect().top - cz.top);
  };
  const sin = arriba();
  const altoSin = Math.round(z.getBoundingClientRect().height);
  z.classList.add('pro-off');
  const con = arriba();
  const altoCon = Math.round(z.getBoundingClientRect().height);
  host.remove();
  return { bajada: Math.round(con[0] - sin[0]),
           segundo: Math.round(con[1] - sin[1]),
           crece: altoCon - altoSin };
})()`;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const errores = [];
  const p = await browser.newPage({ viewport: { width: 1300, height: 900 } });
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + pagina());
  await p.waitForTimeout(900);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. La regla vale para las tres formas de caja ═══\n');

  for (const [nombre, clase] of [['columna flex (.field)', 'field'],
                                 ['caja normal (.notify-section)', 'notify-section'],
                                 ['fila flex (.alert-banner show)', 'alert-banner show']]) {
    const m = await p.evaluate(MEDIR(clase));
    check(nombre + ': la caja crece al apagarla', m.crece >= MINIMO, true);
    check(nombre + ': lo de dentro baja, no se queda debajo del rótulo',
      m.bajada >= MINIMO, true);
    /* Los dos hijos bajan lo mismo: si sólo bajara el primero, el rótulo se
     * habría colado como un hermano más en vez de ocupar su propia línea. */
    check(nombre + ': y bajan todos por igual', m.segundo === m.bajada, true);
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. La franja de avisos: el botón del monitor se ve ═══\n');

  /* La de la captura 1, con la franja de verdad del archivo y su botón de
   * verdad. En una fila, un rótulo que no ocupe el ancho entero se queda al
   * lado del botón y vuelve a disputarle la esquina. */
  const franja = await p.evaluate(() => {
    const b = document.getElementById('alertBanner');
    const t = document.getElementById('alertText');
    const g = document.getElementById('btnMonitorSettings');
    t.innerHTML = '<span>🚫 Zero Stock (99)</span> · <span>⚠ Below Minimum (4)</span>';
    g.style.display = '';
    b.classList.add('show');
    const antes = g.getBoundingClientRect();
    b.classList.add('pro-off');
    const despues = g.getBoundingClientRect();
    const cb = b.getBoundingClientRect();
    return {
      baja: Math.round(despues.top - antes.top),
      /* El botón, al bajar de línea, no puede quedarse fuera de la franja:
       * sería cambiar un solape por un recorte. */
      dentro: despues.bottom <= cb.bottom + 1,
      visible: despues.width > 0 && despues.height > 0
    };
  });
  check('el botón del monitor baja de línea', franja.baja >= MINIMO, true);
  check('…y sigue dentro de la franja', franja.dentro, true);
  check('…y se sigue viendo', franja.visible, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. El rótulo sigue diciendo lo que decía ═══\n');

  const rot = await p.evaluate(() => {
    const d = document.createElement('div');
    d.className = 'notify-section pro-off';
    d.innerHTML = '<p>x</p>';
    document.body.appendChild(d);
    const s = getComputedStyle(d, '::before');
    const r = { texto: s.content, raton: s.pointerEvents, muestra: s.display };
    d.remove();
    return r;
  });
  check('dice «Acopio Pro»', /Acopio Pro/.test(rot.texto), true);
  check('…con el candado', /🔒/.test(rot.texto), true);
  /* Un rótulo que recibiera el clic se comería el que abre la oferta, que es
   * para lo que la zona entera es pulsable. */
  check('no recibe el ratón', rot.raton, 'none');
  check('y no está escondido', rot.muestra !== 'none', true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. No queda ningún rótulo flotando ═══\n');

  /* La comprobación que impide que esto vuelva: un rótulo colocado con
   * `position:absolute` es exactamente el fallo, y no hay forma de que uno
   * «ocupe sitio» y esté absoluto a la vez. */
  const bloque = (html.match(/\.pro-off::(before|after)\{[^}]*\}/g) || []).join(' ');
  check('hay un rótulo', /\.pro-off::before\{/.test(html), true);
  check('y no está colocado encima de nada', /position:absolute/.test(bloque), false);
  check('ocupa el ancho de la caja', /width:100%/.test(bloque), true);
  /* En `.field`, que es `flex-direction:column`, un `flex-basis` se mediría en
   * ALTO. Por eso el ancho va en `width` y el `flex` sólo dice que no se
   * estire ni se encoja. */
  check('y no se estira ni se encoge', /flex:0 0 auto/.test(bloque), true);

  console.log('');
  check('la página no soltó errores', errores, []);

  await browser.close();
  console.log('\n' + (fail ? '✗ ' + fail + ' fallo(s) · ' + ok + ' ok'
                           : '✓ ' + ok + ' comprobaciones en verde') + '\n');
  process.exit(fail ? 1 : 0);
})();
