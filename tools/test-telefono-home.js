// LA PANTALLA HOME DEL TELÉFONO.
//
// Jose, 31/12, con una captura de una app de repartos: *"quiero que la app se
// vea así en el teléfono. Arriba el nombre del usuario, avatar y rol, al otro
// lado la campana de notificaciones, una sola tarjeta que diga qué llega hoy y
// que se puede hacer scroll, una barra de búsqueda grande, luego los materiales
// en la bodega con la cantidad y locación a la vista, luego los movimientos que
// se pueden hacer scroll también, luego el mapa. Y abajo la barra del menú."*
//
// Y el 02/01, eligiendo entre los cinco mockups: **B1**, con la barra de abajo
// de cinco sitios y el (+) en el centro.
//
// ── QUÉ SE MIDE ───────────────────────────────────────────────────────────
//
// Se abre la app en un navegador del tamaño de un teléfono, se le meten datos
// inventados y se miden píxeles. El orden que pidió es una lista de posiciones
// —el saludo ARRIBA, el mapa ABAJO— así que se comprueba comparando las
// posiciones reales entre sí, no leyendo el HTML: el orden del HTML y el orden
// en pantalla no son la misma cosa en cuanto alguien toca un `order` o un
// `flex-direction`.
//
// ── Y LA MITAD DE LA PRUEBA ES LO QUE *NO* DEBE PASAR ──────────────────────
//
// Esta pantalla es nueva y sólo existe por debajo de 768 px. Lo que rompe un
// cambio así no es lo nuevo:
//
//  · En la computadora no puede verse NADA de esto. Ni la pantalla, ni la
//    barra de abajo, ni el hueco que la barra reserva al final de la página.
//  · Y no se puede LLEGAR a ella. La pestaña activa sobrevive en
//    `sessionStorage`, así que dejar la app en Home en el teléfono y abrirla
//    en la computadora pedía una sección que el CSS esconde entera: una
//    pantalla en blanco con la barra puesta y nada debajo.
//  · Girar una tablet tampoco. Eso no cambia de pestaña, cambia el ancho, así
//    que el cortafuegos de `showTab` no se entera solo.
//
// Uso:  NODE_PATH="$(npm root -g)" node tools/test-telefono-home.js

const path = require('path');
const A = require(path.join(__dirname, 'andamio.js'));

let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  console.error('\n  Falta playwright. Escribe:  npm install -g playwright\n' +
                '  y ejecuta con  NODE_PATH="$(npm root -g)"\n');
  process.exit(2);
}

const m = A.marcador('teléfono · Home');

/* El ancho hasta el que la app es un teléfono. Escrito aquí, en el `@media`
 * del CSS y en `TEL_MAX` del JavaScript. Los tres se comparan al final. */
const TEL_MAX = 768;

/* Datos inventados. NINGUNO es de OX: ni un cliente, ni un proveedor, ni una
 * orden de compra reales, porque de aquí salen capturas. */
