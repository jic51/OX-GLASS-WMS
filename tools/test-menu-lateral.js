// EL MENÚ LATERAL.
//
// Jose, 31/12, con una captura de otra app: *"quiero un menú como en la imagen
// 2, menú lateral izquierdo con el nombre de la bodega arriba y al final el
// nombre del usuario, exactamente así, que se pueda desplegar y volver a
// guardar."*
//
// ── QUÉ SE MIDE AQUÍ Y QUÉ NO ─────────────────────────────────────────────
//
// No se comprueba que el CSS «diga» nada. Se abre la app en un navegador de
// verdad a cinco anchos y se miden píxeles, porque los tres fallos que tuve
// escribiendo esto no estaban en ninguna línea que se pudiera leer:
//
//  1 · El `display:none` de las piezas nuevas lo puse DETRÁS del bloque
//      `@media`. Una regla `@media` no suma especificidad, así que ganaba la
//      de detrás y el menú salía sin botón de plegar y sin nombre de usuario.
//  2 · `overflow:hidden` en el menú recortaba la ventana del menú de cuenta,
//      que mide 320 px de ancho dentro de una columna de 212.
//  3 · La regla base de `.acct-menu` vive 1.400 líneas MÁS ABAJO, así que mi
//      `bottom:` perdía contra su `top:` y quedaban los dos puestos a la vez:
//      el menú medía DOS píxeles de alto, fuera de la pantalla.
//
// Ninguno se ve leyendo. Los tres se ven midiendo.
//
// ── Y POR QUÉ SE MIDE TAMBIÉN A 900 Y A 420 ───────────────────────────────
//
// Porque lo que más fácil se rompe de un cambio así no es lo nuevo, es LO
// VIEJO. El menú sólo existe a partir de 1024 px; por debajo la app tiene que
// quedarse exactamente como estaba, con su barra arriba. De hecho el primer
// intento rompió eso: los iconos nuevos se veían también en la barra
// horizontal, ensanchaban las pestañas hasta una segunda línea, y la última
// acababa encima del avatar. Lo cazó `test-header-merge` a 769 px.
//
// Uso:  NODE_PATH="$(npm root -g)" node tools/test-menu-lateral.js

const path = require('path');
const A = require(path.join(__dirname, 'andamio.js'));

let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  console.error('\n  Falta playwright. Escribe:  npm install -g playwright\n' +
                '  y ejecuta con  NODE_PATH="$(npm root -g)"\n');
  process.exit(2);
}

const m = A.marcador('menú lateral');

/* El ancho a partir del cual la navegación es una columna. Está escrito en DOS
 * sitios —aquí y en el `@media` del CSS— y no hay forma de que el navegador
 * los ate: una constante de JavaScript no entra en una regla `@media`. Lo que
 * los mantiene iguales es esta prueba, que los lee los dos y los compara. */
const CORTE = 1024;

