// LA O Y EL CERO SE LEEN IGUAL, Y ASÍ NACEN LOS GEMELOS.
//
// Jose, 14/12, con dos capturas que cerraron el caso. Con el campo en
// `SUNRIDGE.5050.C` la app ofrece `SUNRIDGE.5050.CO2` —con letra O—. Teclea el
// carácter siguiente, un cero, y la oferta desaparece. En el tipo de letra de
// la pantalla son el mismo dibujo.
//
// Lo que molesta es no encontrar el material. Lo que HACE DAÑO es que entonces
// se guarda igual y nace un `...C02` al lado del `...CO2`, con existencias cada
// uno y nadie que los sume.
//
// Jose decidió la mitad que entra: *"solo el aviso, deja escrito que podemos
// revisar lo de la búsqueda en otro momento"*. Así que esto mide el aviso.
//
// ── LO QUE NO SE PUEDE HACER NUNCA, y esta prueba lo vigila ────────────────
//
// Tratar la O y el cero como el mismo carácter AL GUARDAR. Eso fundiría dos
// materiales que pueden ser de verdad distintos, en el acto y sin vuelta atrás.
// La equivalencia vive sólo en la comparación del aviso. Hay una sección
// entera abajo para eso, y es la más importante de las cuatro.
//
// Uso:  node tools/test-gemelos-que-se-leen-igual.js

const vm = require('vm');
const A  = require('./andamio.js');
const m  = A.marcador('gemelos que se leen igual');

const HTML = A.fuente('html');
const GS   = A.fuente('gs');

/* El motor de verdad, con un `stockData` de mentira: lo que se mide es a quién
 * señala la comparación, no de dónde salen las existencias. */
function caja(stock) {
  const ctx = {
    console, Object, String, Array, Number, Math, JSON,
    stockData: stock,
    document: { querySelectorAll: () => [], getElementById: () => null }
  };
  vm.createContext(ctx);
  /* `CONFUNDIBLES` va aparte y no es un olvido: `A.levantar` sigue las LLAMADAS
   * y levanta funciones; un `var` de módulo no lo ve. Está escrito en su
   * cabecera y ya ha mordido tres veces, así que se pide por su nombre. */
  vm.runInContext(A.constantes(HTML, ['CONFUNDIBLES']), ctx);
  vm.runInContext(A.levantar(HTML, ['_buscarGemelo']), ctx);
  return ctx;
}
const buscarEn = (stock) => vm.runInContext('_buscarGemelo', caja(stock));

const STOCK = {
  'WINDOW|||SUNRIDGE.5050.CO2': { name: 'SUNRIDGE.5050.CO2' },   // con letra O
  'WINDOW|||PAT.SEI902':        { name: 'PAT.SEI902' },
  'SCREEN|||BS10':              { name: 'BS10' }
};

