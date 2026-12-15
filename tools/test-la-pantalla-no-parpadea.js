// LO QUE YA SE SABE NO SE BORRA PARA VOLVER A PREGUNTARLO.
//
// Tres quejas de Jose del 14/12, de tres vídeos distintos, con la misma forma
// por debajo: la pantalla tira lo que ya tenía y lo vuelve a pedir, y en el
// hueco se ve el andamio.
//
//   vídeo 1 · *"las recargas constantes de movement ids y deleted movements"*
//             Cada veinte segundos —el latido— las dos cajas vuelven a poner
//             «Checking…» un segundo largo y recuperan lo mismo que ponían.
//             No se preguntaba de más: se RECONSTRUÍA la pestaña entera.
//
//   vídeo 2 · *"al tocar 'reserve' el botón se mueve y cambia de tamaño muy
//             rápido por las letras dentro"*. El ancho se fijaba antes de
//             cambiar la etiqueta, pero con `min-width`, que impide encoger y
//             no crecer: «🔒 Reserve» son siete letras y «Reserving…» diez.
//
//   vídeo 3 · *"la parte de 'recent moves' no se actualiza en el momento en que
//             aparece el toast de done"*. El aviso sale cuando contesta el
//             servidor; la recarga completa viene detrás.
//
// Las tres son MU-26 con tres caras: **pintar la diferencia, no volver a
// dibujarlo todo.** Ninguna arregla MU-26 entera; las tres quitan lo que se ve.
//
// Uso:  node tools/test-la-pantalla-no-parpadea.js

const A = require('./andamio.js');
const m = A.marcador('la pantalla no parpadea');

const HTML   = A.fuente('html');
const limpio = A.sinComentarios(HTML);

// ───────────────────────────────────────────────────────────────────────────
m.seccion('vídeo 1 · la pestaña Sistema no borra lo que ya sabía');
{
  const render = A.fnSrc(limpio, '_renderSystemTab') || '';

  m.check('se guarda lo que las cajas ya tenían antes de reconstruir',
    /_yaPuesto\s*=\s*\{\}/.test(render), render.length);
  m.check('...y se devuelve después, en la misma pasada',
    /_devolverLoQueYaSeSabia\(\)/.test(render));

  /* LAS CUATRO QUE JOSE NOMBRA, y las tres de arriba que sufren lo mismo. Si
   * alguien añade una caja nueva a esta pestaña y no la mete aquí, parpadeará
   * igual — por eso se nombran, para que se vea la lista al añadir. */
  ['movIdBox', 'trashBox', 'movesBox', 'spaceBox'].forEach(function(id){
    m.check('la caja ' + id + ' está entre las que se conservan',
      render.indexOf("'" + id + "'") !== -1);
  });

  /* Y NO SE CONSERVA UN ANDAMIO. Guardar «Checking…» y volver a ponerlo sería
   * conservar el hueco en vez de la respuesta: el parpadeo se quedaría y
   * además la caja ya no se enteraría de la respuesta de verdad. */
  m.check('nunca se conserva el propio «Checking…»',
    /indexOf\('Checking…'\)\s*===\s*-1/.test(render), render.length);
  m.check('...ni el «Measuring…» de la caja del tamaño',
    /indexOf\('Measuring…'\)\s*===\s*-1/.test(render));
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('vídeo 2 · el botón ocupado no cambia de tamaño');
{
  const busy  = A.fnSrc(limpio, '_btnBusy')  || '';
  const reset = A.fnSrc(limpio, '_btnReset') || '';

  m.check('se fija el ancho DE VERDAD, no sólo el mínimo',
    /style\.width\s*=/.test(busy), busy);
  m.check('...y el mínimo también, que es lo que impide encoger',
    /style\.minWidth\s*=/.test(busy));
  m.check('se mide ANTES de cambiar la etiqueta, o ya sería el ancho malo',
    busy.indexOf('getBoundingClientRect') < busy.indexOf('innerHTML ='),
    { medida: busy.indexOf('getBoundingClientRect'), etiqueta: busy.indexOf('innerHTML =') });

  /* UN ANCHO FIJO CON UN TEXTO QUE NO CABE SERÍA PEOR que el salto: texto
   * saliéndose del botón. Así que se mide después y, si no cabe, se queda la
   * rueda sola — una rueda siempre cabe y «está trabajando» ya lo dice. */
  m.check('si la etiqueta no cabe, se queda la rueda sola',
    /scrollWidth\s*>/.test(busy) && /btn-spin"><\/span>'/.test(busy), busy.length);

  m.check('y al terminar se suelta el ancho, o el botón se queda estrecho para siempre',
    /style\.width\s*=\s*''/.test(reset), reset);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('vídeo 3 · la mudanza deshecha desaparece de la lista en el acto');
{
  const undo = A.fnSrc(limpio, '_vacDeshacerAhora') || '';

  m.check('la tanda deshecha se quita de la lista que ya está en memoria',
    /_sysBox\['moves'\]/.test(undo) && /filter\(/.test(undo), undo.length);
  m.check('...y esa caja se repinta sin esperar al servidor',
    /_paintMoves\(/.test(undo));
  m.check('...y no se pregunta de nuevo para saber algo que ya se sabe',
    !/listMoveBatches/.test(undo));

  /* LA PAPELERA SÍ DEPENDE DEL SERVIDOR: acaba de recibir estas filas y
   * cuántas son lo dice él. Lo que se hace es tirarle la caché para que la
   * siguiente pasada pregunte de verdad en vez de servir lo de antes. */
  m.check('a la papelera se le tira la caché, porque ella sí cambió',
    /_sysCacheDrop\('trash'\)/.test(undo));

  m.check('y la recarga completa sigue detrás, como siempre',
    /loadDataFromGoogle\(/.test(undo));
}

m.fin();
