// LA CACHÉ SOBREVIVE AL CIERRE, Y NO SE LA QUEDA OTRO.
//
// Jose, 02/01: *"al abrir la app cada vez, en especial la app instalada como
// ingreso directo en el teléfono, se actualiza o se hace refresh, siempre, no
// hay una sola vez que no lo haga, no debería hacerlo, ya tenemos una forma de
// actualizar sin tener que reiniciar la página, ¿no?"*
//
// Tenía razón en todo menos en el nombre. No era un refresco: no hay un solo
// `location.reload` automático en la app. Lo que pasaba es que la caché de
// datos vivía en `sessionStorage`, que muere con la pestaña, y un acceso
// directo del teléfono abre una SESIÓN NUEVA cada vez. La caché estaba siempre
// vacía y la app hacía la carga fría entera — por eso era siempre, sin una
// sola excepción, y por eso en la computadora con la pestaña abierta no se
// notaba.
//
// ── LO QUE ESTA PRUEBA VIGILA DE VERDAD ───────────────────────────────────
//
// Mudarla a `localStorage` la hace sobrevivir al cierre. Eso arregla lo que
// Jose pidió y abre un agujero que `sessionStorage` tapaba gratis: lo que
// sobrevive al cierre sobrevive también al cambio de cuenta. En un teléfono
// compartido, el siguiente en entrar vería un instante el inventario del
// anterior.
//
// Por eso la mitad de esta prueba no es «la caché funciona» sino «la caché NO
// se usa cuando no es tuya». Y se comprueba midiendo el comportamiento de
// verdad —escribiendo una caché, cambiando el dueño y volviendo a leer— y no
// mirando si el código llama a `removeItem` en algún sitio: acordarse de
// borrar es justo lo que falla, y por eso lo que protege es la comprobación al
// LEER, no el borrado.
//
// Uso:  NODE_PATH="$(npm root -g)" node tools/test-cache-arranque.js

const path = require('path');
const A = require(path.join(__dirname, 'andamio.js'));

let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  console.error('\n  Falta playwright. Escribe:  npm install -g playwright\n' +
                '  y ejecuta con  NODE_PATH="$(npm root -g)"\n');
  process.exit(2);
}

const m = A.marcador('caché de arranque');

const DATOS = `{
  userRole: 'ADMIN', userName: 'Jose Castro', userEmail: 'alguien@ejemplo.com',
  movements: [{moveType:'ENTRY', qty:7, name:'INVENTADO UNO'}],
  stock: { x: {category:'SCREEN', name:'INVENTADO UNO', warehouseQty:7, warehouseLocs:{B2B:7}} },
  incoming: [], config: {projects:[],categories:[],suppliers:[],locations:[],trucks:[],minStock:{}}
}`;

