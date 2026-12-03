// LA VERSIÓN EN AJUSTES, Y LOS AVISOS DE PRO ARRIBA.
//
// Dos cosas de Jose del 2/12, en el mismo mensaje:
//
//   *"Recuerda que quedamos en poner el número de versión aquí en Settings
//   para no cerrar y volver a abrir, hazlo ya, pero asegúrate de que se
//   actualice así como en el menú del usuario, y también pon el número de
//   build."*
//
//   *"El toast de cosas que son de Acopio Pro debe ir arriba, donde estaba
//   antes, y durar 2 segundos… Deja todo el resto del comportamiento igual…
//   pero recuerda que TODOS los toasts de PRO en el básico deben verse arriba
//   y no esconderse abajo."*
//
//   *"Recuerda que los toast no desaparecían si se hacía hover en él, pero al
//   quitar el hover deben desaparecer en 1.5 segundos."*
//
// ── LO QUE DE VERDAD SE VIGILA AQUÍ ────────────────────────────────────────
//
// No es «¿sale la versión?». Es **que no haya dos sitios armando esa línea por
// su cuenta**. La del menú de la cuenta lleva versiones puesta; la de Ajustes
// es nueva. Copiar la concatenación habría sido dos cosas que tienen que
// coincidir sin que nada lo obligue — y la que se quedara atrás sería
// justamente la que alguien mira cuando algo va mal. Así que se comprueba que
// las dos salgan de `_lineaVersion`, y que digan lo mismo EN PANTALLA.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome|head -1) \
//       node tools/test-version-y-pro-arriba.js

const fs = require('fs'), path = require('path'), os = require('os');
const A    = require(path.join(__dirname, 'andamio.js'));
const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(ROOT, 'Index_v3_fixed.html'), 'utf8');
const CHROME = process.env.CHROME_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

const m = A.marcador('versión y avisos de Pro');
const check = m.check.bind(m);

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('1 · la línea de la versión se arma en UN solo sitio');

const sinCom = A.sinComentarios(HTML);
/* La costura exacta de ESTA línea — « · build » — y no «la versión aparece
 * cerca del sello», que también es verdad en el aviso de versiones que no
 * cuadran y en el console.warn de al lado. Esos dos nombran las dos cosas con
 * razón y no son la línea. Si alguien vuelve a coser la línea en otro sitio,
 * este contador lo dice. */
const cosida = (sinCom.match(/' · build '/g) || []).length;
check('sólo hay UN sitio que cosa la versión con el sello de compilación',
      cosida === 1, { veces: cosida });
check('...y es `_lineaVersion`',
      /APP_VERSION/.test(A.fnSrc(HTML, '_lineaVersion') || ''));