// ───────────────────────────────────────────────────────────────────────────
m.seccion('encuentra el gemelo que se lee igual');
{
  const ctx = caja(STOCK);
  const buscar = vm.runInContext('_buscarGemelo', ctx);

  m.check('el caso de Jose: el cero encuentra la letra O',
    buscar('WINDOW', 'SUNRIDGE.5050.C02') === 'SUNRIDGE.5050.CO2',
    buscar('WINDOW', 'SUNRIDGE.5050.C02'));

  m.check('...y al revés, que es el mismo error por el otro lado',
    buscarEn({ 'WINDOW|||SUNRIDGE.5050.C02': { name: 'SUNRIDGE.5050.C02' } })
      ('WINDOW', 'SUNRIDGE.5050.CO2') === 'SUNRIDGE.5050.C02');

  m.check('el uno y la I también, que es la otra pareja que de verdad se cruza',
    buscarEn({ 'WINDOW|||PAT.SE1902': { name: 'PAT.SE1902' } })
      ('WINDOW', 'PAT.SEI902') === 'PAT.SE1902');

  m.check('devuelve el nombre PARA LEER, no la clave aplastada',
    buscar('WINDOW', 'SUNRIDGE.5050.C02').indexOf('.') !== -1,
    buscar('WINDOW', 'SUNRIDGE.5050.C02'));
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('y se calla cuando no hay nada que decir');
{
  const buscar = vm.runInContext('_buscarGemelo', caja(STOCK));

  m.check('el material que YA existe tal cual no es un gemelo: es el mismo',
    buscar('WINDOW', 'SUNRIDGE.5050.CO2') === null,
    buscar('WINDOW', 'SUNRIDGE.5050.CO2'));

  m.check('un material nuevo de verdad no dispara nada',
    buscar('WINDOW', 'MARVIN 3040') === null, buscar('WINDOW', 'MARVIN 3040'));

  m.check('un nombre de dos letras no, tampoco: ahí todo se parece a todo',
    buscar('SCREEN', 'B5') === null, buscar('SCREEN', 'B5'));

  /* La categoría es la mitad del nombre interno del material. Un `BS10` de
   * SCREEN y un `B510` de WINDOW no son el mismo material mal escrito: son dos
   * materiales. Avisar ahí sería un aviso que no se puede contestar. */
  m.check('no cruza categorías',
    buscar('WINDOW', 'B510') === null, buscar('WINDOW', 'B510'));
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('LO QUE SE GUARDA NO SE TOCA — la sección que no puede caer');
{
  /* Si alguna vez `normalizeString` o `_normKey` empiezan a plegar la O y el
   * cero, dos materiales distintos pasan a ser uno y las existencias se funden
   * SIN VUELTA ATRÁS. No es un fallo de pantalla: es pérdida de datos. Por eso
   * la equivalencia se comprueba aquí encerrada en su función. */
  const gsLimpio   = A.sinComentarios(GS);
  const htmlLimpio = A.sinComentarios(HTML);

  const norm = A.fnSrc(gsLimpio, 'normalizeString') || '';
  m.check('`normalizeString` (servidor) no pliega nada confundible',
    !/CONFUNDIBLES|_plegarConfundibles/.test(norm), norm);

  const normKey = A.fnSrc(htmlLimpio, '_normKey') || '';
  m.check('`_normKey` (navegador) tampoco',
    !/CONFUNDIBLES|_plegarConfundibles/.test(normKey), normKey);

  const matId = A.fnSrc(gsLimpio, 'getMaterialId') || '';
  m.check('y el nombre interno del material tampoco',
    !/CONFUNDIBLES|_plegarConfundibles/.test(matId), matId);

  /* Y quién SÍ puede usarlo: sólo la comparación del aviso. Una lista corta y
   * nombrada, para que el día que aparezca un cuarto se vea aquí. */
  const quien = (htmlLimpio.match(/_plegarConfundibles\(/g) || []).length;
  m.check('`_plegarConfundibles` se usa en pocos sitios y todos son el aviso',
    quien > 0 && quien <= 4, quien);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('el aviso llega por la puerta compartida y ofrece las dos salidas');
{
  const limpio = A.sinComentarios(HTML);

  m.check('`_errorConocido` lo conoce',
    /_gemeloConfundible\(err/.test(A.fnSrc(limpio, '_errorConocido') || ''));

  m.check('...y va ANTES que el de la ubicación, porque un material inventado ' +
          'es peor que un estante inventado',
    (A.fnSrc(limpio, '_errorConocido') || '').indexOf('_gemeloConfundible') <
    (A.fnSrc(limpio, '_errorConocido') || '').indexOf('_ubicacionDesconocida'));

  const dial = A.fnSrc(limpio, '_gemeloConfundible') || '';
  m.check('el aviso enseña LOS DOS nombres, que es toda la pregunta',
    /tecleado/.test(dial) && /existente/.test(dial), dial.length);
  /* ── Y LOS NOMBRES NO VAN EN LOS BOTONES ────────────────────────────────
   *
   * Jose, 14/12, probando la v17.10: *"hay que mejorar esos botones de Keep y
   * Use, porque no se ve todo el texto y si tenemos nombres más largos se
   * pondrá peor"*. Un botón crece con lo que le metas dentro y estos nombres
   * no tienen tope. La etiqueta es fija; los nombres se leen arriba. */
  m.check('las etiquetas de los botones son fijas, no llevan el nombre dentro',
    !/confirmText:[^,]*\+/.test(dial) && !/cancelText:[^,]*\+/.test(dial), dial);
  m.check('...y son cortas, que es lo que de verdad cabe',
    (/confirmText:\s*'([^']*)'/.exec(dial) || [,''])[1].length <= 16 &&
    (/cancelText:\s*'([^']*)'/.exec(dial)  || [,''])[1].length <= 16,
    [(/confirmText:\s*'([^']*)'/.exec(dial) || [,''])[1],
     (/cancelText:\s*'([^']*)'/.exec(dial)  || [,''])[1]]);
  /* Y el suelo, para cualquier aviso y no sólo para éste: un botón de
   * confirmación parte la etiqueta en dos renglones antes que cortarla. */
  m.check('ningún botón de confirmación puede cortar lo que dice',
    /\.cconfirm-footer button\{[^}]*white-space:normal/.test(HTML),
    (/\.cconfirm-footer button\{[^}]*\}/.exec(HTML) || [''])[0]);
  m.check('...y las dos respuestas son acciones, no un aceptar y un cerrar',
    /confirmText/.test(dial) && /cancelText/.test(dial));
  m.check('...quedarse con lo tecleado NO reintenta solo',
    /onCancel/.test(dial) && !/onCancel:\s*function\(\)\{[^}]*reintentar/.test(dial));

  m.check('y la entrada lo pregunta antes de mandar nada',
    /CONFUSABLE_TWIN\|/.test(A.fnSrc(limpio, 'submitMultiEntry') || ''));

  /* El bucle: quien decide quedarse con lo suyo vuelve a dar a Guardar y esta
   * vez pasa. Sin la marca, el aviso saldría otra vez con la misma pregunta ya
   * contestada, y eso es una ventana que no deja guardar. */
  m.check('una fila ya contestada no vuelve a preguntar',
    /gemeloVisto/.test(A.fnSrc(limpio, '_primerGemelo') || ''));
}

m.fin();