const SEMBRAR = `(() => {
  const h = new Date();
  const d = h.getFullYear() + '-' + String(h.getMonth()+1).padStart(2,'0') +
            '-' + String(h.getDate()).padStart(2,'0');
  window.incoming = [
    {estDate:d, supplier:'AMSCO',      po:'11-247', qty:24, unit:'units',  name:'MAPLE RIDGE P2'},
    {estDate:d, supplier:'VITRO WEST', po:'11-251', qty:8,  unit:'crates', name:'CEDAR FLATS A'},
    {estDate:d, supplier:'GLASSLINE',  po:'11-253', qty:16, unit:'units',  name:'WILLOW BEND'},
    {estDate:'2020-01-01', supplier:'OLD ONE', po:'00-001', qty:5, unit:'units', name:'STONE CREEK'}
  ];
  window.stockData = {
    a:{category:'SCREEN',       name:'MAPLE RIDGE P2',   warehouseQty:120, warehouseLocs:{B2B:90, A1B:30}},
    b:{category:'WINDOW',       name:'CEDAR FLATS A',    warehouseQty:36,  warehouseLocs:{A1B:36}},
    c:{category:'DOOR SCREENS', name:'WILLOW BEND 3060', warehouseQty:11,  warehouseLocs:{P1C:11}},
    d:{category:'MIRROR',       name:'STONE CREEK M',    warehouseQty:7,   warehouseLocs:{P2C:7}},
    e:{category:'GLASS',        name:'NOTHING LEFT',     warehouseQty:0,   warehouseLocs:{}}
  };
  window.movements = [
    {moveType:'ENTRY',    qty:20, name:'MAPLE RIDGE P2', supplier:'AMSCO', destLoc:'B2B'},
    {moveType:'TRANSFER', qty:1,  name:'SWE.SH1421',     sourceLoc:'P3C',  destLoc:'B1C'},
    {moveType:'EXIT',     qty:4,  name:'CEDAR FLATS A',  sourceLoc:'A1B',  project:'WILLOW BEND'},
    {moveType:'ENTRY',    qty:9,  name:'NO DEBE SALIR',  supplier:'X',     destLoc:'B3B'}
  ];
  const n = document.getElementById('acctName');      if (n) n.textContent = 'Jose Castro';
  const i = document.getElementById('acctInitials');  if (i) i.textContent = 'JC';
  const r = document.getElementById('sideUserRole');  if (r) r.textContent = 'Admin';
})();`;

function geometria(pagina) {
  return pagina.evaluate(() => {
    const r = sel => { const e = document.querySelector(sel); if (!e) return null;
      const b = e.getBoundingClientRect();
      return { x: Math.round(b.left), y: Math.round(b.top),
               w: Math.round(b.width), h: Math.round(b.height),
               ab: Math.round(b.bottom) }; };
    const n = sel => document.querySelectorAll(sel).length;
    const vis = sel => { const e = document.querySelector(sel); if (!e) return false;
      const b = e.getBoundingClientRect();
      return b.width > 0 && b.height > 0; };
    return {
      home: r('#home'), barra: r('.tabbar'),
      saludo: r('.hm-hdr'), hoy: r('.hm-today'), busca: r('.hm-search'),
      campana: r('.hm-bell'), avatar: r('.hm-ava'),
      bloques: [...document.querySelectorAll('#home .hm-blk')]
        .map(e => ({ t: (e.querySelector('.hm-blk-hd span') || {}).textContent || '',
                     y: Math.round(e.getBoundingClientRect().top) })),
      filasStock: n('#hmStock .hm-row'), filasMovs: n('#hmMovs .hm-row'),
      celdas: n('#hmMap .hm-cell'), entregas: n('.hm-del'),
      cuenta: (document.getElementById('hmTodayN') || {}).textContent || '',
      sitios: n('.tabbar .tb-it'), mas: vis('.tb-add'),
      activo: (document.querySelector('.tb-it.active') || {}).id || null,
      barraArriba: vis('.topbar'),
      altoDoc: document.documentElement.scrollHeight,
      huecoAbajo: parseFloat(getComputedStyle(document.body).paddingBottom) || 0,
      /* ¿La tarjeta de hoy se desliza de lado de verdad? Se pregunta por
       * medida —cabe menos de lo que hay— y no por el nombre de la propiedad:
       * un `overflow-x:auto` sobre algo que cabe entero no desliza nada. */
      deslizaHoy: (() => { const e = document.getElementById('hmTodayList');
        return e ? e.scrollWidth > e.clientWidth + 4 : false; })()
    };
  });
}