const ident = A.sinComentarios(A.fnSrc(HTML, '_setAccountIdentity') || '');
check('el pie del menú de la cuenta la pide, no la arma',
      /_lineaVersion\s*\(/.test(ident) && !/APP_BUILD/.test(ident), ident.slice(-160));
check('...y desde ahí se repinta también la de Ajustes, que es lo que la ' +
      'mantiene al día sin cerrar la ventana',
      /_pintarVersionAjustes\s*\(/.test(ident));

const abrir = A.sinComentarios(A.fnSrc(HTML, 'openSettingsModal') || '');
check('y al abrir Ajustes también se pinta, por si aún no llegó ninguna carga',
      /_pintarVersionAjustes\s*\(/.test(abrir));

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('2 · los avisos de Pro: arriba, 2 segundos, y el ratón los para');

check('duran 2 segundos', /var PRO_TOAST_MS\s*=\s*2000\b/.test(sinCom));
check('...y 1,5 al quitar el ratón de encima', /var PRO_TOAST_IRSE\s*=\s*1500\b/.test(sinCom));

const pro = A.sinComentarios(A.fnSrc(HTML, '_proToast') || '');
check('el aviso de Pro va a SU caja, no a la pila de abajo',
      /proToastContainer/.test(pro), pro.slice(0, 200));
/* Lo de parar con el ratón ya estaba y Jose pidió expresamente no tocarlo:
 * *"deja todo el resto del comportamiento igual"*. */
check('...y sigue parándose con el ratón encima', /mouseenter/.test(pro));
check('...y volviendo a contar al quitarlo', /mouseleave/.test(pro));

// ─────────────────────────────────────────────────────────────────────────────
(async () => {
  m.seccion('3 · en pantalla, en un navegador de verdad');

  let chromium;
  try { chromium = require('playwright').chromium; }
  catch (e) { console.error('playwright is not installed'); process.exit(2); }

  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
Object.assign(window.google,{script:{run:new Proxy({},{get:function(t,k){return function(){
 if(k==='withSuccessHandler'){t._ok=arguments[0];return window.google.script.run;}
 if(k==='withFailureHandler'){return window.google.script.run;}
 var ok=t._ok; setTimeout(function(){ok&&ok({config:{projects:[],categories:[],
   suppliers:[],locations:[],trucks:[],minStock:{}}});},5);};}})}});
<\/script>`;

  const file = path.join(os.tmpdir(), 'acopio-version-pro.html');
  fs.writeFileSync(file, HTML.replace('</head>', stub + '</head>'));

  const browser = await chromium.launch({ executablePath: CHROME });
  const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', c => { if (c.type() === 'error') errs.push('console: ' + c.text()); });
  await p.goto('file://' + file, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(600);

  await p.evaluate(() => {
    userRole = 'ADMIN';
    _companyName = 'MY WAREHOUSE';
    _setAccountIdentity('Jose', 'jose@ox.test', 'ADMIN', false);
    openSettingsModal();
  });
  await p.waitForTimeout(300);

  const v = await p.evaluate(() => ({
    ajustes: (document.getElementById('settingsVer') || {}).textContent || '',
    menu:    (document.getElementById('acctFoot')    || {}).textContent || '',
    version: APP_VERSION, build: APP_BUILD
  }));
  check('Ajustes enseña la versión', v.ajustes.indexOf('v' + v.version) !== -1, v);
  check('...y el sello de compilación, que es lo que distingue dos copias de la ' +
        'misma versión', v.ajustes.indexOf(v.build) !== -1, v);
  /* La de Ajustes no repite el nombre de la empresa: ya está en pantalla y la
     barra es estrecha. Lo demás tiene que ser idéntico. */
  check('...y dice exactamente lo mismo que el menú de la cuenta',
        v.menu.indexOf(v.ajustes) !== -1, v);

  /* QUE SE PONGA AL DÍA SIN CERRAR LA VENTANA, que es lo que Jose pidió
     literalmente: *"para no cerrar y volver a abrir"*. Se cambia el nombre de
     la empresa y llega una carga, con Ajustes abierto. */
  const alDia = await p.evaluate(() => {
    const antes = document.getElementById('settingsVer').textContent;
    _companyName = 'OTRA EMPRESA';
    _setAccountIdentity('Jose', 'jose@ox.test', 'ADMIN', false);
    return { antes: antes,
             ahora: document.getElementById('settingsVer').textContent,
             abierta: document.getElementById('settingsOverlay').classList.contains('show'),
             menu: document.getElementById('acctFoot').textContent };
  });
  check('con Ajustes ABIERTO, una carga nueva repinta su línea sin cerrarla',
        alDia.abierta && /OTRA EMPRESA/.test(alDia.menu), alDia);
  check('...y las dos siguen diciendo lo mismo',
        alDia.menu.indexOf(alDia.ahora) !== -1, alDia);

  /* ── EL AVISO DE PRO, ARRIBA ──────────────────────────────────────────── */
  const arriba = await p.evaluate(() => {
    closeModal('settingsOverlay');
    // Un aviso normal, para comparar: ése se queda donde estaba, abajo.
    showToast('un aviso cualquiera', 'ok', 8000);
    const clave = Object.keys(BASIC_PRO)[0];
    _proToast(clave);
    const caja  = document.getElementById('proToastContainer');
    const pro   = caja.querySelector('.toast');
    const otro  = document.querySelector('#toastContainer .toast');
    const rp = pro ? pro.getBoundingClientRect() : null;
    const ro = otro ? otro.getBoundingClientRect() : null;
    return { hayPro: !!pro, hayOtro: !!otro, vh: window.innerHeight,
             proTop: rp ? Math.round(rp.top) : null,
             otroTop: ro ? Math.round(ro.top) : null };
  });
  check('el aviso de Pro aparece', arriba.hayPro, arriba);
  check('...ARRIBA: en la mitad de arriba de la pantalla',
        arriba.proTop !== null && arriba.proTop < arriba.vh / 2, arriba);
  /* Y el resto del comportamiento igual, que es lo que Jose pidió: un aviso
     normal sigue abajo. Si los dos subieran, la pila de guardados se le
     pondría encima a la app. */
  check('...y un aviso normal sigue abajo, como estaba',
        arriba.hayOtro && arriba.otroTop > arriba.vh / 2, arriba);

  /* EL RATÓN LO PARA, Y AL QUITARLO SE VA EN 1,5 SEGUNDOS.
   *
   * Se mide ESPERANDO, no mirando la variable del reloj: `clearTimeout` no la
   * pone a cero, así que seguiría teniendo el número de antes y la prueba
   * habría pasado o fallado por una razón que no es la que importa. Lo que
   * Jose pidió es de tiempo — *"no desaparecían si se hacía hover… al quitar
   * el hover deben desaparecer en 1.5 segundos"*— así que se cronometra.
   *
   * Cuesta unos cuatro segundos de prueba. Los vale: son los dos números que
   * él dio, y un `2000` escrito en una constante no demuestra que esté
   * conectado a nada. */
  await p.evaluate(() => {
    document.getElementById('proToastContainer').querySelector('.toast')
      .dispatchEvent(new MouseEvent('mouseenter'));
  });
  await p.waitForTimeout(2600);   // más que PRO_TOAST_MS
  check('con el ratón encima NO se va, aunque pasen los 2 segundos',
        await p.evaluate(() => !!document.querySelector('#proToastContainer .toast')));

  await p.evaluate(() => {
    document.getElementById('proToastContainer').querySelector('.toast')
      .dispatchEvent(new MouseEvent('mouseleave'));
  });
  await p.waitForTimeout(900);
  check('...al quitarlo todavía está, antes de 1,5 s',
        await p.evaluate(() => !!document.querySelector('#proToastContainer .toast')));
  await p.waitForTimeout(1000);
  check('...y a los 1,5 s se ha ido',
        await p.evaluate(() => !document.querySelector('#proToastContainer .toast')));

  check('la página no lanzó ningún error', errs.length === 0, errs);

  await browser.close();
  m.fin();
})();
