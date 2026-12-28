// MU-11 · LA PUERTA VA AL PRINCIPIO DEL PASILLO, NO AL FINAL.
//
// Jose, 2/12, con dos capturas:
//
//   *"En Básico me permite elegir una imagen y luego subirla, aunque no se
//   guarda y manda ese error. Quedamos en que no debe dejar que el usuario haga
//   nada que es de Pro y debe avisarle al hacer clic en eso, en lugar de dejar
//   que termine para luego decirle que no se puede."*
//
// Pulsaba el `+` de la foto, elegía el archivo del disco, esperaba la subida, y
// ENTONCES salía el error. Todo su trabajo a la basura, y dos avisos para un
// solo hecho: «Error uploading photo: Rack photos is not part of Acopio Basic»
// y debajo un «The photo was not saved» que no dice por qué.
//
// ── POR QUÉ SE QUEDÓ FUERA, QUE ES LO QUE IMPORTA ───────────────────────────
//
// El mecanismo existía por tres sitios: `BASIC_PRO_ZONAS`, `BASIC_PRO_SISTEMA`
// y `BASIC_PRO_BOTONES`. A este botón nadie se lo puso — y no fue un descuido,
// **no se le podía poner**: las tres listas van por `id`, y este botón no tiene
// `id` porque se pinta uno por estante, de nuevo en cada repintada. El repaso
// del 21/10 recorrió `BASIC_PRO_BOTONES` y dio verde con este agujero abierto,
// porque el agujero no estaba en ninguna lista que recorrer.
//
// ── POR QUÉ ESTA PRUEBA NO LEE NINGUNA DE ESAS LISTAS ───────────────────────
//
// Porque sería el mismo fallo otra vez: dos cosas que tienen que coincidir sin
// que nada lo obligue. Las puertas se SACAN del servidor — toda función que
// empieza por `basicNiega_('…')`, que es la frontera de verdad y la que no se
// toca— y se exige que a ninguna se llegue habiendo trabajado. Si mañana
// alguien pone una puerta nueva en el servidor y se olvida de la pantalla, esto
// se pone rojo solo, sin que nadie actualice nada aquí.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... \
//       node tools/test-la-puerta-al-principio.js

const fs = require('fs'), os = require('os'), path = require('path');
const acorn = require('acorn');
const { chromium } = require('playwright');
/* El espacio del nombre es un `\u00a0` desde MU-54 (28/12): un `title=` es un
 * globo que pinta el sistema y no se puede estilar, así que el único modo de
 * que «Acopio Pro» no se parta ahí es que el espacio no se pueda partir. Por
 * eso estas dos comprobaciones aceptan los dos espacios: lo que miden es que
 * el globo diga que es de Pro, no con qué byte se separan las dos palabras. */

const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'Index_v3_fixed.html'), 'utf8');
const gs   = fs.readFileSync(path.join(RAIZ, 'Code_v3_fixed.gs'), 'utf8');

let ok = 0, fail = 0;
function check(label, got, want) {
  const bien = JSON.stringify(got) === JSON.stringify(want);
  if (bien) { ok++; console.log('  ok   ' + label); }
  else { fail++; console.log('  FALLA ' + label + '  → ' + JSON.stringify(got) +
                             '   (se esperaba ' + JSON.stringify(want) + ')'); }
}

// ───────────────────────────────────────────────────────────────────────────
// LAS PUERTAS, SACADAS DEL SERVIDOR
// ───────────────────────────────────────────────────────────────────────────
const PUERTAS = {};            // nombre de la función → lo que niega
acorn.parse(gs, { ecmaVersion: 2020 }).body.forEach(n => {
  if (n.type !== 'FunctionDeclaration' || !n.id) return;
  const primera = n.body.body[0];
  if (!primera) return;
  const m = gs.slice(primera.start, primera.end).match(/^basicNiega_\('([^']+)'\)/);
  if (m) PUERTAS[n.id.name] = m[1];
});

/* Las que el navegador puede llamar. Una puerta con `_` al final es interna:
 * no hay forma de llegar a ella desde la pantalla, así que no hay pasillo que
 * mirar. */
