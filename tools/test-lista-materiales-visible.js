// LA LISTA DE MATERIALES SE TIENE QUE VER, Y SE TIENEN QUE VER TODOS.
//
// 31/12/2026. Jose manda dos capturas de la misma pantalla en dos cuentas:
//
//   > *"2 imágenes, 2 cuentas pero las 2 se ven diferentes en la parte que
//   > muestra lo del filtro, en la de ox no se ve nada, pero en la cuenta demo
//   > sí se ve, la única diferencia es que en ox tengo más en la lista de units
//   > per box que en la demo. También en la demo que sí muestra la lista sólo
//   > muestra 80 materiales."*
//
// Dos fallos distintos en la misma pantalla, los dos medidos en el navegador
// antes de tocar nada:
//
//  1 · `.packs-panel` no tenía tope de altura. Es una pieza de una columna
//      flexible, y el tamaño mínimo automático de una pieza flexible es el de
//      SU CONTENIDO: con 17 packs su mínimo eran 753 px, no cedía un píxel, y
//      `.mat-list{flex:1;min-height:0}` se quedaba con lo que sobraba, que era
//      nada. La lista SE PINTABA —las 80 filas estaban en el HTML— con CERO
//      píxeles de alto. Por eso no había ni barra de scroll que diera la pista.
//
//        2 packs (demo) → panel  168 px, lista 205 px
//       17 packs (OX)   → panel  753 px, lista   0 px
//       30 packs        → panel 1260 px, lista   0 px
//
//  2 · El tope de 80 filas. Medido, pintar la lista entera cuesta 6 ms con 200,
//      12 con 400, 26 con 800 y 66 ms con 2.000: no compraba nada. Y costaba
//      algo que no se ve, porque la barra lee las casillas que están EN
//      PANTALLA: con 120 resultados «Select all» marcaba 80, decía 80 y MOVÍA
//      80 — un resultado parcial con cara de completo.
//
// ── POR QUÉ ESTA PRUEBA MIDE PÍXELES Y NO LEE EL CSS ───────────────────────
//
// Porque el fallo no estaba en ninguna línea que se pudiera leer. `.mat-list`
// decía exactamente lo que había que decir, `#settingsTabContent` también, y
// las dos reglas eran correctas por separado: lo que fallaba era lo que pasaba
// entre ellas cuando el contenido del vecino crecía. Una prueba que compruebe
// que el CSS «dice max-height» pasaría en verde el día que alguien añada otra
// pieza sin tope encima y vuelva a dejar la lista en cero. Así que se abre la
// pantalla de verdad, con los packs de Jose dentro, y se mide lo único que le
// importa a él: cuántos píxeles de lista quedan.
//
// Uso:  NODE_PATH="$(npm root -g)" node tools/test-lista-materiales-visible.js

const path = require('path');
const A = require(path.join(__dirname, 'andamio.js'));

let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  console.error('\n  Falta playwright. Escribe:  npm install -g playwright\n' +
                '  y ejecuta con  NODE_PATH="$(npm root -g)"\n');
  process.exit(2);
}

const m = A.marcador('lista de materiales visible');

/* Un alto de lista por debajo de esto no es «apretado», es inservible: no
 * entra ni una fila entera con su casilla. El número no se elige a ojo —es
 * poco más de una fila de `.mat-item`— y existe para que la prueba falle por
 * lo que Jose ve, no por un píxel de diferencia en el reparto. */
const MINIMO_UTIL = 60;

