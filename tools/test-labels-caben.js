// EL CUADRO DE ETIQUETAS CABE EN LA PANTALLA, Y EL NOMBRE NO SE PEGA A LA
// CANTIDAD.
//
// Jose, 2/12, con dos capturas:
//
//   *"mira la ventana de los labels, al tener muchos label se hace muy grande
//   y se sale de la ventana (arriba y abajo). También en la lista de arriba
//   quiero que cambies la descripción y la muevas abajo del nombre o a un lado
//   donde no se confunda, porque si el nombre termina en número y empieza la
//   descripción con la cantidad se confunde."*
//
// Y tenía la prueba delante en su propia captura:
//
//     VINEYARD13C.P1-TTPART1OF2  +  20 UNIT · A3C · PO 09-5644
//     ───────────────────────────────────────────────────────
//     se lee:  ...TTPART1OF**220 UNIT** · A3C
//
// ── LAS DOS COSAS QUE SE MIDEN, Y POR QUÉ EN UN NAVEGADOR ──────────────────
//
// 1 · QUE QUEPA. `.cconfirm-overlay` centra con flex, así que un cuadro más
//     alto que la pantalla se sale **por los dos lados a la vez** y no hay
//     forma de llegar al botón de imprimir: se ve el cuadro entero menos lo
//     único que hay que pulsar. Eso no se lee en el CSS — depende del alto de
//     la ventana, de cuántas filas hay y de cuánto ocupa cada una. Hay que
//     abrirlo y medirlo.
//
// 2 · QUE NO SE CONFUNDA. Comprobar que el CSS dice `display:block` sería
//     comprobar que alguien escribió algo, no que el nombre y la descripción
//     acabaron en renglones distintos. Un `float`, un `flex` del padre o un
//     `inline` más específico lo deshacen sin tocar esa línea. Así que se
//     preguntan las DOS CAJAS DE VERDAD: la descripción tiene que empezar más
//     abajo que el nombre.
//
// Uso:  NODE_PATH="$(npm root -g)" CHROME_PATH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome|head -1) \
//       node tools/test-labels-caben.js

const fs = require('fs'), path = require('path'), os = require('os');
const ROOT   = path.join(__dirname, '..');
const SRC    = fs.readFileSync(path.join(ROOT, 'Index_v3_fixed.html'), 'utf8');
const CHROME = process.env.CHROME_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

let ok = 0; const fails = [];
function check(label, cond, extra) {
  if (cond) { ok++; console.log('  ok   ' + label); return; }
  fails.push(label + (extra !== undefined ? '  →  ' + JSON.stringify(extra) : ''));
  console.log('  ✗    ' + label + (extra !== undefined ? '  →  ' + JSON.stringify(extra) : ''));
}

/* ── EL ZOOM DE LA MINIATURA, UN SOLO NÚMERO ──────────────────────────────
 * Estaba escrito cinco veces —el scale, el alto del carril, y el ancho y el
 * alto del hueco— y los cinco tienen que ser el mismo o la vista previa
 * reserva un sitio que no ocupa. Esto se lee del archivo porque es justo lo
 * que un navegador NO puede ver: con los cinco mal puestos la página se pinta
 * igual de bien, sólo que con un agujero. */
