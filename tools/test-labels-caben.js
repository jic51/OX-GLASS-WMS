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