(async () => {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({ viewportSize: { width: 1120, height: 940 } });
  const errores = [];
  pagina.on('pageerror', e => errores.push(String(e.message)));
  await pagina.setContent(A.fuente('html').replace(/<\?!=[\s\S]*?\?>/g, ''),
                          { waitUntil: 'domcontentloaded' });
  await pagina.waitForTimeout(300);

  const medir = (packs, materiales) => pagina.evaluate(({ packs, materiales }) => {
    window.userRole = 'ADMIN';
    window.materialPacks = {};
    for (let i = 0; i < packs; i++) {
      materialPacks['FLASHING||TAPE ' + i + ' INCH'] = { packs: [{ pack: 'BOX', perPack: 8 }] };
    }
    window.config = { categories: ['FLASHING', 'SCREENS', 'WINDOW'], locations: [],
                      projects: [], suppliers: [], units: ['Unit'] };
    window._matListAll = [];
    for (let i = 0; i < materiales; i++) {
      _matListAll.push({ name: 'MATERIAL ' + String(i).padStart(4, '0'), category: 'SCREENS',
                         count: 1, tipos: ['ENTRY'], primeraEntrada: null, ultimaSalida: null,
                         qty: 1, locs: ['A1B'] });
    }
    document.getElementById('settingsOverlay').classList.add('show');
    _renderMaterialsTab();
    _renderPacksPanel();
    _filterMatList();
    const panel = document.getElementById('packsPanel').getBoundingClientRect();
    const lista = document.getElementById('matListContainer');
    const r = lista.getBoundingClientRect();
    return { panel: Math.round(panel.height), lista: Math.round(r.height),
             filas: lista.querySelectorAll('.mat-item').length,
             texto: lista.textContent };
  }, { packs, materiales });

  m.seccion('1 · el panel de packs ya no se come la lista');

  const demo = await medir(2, 120);
  m.check('con 2 packs (la demo de Jose) la lista se ve',
          demo.lista > MINIMO_UTIL, 'alto ' + demo.lista + ' px');

  const ox = await medir(17, 400);
  m.check('con 17 packs (OX) la lista TAMBIÉN se ve — aquí quedaba en 0',
          ox.lista > MINIMO_UTIL, 'alto ' + ox.lista + ' px (panel ' + ox.panel + ')');

  const muchos = await medir(60, 400);
  m.check('con 60 packs sigue viéndose: el panel tiene tope, no crece sin fin',
          muchos.lista > MINIMO_UTIL, 'alto ' + muchos.lista + ' px (panel ' + muchos.panel + ')');

  /* LA COMPROBACIÓN QUE DE VERDAD CIERRA EL FALLO. Que la lista se vea con 17
   * y con 60 podría ser casualidad de dos números; que el panel mida LO MISMO
   * con los dos es la prueba de que hay un tope y no una coincidencia. */
  m.check('…y el panel mide lo mismo con 17 que con 60 packs',
          ox.panel === muchos.panel, ox.panel + ' px vs ' + muchos.panel + ' px');

  m.seccion('2 · se pintan todos los materiales, sin tope');

  m.check('400 materiales filtrados pintan 400 filas, no 80',
          ox.filas === 400, ox.filas + ' filas');

  m.check('y ya no queda el aviso de «Showing the first 80»',
          !/Showing the first/.test(ox.texto), ox.texto.slice(0, 120));

  const enorme = await medir(2, 2000);
  m.check('2.000 materiales pintan 2.000 filas',
          enorme.filas === 2000, enorme.filas + ' filas');

  /* El motivo por el que esto importa, dicho como una medida y no como una
   * nota: lo que se marca es lo que la barra ve, así que si se pintan todos,
   * se pueden marcar todos — y moverlos todos. */
  const marcadas = await pagina.evaluate(() => {
    document.querySelectorAll('.mat-pick').forEach(cb => { cb.checked = true; });
    return document.querySelectorAll('.mat-pick:checked').length;
  });
  m.check('…y las 2.000 se pueden marcar, que es lo que mueve el cambio en lote',
          marcadas === 2000, marcadas + ' marcadas');

  m.seccion('3 · la pantalla no se rompió por el camino');

  m.check('ningún error de JavaScript al pintar todo esto',
          errores.length === 0, errores.slice(0, 2).join(' · '));

  await navegador.close();
  m.fin();
})();