(async () => {
  const navegador = await chromium.launch();
  const errores = [];

  const p = await navegador.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', e => errores.push(e.message));
  /* SE CARGA EL ARCHIVO, NO SE INYECTA EL TEXTO. `setContent` deja la página
   * sin origen, y una página sin origen no tiene `localStorage`: el navegador
   * contesta SecurityError a la primera línea. Esta prueba entera es sobre el
   * almacenamiento, así que necesita un origen de verdad. */
  await p.goto('file://' + path.join(__dirname, '..', 'Index_v3_fixed.html'));
  await p.waitForTimeout(800);

  /* ── 1 · DONDE VIVE ────────────────────────────────────────────────────── */
  m.seccion('1 · la caché vive donde sobrevive al cierre');

  const donde = await p.evaluate((d) => {
    localStorage.clear(); sessionStorage.clear();
    localStorage.setItem('oxwms_session_v3', 'TOKEN-DE-PRUEBA');
    _saveCache(eval('(' + d + ')'));
    return {
      enLocal: !!localStorage.getItem('oxwms_data_v3'),
      enSesion: !!sessionStorage.getItem('oxwms_data_v3')
    };
  }, DATOS);
  m.check('se guarda en localStorage, que sobrevive a cerrar la app',
    donde.enLocal === true, JSON.stringify(donde));
  m.check('…y NO en sessionStorage, que es lo que la hacía inútil en el teléfono',
    donde.enSesion === false, JSON.stringify(donde));

  const vuelve = await p.evaluate(() => {
    const c = _loadCache();
    return { hay: !!c, movs: c && c.movements ? c.movements.length : 0,
             nombre: c && c.userName };
  });
  m.check('y se vuelve a leer entera',
    vuelve.hay && vuelve.movs === 1 && vuelve.nombre === 'Jose Castro',
    JSON.stringify(vuelve));

  /* ── 2 · Y NO SE LA QUEDA OTRO ─────────────────────────────────────────── */
  m.seccion('2 · la caché de otra cuenta no se usa');

  const otro = await p.evaluate(() => {
    /* Otra persona entra en el mismo teléfono: cambia el identificador de
     * sesión. La caché sigue guardada, porque nadie la borró — es justo el
     * caso que importa. */
    localStorage.setItem('oxwms_session_v3', 'OTRO-TOKEN');
    return { sigueGuardada: !!localStorage.getItem('oxwms_data_v3'),
             seLee: !!_loadCache() };
  });
  m.check('la caché del anterior sigue guardada (nadie la borró)',
    otro.sigueGuardada === true, JSON.stringify(otro));
  m.check('…Y AUN ASÍ NO SE USA: al leerla se comprueba de quién es',
    otro.seLee === false, JSON.stringify(otro));

  const sinSesion = await p.evaluate(() => {
    localStorage.removeItem('oxwms_session_v3');
    return !!_loadCache();
  });
  m.check('sin sesión tampoco se usa: una caché sin dueño no es de nadie',
    sinSesion === false, 'se lee: ' + sinSesion);

  const vieja = await p.evaluate(() => {
    /* Una caché escrita por la versión ANTERIOR de la app no lleva dueño.
     * Tampoco se usa — no se sabe de quién es. */
    localStorage.setItem('oxwms_session_v3', 'TOKEN-DE-PRUEBA');
    localStorage.setItem('oxwms_data_v3', JSON.stringify({
      ts: Date.now(), d: { userRole: 'ADMIN', movements: [] }
    }));
    return !!_loadCache();
  });
  m.check('una caché de la versión anterior, sin dueño, tampoco se usa',
    vieja === false, 'se lee: ' + vieja);

  /* ── 3 · AL SALIR SE BORRA ─────────────────────────────────────────────── */
  m.seccion('3 · al cerrar sesión no se queda guardada');

  const alSalir = await p.evaluate((d) => {
    localStorage.setItem('oxwms_session_v3', 'TOKEN-DE-PRUEBA');
    _saveCache(eval('(' + d + ')'));
    sessionStorage.setItem('oxwms_data_v3', 'restos-de-la-version-vieja');
    const antes = !!localStorage.getItem('oxwms_data_v3');
    _borrarCache();
    return { antes: antes,
             local: !!localStorage.getItem('oxwms_data_v3'),
             sesion: !!sessionStorage.getItem('oxwms_data_v3') };
  }, DATOS);
  m.check('estaba guardada antes de salir', alSalir.antes === true, JSON.stringify(alSalir));
  m.check('…y al salir no queda nada',
    alSalir.local === false, JSON.stringify(alSalir));
  m.check('…ni los restos que dejó la versión anterior en el sitio viejo',
    alSalir.sesion === false, JSON.stringify(alSalir));

  /* Y que `_signOut` la borre de verdad, no sólo que exista la función. */
  const firma = A.fnSrc(A.fuente('html'), '_signOut') || '';
  m.check('cerrar sesión llama al borrado — no se confía en acordarse',
    /_borrarCache\s*\(/.test(firma), firma.slice(0, 160));

  /* ── 4 · SIGUE CADUCANDO ───────────────────────────────────────────────── */
  m.seccion('4 · y sigue caducando, que es lo que no debía cambiar');

  const caduca = await p.evaluate((d) => {
    localStorage.setItem('oxwms_session_v3', 'TOKEN-DE-PRUEBA');
    const obj = { ts: Date.now() - (46 * 60 * 1000), quien: 'TOKEN-DE-PRUEBA',
                  d: eval('(' + d + ')') };
    localStorage.setItem('oxwms_data_v3', JSON.stringify(obj));
    return !!_loadCache();
  }, DATOS);
  m.check('una caché de hace 46 minutos no se usa: el tope sigue en 45',
    caduca === false, 'se lee: ' + caduca);

  m.seccion('5 · nada se rompió por el camino');
  const deVerdad = errores.filter(e => !/google is not defined/.test(e));
  m.check('ningún error de JavaScript', deVerdad.length === 0, deVerdad.slice(0, 2).join(' · '));

  await p.close();
  await navegador.close();
  m.fin();
})();