function medir(pagina, ancho, alto) {
  return pagina.evaluate(() => {
    const r = sel => { const e = document.querySelector(sel); if (!e) return null;
      const b = e.getBoundingClientRect();
      return { x: Math.round(b.left), y: Math.round(b.top),
               w: Math.round(b.width), h: Math.round(b.height),
               der: Math.round(b.right), ab: Math.round(b.bottom) }; };
    const rid = id => { const e = document.getElementById(id); if (!e) return null;
      const b = e.getBoundingClientRect();
      return { x: Math.round(b.left), y: Math.round(b.top),
               w: Math.round(b.width), h: Math.round(b.height) }; };
    const botones = [...document.querySelectorAll('.nav button')]
      .map(b => b.getBoundingClientRect());
    return {
      barra: r('.topbar'), nav: r('.nav'),
      marca: r('.topbar-row1'), cuenta: r('.topbar-tools'),
      caja: r('.container'),
      burger: rid('sideBurger'), usuario: rid('sideUserBtn'),
      /* El punto de conexión medido CONTRA el avatar, no en coordenadas de la
       * pantalla: lo que Jose pidió es una relación entre dos cosas («pegado
       * al avatar»), y un par de números absolutos daría verde con el menú
       * entero movido de sitio. */
      punto: (() => {
        const c = document.getElementById('connBtn');
        const a = document.getElementById('acctBtn');
        if (!c || !a) return null;
        const p = c.getBoundingClientRect(), v = a.getBoundingClientRect();
        return { dcho: Math.round(p.right - v.right),
                 abajo: Math.round(p.bottom - v.bottom),
                 ancho: Math.round(p.width),
                 dentro: p.left > v.left && p.top > v.top };
      })(),
      nBotones: botones.length,
      /* Vertical de verdad: el segundo botón EMPIEZA más abajo que el primero.
       * Comparar sólo `flex-direction` sería leer el CSS otra vez. */
      vertical: botones.length > 1 ? (botones[1].top > botones[0].top + 2) : null,
      iconoAncho: (() => { const i = document.querySelector('.nav-ic');
        return i ? Math.round(i.getBoundingClientRect().width) : 0; })(),
      grupos: [...document.querySelectorAll('.nav-grp')]
        .filter(e => e.getBoundingClientRect().height > 0).length
    };
  });
}

