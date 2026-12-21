// LA SUGERENCIA DEL NAVEGADOR QUE NO ES NUESTRA.
//
// Jose, 14/12, vídeo 1: *"la app o el navegador me ofrecen una opción al nombre
// que escribo en la ventana de salida, pero no hace nada, solo aparece y al
// darle clic no hace nada; esa hay que eliminarla totalmente de toda la app ya
// que no sirve."*
//
// Tenía razón en de quién es, y en que no servía. En el vídeo se ven las dos
// cajas a la vez: la nuestra —blanca, con cuánto hay y en qué estante— y encima
// una burbuja oscura de Chrome con el nombre repetido.
//
// ── Y NO ES EL `datalist`, QUE YA SE ARREGLÓ ────────────────────────────────
//
// El 22/10 Jose vio DOS listas y se arregló entonces: `_listaNavegador` le quita
// el atributo `list` al campo mientras nuestra caja está puesta. Eso sigue en
// pie. Lo que quedaba es otra cosa, con otro interruptor: el AUTORRELLENO, que
// recuerda lo que se escribió antes en un campo. No lo gobierna `list`, lo
// gobierna `autocomplete`.
//
// Y "no hace nada" porque sí hace algo: rellena el campo con el mismo texto que
// ya estaba. Desde fuera es indistinguible de un clic perdido.
//
// ── POR QUÉ ESTO ES UNA PUERTA Y NO UNA LISTA ───────────────────────────────
//
// Eran 103 campos. Escribir aquí cuáles son sería la lista a mano de siempre —
// la que `tools/andamio.js` cuenta que no se mantiene— y el campo que alguien
// añada mañana nacería sin el atributo y sin que nada lo dijera. Así que no se
// listan: se exige que NINGUNO quede fuera, y el que nazca sin él sale por su
// nombre.
//
// ── LO QUE SE DEJA FUERA, A PROPÓSITO ───────────────────────────────────────
//
//   `email` y `password`  — ahí el autorrelleno es una ayuda de verdad: es la
//                           pantalla de entrar, y nadie quiere teclear su
//                           correo cada mañana.
//   `date`                — el navegador no ofrece autorrelleno en un
//                           calendario; ponerlo sería ruido en el diff.
//   `checkbox` `radio` `file` `hidden` `range` — no se escribe nada en ellos.
//
// Uso:  node tools/test-sin-autorrelleno.js

const A = require('./andamio.js');
const m = A.marcador('sin autorrelleno');

const HTML = A.fuente('html');

/* El atributo se busca en el TEXTO del archivo y no en un navegador: estos
 * campos nacen de dos sitios —el HTML de la página y las plantillas que el
 * propio código escribe— y los dos están aquí dentro. Montar una página de
 * prueba sólo vería los primeros. */
const TAGS = HTML.match(/<input\b[^>]*>/g) || [];

function tipo(t) {
  const m2 = /type=["']?(\w+)/.exec(t);
  return m2 ? m2[1] : 'text';          // sin type, un input es de texto
}

const DEBEN   = ['text', 'number'];
const EXENTOS = ['email', 'password', 'date', 'checkbox', 'radio', 'file', 'hidden', 'range'];

m.seccion('ningún campo donde se escribe queda con el autorrelleno puesto');
{
  const deben = TAGS.filter(t => DEBEN.indexOf(tipo(t)) !== -1);
  m.check('hay campos que mirar (si esto cae, el detector dejó de ver)',
    deben.length > 50, deben.length);

  const sinEl = deben.filter(t => t.indexOf('autocomplete') === -1);
  /* El informe nombra hasta tres y dice cuántos van: una lista de cuarenta en
   * la salida de la suite no se lee, y con tres basta para encontrarlos. */
  m.check('todos llevan autocomplete',
    sinEl.length === 0,
    sinEl.length ? { cuantos: sinEl.length, ejemplos: sinEl.slice(0, 3) } : null);

  const mal = deben.filter(t => /autocomplete=["']?(on|true)["']?/.test(t));
  m.check('...y ninguno lo lleva encendido', mal.length === 0, mal.slice(0, 3));
}

m.seccion('y donde sí sirve se deja en paz');
{
  /* Un `autocomplete="off"` en el correo de la pantalla de entrar le quitaría a
   * Jose y a los suyos una ayuda de verdad, todas las mañanas. Esta
   * comprobación es la que impide que un barrido futuro lo "arregle". */
  const correos = TAGS.filter(t => tipo(t) === 'email');
  m.check('hay campos de correo en la app', correos.length > 0, correos.length);
  m.check('y el autorrelleno sigue encendido en ellos',
    correos.every(t => t.indexOf('autocomplete') === -1),
    correos.filter(t => t.indexOf('autocomplete') !== -1).slice(0, 3));
}

m.seccion('la otra lista, la del navegador, sigue sin poder salir');
{
  /* Son dos interruptores distintos para dos listas distintas —el autorrelleno
   * lo gobierna `autocomplete`, el desplegable lo gobierna `list`— y perder uno
   * mientras se arregla el otro es exactamente cómo vuelve un fallo viejo. Aquí
   * sólo se comprueba que el segundo sigue en pie; lo que hace, y en los 34
   * campos, lo mide test-la-lista-del-navegador-se-fue.js. */
  const src = A.sinComentarios(HTML);
  m.check('sigue habiendo quien le quite el atributo `list` a un campo',
    /removeAttribute\(['"]list['"]\)/.test(src));
  m.check('...y `_checkStockSuggest` sigue conmutando la ayuda de nombres',
    /_ayudaDeNombres\(/.test(A.fnSrc(src, '_checkStockSuggest') || ''));
}

m.fin();
