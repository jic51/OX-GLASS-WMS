// Tres tarjetas, una decisión cada una, y las dos cifras de Pro juntas.
//
// Jose, 28/12: *"vamos a mejorar toda esta sección haciendo 3 tarjetas para
// los precios y poniendo el básico como primero… y pondremos lo del precio
// mensual dentro de las tarjetas… y lo de contact us al abajo como una opción
// final."*
//
// Antes eran CUATRO cajas, y las dos del medio eran el MISMO producto partido
// en dos facturas: «instalación, una vez» en una y «soporte y actualizaciones»
// en otra. Para saber qué cuesta Pro había que leer dos cajas y sumarlas de
// cabeza. Esta prueba existe para que no vuelva a partirse.
//
// LO QUE MIDE, Y POR QUÉ CADA COSA:
//
//   1. Que son TRES, en su orden, y que la del medio es la señalada. Una
//      cuarta tarjeta es justo lo que acabamos de quitar.
//   2. Que las dos cifras de Pro están en LA MISMA tarjeta. Ésta es la
//      petición, dicha como una medida.
//   3. Que las dos tarjetas de fuera cuadran fila por fila. Yo escribí esta
//      sección y la medí en español, donde los tres títulos caben en una
//      línea, y daba cuadrado. En inglés «More than one warehouse» ocupa dos
//      y el precio de esa tarjeta caía medio renglón por debajo del de su
//      vecina. POR ESO TODO SE MIDE EN LOS DOS IDIOMAS: un idioma que cuadra
//      no dice nada del otro.
//   4. Que cada tarjeta tiene UNA acción, que lleva a algún sitio de verdad y
//      que se puede pulsar con el pulgar.
//   5. Que «contact us» está DEBAJO de las tres y no es una cuarta tarjeta.
//   6. Que las tres cifras son las mismas en la página, en la página de
//      detalle y en el documento de pagos. El fallo ya pasó: la página
//      publicada estuvo semanas en «$400 + $39/mes» porque se actualizó un
//      archivo y no el otro.
//
// Uso:  node tools/test-tres-tarjetas-de-precio.js [path/to/landing/acopio.html]

const fs = require('fs'), path = require('path'), os = require('os');
const ROOT   = path.join(__dirname, '..');
const SRC    = process.argv[2] || path.join(ROOT, 'landing', 'acopio.html');
const CHROME = process.env.CHROME_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

// Las tres cifras, escritas UNA vez. Si Jose cambia un precio, se cambia aquí
// y la prueba dice todos los sitios que se quedaron atrás.
const CIFRAS   = { instalacion: '$500', mes: '$49', anio: '$490' };
// Las que ya no son. Ninguna puede seguir viva en ninguna de las tres fuentes.
const VIEJAS   = ['$400', '$39', '$45/'];

const fails = [];
function check(nombre, got, want) {
  if (JSON.stringify(got) !== JSON.stringify(want))
    fails.push(nombre + ': esperaba ' + JSON.stringify(want) + ', obtuve ' + JSON.stringify(got));
  else console.log('  ok   ' + nombre);
}

