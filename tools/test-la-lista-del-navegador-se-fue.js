// «ESA HAY QUE ELIMINARLA TOTALMENTE DE TODA LA APP YA QUE NO SIRVE.»
//
// Jose, 14/12, vídeo 1: *"la app o el navegador me ofrecen una opción al nombre
// que escribo en la ventana de salida, pero (creo que es la sugerencia del
// navegador) no hace nada, solo aparece y al darle clic no hace nada, esa hay
// que eliminarla totalmente de toda la app ya que no sirve."*
//
// Acertó de quién era. Un campo con el atributo `list` hace que el NAVEGADOR
// dibuje su propio desplegable: burbuja oscura con puntero, un ▼ en el campo. Y
// cuando ya escribiste el nombre casi entero, la lista se queda con un solo
// elemento: el texto que ya está en el campo. Pulsarlo escribe lo mismo que
// había. *"No hace nada"* es literal.
//
// ── POR QUÉ ESTA PRUEBA ABRE UN NAVEGADOR DE VERDAD ─────────────────────────
//
// Porque el arreglo del 22/10 ya pasó en verde una vez sobre este mismo fallo.
// Aquél quitaba el `list` mientras nuestra caja estaba puesta y se lo devolvía
// al esconderla, sólo en `#mName`; medirlo leyendo el archivo decía que sí, y
// Jose volvió a filmar la burbuja dos meses después. Lo que hay que comprobar es
// que al terminar de cargar la página NO QUEDE UN SOLO CAMPO con ese atributo
// —ni los que escribe el propio JavaScript al abrir una ventana— y eso sólo lo
// sabe el navegador después de montarlo todo.
//
// ── LAS REGLAS QUE SE MIDEN ─────────────────────────────────────────────────
//
//   1. Ningún campo de la app conserva `list`, nunca, ni al abrir ventanas.
//   2. Cada campo sigue sabiendo a qué lista pertenece, y nuestra caja la
//      ofrece: quitar la ayuda sin poner otra sería quitar algo que sirve.
//   3. Elegir de nuestra caja escribe el nombre y avisa igual que teclear.
//   4. Nunca se ofrece exactamente lo que ya está escrito, que es lo que Jose
//      describió como «no hace nada».
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=... node tools/test-la-lista-del-navegador-se-fue.js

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

const STOCK = {
  'WINDOW|||VINYL WINDOW 36X48': {
    category: 'WINDOW', name: 'VINYL WINDOW 36X48', unit: 'UNIT',
    warehouseQty: 5, siteQty: 0, reservedQty: 0, availableQty: 5,
    warehouseLocs: { A1A: 5 }, project: '', supplier: ''
  }
};

const DATA = {
  userRole: 'ADMIN', userEmail: 'jose@ox.com', userName: 'Jose', serverVersion: 'test',
  company: { name: 'OX Glass LLC.' }, stock: STOCK, materialLocks: [],
  /* UNA SALIDA A UNA OBRA Y UNA SALIDA VIEJA ESCRITA `DISPATCHED`. Las dos
   * mandaban su destino a la lista de estantes hasta la v17.20 — ver la
   * sección 8. */
  movements: [
    { moveType: 'EXIT',       destLoc: 'PAT-SEI901-AA', sourceLoc: 'A1A', category: 'WINDOW', name: 'X', qty: 1 },
    { moveType: 'DISPATCHED', destLoc: 'PAT-PVS21-AA',  sourceLoc: 'A1A', category: 'WINDOW', name: 'X', qty: 1 },
    { moveType: 'TRANSFER',   destLoc: 'C3B',           sourceLoc: 'A1A', category: 'WINDOW', name: 'X', qty: 1 }
  ],
  monitoredMaterials: null,
  config: { categories: ['WINDOW', 'DOOR'],
            projects: ['GOLDEN ACRE APARTMENTS A', 'GOLDEN ACRE APARTMENTS H', 'SUNRIDGE'],
            suppliers: ['VITRO', 'GUARDIAN'],
            locations: [{ name: 'A1A', type: 'RACK' }, { name: 'B2B', type: 'RACK' },
                        { name: 'C3B', type: 'RACK' }],
            units: ['UNIT'] },
  incoming: [], rackPhotos: {}, systemActivity: [],
  rolePerms: { canSeeCosts: true, canEditMovements: true, canManageCatalog: true, canExportData: true },
  warehouseRoleLabel: 'Warehouse', archiveCutoffMonths: 12, oauthClientId: '', oauthRedirectUri: ''
};