const DESDE_PANTALLA = Object.keys(PUERTAS)
  .filter(n => html.indexOf("'" + n + "'") !== -1);

console.log('\n═══ las puertas que niegan en el servidor ═══\n');
check('hay puertas que sacar — si esto fuera cero, la prueba no medía nada',
      Object.keys(PUERTAS).length > 0, true);
console.log('  ' + Object.keys(PUERTAS).length + ' puertas, ' +
            DESDE_PANTALLA.length + ' alcanzables desde la pantalla:');
DESDE_PANTALLA.forEach(n => console.log('    ' + n.padEnd(24) + ' → ' + PUERTAS[n]));

// ───────────────────────────────────────────────────────────────────────────
const STOCK = {
  'MIRRORS|||PANEL A': {
    matId: 'MIRRORS|||PANEL A', category: 'MIRRORS', name: 'PANEL A', unit: 'UNIT',
    warehouseQty: 12, siteQty: 0, reservedQty: 0, availableQty: 12,
    warehouseLocs: { C1A: 8, C2B: 4 }, project: '', supplier: ''
  }
};

/* UN ESTANTE CON FOTO Y OTRO SIN ELLA, a propósito: el botón de subir se pinta
 * en los dos, pero el de QUITAR sólo donde ya hay foto. Con un solo estante la
 * prueba habría medido la mitad del arreglo. */
const FOTOS = { C1A: { url: 'https://drive.google.com/file/d/xyz/view', name: 'c1a.jpg' } };

function datos(extra) {
  const d = {
    userRole: 'ADMIN', userEmail: 'jose@ox.com', userName: 'Jose', serverVersion: 't',
    company: { name: 'Demo' }, movements: [], stock: STOCK,
    materialLocks: [], monitoredMaterials: null,
    config: { categories: ['MIRRORS'], projects: [], suppliers: [],
              locations: [{ name: 'C1A', type: 'RACK' }, { name: 'C2B', type: 'RACK' }],
              units: ['UNIT'] },
    incoming: [], rackPhotos: FOTOS, systemActivity: [],
    rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
    warehouseRoleLabel: 'Warehouse', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
  };
  Object.keys(extra || {}).forEach(k => { d[k] = extra[k]; });
  return d;
}

