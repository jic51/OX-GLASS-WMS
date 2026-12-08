// LAS LOCACIONES QUE TIENEN MATERIAL Y NO ESTÁN EN LA LISTA.
//
// Jose, 3/12, después de que la v16.9 dejara de ofrecerle BLUE A FRAME como
// destino y él lo comprobara en Ajustes:
//
//   *"Esas locaciones están en mi edición MY WAREHOUSE, que la hice con todos
//   los datos que había en ese tiempo de OX… esos datos ya estaban ahí cuando
//   empecé esa versión de la app."*
//
// Y su propuesta, que es la que se implementa:
//
//   *"Las locaciones que tienen material se sugieran en Settings → Locations,
//   y que también se pueda (dar la opción) para agregarlas desde el mapa."*
//
// ── LA FORMA: UNA SOLA FUNCIÓN, DOS PUERTAS, UN SOLO SITIO QUE AÑADE ───────
//
// Las dos puertas son buenas y están donde se ve el problema. Lo que no puede
// haber es dos sitios que AÑADAN: serían dos reglas sobre lo mismo —qué nombre
// vale, qué pasa con un duplicado, cuándo se guarda— y acabarían discrepando,
// que es el fallo que este repositorio lleva meses persiguiendo. Así que el
// mapa **marca y lleva**; Ajustes **sugiere y añade**, por el camino de
// siempre (`_locCreate`).
//
// Eso es lo que esta prueba vigila, y por eso la primera sección cuenta
// quién llama a qué.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome|head -1) \
//       node tools/test-locaciones-sin-catalogar.js

const fs = require('fs'), path = require('path'), os = require('os');
const A    = require(path.join(__dirname, 'andamio.js'));
const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(ROOT, 'Index_v3_fixed.html'), 'utf8');
const CHROME = process.env.CHROME_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

const m = A.marcador('locaciones sin catalogar');
const check = m.check.bind(m);

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('1 · una sola función las encuentra, y un solo sitio las añade');

const sin = A.sinComentarios(HTML);

check('`_locacionesHuerfanas` existe', !!A.fnSrc(HTML, '_locacionesHuerfanas'));
/* Compara contra el CATÁLOGO, que es contra lo que el servidor valida. Si
 * alguien la hiciera comparar contra otra cosa, volvería el fallo de la
 * v16.7: una lista que propone lo que luego se rechaza. */
check('...y compara contra `config.locations`, que es lo que el servidor acepta',
      /config\s*&&\s*config\.locations/.test(A.sinComentarios(A.fnSrc(HTML, '_locacionesHuerfanas'))));

/* `_locCreate` sigue siendo el único que mete una locación en `_locLayout`.
 * La adopción rellena la caja y lo llama; no empuja por su cuenta. */
