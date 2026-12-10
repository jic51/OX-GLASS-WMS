// LO QUE EL MOTOR CALCULA TIENE QUE LLEGAR AL NAVEGADOR.
//
// `addMovementsBatch_` calcula `stockAfter` desde la v12.24: las cifras de
// después de guardar, para que la pantalla no tenga que preguntarlas otra vez.
// En la v12.49 se descubrió que las TRES envolturas de entrada, salida y
// traslado **no las pasaban**: el navegador llamaba a
// `_aplicarStockDelServidor(res)`, recibía `undefined` y se salía por la
// primera línea. Un arreglo escrito, probado, y muerto en el camino de vuelta.
//
// El comentario que lo cuenta sigue en el archivo y dice el porqué: *«dos cosas
// que tienen que coincidir —lo que una función produce y lo que la de arriba
// reenvía— sin que nada lo obligue»*.
//
// ── Y VOLVIÓ A PASAR, COMO ESTABA ESCRITO QUE PASARÍA ──────────────────────
//
// `moveLocationContents` nació DESPUÉS de aquel arreglo, y nació sin ellas.
// Jose, 9/12, con un vídeo: *"aparece el toast verde de done, pero los
// materiales aún no se mueven de su locación original"*. Mismo síntoma, misma
// causa, una envoltura más joven. Nadie la había olvidado: nunca se le dijo.
//
// Esta prueba es lo que faltaba. No vigila tres nombres escritos a mano —esa
// lista se quedaría corta igual que la otra— sino que **encuentra sola** todas
// las funciones que llaman a `addMovementsBatch_` y devuelven su resultado, y
// exige que cada una reenvíe las tres cosas. La próxima envoltura nace vigilada
// sin que nadie se acuerde de añadirla.
//
// Uso:  node tools/test-envolturas-reenvian.js

const A  = require('./andamio.js');
const GS = A.sinComentarios(A.fuente('gs'));
const m  = A.marcador('las envolturas reenvían');

/* Qué tiene que viajar, y por qué cada una:
 *   stockAfter     — las cifras de después, para que la pantalla no espere a la
 *                    recarga para enseñar el material donde ya está.
 *   availableByMat — lo disponible por material, que es lo que apaga o enciende
 *                    los avisos de stock corto sin otro viaje.
 *   movimientos    — las filas recién escritas, para pintarlas en el historial
 *                    sin recargarlo entero.
 */
const DEBEN = ['stockAfter', 'availableByMat', 'movimientos'];

/* LAS ENVOLTURAS SE BUSCAN, NO SE LISTAN. Una lista a mano es exactamente lo
 * que falló: la v12.49 arregló las tres que había y la cuarta nació sin ellas.
 *
 * Qué cuenta como envoltura: una función que llama a `addMovementsBatch_` y
 * DEVUELVE un objeto —o sea, le contesta a alguien—. Las que lo llaman y no
 * devuelven nada hacia fuera no tienen a quién reenviárselo. */
const nombres = [...A.nombresDe(GS)].filter(n => {
  if (n === 'addMovementsBatch_') return false;
  const cuerpo = A.fnSrc(GS, n) || '';
  return /\baddMovementsBatch_\s*\(/.test(cuerpo) && /return\s*\{/.test(cuerpo);
}).sort();

/* LA EXCEPCIÓN, NOMBRADA Y ARGUMENTADA — misma disciplina que `test-cost-privacy`
 * con sus funciones internas. Nombrada para que añadir una segunda obligue a
 * escribir por qué, en vez de pasar de largo.
 *
 * `commitImport` no reenvía las cifras y no debe:
 *
 *   · Una importación mete materiales que la pantalla NO TIENE todavía, y
 *     `_aplicarStockDelServidor` se salta precisamente ésos («media fila es
 *     peor que ninguna»). O sea que la mayor parte del mapa no se podría usar.
 *   · Y termina en su propia pantalla de informe —filas esperadas, unidades
 *     escritas, si cuadra— tras la cual se recarga todo. No hay un segundo
 *     entre el aviso y los números que tapar, que es el problema que
 *     `stockAfter` resuelve en los demás.
 *
 * Mandarlo sería un mapa de cientos de materiales viajando para no aplicarse. */
const SIN_REENVIO = {
  commitImport: 'una importación trae materiales que la pantalla todavía no ' +
                'tiene, y acaba en su informe y una recarga completa'
};

m.seccion('quiénes son');
m.check('se encontraron las envolturas, y son varias (' + nombres.join(', ') + ')',
  nombres.length >= 3, nombres);
/* Las cuatro que tienen que estar sí o sí: si el buscador deja de encontrar
 * alguna, esta prueba se queda midiendo menos de lo que cree. */
['moveLocationContents'].forEach(n => {
  m.check('…entre ellas ' + n + ', la del 9/12', nombres.indexOf(n) !== -1, nombres);
});

/* Y QUE LA EXCEPCIÓN NO SE QUEDE VIEJA. Si `commitImport` se renombra o deja
 * de llamar al motor, este nombre pasaría a excusar a nadie — y una excusa
 * huérfana es por donde se cuela la siguiente. */
m.check('la excepción nombrada sigue existiendo',
  Object.keys(SIN_REENVIO).every(n => nombres.indexOf(n) !== -1),
  { excepciones: Object.keys(SIN_REENVIO), encontradas: nombres });

m.seccion('y qué reenvían');
nombres.forEach(n => {
  if (SIN_REENVIO[n]) {
    m.check(n + ' NO reenvía, y está argumentado: ' + SIN_REENVIO[n], true);
    return;
  }
  const cuerpo = A.fnSrc(GS, n) || '';
  /* Se mira el `return` y no la función entera: una mención en una variable
   * suelta de más arriba no es reenviarlo a nadie. */
  const devuelve = cuerpo.slice(cuerpo.indexOf('return {'));
  const faltan = DEBEN.filter(k => !new RegExp('\\b' + k + '\\s*:').test(devuelve));
  m.check(n + ' reenvía stockAfter, availableByMat y movimientos',
    faltan.length === 0, faltan.length ? { faltan: faltan } : undefined);
});

m.seccion('y el motor sigue calculándolas');
{
  const motor = A.fnSrc(GS, 'addMovementsBatch_') || '';
  const salida = motor.slice(motor.lastIndexOf('return {'));
  DEBEN.forEach(k => {
    m.check('addMovementsBatch_ devuelve ' + k + ' — si dejara de hacerlo, todo lo ' +
            'de arriba estaría reenviando un hueco',
      new RegExp('\\b' + k + '\\s*:').test(salida));
  });
}

m.seccion('y el navegador las aplica donde las recibe');
{
  const HTML = A.sinComentarios(A.fuente('html'));
  m.check('`_aplicarStockDelServidor` existe y se sale sola si no le llega nada',
    /function _aplicarStockDelServidor\(res\)\{?\s*var mapa = res && res\.stockAfter;\s*if \(!mapa\) return 0;/
      .test(HTML.replace(/\s+/g, ' ').replace(/function _aplicarStockDelServidor\(res\)\s*\{\s*/,
                                              'function _aplicarStockDelServidor(res){')),
    'se comprueba la guarda de la primera línea');
  /* Y QUE LA MUDANZA LA LLAME. Es la mitad que faltaba el 9/12: el servidor
   * podía mandar las cifras y la pantalla no las pedía. */
  const sub = A.fnSrc(HTML, '_vacSubmit') || '';
  m.check('el guardado de la mudanza aplica lo que el servidor manda',
    /_aplicarStockDelServidor\(res\)/.test(sub));
}

m.fin();
