// VACIAR LA PAPELERA TIENE QUE TERMINAR, Y HASTA HOY NO TERMINABA.
//
// Tres veces, con vídeo, Jose intentó vaciarla y no pudo. El 10/12 la causa era
// una: borrar miles de filas en una sola llamada se queda sin los seis minutos
// que Apps Script permite, y el botón no hacía nada —ni siquiera fallar—. La
// v17.8 lo troceó y eso quedó arreglado.
//
// El 14/12 volvió a fallar, y con otra causa debajo:
//
//     Could not empty the trash: Sorry, it is not possible to delete all
//     non-frozen rows.
//
// Es Sheets hablando, y tiene razón: la papelera tiene la cabecera CONGELADA
// (`setFrozenRows(1)` al crearla), así que borrar todas las filas de datos
// dejaría la hoja sin una sola fila no congelada, y eso no se puede.
//
// O sea que el troceado arregló la papelera GRANDE y dejó rota la PEQUEÑA:
// cualquier papelera que cupiera en una tanda fallaba siempre.
//
// ── POR QUÉ NINGUNA DE LAS 235 PRUEBAS LO VIO ──────────────────────────────
//
// Porque la hoja de mentira del andamio borraba lo que le pidieran. Imitaba las
// dos cosas de Sheets que ya habían roto datos —parsea lo que se le da, se come
// la comilla de delante— y no ésta, que es la tercera. Ahora la imita, y esta
// prueba es la que lo mide.
//
// Uso:  node tools/test-vaciar-la-papelera.js

const vm = require('vm');
const A  = require('./andamio.js');
const m  = A.marcador('vaciar la papelera');

const GS = A.fuente('gs');

/* La rama de verdad, recortada de su despachador: vive dentro de un
 * `op === …` y no se puede levantar como función suelta. Se corre ESE código,
 * no una copia que se le parezca. */
function ramaVaciar() {
  const ini = GS.indexOf("} else if (op === 'emptyTrash') {");
  const fin = GS.indexOf("} else if (op === 'listMoveBatches') {", ini);
  if (ini === -1 || fin === -1) throw new Error('no se encontró la rama emptyTrash');
  return GS.slice(GS.indexOf('{', ini) + 1, fin);
}

const TOPE = (function(){
  const c = vm.createContext({});
  vm.runInContext(A.constantes(GS, ['MAX_BORRADO_POR_TANDA']), c);
  return vm.runInContext('MAX_BORRADO_POR_TANDA', c);
})();

/** Una papelera con `cuantas` filas de datos y la cabecera congelada, como la
 *  de verdad. */
function papelera(cuantas) {
  const filas = [['Timestamp', 'Category', 'Name']];
  for (let i = 0; i < cuantas; i++) filas.push([new Date(), 'SCREEN', 'M' + i]);
  const h = new A.Hoja('TRASH', filas, 8);
  h.setFrozenRows(1);                 // ← lo que la de verdad hace al crearse
  return h;
}

function vaciar(hoja) {
  const ctx = {
    console, Math, Number, String, Object, Array, JSON, Date,
    MAX_BORRADO_POR_TANDA: TOPE,
    SHEETS: { TRASH: 'TRASH' },
    ss: { getSheetByName: () => hoja },
    auth: { email: 'jose@ox' },
    requireAuth_: () => {},
    auditLog_: () => {},
    salida: null
  };
  vm.createContext(ctx);
  vm.runInContext('salida = (function(){' + ramaVaciar() + '})();', ctx);
  return ctx.salida;
}

/** Vaciar hasta que diga que no queda, como hace la pantalla con `more`. */
function vaciarDelTodo(hoja, tope) {
  let vueltas = 0, quitadas = 0, res;
  do {
    res = vaciar(hoja);
    quitadas += res.removed;
    if (++vueltas > (tope || 50)) throw new Error('no termina: ' + vueltas + ' vueltas');
  } while (res.more);
  return { vueltas, quitadas };
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('la papelera pequeña — la que fallaba SIEMPRE');
{
  const h = papelera(5);
  let revento = null;
  let res = null;
  try { res = vaciar(h); } catch (e) { revento = String(e && e.message || e); }

  m.check('no revienta con «no se pueden borrar todas las filas no congeladas»',
    !revento, revento);
  m.check('dice que quitó las cinco', res && res.removed === 5, res);
  m.check('y que no queda más', res && res.more === false, res);
  /* LO QUE DE VERDAD IMPORTA: que al volver a mirar diga que está vacía.
   * `getLastRow()` es la última fila CON CONTENIDO, así que una fila vaciada
   * no cuenta — igual que en Sheets. */
  m.check('la papelera queda vacía a ojos de quien la lee después',
    h.getLastRow() < 2, h.getLastRow());
  m.check('...y la hoja conserva su cabecera', h.rows[0][0] === 'Timestamp', h.rows[0]);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('la papelera de una mudanza — varias tandas, y termina');
{
  /* El caso del 10/12: la papelera de una mudanza de 93 repetida varias veces,
   * más sus deshacer. Lo que se mide es que TERMINE, no en cuántas vueltas. */
  const cuantas = TOPE * 2 + 7;
  const h = papelera(cuantas);
  const r = vaciarDelTodo(h);

  m.check('termina en vueltas contadas, no se queda dando vueltas',
    r.vueltas === 3, r);
  m.check('y quita todas las filas, ni una menos', r.quitadas === cuantas, r);
  m.check('la papelera queda vacía', h.getLastRow() < 2, h.getLastRow());
  m.check('...y la cabecera sigue ahí', h.rows[0][0] === 'Timestamp', h.rows[0]);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('ni una sola fila, y una papelera ya vacía');
{
  const h = papelera(1);
  const res = vaciar(h);
  m.check('con una sola fila también se puede', res && res.removed === 1, res);
  m.check('y queda vacía', h.getLastRow() < 2, h.getLastRow());

  const v = papelera(0);
  const res2 = vaciar(v);
  m.check('una papelera ya vacía contesta cero y no se queja',
    res2 && res2.removed === 0 && res2.more === false, res2);
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('y la hoja de mentira se niega igual que Sheets');
{
  /* Si esto cayera, las comprobaciones de arriba pasarían en verde midiendo una
   * hoja más permisiva que la de verdad — que es exactamente lo que pasó hasta
   * hoy y lo que dejó a Jose sin poder vaciar la papelera tres veces. */
  const h = papelera(4);
  let dijo = null;
  try { h.deleteRows(2, 4); } catch (e) { dijo = String(e && e.message || e); }
  m.check('borrar TODAS las filas no congeladas se rechaza',
    dijo && /non-frozen rows/.test(dijo), dijo);

  const h2 = papelera(4);
  h2.deleteRows(2, 3);               // todas menos una: esto Sheets sí lo deja
  m.check('...pero dejando una, se deja', h2.rows.length === 2, h2.rows.length);
}

m.fin();