(async () => {
  let chromium;
  try { chromium = require('playwright').chromium; }
  catch (e) { console.error('playwright no está instalado — npm install playwright'); process.exit(2); }

  const file = path.join(os.tmpdir(), 'acopio-precio.html');
  fs.writeFileSync(file, fs.readFileSync(SRC, 'utf8'));

  const browser = await chromium.launch({ executablePath: CHROME });

  // Lo que el navegador mide de la sección. Se llama con la página ya en el
  // idioma que toca, para poder repetirlo tal cual en el otro.
  const leer = () => {
    const grid  = document.querySelector('#price .price-grid');
    if (!grid) return { hayGrid: false };
    const base  = grid.getBoundingClientRect().top;
    const cards = [...grid.children];
    const txt   = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
    return {
      hayGrid: true,
      n: cards.length,
      // La tarjeta señalada: la que lleva la insignia.
      señaladas: cards.map((c, i) => c.querySelector('.pick') ? i : -1).filter(i => i >= 0),
      tarjetas: cards.map(c => {
        const k   = c.querySelector('.k');
        const v   = c.querySelector('.v');
        const a   = c.querySelector('.act a');
        const r   = c.getBoundingClientRect();
        const t   = txt(c);
        const top = e => e ? Math.round(e.getBoundingClientRect().top - base) : null;
        return {
          nombre: k ? txt(k) : null,
          texto: t,
          // Cada cifra, dicha por la tarjeta que la dice.
          cifras: (t.match(/\$[0-9][0-9,]*/g) || []),
          acciones: c.querySelectorAll('.act a').length,
          href: a ? a.getAttribute('href') : null,
          altoBoton: a ? Math.round(a.getBoundingClientRect().height) : null,
          // Las filas, medidas desde el borde de arriba de la rejilla para
          // que comparar dos tarjetas sea comparar dos números.
          filaNombre: top(k),
          filaPrecio: top(v),
          filaTop:    Math.round(r.top - base),
          finBoton:   a ? Math.round(a.getBoundingClientRect().bottom - base) : null,
          desborda:   r.right > window.innerWidth + 1 || r.left < -1
        };
      }),
      // El contacto final: debajo de la rejilla, y no dentro de ella.
      final: (function () {
        const f = document.querySelector('#price .price-final');
        if (!f) return null;
        const a = f.querySelector('a');
        return {
          debajo: f.getBoundingClientRect().top > grid.getBoundingClientRect().bottom,
          dentroDeLaRejilla: grid.contains(f),
          href: a ? a.getAttribute('href') : null
        };
      })()
    };
  };

  for (const vista of [{ w: 1280, h: 900, n: 'escritorio' },
                       { w: 1000, h: 900, n: 'la fila más estrecha' },
                       { w: 390,  h: 844, n: 'teléfono' }]) {
    const page = await browser.newPage({ viewport: { width: vista.w, height: vista.h } });
    await page.goto('file://' + file);
    // `.rise` arranca en opacity:0 y se enciende al entrar en pantalla. Sin
    // esto, una tarjeta que todavía no ha entrado se mide como si no
    // estuviera — y la primera captura que hice de esta sección salió con un
    // hueco donde iba la tercera, por exactamente eso.
    await page.evaluate(() => document.querySelectorAll('.rise').forEach(e => e.classList.add('in')));

    for (const idioma of ['en', 'es']) {
      await page.evaluate(l => acopioApplyLang(l), idioma);
      const r = await page.evaluate(leer);
      const et = ' [' + vista.n + ' · ' + idioma + ']';

      if (!r.hayGrid) { fails.push('no hay sección de precio' + et); continue; }

      console.log('\n═══ ' + vista.n + ' · ' + idioma + ' ═══\n');

      check('son tres tarjetas, ni dos ni cuatro' + et, r.n, 3);
      check('la del medio es la señalada, y es la única' + et, r.señaladas, [1]);

      const [basica, pro, muchas] = r.tarjetas;

      // 2· LAS DOS CIFRAS DE PRO, EN LA MISMA TARJETA. Esto es la petición.
      check('la gratis va primera y su precio es cero' + et,
        basica.cifras.indexOf('$0') !== -1, true);
      check('la tarjeta de Pro dice el mes' + et, pro.cifras.indexOf(CIFRAS.mes) !== -1, true);
      check('...y la instalación, en la MISMA tarjeta' + et,
        pro.cifras.indexOf(CIFRAS.instalacion) !== -1, true);
      check('...y el año, para quien prefiera pagarlo de una' + et,
        pro.cifras.indexOf(CIFRAS.anio) !== -1, true);
      // La otra mitad: que no haya vuelto a partirse en dos tarjetas.
      check('ninguna otra tarjeta cobra nada — un producto, una tarjeta' + et,
        r.tarjetas.filter(t => t.cifras.indexOf(CIFRAS.instalacion) !== -1 ||
                               t.cifras.indexOf(CIFRAS.mes) !== -1).length, 1);
      check('la tercera no pone precio: invita a hablar' + et, muchas.cifras, []);

      // 4· UNA ACCIÓN POR TARJETA, Y QUE LLEVE A ALGO.
      check('cada tarjeta tiene exactamente una acción' + et,
        r.tarjetas.map(t => t.acciones), [1, 1, 1]);
      check('la de la gratis es la plantilla de verdad' + et,
        /docs\.google\.com\/spreadsheets\/.*\/copy$/.test(basica.href || ''), true);
      check('las otras dos llevan al formulario' + et,
        [pro.href, muchas.href], ['#contact', '#contact']);
      // Un botón que no se puede pulsar con el pulgar es un botón que no está.
      check('los tres botones se pueden pulsar con el pulgar' + et,
        r.tarjetas.map(t => t.altoBoton >= 40), [true, true, true]);

      check('ninguna tarjeta se sale de la pantalla' + et,
        r.tarjetas.map(t => t.desborda), [false, false, false]);

      // 5· EL CONTACTO FINAL, DEBAJO Y FUERA.
      check('hay una última opción de contacto' + et, !!r.final, true);
      if (r.final) {
        check('...debajo de las tres tarjetas' + et, r.final.debajo, true);
        check('...y no es una cuarta tarjeta' + et, r.final.dentroDeLaRejilla, false);
        check('...y lleva al formulario' + et, r.final.href, '#contact');
      }

      // 3· LAS DOS DE FUERA CUADRAN FILA POR FILA.
      //
      // La del medio va levantada a propósito, así que no entra en esta
      // comparación: lo que no puede pasar es que la primera y la tercera,
      // que están a la misma altura, lleven el nombre o el precio a alturas
      // distintas. 1px de margen es el redondeo del navegador; el fallo que
      // esto caza eran 27.
      // Y SÓLO CUANDO ESTÁN EN FILA. En una columna las tarjetas van una
      // debajo de otra, así que «a la misma altura» no quiere decir nada y
      // comparar da falso siempre. Lo escribí sin esta condición y la prueba
      // salió roja en el teléfono por un defecto que no existe — la misma
      // familia que medir si algo se ve con su pantalla cerrada.
      const cuadran = (a, b, campo) => Math.abs(a[campo] - b[campo]) <= 1;
      if (vista.w > 940) {
        check('la primera y la tercera llevan el nombre a la misma altura' + et,
          cuadran(basica, muchas, 'filaNombre'), true);
        check('...y el precio a la misma altura' + et,
          cuadran(basica, muchas, 'filaPrecio'), true);
        check('...y el botón acaba a la misma altura' + et,
          cuadran(basica, muchas, 'finBoton'), true);
        check('la del medio va levantada sobre sus vecinas' + et,
          pro.filaTop < basica.filaTop, true);
      } else {
        // En una columna no hay nada que levantar, y un margen negativo
        // montaría una tarjeta encima de otra.
        check('en una columna ninguna tarjeta se monta sobre otra' + et,
          r.tarjetas.map(t => t.filaTop).every((v, i, a) => i === 0 || v > a[i - 1]), true);
      }
    }
    await page.close();
  }

  await browser.close();

  // 6· LAS TRES CIFRAS, EN LOS TRES SITIOS QUE LAS DICEN.
  console.log('\n═══ el precio dice lo mismo en todas partes ═══\n');

  const FUENTES = {
    'landing/acopio.html':          fs.readFileSync(SRC, 'utf8'),
    'landing/acopio-overview.html': fs.readFileSync(path.join(ROOT, 'landing', 'acopio-overview.html'), 'utf8'),
    'docs/SOPORTE-Y-PAGOS.md':      fs.readFileSync(path.join(ROOT, 'docs', 'SOPORTE-Y-PAGOS.md'), 'utf8')
  };
  Object.keys(FUENTES).forEach(f => {
    check(f + ' dice las tres cifras',
      Object.keys(CIFRAS).filter(k => FUENTES[f].indexOf(CIFRAS[k]) === -1), []);
    check('...y ninguna de las viejas',
      VIEJAS.filter(v => FUENTES[f].indexOf(v) !== -1), []);
  });

  if (fails.length) { console.error('\nFALLOS:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.log('\n✓ ' + 'tres tarjetas de precio: ok');
})();