function pagina(){
  const stub = `<script>
window.google=window.google||{};window.google.charts={load:function(){},setOnLoadCallback:function(){}};
window.__DATA=${JSON.stringify(DATA)};
(function(){
  var ok=null;
  var api={
    withSuccessHandler:function(f){ ok=f; return proxy; },
    withFailureHandler:function(){ return proxy; },
    getInitialData:function(){ var h=ok; setTimeout(function(){h&&h(window.__DATA);},20); },
    processMovement:function(accion){
      var h=ok, vacio = (accion==='getPmDirectory') ? [] : {};
      setTimeout(function(){ h && h(vacio); },10);
    }
  };
  var proxy=new Proxy(api,{get:function(t,k){
    if(k in t) return t[k];
    return function(){ var h=ok; setTimeout(function(){h&&h({});},10); };
  }});
  window.google.script={run:proxy};
})();
<\/script>`;
  const f = path.join(os.tmpdir(), 'ac-sug-' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(f, html.replace('</head>', stub + '</head>'));
  return f;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const p = await browser.newPage({ viewport: { width: 1500, height: 900 } });
  const errores = [];
  p.on('pageerror', e => errores.push(e.message));
  await p.goto('file://' + pagina());
  await p.waitForTimeout(1100);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 1. Al cargar, ni un campo con `list` ═══\n');

  const alCargar = await p.evaluate(() => ({
    conList: [...document.querySelectorAll('input[list]')].map(i => i.id || i.className),
    conSug:  document.querySelectorAll('input[data-sug]').length
  }));
  check('ningún campo conserva el atributo `list`', alCargar.conList, []);
  /* Y LO OTRO, que es la mitad que importa: quitarlo sin poner nada habría sido
   * quitar una ayuda. Los campos siguen sabiendo a qué lista pertenecen. */
  check('...y hay campos apuntando a su lista por `data-sug`', alCargar.conSug > 10, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 2. Tampoco en los campos que escribe el JavaScript ═══\n');

  /* Once de los treinta y cuatro los escribe el propio JavaScript al abrir una
   * ventana o añadir una fila. Una pasada al arrancar los dejaría intactos — por
   * eso hay un observador, y esto es lo que lo comprueba. */
  const trasAbrir = await p.evaluate(async () => {
    openMoveModal('ENTRY');
    await new Promise(r => setTimeout(r, 120));
    if (typeof addLocRow === 'function') addLocRow();
    await new Promise(r => setTimeout(r, 120));
    openMoveModal('TRANSFER');
    await new Promise(r => setTimeout(r, 200));
    return [...document.querySelectorAll('input[list]')].map(i => i.id || i.className);
  });
  check('abrir ENTRY, añadir una fila de estante y abrir TRANSFER no devuelve ' +
        'ni un `list`', trasAbrir, []);

  /* LA PUERTA DE ATRÁS. Cuatro sitios cambiaban la lista de un campo con
   * `setAttribute('list')`, y el observador existe para que volver a escribirlo
   * no reabra el agujero. Se escribe a mano aquí, que es lo que haría ese
   * código, y tiene que deshacerse solo. */
  const porLaPuerta = await p.evaluate(async () => {
    const inp = document.getElementById('mDest');
    inp.setAttribute('list', 'rackList');
    await new Promise(r => setTimeout(r, 80));
    return { atributo: inp.getAttribute('list'), apunta: inp.dataset.sug || null };
  });
  check('si alguien vuelve a poner `list` a mano, se deshace solo',
    porLaPuerta.atributo, null);
  check('...y el campo queda apuntando a esa misma lista', porLaPuerta.apunta, 'rackList');

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 3. Nuestra caja ofrece lo que ofrecía la del navegador ═══\n');

  const sug = await p.evaluate(async () => {
    /* LA FILA DE UNA SALIDA, que es la pantalla de las capturas de Jose, y NO
     * `#mDest`: en TRANSFER ese campo está escondido —el destino se escribe en
     * la fila— y un campo escondido no tiene rectángulo contra el que colocar
     * nada. Que esta prueba lo usara fue cómo se descubrió, así que ahora usa
     * uno que de verdad se ve. */
    openMoveModal('EXIT');
    await new Promise(r => setTimeout(r, 300));
    const inp = document.querySelector('.el-rack');
    inp.focus();
    inp.value = 'B';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 120));
    const caja = document.getElementById('sugBox');
    return {
      visible: !!caja && caja.style.display !== 'none',
      filas: caja ? [...caja.querySelectorAll('[data-action="sug-pick"]')]
                      .map(e => e.innerText.trim()) : []
    };
  });
  check('escribiendo en el estante de destino sale nuestra caja', sug.visible, true);
  /* LOS DOS que contienen una B, y el que EMPIEZA por B primero. Buscar por
   * trozo es lo que hace falta aquí —se busca `5050` dentro de
   * `SUNRIDGE.5050.CO2`— y entre los dos, el que empieza igual es casi siempre
   * el que se quería. */
  check('...con los estantes de verdad, leídos de la lista que la app ya llena, ' +
        'y el que empieza por lo escrito primero',
    sug.filas, ['B2B', 'C3B']);

  const elegido = await p.evaluate(async () => {
    const caja = document.getElementById('sugBox');
    const it = caja.querySelector('[data-action="sug-pick"]');
    let avisos = 0;
    const inp = document.querySelector('.el-rack');
    inp.addEventListener('input', () => { avisos++; });
    it.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await new Promise(r => setTimeout(r, 80));
    return { valor: inp.value, avisos: avisos,
             cerrada: caja.style.display === 'none' };
  });
  check('elegir una escribe el estante en el campo', elegido.valor, 'B2B');
  /* AVISA IGUAL QUE TECLEAR. Todo lo que cuelga de estos campos —comprobar
   * existencias, rellenar la fila de salida, marcar duplicados— está colgado del
   * aviso `input`. Elegir de una lista ES escribir. */
  check('...y avisa igual que teclear, que es de lo que cuelga todo lo demás',
    elegido.avisos >= 1, true);
  check('...y la caja se cierra', elegido.cerrada, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 4. Lo que Jose describió: ofrecer lo que ya está escrito ═══\n');

  /* *"solo aparece y al darle clic no hace nada"*. Cuando queda una sola
   * coincidencia y es exactamente el texto del campo, ofrecerla es ofrecer lo
   * que ya hay: pulsarla escribe lo mismo. Esa caja no se abre. */
  const exacto = await p.evaluate(async () => {
    const inp = document.querySelector('.el-rack');
    inp.focus();
    inp.value = 'B2B';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 120));
    const caja = document.getElementById('sugBox');
    return !!caja && caja.style.display !== 'none';
  });
  check('con el nombre escrito entero no se ofrece ese mismo nombre', exacto, false);

  /* Y SIN COINCIDENCIAS TAMPOCO SE DICE NADA. Estos campos son texto libre —un
   * estante nuevo se escribe sin pedir permiso— así que un cartel de «no
   * encontré nada» en cada letra sería un estorbo permanente. */
  const nada = await p.evaluate(async () => {
    const inp = document.querySelector('.el-rack');
    inp.focus();
    inp.value = 'ZZZZ';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 120));
    const caja = document.getElementById('sugBox');
    return !!caja && caja.style.display !== 'none';
  });
  check('un estante que no existe todavía no abre ningún cartel', nada, false);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 5. Lo que empieza por lo escrito, primero ═══\n');

  /* Buscar por trozo encuentra `GOLDEN ACRE APARTMENTS H` escribiendo `apart`,
   * que es como se buscan estos nombres. Pero si además hay uno que EMPIEZA
   * igual, ése es casi siempre el que se quería. */
  const orden = await p.evaluate(async () => {
    openMoveModal('RETURN');
    await new Promise(r => setTimeout(r, 200));
    const inp = document.getElementById('mProject') || document.getElementById('mSrc');
    if (!inp || !inp.dataset.sug) return null;
    inp.focus();
    inp.value = 'SUN';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 120));
    const caja = document.getElementById('sugBox');
    return caja && caja.style.display !== 'none'
      ? [...caja.querySelectorAll('[data-action="sug-pick"]')].map(e => e.innerText.trim())
      : [];
  });
  if (orden === null) {
    console.log('  --   (el campo de obra no está en esta pantalla; se mide en la sección 3)');
  } else {
    check('la obra que empieza por lo escrito sale la primera', orden[0], 'SUNRIDGE');
  }

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 6. Y el aviso de locación desconocida sigue funcionando ═══\n');

  /* LA REGRESIÓN QUE CASI SE ESCAPA. `_esCampoDeUbicacion` decidía si un campo
   * es de estantes LEYENDO SU ATRIBUTO `list`. Quitarlo lo habría dejado sin
   * reconocer ni uno —adiós al aviso de «esa locación no existe en tu almacén» y
   * al botón de crearla— sin que nada chillara: dos sitios que tenían que
   * coincidir y el segundo no se enteraba. Por eso se pregunta por el efecto. */
  const ubic = await p.evaluate(() => {
    const inp = document.querySelector('.el-rack');
    return typeof _esCampoDeUbicacion === 'function' ? _esCampoDeUbicacion(inp) : null;
  });
  check('el campo de estante sigue reconociéndose como campo de ubicación', ubic, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 7b. La caja se puede TOCAR, que es lo que no se podía ═══\n');

  /* Jose, 22/12, con un vídeo: *"aparece una lista de sugerencias pero no se
   * puede hacer scroll ni seleccionar de la lista, entonces no sirve"*.
   *
   * La causa: la caja cuelga del `body` —tiene que colgar, para que la ventana
   * no la recorte— y el escudo de ventanas congela TODO hijo del `body` que no
   * sea la ventana de delante. La caja se llevaba el `inert` como si fuera una
   * ventana de atrás: se veía y no se podía tocar.
   *
   * SE MIDE CON `elementFromPoint` sobre una fila, que es la única pregunta que
   * importa: *¿quién recibe el clic que cae ahí?* Mirar si la caja «está
   * visible» daba verde sobre el fallo entero. */
  const tocable = await p.evaluate(async () => {
    /* LA FILA DE UNA SALIDA, que es la pantalla de las capturas de Jose, y NO
     * `#mDest`: en TRANSFER ese campo está escondido —el destino se escribe en
     * la fila— y un campo escondido no tiene rectángulo contra el que colocar
     * nada. Que esta prueba lo usara fue cómo se descubrió, así que ahora usa
     * uno que de verdad se ve. */
    openMoveModal('EXIT');
    await new Promise(r => setTimeout(r, 300));
    const inp = document.querySelector('.el-rack');
    inp.focus(); inp.value = 'B';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 150));
    const caja = document.getElementById('sugBox');
    const it = caja.querySelector('[data-action="sug-pick"]');
    const r = it.getBoundingClientRect();
    const encima = document.elementFromPoint(Math.round(r.left + r.width / 2),
                                             Math.round(r.top + r.height / 2));
    return {
      recibeElClic: !!(encima && caja.contains(encima)),
      quien: encima ? (encima.tagName + '#' + (encima.id || '')) : null,
      pe: getComputedStyle(caja).pointerEvents,
      inerte: caja.hasAttribute('inert')
    };
  });
  check('el clic sobre una fila llega a la caja, no a la ventana de debajo',
    tocable.recibeElClic, true);
  check('...la caja no está apagada al ratón', tocable.pe, 'auto');
  check('...y el escudo de ventanas no la congela', tocable.inerte, false);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 7c. Y se parece a las demás listas de la app ═══\n');

  /* Jose, 22/12: *"no tiene el mismo formato de las demás listas de la app, ¿por
   * qué?"*. Dos cosas: no llevaba la franja de arriba que llevan las otras dos
   * cajas, y se colocaba AL LADO del campo —que es la colocación de la caja
   * rica de `#mName`— montada encima del campo de al lado. */
  const forma = await p.evaluate(() => {
    const inp = document.querySelector('.el-rack');
    const caja = document.getElementById('sugBox');
    const rb = caja.getBoundingClientRect(), ri = inp.getBoundingClientRect();
    const hdr = caja.querySelector('.inc-suggest-hdr');
    return { cabecera: hdr ? hdr.textContent : null,
             debajo: Math.round(rb.top) >= Math.round(ri.bottom),
             alineada: Math.abs(rb.left - ri.left) <= 2,
             anchoOk: rb.width >= Math.min(ri.width, 260) - 2,
             n: { cajaL: Math.round(rb.left), campoL: Math.round(ri.left),
                  cajaW: Math.round(rb.width), campoW: Math.round(ri.width),
                  ventana: window.innerWidth } };
  });
  check('la caja lleva su franja arriba, como las otras dos', !!forma.cabecera, true);
  check('...diciendo QUÉ lista es', forma.cabecera, '📍 Your locations');
  check('...y se coloca DEBAJO del campo', forma.debajo, true);
  check('...alineada con su borde izquierdo', forma.alineada, true, forma.n);
  check('...y nunca más estrecha que el campo', forma.anchoOk, true);

  /* Y CON UN CLIC DE VERDAD, no uno despachado a mano: el ratón del navegador
   * pasa por donde pasaría el dedo, así que si algo está por encima, falla. */
  const pulsada = await p.evaluate(() => {
    const caja = document.getElementById('sugBox');
    const it = caja.querySelector('[data-action="sug-pick"]');
    const r = it.getBoundingClientRect();
    return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2),
             texto: it.innerText.trim() };
  });
  await p.mouse.click(pulsada.x, pulsada.y);
  await p.waitForTimeout(150);
  check('un clic de ratón de verdad escribe el nombre en el campo',
    await p.evaluate(() => document.querySelector('.el-rack').value), pulsada.texto);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 8. Una obra no es un estante ═══\n');

  /* Jose, 22/12, con una captura del campo RACK / LOCATION: *"me está sugiriendo
   * nombres de proyectos en las locaciones, ¿por qué?"*.
   *
   * Porque la lista de estantes se llenaba con las ubicaciones configuradas MÁS
   * todo `sourceLoc` y todo `destLoc` de cualquier movimiento — y el `destLoc`
   * de una SALIDA es la obra a donde se fue el material.
   *
   * Lo que SÍ se queda: un sitio de dentro que no está configurado. Si hay
   * material en un estante que nunca debió existir, hay que poder sacarlo. */
  const estantes = await p.evaluate(() => {
    const dl = document.getElementById('rackList');
    return Array.prototype.map.call(dl.querySelectorAll('option'), o => o.value);
  });
  check('la obra de una SALIDA ya no se ofrece como estante',
    estantes.indexOf('PAT-SEI901-AA'), -1);
  check('...ni la de una salida vieja escrita `DISPATCHED`',
    estantes.indexOf('PAT-PVS21-AA'), -1);
  check('pero el destino de un TRASLADO sí: los dos extremos son de dentro',
    estantes.indexOf('C3B') !== -1, true);
  check('...y los estantes configurados siguen estando',
    estantes.indexOf('A1A') !== -1 && estantes.indexOf('B2B') !== -1, true);

  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n═══ 9. Sin errores de página ═══\n');
  check('ninguno', errores, []);

  await browser.close();
  console.log('\n' + (fail ? '✗ ' + fail + ' fallos · ' : '✓ todo bien · ') +
              (ok + fail) + ' comprobaciones\n');
  process.exit(fail ? 1 : 0);
})();