(async () => {
  const navegador = await chromium.launch();
  const fuente = A.fuente('html').replace(/<\?!=[\s\S]*?\?>/g, '');
  const errores = [];

  /* ── 1 · EN EL TELÉFONO, Y EN EL ORDEN QUE PIDIÓ ───────────────────────── */
  m.seccion('1 · la pantalla Home, en el orden que pidió');

  const tel = await navegador.newPage({ viewport: { width: 390, height: 844 } });
  tel.on('pageerror', e => errores.push('390: ' + e.message));
  await tel.setContent(fuente, { waitUntil: 'domcontentloaded' });
  await tel.waitForTimeout(700);
  await tel.evaluate(SEMBRAR);
  await tel.evaluate(() => showTab('home'));
  await tel.waitForTimeout(400);
  const g = await geometria(tel);

  m.check('la pantalla Home se ve', g.home && g.home.h > 300, JSON.stringify(g.home));
  m.check('…y la barra de arriba NO: Home trae su propia cabecera',
    g.barraArriba === false, 'barra de arriba visible: ' + g.barraArriba);
  m.check('el saludo va ARRIBA del todo',
    g.saludo && g.hoy && g.saludo.y < g.hoy.y,
    'saludo ' + (g.saludo && g.saludo.y) + ' · tarjeta ' + (g.hoy && g.hoy.y));
  m.check('…con el avatar a un lado y la campana al otro',
    g.avatar && g.campana && g.campana.x > g.avatar.x + 100,
    'avatar ' + (g.avatar && g.avatar.x) + ' · campana ' + (g.campana && g.campana.x));
  m.check('lo que llega hoy va debajo del saludo y encima del buscador',
    g.hoy && g.busca && g.hoy.y < g.busca.y, 'tarjeta ' + g.hoy.y + ' · buscador ' + g.busca.y);
  m.check('el buscador es grande: ocupa el ancho y se puede tocar',
    g.busca && g.busca.w > 280 && g.busca.h >= 44,
    g.busca ? (g.busca.w + '×' + g.busca.h) : '—');

  const titulos = g.bloques.map(b => b.t.trim());
  m.check('y debajo van los tres bloques, en su orden: bodega, movimientos, mapa',
    titulos.length === 3 &&
    /warehouse/i.test(titulos[0]) && /movement/i.test(titulos[1]) && /map/i.test(titulos[2]),
    JSON.stringify(titulos));
  m.check('…y están de verdad uno debajo del otro en la pantalla',
    g.bloques.length === 3 && g.bloques[0].y < g.bloques[1].y && g.bloques[1].y < g.bloques[2].y,
    JSON.stringify(g.bloques.map(b => b.y)));

  /* ── 2 · LO QUE ENSEÑA CADA BLOQUE ─────────────────────────────────────── */
  m.seccion('2 · cada bloque adelanta lo suyo, y nada más');

  m.check('sólo lo que llega HOY — las entregas de otros días no cuentan',
    /3 deliveries/.test(g.cuenta) && g.entregas === 3, g.cuenta + ' · ' + g.entregas + ' tarjetas');
  m.check('…y se deslizan de lado: no caben las tres a la vez, y es a propósito',
    g.deslizaHoy === true, 'desliza: ' + g.deslizaHoy);
  m.check('tres materiales, no cinco: es un adelanto',
    g.filasStock === 3, g.filasStock + ' filas');
  m.check('…y ninguno de los que están a cero',
    await tel.evaluate(() => !/NOTHING LEFT/.test(document.getElementById('hmStock').textContent)),
    'el material a cero no sale');
  m.check('la cantidad Y la ubicación, a la vista, que es lo que pidió',
    await tel.evaluate(() => {
      const f = document.querySelector('#hmStock .hm-row');
      if (!f) return false;
      const q = f.querySelector('.hm-qty b'), r = f.querySelector('.hm-rack');
      return !!q && !!r && /\d/.test(q.textContent) && r.textContent.trim().length > 0;
    }), 'cantidad y estante');
  m.check('…y el estante que enseña es el que MÁS tiene, no uno cualquiera',
    await tel.evaluate(() => {
      const r = document.querySelector('#hmStock .hm-row .hm-rack');
      return !!r && /B2B/.test(r.textContent);
    }), 'B2B tiene 90 de 120; A1B tiene 30');
  m.check('tres movimientos, los últimos',
    g.filasMovs === 3, g.filasMovs + ' filas');
  m.check('…y el cuarto no se cuela',
    await tel.evaluate(() => !/NO DEBE SALIR/.test(document.getElementById('hmMovs').textContent)),
    'el cuarto movimiento no sale');
  m.check('el mapa enseña estantes con algo dentro',
    g.celdas >= 4, g.celdas + ' estantes');

  /* ── 2b · LA CÁMARA, PEGADA AL BUSCADOR ───────────────────────────────── */
  m.seccion('2b · la cámara va al lado del buscador, y es el escáner de siempre');

  const cam = await tel.evaluate(() => {
    const c = document.getElementById('hmCam');
    const s = document.querySelector('.hm-search');
    if (!c || !s) return null;
    const a = c.getBoundingClientRect(), b = s.getBoundingClientRect();
    return { aLaDerecha: a.left >= b.right - 1,
             mismaFila: Math.abs(a.top - b.top) <= 2,
             mismoAlto: Math.abs(a.height - b.height) <= 2,
             ancho: Math.round(a.width),
             /* Que llame al escáner que ya existe y no a uno nuevo. Se lee el
              * `onclick` porque es lo único que distingue «reusa» de «hay dos
              * escáneres», y tener dos es el fallo que esto vigila. */
             llama: (c.getAttribute('onclick') || '') };
  });
  m.check('la cámara está, a la derecha del buscador y en la misma fila',
    cam && cam.aLaDerecha && cam.mismaFila, JSON.stringify(cam));
  m.check('…del mismo alto: las dos cosas de esa fila pesan lo mismo',
    cam && cam.mismoAlto && cam.ancho >= 40, JSON.stringify(cam));
  m.check('…y abre el escáner que ya existe, no uno nuevo',
    cam && /_escAbrir/.test(cam.llama), cam && cam.llama);

  /* ── 2c · EL (+) PREGUNTA QUÉ MOVIMIENTO ──────────────────────────────── */
  m.seccion('2c · el (+) pregunta primero, y los tipos salen de la barra real');

  /* Antes de abrir nada: la hoja cerrada NO puede comerse los toques. Es el
   * fallo que tuve escribiéndola —`hidden` pierde contra un `display` escrito
   * en la hoja de estilos— y dejaba la app entera sin responder sin que se
   * viera nada raro. */
  const tapa = await tel.evaluate(() => {
    const h = document.getElementById('hmTipos');
    if (!h) return { falta: true };
    const r = h.getBoundingClientRect();
    if (getComputedStyle(h).display === 'none') return { tapa: false };
    return { tapa: r.width > 0 && r.height > 0 };
  });
  m.check('con la hoja cerrada, nada invisible cubre la pantalla',
    tapa && tapa.tapa === false, JSON.stringify(tapa));

  await tel.click('#tb-add');
  await tel.waitForTimeout(400);
  const hoja = await tel.evaluate(() => {
    const h = document.getElementById('hmTipos');
    const barra = document.getElementById('moveTypeBar');
    const enLaBarra = [].slice.call(barra.querySelectorAll('button[data-type]'))
      .filter(b => getComputedStyle(b).display !== 'none')
      .map(b => b.getAttribute('data-type'));
    const enLaHoja = [].slice.call(document.querySelectorAll('.hm-tipo[data-type]'))
      .map(b => b.getAttribute('data-type'));
    const caja = document.querySelector('.hm-tipos-caja');
    const altos = [].slice.call(document.querySelectorAll('.hm-tipo'))
      .map(b => Math.round(b.getBoundingClientRect().height));
    return { abierta: !!h && !h.hidden, enLaBarra: enLaBarra, enLaHoja: enLaHoja,
             abajo: caja ? (caja.getBoundingClientRect().bottom >= window.innerHeight - 1) : false,
             altoMin: altos.length ? Math.min.apply(null, altos) : 0 };
  });
  m.check('el (+) abre la hoja en vez de ir derecho a un formulario',
    hoja.abierta === true, 'abierta: ' + hoja.abierta);
  m.check('…con EXACTAMENTE los tipos de la barra de movimientos, ni uno más',
    JSON.stringify(hoja.enLaHoja) === JSON.stringify(hoja.enLaBarra),
    'barra ' + JSON.stringify(hoja.enLaBarra) + ' · hoja ' + JSON.stringify(hoja.enLaHoja));
  m.check('…pegada abajo, donde llega el pulgar',
    hoja.abajo === true, 'llega al borde de abajo: ' + hoja.abajo);
  m.check('…y con botones que se pueden tocar con guantes',
    hoja.altoMin >= 40, 'el más bajo mide ' + hoja.altoMin + 'px');

  /* Y se cierra. Una hoja que se abre y no se cierra deja la app tapada. */
  await tel.evaluate(() => _hmCerrarTipos());
  await tel.waitForTimeout(400);
  m.check('y se cierra del todo, sin dejar la capa puesta',
    await tel.evaluate(() => {
      const h = document.getElementById('hmTipos');
      return !!h && (h.hidden === true || getComputedStyle(h).display === 'none');
    }), 'cerrada');

  /* ── 3 · LA BARRA DE ABAJO ─────────────────────────────────────────────── */
  m.seccion('3 · la barra de abajo, con el (+) que eligió');

  m.check('está pegada abajo y ocupa el ancho',
    g.barra && g.barra.x === 0 && g.barra.w >= 388 && g.barra.ab >= 840,
    JSON.stringify(g.barra));
  m.check('cinco sitios y el (+) en el centro',
    g.sitios === 4 && g.mas === true, g.sitios + ' pestañas + el (+)');
  m.check('Home aparece encendida sin que nadie se lo diga',
    g.activo === 'tb-home', 'encendido: ' + g.activo);
  m.check('y la página reserva hueco para la barra: sin él tapa la última fila',
    g.huecoAbajo >= 50, g.huecoAbajo + 'px de hueco');

  /* Se enciende sola al llegar por otro camino. Es lo que `data-tab` compra, y
   * si alguien vuelve a encenderla a mano al pulsarla, esto se pone rojo. */
  await tel.evaluate(() => showTab('warehouse', 'btn-warehouse'));
  await tel.waitForTimeout(250);
  const tras = await tel.evaluate(() => ({
    activo: (document.querySelector('.tb-it.active') || {}).id || null,
    barraArriba: (() => { const e = document.querySelector('.topbar');
      return !!e && e.getBoundingClientRect().height > 0; })()
  }));
  m.check('yendo al mapa sin tocar la barra, la barra se entera igual',
    tras.activo === 'tb-map', 'encendido: ' + tras.activo);
  m.check('…y fuera de Home la barra de arriba vuelve: Movements sigue alcanzable',
    tras.barraArriba === true, 'barra de arriba: ' + tras.barraArriba);
  await tel.close();

  /* ── 4 · EN LA COMPUTADORA NO EXISTE NADA DE ESTO ──────────────────────── */
  m.seccion('4 · por encima del corte no se ve ni se puede llegar');

  for (const ancho of [TEL_MAX + 1, 1024, 1440]) {
    const p = await navegador.newPage({ viewport: { width: ancho, height: 820 } });
    p.on('pageerror', e => errores.push(ancho + ': ' + e.message));
    await p.setContent(fuente, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(600);
    const x = await p.evaluate(() => {
      const vis = s => { const e = document.querySelector(s); if (!e) return false;
        const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
      return { home: vis('#home'), barra: vis('.tabbar'),
               hueco: parseFloat(getComputedStyle(document.body).paddingBottom) || 0 };
    });
    m.check('a ' + ancho + ' px no se ve ni Home ni la barra de abajo',
      x.home === false && x.barra === false,
      'home ' + x.home + ' · barra ' + x.barra);
    m.check('a ' + ancho + ' px tampoco queda el hueco que reservaba la barra',
      x.hueco < 50, x.hueco + 'px');

    /* LLEGAR A HOME DESDE AQUÍ NO PUEDE DEJAR LA PANTALLA EN BLANCO. Se pide a
     * propósito, que es justo lo que hace una sesión guardada en el teléfono
     * al abrirse en la computadora. */
    const caida = await p.evaluate(() => {
      showTab('home');
      const act = ['home','dashboard','movements','projects','warehouse','incoming']
        .filter(t => { const e = document.getElementById(t);
          return e && e.classList.contains('active'); });
      const vistas = act.filter(t => {
        const b = document.getElementById(t).getBoundingClientRect();
        return b.width > 0 && b.height > 0;
      });
      return { activas: act, vistas: vistas };
    });
    m.check('a ' + ancho + ' px pedir Home lleva a Stock, no a una pantalla en blanco',
      caida.activas.length === 1 && caida.activas[0] === 'dashboard' &&
      caida.vistas.length === 1,
      JSON.stringify(caida));
    await p.close();
  }

  /* ── 5 · GIRAR LA TABLET ───────────────────────────────────────────────── */
  m.seccion('5 · y si la ventana crece estando en Home');

  const gira = await navegador.newPage({ viewport: { width: 420, height: 820 } });
  gira.on('pageerror', e => errores.push('gira: ' + e.message));
  await gira.setContent(fuente, { waitUntil: 'domcontentloaded' });
  await gira.waitForTimeout(600);
  await gira.evaluate(() => showTab('home'));
  await gira.waitForTimeout(200);
  const antes = await gira.evaluate(() =>
    document.getElementById('home').classList.contains('active'));
  m.check('de pie está en Home', antes === true, 'activa: ' + antes);

  await gira.setViewportSize({ width: 1100, height: 820 });
  await gira.waitForTimeout(450);
  const despues = await gira.evaluate(() => {
    const act = ['home','dashboard','movements','projects','warehouse','incoming']
      .filter(t => document.getElementById(t).classList.contains('active'));
    const alto = act.length === 1
      ? Math.round(document.getElementById(act[0]).getBoundingClientRect().height) : 0;
    return { activas: act, alto: alto };
  });
  m.check('al ensanchar, sale de Home sola — no se queda una pantalla en blanco',
    despues.activas.length === 1 && despues.activas[0] === 'dashboard' && despues.alto > 50,
    JSON.stringify(despues));
  await gira.close();

  /* ── 6 · EL CORTE, ESCRITO EN TRES SITIOS ──────────────────────────────── */
  m.seccion('6 · el corte del CSS, el del JavaScript y el de esta prueba');

  const src = A.fuente('html');
  const enCss = /@media\s*\(max-width:\s*(\d+)px\)\s*\{\s*#home\.active/.exec(src);
  m.check('el CSS esconde Home en el ancho que dice esta prueba',
    enCss && Number(enCss[1]) === TEL_MAX,
    enCss ? ('CSS ' + enCss[1] + ' · prueba ' + TEL_MAX) : 'no encontrado');
  const enJs = /var\s+TEL_MAX\s*=\s*(\d+)\s*;/.exec(src);
  m.check('…y el JavaScript decide con el mismo número',
    enJs && Number(enJs[1]) === TEL_MAX,
    enJs ? ('JS ' + enJs[1] + ' · prueba ' + TEL_MAX) : 'no encontrado');

  m.seccion('7 · nada se rompió por el camino');
  const deVerdad = errores.filter(e => !/google is not defined/.test(e));
  m.check('ningún error de JavaScript en ninguno de los anchos',
    deVerdad.length === 0, deVerdad.slice(0, 2).join(' · '));

  await navegador.close();
  m.fin();
})();