const adoptar = A.sinComentarios(A.fnSrc(HTML, '_locAdoptarVarias') || '');
check('adoptar pasa por `_locCreate`, el camino de siempre',
      /_locCreate\s*\(/.test(adoptar));
check('...y NO empuja a `_locLayout` por su cuenta — dos caminos de añadir ' +
      'serían dos reglas sobre duplicados que acabarían discrepando',
      !/_locLayout\s*\.\s*push/.test(adoptar), adoptar);
/* `_locCreate` sirve a dos cosas y decide por `_locNewKind`. Sin fijarlo,
 * adoptar después de crear un grupo creaba OTRO GRUPO con el nombre del
 * estante: verde en pantalla y nada añadido. Lo encontró el navegador. */
check('...y fija `_locNewKind`, porque `_locCreate` también crea grupos',
      /_locNewKind\s*=\s*'location'/.test(adoptar));

/* El mapa lleva a Ajustes; no añade. */
const dispatch = A.sinComentarios(HTML.slice(sin.indexOf('loc-sin-catalogo') - 400,
                                             sin.indexOf('loc-sin-catalogo') + 900));
check('la marca del mapa abre Ajustes → Locations en vez de añadir ahí mismo',
      /switchSettingsTab\('locations'\)/.test(sin.slice(sin.indexOf("a === 'loc-sin-catalogo'"),
                                                        sin.indexOf("a === 'loc-sin-catalogo'") + 400)));
check('...y ninguna función de añadir vive en el mapa',
      !/renderWarehouseMap[\s\S]{0,4000}?_locCreate\s*\(/.test(sin));

// ─────────────────────────────────────────────────────────────────────────────
(async () => {
  m.seccion('2 · en pantalla, en un navegador de verdad');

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

  const file = path.join(os.tmpdir(), 'acopio-sin-catalogar.html');
  fs.writeFileSync(file, HTML.replace('</head>', stub + '</head>'));

  const browser = await chromium.launch({ executablePath: CHROME });
  const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', c => { if (c.type() === 'error') errs.push('console: ' + c.text()); });
  await p.goto('file://' + file, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(600);

  /* El mundo de Jose en pequeño: dos estantes en el catálogo, y material en
     otros dos que no están — más UNASSIGNED, que no es un sitio. */
  await p.evaluate(() => {
    userRole = 'ADMIN';
    config = { locations: [{name:'A1A',type:'RACK'},{name:'B1A',type:'RACK'}],
               projects: [], categories: [], suppliers: [] };
    _settingsData = { locations: ['A1A','B1A'], locationTypes: {A1A:'RACK',B1A:'RACK'} };
    stockData = { 'W|||SCREEN': { matId:'W|||SCREEN', category:'WINDOWS', name:'SCREEN',
      unit:'UNIT', warehouseQty:300,
      warehouseLocs:{ A1A:117, 'BLUE A FRAME':63, 'JOE L. BAY':20, UNASSIGNED:100 } } };
    materialLocks = [];
  });

  const fuera = await p.evaluate(() => _locacionesHuerfanas());
  check('encuentra las que tienen material y no están en la lista',
        JSON.stringify(fuera) === JSON.stringify(['BLUE A FRAME','JOE L. BAY']), fuera);
  /* UNASSIGNED no es un sitio: es la palabra de la app para «llegó sin
     estante». Ofrecer crearlo convertiría un hueco en un lugar, y después
     habría que explicar qué hay dentro. */
  check('...y NO propone UNASSIGNED, que no es un sitio',
        fuera.indexOf('UNASSIGNED') === -1, fuera);

  await p.evaluate(() => { openSettingsModal(); switchSettingsTab('locations'); });
  await p.waitForTimeout(250);

  const bloque = await p.evaluate(() => {
    const b = document.querySelector('.loc-huerf');
    return { hay: !!b,
             label: b ? b.querySelector('label').textContent : '',
             texto: b ? b.querySelector('.loc-huerf-txt').textContent : '',
             chips: [...document.querySelectorAll('.loc-huerf-chip')].map(c => c.textContent.trim()),
             todas: !!document.querySelector('.loc-huerf-chips .btn-primary') };
  });
  check('Ajustes → Locations las sugiere', bloque.hay && bloque.chips.length === 2, bloque);
  check('...con la concordancia bien en plural', /locations hold material and are not/.test(bloque.label),
        bloque.label);
  /* Las dos mitades: se puede sacar, no se puede meter. Sin la segunda, el
     aviso parecería un adorno. */
  check('...y dice lo que SÍ se puede hacer y lo que no',
        /out of/.test(bloque.texto) && /in/.test(bloque.texto), bloque.texto);
  check('...y ofrece añadirlas todas de una vez', bloque.todas, bloque);

  const tras = await p.evaluate(() => {
    document.querySelector('.loc-huerf-chips .btn-primary').click();
    return { enLayout: _locLayout.map(l => l.name),
             sigueElAviso: !!document.querySelector('.loc-huerf') };
  });
  check('añadirlas las mete en la lista pendiente de guardar',
        tras.enLayout.indexOf('BLUE A FRAME') !== -1 &&
        tras.enLayout.indexOf('JOE L. BAY') !== -1, tras);
  /* Y EL AVISO SE VA. Si siguiera ahí, el clic parecería no haber hecho nada.
     Repintar la pestaña entera no vale: `_renderLocationsTab` reconstruye
     `_locLayout` desde el catálogo del servidor y se llevaría por delante lo
     que todavía espera el «Save layout» — lo encontró esta prueba. */
  check('...y el aviso se va, en vez de seguir ofreciendo lo ya añadido',
        !tras.sigueElAviso, tras);

  /* ── LA SEGUNDA PUERTA: EL MAPA ──────────────────────────────────────── */
  const mapa = await p.evaluate(() => {
    closeModal('settingsOverlay');
    _locLayout = [];
    showTab('warehouse', 'btn-warehouse');
    renderWarehouseMap();
    return { marcas: document.querySelectorAll('.rack-sincat').length,
             tarjetas: document.querySelectorAll('.rack-card').length };
  });
  check('el mapa marca las que no están en la lista', mapa.marcas === 2, mapa);
  check('...y no marca las demás', mapa.tarjetas > mapa.marcas, mapa);

  /* El clic se dispara en la página y no con el ratón del navegador: la marca
     vive DENTRO de una tarjeta que abre el cajón, y lo que se mide aquí es
     que el reparto de acciones corte antes — no la mecánica del puntero. */
  const clic = await p.evaluate(() => {
    _settingsTab = 'categories';
    document.querySelector('.rack-sincat')
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    return { ajustes: document.getElementById('settingsOverlay').classList.contains('show'),
             solapa: _settingsTab,
             cajon: document.getElementById('rackDrawer').classList.contains('open') };
  });
  check('pulsar la marca abre Ajustes → Locations', clic.ajustes && clic.solapa === 'locations', clic);
  /* Y NO LAS DOS COSAS. La marca está dentro de la tarjeta, así que sin cortar
     el reparto se abriría también el cajón del estante, encima. */
  check('...y NO abre además el cajón del estante', !clic.cajon, clic);

  /* ── Y EL MAPA SE ENTERA, SIN SALIR Y VOLVER A ENTRAR ─────────────────
   *
   * Jose, 7/12, con dos capturas: creó las locaciones que faltaban desde el
   * mapa, las guardó, volvió al mapa y **seguían diciendo «not listed»**. No
   * era que el dato estuviera viejo —el guardado ya actualizaba
   * `config.locations`— era que nadie repintó el mapa: `showTab` sólo repinta
   * una pestaña marcada como sucia, y nadie la marcaba.
   *
   * Es la otra mitad de MU-02: allí se arregló que Ajustes se entere cuando
   * cambian los datos; esto es que las pestañas se enteren cuando AJUSTES
   * cambia los datos.
   *
   * Se prueba por el camino de la persona: guardar de verdad y volver al mapa
   * con `showTab`, que es lo que hace pulsar la pestaña. Llamar a
   * `renderWarehouseMap()` a mano saltaría justo la pieza que fallaba. */
  console.log('\n═══ 3 · AL GUARDAR, EL MAPA SE ENTERA ═══\n');
  const antesDeGuardar = await p.evaluate(() => {
    showTab('warehouse', 'btn-warehouse');
    return document.querySelectorAll('.rack-sincat').length;
  });
  check('antes de guardar, el mapa las marca', antesDeGuardar === 2, antesDeGuardar);

  /* La lista se pone a mano y NO se vuelve a pasar por el aviso: adoptar ya
     está probado arriba, y reabrir Ajustes aquí haría que el doble de
     `getSettings` —que contesta sin lista de locaciones— vaciara `_locLayout`
     justo antes de guardar. Lo que se mide en esta sección es otra cosa: si
     GUARDAR repinta el mapa. */
  const trasGuardar = await p.evaluate(async () => {
    openSettingsModal();
    switchSettingsTab('locations');
    _locLayout = [{name:'A1A',type:'RACK'}, {name:'B1A',type:'RACK'},
                  {name:'BLUE A FRAME',type:'RACK'}, {name:'JOE L. BAY',type:'RACK'}];
    // La barra de guardar sólo existe cuando hay cambios pendientes.
    _locMarkDirty();
    document.querySelector('#locSaveBar button').click();
    await new Promise(r => setTimeout(r, 150));
    closeModal('settingsOverlay');
    /* Por el camino de la persona: `showTab`, que es lo que hace pulsar la
       pestaña. Llamar a `renderWarehouseMap()` a mano saltaría justo la pieza
       que fallaba — que nadie marcaba la pestaña como sucia. */
    showTab('warehouse', 'btn-warehouse');
    return { marcas: document.querySelectorAll('.rack-sincat').length,
             enConfig: (config.locations || []).map(function(l){ return l.name; }) };
  });
  check('el catálogo quedó con las nuevas',
        trasGuardar.enConfig.indexOf('BLUE A FRAME') !== -1, trasGuardar.enConfig);
  check('...y el mapa YA NO dice «not listed» ← lo que Jose vio seguir ahí',
        trasGuardar.marcas === 0, trasGuardar);

  check('la página no lanzó ningún error', errs.length === 0, errs);

  await browser.close();
  m.fin();
})();