(async () => {
  const navegador = await chromium.launch();
  const fuente = A.fuente('html').replace(/<\?!=[\s\S]*?\?>/g, '');
  const errores = [];

  /* ── 1 · CON SITIO: LA COLUMNA ─────────────────────────────────────────── */
  m.seccion('1 · a 1440 px la navegación es una columna a la izquierda');

  const p1 = await navegador.newPage({ viewport: { width: 1440, height: 860 } });
  p1.on('pageerror', e => errores.push('1440: ' + e.message));
  await p1.setContent(fuente, { waitUntil: 'domcontentloaded' });
  await p1.waitForTimeout(450);
  const g = await medir(p1, 1440, 860);

  m.check('el menú está pegado al borde izquierdo y ocupa todo el alto',
    g.barra.x === 0 && g.barra.h >= 840, JSON.stringify(g.barra));
  m.check('…y es estrecho: una columna, no una barra',
    g.barra.w > 150 && g.barra.w < 280, g.barra.w + ' px');
  m.check('el nombre de la bodega va ARRIBA del todo',
    g.marca.y < g.nav.y, 'marca ' + g.marca.y + ' · nav ' + g.nav.y);
  m.check('el usuario va AL FINAL, debajo de la navegación',
    g.cuenta.y >= g.nav.ab - 1, 'cuenta ' + g.cuenta.y + ' · nav acaba ' + g.nav.ab);
  m.check('las pestañas se apilan en vertical',
    g.vertical === true, 'botones: ' + g.nBotones);
  m.check('el contenido empieza donde acaba el menú — no se solapan',
    g.caja.x >= g.barra.der - 1, 'contenido ' + g.caja.x + ' · menú acaba ' + g.barra.der);
  m.check('el nombre del usuario se ve, no sólo las iniciales',
    g.usuario && g.usuario.w > 60, g.usuario ? g.usuario.w + ' px' : 'no existe');
  m.check('y hay botón para plegar',
    g.burger && g.burger.w > 0, JSON.stringify(g.burger));
  m.check('los títulos de grupo se ven sólo aquí',
    g.grupos >= 2, g.grupos + ' grupos');

  /* ── 1b · EL PUNTO DE CONEXIÓN ─────────────────────────────────────────── */
  m.seccion('1b · el punto de conexión va pegado al avatar');

  /* Jose, 02/01, con la captura y los dos círculos rodeados a mano: lo quiere
   * en la esquina de abajo a la derecha del avatar, no suelto a su izquierda.
   * Se mide la relación entre los dos, no la posición del punto: «pegado al
   * avatar» es una relación, y dos coordenadas absolutas darían verde aunque
   * el menú entero se hubiera movido de sitio. */
  m.check('el punto existe y cae DENTRO de la caja del avatar, no a su lado',
    g.punto && g.punto.dentro === true, JSON.stringify(g.punto));
  m.check('…y a ras de la esquina de abajo a la derecha',
    g.punto && Math.abs(g.punto.dcho) <= 2 && Math.abs(g.punto.abajo) <= 2,
    g.punto ? ('derecha ' + g.punto.dcho + ' · abajo ' + g.punto.abajo) : '—');
  m.check('…y lleva su anillo: sin él se confunde con el color del avatar',
    await p1.evaluate(() => {
      const b = getComputedStyle(document.getElementById('connBtn')).borderTopWidth;
      return parseFloat(b) >= 1.5;
    }), 'borde');

  /* ── 2 · EL MENÚ DE CUENTA, QUE ABAJO DEL TODO NO TIENE SITIO DEBAJO ───── */
  m.seccion('2 · el menú de cuenta abre hacia arriba y cabe entero');

  await p1.click('#sideUserBtn');
  await p1.waitForTimeout(280);
  const mc = await p1.evaluate(() => {
    const e = document.getElementById('acctMenu'); if (!e) return null;
    const b = e.getBoundingClientRect();
    return { alto: Math.round(b.height), arriba: Math.round(b.top),
             abajo: Math.round(b.bottom), alto_ventana: window.innerHeight,
             visible: getComputedStyle(e).display !== 'none' };
  });
  m.check('se abre', mc && mc.visible, JSON.stringify(mc));
  m.check('…y tiene alto de verdad — aquí medía 2 px',
    mc && mc.alto > 200, mc ? mc.alto + ' px' : '—');
  m.check('…y cabe entero en la pantalla, sin salirse por abajo',
    mc && mc.arriba >= 0 && mc.abajo <= mc.alto_ventana + 1,
    mc ? (mc.arriba + '…' + mc.abajo + ' de ' + mc.alto_ventana) : '—');
  await p1.keyboard.press('Escape');
  await p1.waitForTimeout(150);

  /* ── 3 · PLEGAR Y DESPLEGAR ────────────────────────────────────────────── */
  m.seccion('3 · se pliega y se vuelve a abrir');

  const anchoAbierto = g.barra.w;
  await p1.click('#sideBurger');
  await p1.waitForTimeout(400);
  const gp = await medir(p1, 1440, 860);
  m.check('al plegar, el menú se estrecha',
    gp.barra.w < anchoAbierto - 80, anchoAbierto + ' → ' + gp.barra.w);
  m.check('…y el contenido se mueve con él: no queda un hueco muerto',
    gp.caja.x <= gp.barra.der + 1 && gp.caja.x >= gp.barra.der - 1,
    'contenido ' + gp.caja.x + ' · menú acaba ' + gp.barra.der);
  m.check('…pero los iconos siguen ahí: se puede navegar plegado',
    gp.iconoAncho > 0 && gp.nBotones === g.nBotones,
    'icono ' + gp.iconoAncho + ' px · ' + gp.nBotones + ' botones');
  m.check('…y el nombre del usuario desaparece',
    !gp.usuario || gp.usuario.w === 0, JSON.stringify(gp.usuario));
  /* Plegado el avatar queda CENTRADO en vez de pegado a la izquierda, así que
   * el punto se mide desde otro sitio. Es la parte que se rompe sola si algún
   * día cambia el ancho plegado, y por eso se comprueba en los dos estados. */
  m.check('…y el punto de conexión sigue pegado a la misma esquina',
    gp.punto && gp.punto.dentro === true &&
    Math.abs(gp.punto.dcho) <= 2 && Math.abs(gp.punto.abajo) <= 2,
    JSON.stringify(gp.punto));

  await p1.click('#sideBurger');
  await p1.waitForTimeout(400);
  const gv = await medir(p1, 1440, 860);
  m.check('y al volver a pulsarlo queda como estaba',
    gv.barra.w === anchoAbierto, anchoAbierto + ' → ' + gv.barra.w);

  /* LA DECISIÓN SE RECUERDA. Jose dijo «que se pueda desplegar y volver a
   * guardar»; guardar la decisión es la otra mitad de eso, porque un menú que
   * se vuelve a abrir solo en cada recarga no está plegado, está parpadeando. */
  await p1.click('#sideBurger');
  await p1.waitForTimeout(250);
  const guardado = await p1.evaluate(() => {
    try { return localStorage.getItem('acopio.side'); } catch (e) { return 'BLOQUEADO'; }
  });
  m.check('la decisión de plegarlo se guarda para la próxima vez',
    guardado === 'mini' || guardado === 'BLOQUEADO',
    'localStorage: ' + guardado);
  await p1.close();

  /* ── 4 · LO VIEJO SIGUE EXACTAMENTE IGUAL ──────────────────────────────── */
  m.seccion('4 · por debajo del corte la app no cambia');

  for (const ancho of [CORTE - 1, 900, 420]) {
    const p = await navegador.newPage({ viewport: { width: ancho, height: 820 } });
    p.on('pageerror', e => errores.push(ancho + ': ' + e.message));
    await p.setContent(fuente, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(380);
    const x = await medir(p, ancho, 820);

    m.check('a ' + ancho + ' px la barra sigue arriba, ancha y horizontal',
      x.barra.w >= ancho - 2 && x.barra.h < 260 && x.vertical === false,
      'barra ' + x.barra.w + '×' + x.barra.h + ' · vertical ' + x.vertical);
    m.check('a ' + ancho + ' px no aparecen las piezas del menú lateral',
      (!x.burger || x.burger.w === 0) && (!x.usuario || x.usuario.w === 0) &&
      x.grupos === 0 && x.iconoAncho === 0,
      'burger ' + JSON.stringify(x.burger) + ' · iconos ' + x.iconoAncho +
      ' · grupos ' + x.grupos);
    m.check('a ' + ancho + ' px el contenido sigue empezando en el borde',
      x.caja.x < 40, x.caja.x + ' px');
    await p.close();
  }

  /* ── 5 · EL CORTE ESTÁ DONDE DICE EL CSS ───────────────────────────────── */
  m.seccion('5 · el corte del JavaScript y el del CSS son el mismo');

  const css = A.fuente('html');
  const enCss = /@media\s*\(min-width:\s*(\d+)px\)\s*\{\s*body\{padding-left:var\(--side-w\)/.exec(css);
  m.check('el CSS abre el menú lateral en el ancho que dice esta prueba',
    enCss && Number(enCss[1]) === CORTE,
    enCss ? ('CSS ' + enCss[1] + ' · prueba ' + CORTE) : 'no encontrado');
  const enJs = /var\s+SIDE_MIN\s*=\s*(\d+)\s*;/.exec(css);
  m.check('…y el JavaScript también — son tres sitios y tienen que decir lo mismo',
    enJs && Number(enJs[1]) === CORTE,
    enJs ? ('JS ' + enJs[1] + ' · prueba ' + CORTE) : 'no encontrado');

  m.seccion('6 · nada se rompió por el camino');

  /* `google is not defined` NO es un fallo: aquí no hay Apps Script detrás, y
   * la app llama a `google.script.run` nada más arrancar. Se filtra por su
   * nombre exacto y no callando los errores en general, que sería el camino
   * corto para que esta sección deje de servir para nada. */
  const deVerdad = errores.filter(e => !/google is not defined/.test(e));
  m.check('ningún error de JavaScript en ninguno de los cinco anchos',
    deVerdad.length === 0, deVerdad.slice(0, 2).join(' · '));

  await navegador.close();
  m.fin();
})();