function pagina(data) {
  /* El espía: cualquier llamada a una puerta queda anotada, y además se anota
   * si alguien abrió el explorador de archivos. Lo segundo es la mitad de la
   * queja de Jose —«me permite elegir una imagen»— y no se ve mirando sólo las
   * llamadas al servidor: elegir el archivo pasa ANTES de llamar a nadie. */
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__DATA=${JSON.stringify(data)};
window.__PUERTAS=${JSON.stringify(Object.keys(PUERTAS))};
window.__violaciones=[];
window.__explorador=0;
(function(){
  var orig = HTMLInputElement.prototype.click;
  HTMLInputElement.prototype.click = function(){
    if (this.type === 'file') { window.__explorador++; return; }
    return orig.apply(this, arguments);
  };
})();
(function(){var ok=null,fail=null;
var api={withSuccessHandler:function(f){ok=f;return proxy;},
withFailureHandler:function(f){fail=f;return proxy;},
getInitialData:function(){var h=ok;setTimeout(function(){h&&h(window.__DATA);},20);},
processMovement:function(a,d){
  if (window.__PUERTAS.indexOf(a) !== -1) window.__violaciones.push(a);
  var h=ok;setTimeout(function(){h&&h({});},15);
}};
var proxy=new Proxy(api,{get:function(t,k){
  if (window.__PUERTAS.indexOf(k) !== -1) window.__violaciones.push(k);
  if(k in t)return t[k];
  return function(){var h=ok;setTimeout(function(){h&&h({});},10);};}});
window.google.script={run:proxy};})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-puerta-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

async function abrirDetalle(p) {
  return p.evaluate(async () => {
    /* Sin cambiar de pestaña: `showTab` quiere el id del botón que la abre,
     * y lo que hace falta aquí es la tabla pintada, no la pestaña a la vista.
     * El clic en JS llega igual. */
    renderStock();
    await new Promise(r => setTimeout(r, 150));
    const fila = document.querySelector('[data-action="toggle-stock-detail"]');
    if (fila) fila.click();
    await new Promise(r => setTimeout(r, 250));
    return document.querySelectorAll('.rack-photo-card').length;
  });
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const errores = [];

  // ════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. En Básico el botón se ve, y se ve cerrado ═══\n');

  const p = await browser.newPage({ viewport: { width: 1400, height: 950 } });
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + pagina(datos({ basic: true })));
  await p.waitForTimeout(1000);

  const tarjetas = await abrirDetalle(p);
  check('se pintan las tarjetas de los dos estantes', tarjetas, 2);

  const botones = await p.evaluate(() =>
    [...document.querySelectorAll('.rack-photo-card .rpc-btn')].map(b => ({
      accion: b.getAttribute('data-action'),
      pro:    b.getAttribute('data-pro'),
      lock:   b.classList.contains('pro-lock'),
      title:  b.getAttribute('title')
    })));

  /* Jose, 19/10: *"qué tal si cuando alguien intenta subir una imagen en básico
   * la app le dice que esa función solo está disponible en Pro"* — o sea que el
   * botón SE QUEDA. Esconderlo dejaría la versión gratis sin superficie de
   * venta, y el momento de pulsarlo es el de máxima intención que vamos a
   * tener nunca. */
  check('el botón de subir sigue a la vista, que es la oferta',
        botones.filter(b => b.accion === 'rack-photo-upload').length, 2);
  check('...y el de quitar, sólo donde hay foto',
        botones.filter(b => b.accion === 'rack-photo-remove').length, 1);

  check('todos llevan el candado puesto antes de que nadie pulse',
        botones.every(b => b.lock && b.pro === 'fotos'), true, botones);
  /* Que el aviso llegue al pulsar no basta: quien mira la pantalla tiene que
   * poder saber que eso es de Pro SIN pulsar. */
  check('y la ayuda lo dice sin pulsar nada',
        botones.every(b => /Acopio[ \u00a0]Pro/.test(b.title || '')), true,
        botones.map(b => b.title));

  // ════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. El clic avisa, y no deja empezar ═══\n');

  const alSubir = await p.evaluate(async () => {
    try { localStorage.clear(); } catch (e) {}
    window.__violaciones = []; window.__explorador = 0;
    document.querySelector('.rack-photo-card .rpc-btn[data-action="rack-photo-upload"]').click();
    await new Promise(r => setTimeout(r, 400));
    const ov = document.getElementById('proOverlay');
    return {
      pro: !!(ov && ov.classList.contains('show')),
      titulo: (document.getElementById('proTitulo') || {}).textContent || '',
      explorador: window.__explorador,
      llamadas: window.__violaciones.slice()
    };
  });

  check('sale la oferta de Pro', alSubir.pro, true);
  check('...y habla de fotos, no de otra cosa',
        /Photos and documents/.test(alSubir.titulo), true, alSubir.titulo);
  /* LA MITAD QUE NO SE VE EN LAS LLAMADAS. «Me permite elegir una imagen»: el
   * explorador de archivos se abre antes de llamar a nadie, así que una prueba
   * que sólo mirase el servidor habría dado verde con el explorador abierto. */
  check('el explorador de archivos NO se abre', alSubir.explorador, 0);
  check('y no se le pide nada al servidor', alSubir.llamadas, []);

  const alQuitar = await p.evaluate(async () => {
    window.__violaciones = []; window.__explorador = 0;
    document.querySelector('.rack-photo-card .rpc-btn[data-action="rack-photo-remove"]').click();
    await new Promise(r => setTimeout(r, 400));
    return { llamadas: window.__violaciones.slice(),
             confirmando: !!document.querySelector('.confirm-overlay.show, #confirmOverlay.show') };
  });
  check('quitar la foto tampoco llega al servidor', alQuitar.llamadas, []);

  // ════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. EL BARRIDO — ni una puerta, por ningún botón pintado ═══\n');
  //
  // Esto es lo que de verdad cierra MU-11, y por eso no lleva lista. Se pulsa
  // TODO lo que la pantalla tenga pintado con `data-action` y se exige que
  // ninguna puerta del servidor reciba nada. Un botón nuevo que se olvide de
  // `BASIC_PRO_ACCIONES` cae aquí el día que se escriba.

  const barrido = await p.evaluate(async () => {
    window.__violaciones = []; window.__explorador = 0;
    /* Se pinta la app ENTERA primero. Con sólo la tabla de existencias pintada
     * el barrido encontraba cuatro acciones, y un barrido de cuatro no es un
     * barrido: habría dado verde por no haber mirado, que es la forma más
     * cómoda de pasar una prueba. */
    try { renderAll(); } catch (e) {}
    await new Promise(r => setTimeout(r, 300));
    try { renderWarehouseMap(); } catch (e) {}
    try { openSettingsModal(); } catch (e) {}
    await new Promise(r => setTimeout(r, 300));
    const vistos = {};
    const todos = [...document.querySelectorAll('[data-action]')];
    for (const el of todos) {
      const a = el.getAttribute('data-action');
      if (vistos[a]) continue;           // una por clase de acción basta
      vistos[a] = 1;
      try { el.click(); } catch (e) {}
      await new Promise(r => setTimeout(r, 60));
      /* Se cierra lo que haya abierto, para que el siguiente clic llegue a su
       * botón y no al velo de una ventana. */
      document.querySelectorAll('.overlay.show, [id$="Overlay"].show')
        .forEach(o => o.classList.remove('show'));
    }
    return { acciones: Object.keys(vistos).length,
             llamadas: window.__violaciones.slice(),
             explorador: window.__explorador };
  });

  console.log('  (se pulsaron ' + barrido.acciones + ' clases de acción)');
  check('ninguna puerta del servidor recibió nada', barrido.llamadas, []);
  check('y el explorador de archivos no se abrió por ningún camino',
        barrido.explorador, 0);

  /* HASTA DÓNDE LLEGA ESTE BARRIDO, dicho claro: hasta donde llega el juego de
   * datos. Con un almacén de un material y dos estantes, la pantalla pinta
   * cuatro clases de acción; las demás necesitan movimientos, llegadas,
   * reservas y un mapa con contenido. O sea que esto NO es «se pulsó la app
   * entera», y escribirlo así habría sido un verde cómodo.
   *
   * Lo que sí cubre toda la app va justo debajo, y no necesita que nada se
   * pinte. */
  check('...y el barrido pulsó de verdad algo, no cero', barrido.acciones > 0, true);

  // ════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3 bis. LO MISMO SIN NAVEGADOR — y aquí sí está la app entera ═══\n');
  //
  // Un navegador sólo puede pulsar lo que está pintado, y pintar la app entera
  // pide un almacén entero de mentira. Así que la cobertura de verdad se mide
  // en el archivo: se recorren TODOS los `data-action` que existen, se mira a
  // qué función manda cada uno en el reparto, y se comprueba si por ese camino
  // se llega a una puerta del servidor. Las que llegan tienen que estar en
  // `BASIC_PRO_ACCIONES`.
  //
  // Esto es lo que se pone rojo solo el día que alguien escriba un botón nuevo
  // hacia una función de Pro: no hace falta que nadie se acuerde de pintarlo en
  // una prueba, ni de añadirlo a una lista.
  {
    const cuerpoDisp = html.slice(html.indexOf('function dispatch(el){'),
                                  html.indexOf('_installEventDelegation'), 60000);
    const dispatch = html.slice(html.indexOf('function dispatch(el){'),
                                html.indexOf('function dispatch(el){') + 12000);

    /* Las funciones del HTML, por nombre, para poder seguir una llamada. */
    const fuentes = {};
    const reFn = /function\s+([A-Za-z_$][\w$]*)\s*\(/g;
    const marcas = [];
    let m;
    while ((m = reFn.exec(html))) marcas.push({ n: m[1], i: m.index });
    marcas.forEach((x, k) => {
      fuentes[x.n] = html.slice(x.i, k + 1 < marcas.length ? marcas[k + 1].i : x.i + 6000);
    });

    /* ¿Desde esta función se llega a una puerta? Se sigue hasta dos saltos: un
     * botón llama a un manejador, y el manejador a veces delega en otro. Más
     * saltos no hacen falta hoy y uno solo se quedaba corto —el `+` de la foto
     * es botón → `_triggerRackPhotoUpload` → `_handleRackPhotoFileChange`. */
    function llegaAPuerta(nombre, salto) {
      const src = fuentes[nombre];
      if (!src || salto > 3) return null;
      for (const d of DESDE_PANTALLA) if (src.indexOf("'" + d + "'") !== -1) return d;
      for (const otra of Object.keys(fuentes)) {
        if (otra === nombre) continue;
        if (!new RegExp('\\b' + otra.replace(/\$/g, '\\$') + '\\s*\\(').test(src)) continue;
        const r = llegaAPuerta(otra, salto + 1);
        if (r) return r;
      }
      return null;
    }

    /* El `+` de la foto entra por `rackPhotoFileInput`, que no es una llamada
     * sino un oyente puesto aparte, así que la cadena se corta sola ahí. Se
     * cose a mano, que es más honesto que un recorrido que finja encontrarlo. */
    fuentes['_triggerRackPhotoUpload'] =
      (fuentes['_triggerRackPhotoUpload'] || '') + '\n_handleRackPhotoFileChange();';

    const acciones = [...new Set(
      (html.match(/data-action="([a-z0-9-]+)"/g) || [])
        .map(a => a.replace(/^data-action="/, '').replace(/"$/, '')))];

    const puertaDe = {};
    acciones.forEach(a => {
      /* La rama del reparto: desde `a === 'loQueSea'` hasta el siguiente
       * `else if`, que es lo que esa acción hace y nada más. */
      const i = dispatch.indexOf("a === '" + a + "'");
      if (i === -1) return;                       // no la reparte este sitio
      /* DÓNDE ACABA LA RAMA, que es donde me equivoqué primero. Cortar en el
       * siguiente `} else if` vale para todas menos para la ÚLTIMA: ahí no hay
       * siguiente, y cortar «unos cuantos caracteres» se comía el final de la
       * cadena y seguía leyendo el código de después. La última acción salía
       * entonces como si llevara a una puerta de Pro —era el candado de las
       * reservas— y el fallo era mío, no del candado. También se corta, pues,
       * en el cierre de la cadena. */
      const resto = dispatch.slice(i);
      const corta = [resto.indexOf('} else if', 4), resto.indexOf('\n    }')]
        .filter(x => x !== -1);
      const rama = corta.length ? resto.slice(0, Math.min.apply(null, corta))
                                : resto.slice(0, 400);
      const llamadas = [...new Set((rama.match(/([A-Za-z_$][\w$]*)\s*\(/g) || [])
        .map(x => x.replace(/\s*\($/, '')))];
      for (const f of llamadas) {
        const d = llegaAPuerta(f, 0);
        if (d) { puertaDe[a] = d; break; }
      }
    });

    const necesitan = Object.keys(puertaDe).sort();
    console.log('  acciones que llevan a una puerta de Pro: ' +
                (necesitan.length ? necesitan.join(', ') : 'ninguna'));

    const lista = html.slice(html.indexOf('var BASIC_PRO_ACCIONES = {'),
                             html.indexOf('var BASIC_PRO_ACCIONES = {') + 600);
    const faltan = necesitan.filter(a => lista.indexOf("'" + a + "'") === -1);
    check('toda acción que lleva a una puerta de Pro está en BASIC_PRO_ACCIONES',
          faltan, []);
    /* Y al revés: una entrada de más apagaría en Básico algo que sí funciona.
     * Menos grave que el agujero, pero igual de silencioso. */
    const enLista = [...new Set((lista.match(/'([a-z0-9-]+)':/g) || [])
      .map(x => x.replace(/^'/, '').replace(/':$/, '')))];
    const sobran = enLista.filter(a => !puertaDe[a]);
    check('...y no hay ninguna de más, que apagaría algo que sí funciona', sobran, []);
    check('y la cuenta no es cero — si lo fuera, el recorrido no encontró nada',
          necesitan.length > 0, true);
  }

  // ════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. Y en Pro sigue funcionando — el arreglo no apaga la app ═══\n');
  //
  // Un candado que se quedara puesto en Pro sería peor que el fallo: apagaría
  // una función de pago en la edición que se paga.

  const p2 = await browser.newPage({ viewport: { width: 1400, height: 950 } });
  p2.on('pageerror', e => errores.push(e.message));
  await p2.goto('file://' + pagina(datos({ basic: false })));
  await p2.waitForTimeout(1000);
  await abrirDetalle(p2);

  const enPro = await p2.evaluate(async () => {
    window.__violaciones = []; window.__explorador = 0;
    const b = document.querySelector('.rack-photo-card .rpc-btn[data-action="rack-photo-upload"]');
    const antes = { lock: b.classList.contains('pro-lock'), title: b.getAttribute('title') };
    b.click();
    await new Promise(r => setTimeout(r, 300));
    return { antes: antes, explorador: window.__explorador,
             pro: !!(document.getElementById('proOverlay') || {}).classList
                    && document.getElementById('proOverlay').classList.contains('show') };
  });

  check('en Pro el botón no lleva candado', enPro.antes.lock, false);
  check('...ni dice que sea de Pro', /Acopio[ \u00a0]Pro/.test(enPro.antes.title || ''), false,
        enPro.antes.title);
  check('...y el clic SÍ abre el explorador de archivos', enPro.explorador, 1);
  check('...sin enseñar ninguna oferta', enPro.pro, false);

  // ════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 5. La cuarta puerta existe y la lee el reparto ═══\n');
  //
  // Lo de arriba se mide en un navegador; esto se mide en el archivo, porque
  // una cosa es que hoy funcione y otra que siga estando donde tiene que estar.

  check('hay una lista de acciones de Pro', /var BASIC_PRO_ACCIONES = \{/.test(html), true);
  const disp = html.slice(html.indexOf('function dispatch(el){'),
                          html.indexOf('function dispatch(el){') + 2000);
  check('...y el reparto la mira antes de repartir nada',
        /if \(APP_BASIC && BASIC_PRO_ACCIONES\[a\]\)/.test(disp), true);
  /* Que mire ANTES. Si el corte estuviera después del primer `if`, esa acción
   * se quedaría fuera y volveríamos a tener un agujero que ninguna lista ve. */
  check('...y lo hace en la primera decisión, no en la tercera',
        disp.indexOf('BASIC_PRO_ACCIONES[a]') < disp.indexOf("a === 'loc-sin-catalogo'"),
        true);

  /* EL AGRAVANTE DE LA MISMA CAPTURA. Jose señaló que debajo del error rojo
   * salía además un «The photo was not saved» en gris: dos cosas en la pantalla
   * para un solo hecho, y la de abajo sin decir por qué. En Básico ya no se
   * llega hasta ahí, pero en Pro una subida puede fallar de verdad —Drive, la
   * red— y entonces se veían las dos. Se mide en el archivo porque provocar un
   * fallo de subida pide elegir un archivo, y eso un clic de prueba no lo hace. */
  {
    const i = html.indexOf("processMovement('uploadRackPhoto'");
    const trozo = html.slice(Math.max(0, i - 1200), i);
    const fallo = trozo.slice(trozo.lastIndexOf('.withFailureHandler'));
    check('al fallar una subida sale UN aviso, no dos',
          (fallo.match(/showToast\(/g) || []).length, 0);
    check('...y ese aviso lleva la razón dentro, que es lo que faltaba',
          /_progEnd\('The photo was not saved: ' \+ _stripTags\(err\)/.test(fallo), true);
  }

  check('la pantalla no tiró ningún error', errores, []);

  await browser.close();
  console.log('');
  console.log(fail ? '✗ ' + fail + ' FALLOS · ' + (ok + fail) + ' comprobaciones'
                   : '✓ todo bien · ' + ok + ' comprobaciones');
  process.exit(fail ? 1 : 0);
})();