console.log('\n═══ 0 · EL ZOOM DE LA VISTA PREVIA ES UN SOLO NÚMERO ═══\n');
const css = (SRC.match(/#labelPreview[\s\S]{0,900}?lbl-wrap[^}]*\}/) || [''])[0];
check('el zoom se declara una vez, como `--lbl-zoom`',
      /--lbl-zoom\s*:/.test(SRC));
check('...y los cuatro sitios que lo usan lo leen de ahí, ninguno lo repite',
      !/scale\(\s*\.?\d/.test(css) && (css.match(/var\(--lbl-zoom\)/g) || []).length >= 4,
      { usos: (css.match(/var\(--lbl-zoom\)/g) || []).length });

const stub = `<script>
window.google=window.google||{};
window.google.charts={load:function(){},setOnLoadCallback:function(){}};
Object.assign(window.google,{script:{run:new Proxy({},{get:function(t,k){return function(){
 if(k==='withSuccessHandler'){t._ok=arguments[0];return window.google.script.run;}
 if(k==='withFailureHandler'){return window.google.script.run;}
 var ok=t._ok; setTimeout(function(){ok&&ok({});},5);};}})}});
<\/script>`;

/* Nombre largo que TERMINA EN NÚMERO y cantidad que empieza por número: el de
 * su captura, letra por letra. Es el caso que hace daño; uno con el nombre
 * acabado en letra se leería bien hasta pegado. */
/* Etiquetas DISTINTAS entre sí: la vista previa deduplica por
 * nombre|estante|cantidad|pieza, así que veinte filas iguales se pintan como
 * una y no desbordan nada. Para medir el desbordamiento hacen falta veinte de
 * verdad. */
const FILAS_DISTINTAS = (n) => {
  const out = [];
  for (let i = 0; i < n; i++) out.push({
    name: 'VINEYARD13C.P1-TTPART1OF' + i, qty: 20 + i, unit: 'UNIT',
    loc: 'A3C', po: '09-5644', supplier: 'AMSCO',
    category: 'SCREEN', date: '2026-12-03', marcada: true, copies: 1
  });
  return out;
};

const FILAS = (n) => {
  const out = [];
  for (let i = 0; i < n; i++) out.push({
    name: 'VINEYARD13C.P1-TTPART1OF2', qty: i === n - 1 ? 3 : 20, unit: 'UNIT',
    loc: i === n - 1 ? 'P3C' : 'A3C', po: '09-5644', supplier: 'AMSCO',
    category: 'SCREEN', date: '2026-12-02', marcada: true, copies: 1
  });
  return out;
};

(async () => {
  let chromium;
  try { chromium = require('playwright').chromium; }
  catch (e) { console.error('playwright is not installed — run: npm install playwright'); process.exit(2); }

  const file = path.join(os.tmpdir(), 'acopio-labels-caben.html');
  fs.writeFileSync(file, SRC.replace('</head>', stub + '</head>'));

  const browser = await chromium.launch({ executablePath: CHROME });
  const errs = [];

  /* ── 1 · CABE, EN CUATRO PANTALLAS Y CON VEINTE ETIQUETAS ─────────────── */
  console.log('\n═══ 1 · EL CUADRO NO SE SALE, Y AL BOTÓN SE LLEGA ═══\n');

  /* Cuatro altos a propósito, y el de 560 no es decorativo: es un portátil con
   * la barra de marcadores y la de Apps Script encima. El de Jose en su
   * captura es 963 y YA se salía. */
  const pantallas = [
    { w: 1400, h: 963, que: 'el portátil de Jose' },
    { w: 1400, h: 700, que: 'una ventana a media altura' },
    { w: 1100, h: 560, que: 'un portátil bajo' },
    { w: 390,  h: 844, que: 'un teléfono' }
  ];

  for (const s of pantallas) {
    const p = await browser.newPage({ viewport: { width: s.w, height: s.h } });
    p.on('pageerror', e => errs.push(s.que + ': ' + e.message));
    await p.goto('file://' + file, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(500);
    await p.evaluate((filas) => { _openLabels(filas, null); }, FILAS(20));
    await p.waitForTimeout(250);

    const m = await p.evaluate(() => {
      const d   = document.querySelector('#labelsOverlay .cconfirm-dialog').getBoundingClientRect();
      const btn = document.getElementById('labelsPrintBtn').getBoundingClientRect();
      return { top: Math.round(d.top), bottom: Math.round(d.bottom),
               bTop: Math.round(btn.top), bBottom: Math.round(btn.bottom),
               bAlto: Math.round(btn.height), vh: window.innerHeight };
    });

    check('en ' + s.que + ' (' + s.w + '×' + s.h + ') el cuadro no se sale por arriba',
          m.top >= 0, m);
    check('...ni por abajo', m.bottom <= m.vh, m);
    /* Y el botón ENTERO, no su borde: uno cortado por la mitad se puede pulsar
       pero no se ve que se puede, que es lo que pasaba. */
    check('...y el botón de imprimir se ve entero',
          m.bTop >= 0 && m.bBottom <= m.vh && m.bAlto > 20, m);
    await p.close();
  }

  /* ── 1 bis · LA TIRA DE MINIATURAS NO SE DESPLAZA NUNCA ────────────
   *
   * Jose, 2/12, con dos capturas: con 3 etiquetas cabe todo; **con 4 en
   * adelante salen DOS barras** en las miniaturas, una a lo ancho y otra a lo
   * alto. Y la segunda delata la causa: *"no pone las miniaturas hacia abajo,
   * las pone hacia el lado derecho pero sólo en 1 fila e igual aparece la
   * barra vertical"*.
   *
   * Venían en cascada de `overflow-x:auto`: la barra horizontal ocupa ~15px DE
   * ALTO, se los quita a una caja medida al milímetro, y entonces tampoco cabe
   * a lo alto. Una barra creaba la otra.
   *
   * Se mide con etiquetas DISTINTAS: con veinte iguales la deduplicación deja
   * una y no se desborda nada — que es justo cómo esta prueba no habría visto
   * el fallo. */
  console.log('\n═══ 1 bis · LAS MINIATURAS NO DESBORDAN, NI A LO ANCHO NI A LO ALTO ═══\n');
  for (const s of [{ w: 1400, h: 963, que: 'el portátil de Jose' },
                   { w: 390,  h: 844, que: 'un teléfono' }]) {
    const pg = await browser.newPage({ viewport: { width: s.w, height: s.h } });
    pg.on('pageerror', e => errs.push('tira/' + s.que + ': ' + e.message));
    await pg.goto('file://' + file, { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(500);

    const medir = async (n) => {
      await pg.evaluate((filas) => { _labelsClose(); _openLabels(filas, null); }, FILAS_DISTINTAS(n));
      await pg.waitForTimeout(250);
      return pg.evaluate(() => {
        const pv = document.getElementById('labelPreview');
        const d  = document.querySelector('#labelsOverlay .cconfirm-dialog').getBoundingClientRect();
        return { ancho: pv.scrollWidth > pv.clientWidth + 1,
                 alto:  pv.scrollHeight > pv.clientHeight + 1,
                 minis: pv.querySelectorAll('.lbl-wrap').length,
                 mas:   !!pv.querySelector('.lbl-mas'),
                 altoTira: Math.round(pv.getBoundingClientRect().height),
                 altoCuadro: Math.round(d.height) };
      });
    };

    const tres   = await medir(3);
    const veinte = await medir(20);

    check('en ' + s.que + ': con 3 no hay barra a lo ancho', !tres.ancho, tres);
    check('...ni a lo alto', !tres.alto, tres);
    check('...y con VEINTE tampoco a lo ancho ← lo que Jose vio', !veinte.ancho, veinte);
    check('...ni a lo alto ← la barra que creaba la otra', !veinte.alto, veinte);
    check('...con veinte se dice cuántas quedan fuera, en vez de cortar callando',
          veinte.mas, veinte);
    /* CUÁNTAS SE ENSEÑAN DEPENDE DEL ANCHO, y eso está bien: en un teléfono
       de 390px cabe una y ya contesta «¿sale bien la etiqueta?». Lo que no
       puede pasar es que en un portátil de 1400px también se enseñe una — eso
       fue el fallo de medir con la ventana todavía escondida, donde el ancho
       da cero y la cuenta dice «cabe una» en cualquier pantalla. */
    check('...y en una pantalla ancha se enseña más de una: medir con la ventana ' +
          'escondida daba cero de ancho y «cabe una»',
          s.w < 700 ? veinte.minis >= 1 : veinte.minis >= 2, veinte);
    /* LA TIRA mide lo mismo con 3 que con 20 — el cuadro entero no, y es
       correcto: la LISTA de arriba crece hasta su tope. Lo que tenía que
       dejar de crecer sin fin es la tira, que es lo que Jose fotografió. */
    check('...y la tira de miniaturas mide LO MISMO con 3 que con 20',
          Math.abs(tres.altoTira - veinte.altoTira) <= 2,
          { tres: tres.altoTira, veinte: veinte.altoTira });
    await pg.close();
  }

  /* ── 1 ter · EL CARTEL CUENTA ETIQUETAS, NO DIBUJOS ───────────────────
   *
   * Jose, 7/12, con dos capturas y la cuenta hecha: *"arriba dice 75
   * seleccionados y abajo sólo me dan 67"*, y al desmarcar una el «+64» no se
   * movía. No había materiales repetidos: la vista previa junta las que
   * saldrían IDÉNTICAS, así que 75 etiquetas eran 67 dibujos, y desmarcar una
   * que tenía gemela no cambiaba ningún dibujo.
   *
   * Juntarlas está bien —ver ocho papeles iguales no dice nada—. Lo que
   * estaba mal era el cartel: decía «+64 more LABELS» contando dibujos, a dos
   * centímetros de un botón que decía «Print 75 labels».
   *
   * SE MIDE CON GEMELAS A PROPÓSITO. Con etiquetas todas distintas las dos
   * cuentas coinciden y esta prueba pasaría con el fallo puesto. */
  console.log('\n═══ 1 ter · LO QUE SE VE MÁS LO QUE FALTA ES LO QUE SE IMPRIME ═══\n');
  {
    const pg = await browser.newPage({ viewport: { width: 1345, height: 965 } });
    pg.on('pageerror', e => errs.push('cartel: ' + e.message));
    await pg.goto('file://' + file, { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(500);

    /* 59 distintas + 8 pares idénticos = 75 etiquetas y 67 dibujos. Los
       mismos números de su captura. */
    await pg.evaluate(() => {
      const filas = [];
      for (let i = 0; i < 59; i++) filas.push({ name:'MAT ' + i, qty:10 + i, unit:'UNIT',
        loc:'A3C', po:'P1', supplier:'S', category:'SCREEN', date:'2026-12-07',
        marcada:true, copies:1 });
      for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++)
        filas.push({ name:'GEMELA ' + i, qty:5, unit:'UNIT', loc:'B1A', po:'P1',
          supplier:'S', category:'SCREEN', date:'2026-12-07', marcada:true, copies:1 });
      _openLabels(filas, null);
    });
    await pg.waitForTimeout(300);

    const cuadra = () => pg.evaluate(() => {
      const pv  = document.getElementById('labelPreview');
      const mas = pv.querySelector('.lbl-mas');
      return { vistas: pv.querySelectorAll('.lbl-wrap').length,
               cartel: mas ? parseInt(mas.textContent.replace(/[^0-9]/g, ''), 10) : 0,
               boton:  parseInt(document.getElementById('labelsPrintBtn')
                         .textContent.replace(/[^0-9]/g, ''), 10) };
    });

    const todas = await cuadra();
    check('con 75 etiquetas y 67 dibujos, el botón dice 75', todas.boton === 75, todas);
    check('...y lo que se ve más lo que falta da 75, no 67 ← la queja de Jose',
          todas.vistas + todas.cartel === todas.boton, todas);

    /* Y QUE SE MUEVA AL DESMARCAR, que es lo que él vio quedarse quieto.
       Se desmarca una GEMELA: con el fallo puesto, el dibujo seguía ahí y el
       número no cambiaba. */
    await pg.evaluate(() => {
      document.querySelectorAll('#labelsList input[data-lbl]')[60].checked = false;
      _labelsRedraw();
    });
    await pg.waitForTimeout(200);
    const menos = await cuadra();
    check('al desmarcar UNA GEMELA el botón baja a 74', menos.boton === 74, menos);
    check('...y el cartel baja con él ← se quedaba quieto', menos.cartel === todas.cartel - 1,
          { antes: todas.cartel, ahora: menos.cartel });
    check('...y la suma sigue cuadrando', menos.vistas + menos.cartel === menos.boton, menos);
    await pg.close();
  }

  /* ── 2 · EL NOMBRE Y LA DESCRIPCIÓN, EN RENGLONES DISTINTOS ───────────── */
  console.log('\n═══ 2 · «1OF2» Y «20 UNIT» NO PUEDEN LEERSE COMO «1OF220» ═══\n');

  const p = await browser.newPage({ viewport: { width: 1400, height: 963 } });
  p.on('pageerror', e => errs.push('renglones: ' + e.message));
  await p.goto('file://' + file, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(500);
  await p.evaluate((filas) => { _openLabels(filas, null); }, FILAS(9));
  await p.waitForTimeout(250);

  const reng = await p.evaluate(() => {
    const fila = document.querySelector('#labelsList .lbl-row');
    const n = fila.querySelector('.lbl-row-name').getBoundingClientRect();
    const s = fila.querySelector('.lbl-row-sub').getBoundingClientRect();
    const px = (el, prop) => parseFloat(getComputedStyle(el)[prop]);
    return {
      nTop: Math.round(n.top), nBottom: Math.round(n.bottom),
      sTop: Math.round(s.top), sIzq: Math.round(s.left), nIzq: Math.round(n.left),
      nSize: px(fila.querySelector('.lbl-row-name'), 'fontSize'),
      sSize: px(fila.querySelector('.lbl-row-sub'),  'fontSize')
    };
  });

  check('la descripción empieza MÁS ABAJO que el nombre, no a su lado',
        reng.sTop >= reng.nBottom - 1, reng);
  check('...y empieza en el mismo margen izquierdo: es la misma fila, no una nueva',
        Math.abs(reng.sIzq - reng.nIzq) <= 1, reng);
  check('...y es más pequeña que el nombre, que es lo que Jose pidió',
        reng.sSize < reng.nSize, { nombre: reng.nSize, descripcion: reng.sSize });

  /* Y LA PRUEBA DE QUE NO SE LEEN PEGADOS, dicha como se lee: el texto visible
     de la fila tiene que llevar un corte entre «1OF2» y «20». */
  const pegado = await p.evaluate(() =>
    document.querySelector('#labelsList .lbl-row .lbl-row-body').innerText);
  /* Se quitan los espacios y las tabulaciones, NO los saltos de línea — el
     salto es justo lo que se está midiendo. La primera versión de esto
     limpiaba `\s+` entero, o sea que convertía el arreglo en el fallo y
     fallaba con el producto bien. */
  check('en el texto de la fila no aparece «1OF220»',
        !/1OF220/.test(pegado.replace(/[ \t]+/g, '')), pegado.slice(0, 60));

  await p.close();

  console.log('\n═══ 3 · SIN ERRORES DE JAVASCRIPT ═══\n');
  check('ninguna de las cinco pantallas lanzó un error', errs.length === 0, errs);

  await browser.close();
  console.log(fails.length
    ? '\n✗ ' + fails.length + ' fallos · ' + ok + ' comprobaciones\n'
    : '\n✓ todo bien · ' + ok + ' comprobaciones\n');
  process.exit(fails.length ? 1 : 0);
})();
