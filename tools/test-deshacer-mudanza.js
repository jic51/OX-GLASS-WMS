// DESHACER UNA MUDANZA, Y QUE AJUSTES NO SE COMA LA COLA.
//
// Dos cosas del 10/12, y van juntas porque una se descubrió haciendo la otra.
//
// ── 1 · DESHACER ES BORRAR, NO MOVER ───────────────────────────────────────
//
// Jose, 7/12, decidiendo la forma antes de que existiera: *"deshacer no es lo
// mismo que mover, es quitar lo que se hizo y no debe quedar un registro, es
// borrar"*.
//
// Un traslado inverso diría que el material viajó dos veces, y no viajó
// ninguna: se escribió mal. El historial tiene que poder leerse como lo que
// pasó de verdad en la bodega — así que `undoMoveBatch` SACA las filas, y la
// prueba vigila que no escriba ni una.
//
// Lee por `AC.BATCH_ID`, la columna que la v17.2 escribió en cada fila *"para
// que las mitades se sepan hermanas"* y que hasta hoy no leía nadie. Una
// mudanza de setecientos llegó en varios lotes y sale igual.
//
// ── 2 · AJUSTES NO PREGUNTA NADA MIENTRAS QUEDA TRABAJO ────────────────────
//
// Jose, 10/12, con un vídeo: *"acabo de eliminar todos los transfers… no ha
// dejado de recalcular o repintar la fila de los movimientos borrados y tampoco
// me permite borrar toda la papelera"*.
//
// Tres cosas ciertas por separado: la v16.5 repinta Ajustes en cada
// `renderAll`, repintar Sistema dispara TRES llamadas, y su caché cuelga de
// `_dataStamp`, que cambia con cada movimiento. Noventa y tres borrados son
// ~280 ejecuciones encoladas DELANTE de lo que la persona quería hacer, y por
// eso «Empty the trash» no llegaba a ejecutarse.
//
// Uso:  node tools/test-deshacer-mudanza.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const HTML = A.fuente('html');
const m  = A.marcador('deshacer la mudanza');

// ════════════════════════════════════════════════════════════════════════════
m.seccion('1 · deshacer SACA filas, no escribe ninguna');
{
  const escrituras = [];
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({
      getSheetByName: () => ({ getDataRange: () => ({ getValues: () => ctx.__archivo }) })
    }) },
    requireAuth_:  () => ({ email: 'jose@ox.test', role: 'ADMIN' }),
    requirePerm_:  () => {},
    withStockLock_: (fn) => fn(),
    /* El motor de borrado va doble y APUNTA EL FILTRO: lo que esta prueba mide
     * es a quién se lo pide y con qué regla, no cómo borra — eso tiene sus
     * propias pruebas (test-borrar-de-verdad, test-borrar-en-tanda). */
    borrarFilasEnTanda_: (ss, auth, filtro, tope) => {
      escrituras.push({ tipo: 'borrar', tope: tope });
      ctx.__filtro = filtro;
      return { movidas: ctx.__movidas, ids: ['M1'], quedanPor: ctx.__quedan || 0 };
    },
    refreshDerivedSheets_: () => { escrituras.push({ tipo: 'refrescar' }); },
    auditLog_: (ss, t, q, qu, d) => { escrituras.push({ tipo: 'auditoria', accion: t, donde: d }); },
    addMovementsBatch_: () => { escrituras.push({ tipo: 'MOVIMIENTO ESCRITO' }); },
    /* Lo que la v17.8 añadió: deshacer tiene que devolver también las reservas.
     * Van dobles y se APUNTA la llamada — lo que esta prueba mide es que se
     * pida y con qué pares, no cómo muda un candado: eso es de
     * test-reserva-viaja. */
    moverReservasDeTraslados_: (ss, meta) => { ctx.__reservas = meta; },
    getActiveLocksMap_: () => ({}),
    buildStockSnapshot_: () => ({}),
    movementValues_: () => [[]],
    logError_: () => {}, newRequestId_: () => 'r1',
    getMaterialId: (c, n) => c + '|||' + n,
    normalizeString: (v) => String(v || '').toUpperCase().trim(),
    MAX_BORRADO_POR_TANDA: 300,
    __movidas: 93, __quedan: 0
  });
  vm.runInContext(A.constantes(GS, ['AC', 'SHEETS']), ctx);
  ctx.__archivo = [new Array(28).fill('')];
  vm.runInContext(A.levantar(GS, ['undoMoveBatch'], {
    dobles: ['requireAuth_', 'requirePerm_', 'withStockLock_', 'borrarFilasEnTanda_',
             'refreshDerivedSheets_', 'auditLog_', 'addMovementsBatch_',
             'moverReservasDeTraslados_', 'getActiveLocksMap_', 'buildStockSnapshot_',
             'movementValues_', 'logError_', 'newRequestId_', 'getMaterialId',
             'normalizeString']
  }), ctx);

  const res = vm.runInContext('undoMoveBatch({ batchId: "BXYZ" }, null)', ctx);

  m.check('contesta cuántas quitó', res.removed === 93, res);
  m.check('...y de qué tanda', res.batchId === 'BXYZ', res);
  m.check('NO escribe ni un movimiento — deshacer es quitar, no mover al revés',
    !escrituras.some(e => e.tipo === 'MOVIMIENTO ESCRITO'), escrituras);
  m.check('reconstruye los totales, porque el almacén cambió',
    escrituras.some(e => e.tipo === 'refrescar'), escrituras);
  m.check('y queda dicho en la auditoría, con la tanda',
    escrituras.some(e => e.tipo === 'auditoria' && e.accion === 'UNDO_MOVE_BATCH' &&
                         /BXYZ/.test(e.donde)), escrituras);
  m.check('usa el MISMO tope que el borrado normal — si una mudanza no cupo en ' +
          'un viaje, deshacerla tampoco', escrituras[0].tope === 300, escrituras[0]);

  /* EL FILTRO: por la tanda y sólo por la tanda. Si mirara el tipo de
   * movimiento o el estante, deshacer una mudanza se llevaría por delante
   * traslados que alguien hizo a mano entre medias. */
  ctx.__f = ctx.__filtro;
  const filaDe = (b) => { ctx.__fila = []; ctx.__fila[27] = b; return vm.runInContext('__f(__fila)', ctx); };
  m.check('se lleva las filas de ESA tanda', filaDe('BXYZ') === true);
  m.check('...y no las de otra', filaDe('BOTRA') === false);
  m.check('...ni las que no tienen tanda: un traslado hecho a mano entre medias ' +
          'no es parte de la mudanza', filaDe('') === false);
}

{
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({
      getSheetByName: () => ({ getDataRange: () => ({ getValues: () => [[]] }) })
    }) },
    requireAuth_: () => ({ email: 'j@ox.test' }), requirePerm_: () => {},
    withStockLock_: (fn) => fn(),
    borrarFilasEnTanda_: () => ({ movidas: 0, ids: [], quedanPor: 0 }),
    moverReservasDeTraslados_: () => { ctx.__reservas = true; },
    getActiveLocksMap_: () => ({}), buildStockSnapshot_: () => ({}),
    movementValues_: () => [[]], logError_: () => {}, newRequestId_: () => 'r',
    getMaterialId: (c, n) => c + '|||' + n,
    normalizeString: (v) => String(v || '').toUpperCase().trim(),
    refreshDerivedSheets_: () => { ctx.__refresco = true; },
    auditLog_: () => { ctx.__audit = true; },
    MAX_BORRADO_POR_TANDA: 300
  });
  vm.runInContext(A.constantes(GS, ['AC', 'SHEETS']), ctx);
  ctx.__archivo = [new Array(28).fill('')];
  vm.runInContext(A.levantar(GS, ['undoMoveBatch'], {
    dobles: ['requireAuth_', 'requirePerm_', 'withStockLock_', 'borrarFilasEnTanda_',
             'refreshDerivedSheets_', 'auditLog_', 'moverReservasDeTraslados_',
             'getActiveLocksMap_', 'buildStockSnapshot_', 'movementValues_',
             'logError_', 'newRequestId_', 'getMaterialId', 'normalizeString']
  }), ctx);
  const res = vm.runInContext('undoMoveBatch({ batchId: "BYA" }, null)', ctx);
  m.check('si no quedaba nada, contesta cero y NO dice que hizo algo',
    res.removed === 0 && !ctx.__audit, { res: res, audit: ctx.__audit });
  m.check('...ni reconstruye totales que no cambiaron', !ctx.__refresco);

  let reventó = '';
  try { vm.runInContext('undoMoveBatch({ batchId: "  " }, null)', ctx); }
  catch (e) { reventó = e.message; }
  m.check('sin tanda no se borra nada: se rechaza', /No move to undo/.test(reventó), reventó);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('2 · el camino del navegador');
{
  const limpio = A.sinComentarios(HTML);
  const sub    = A.fnSrc(limpio, '_vacSubmit') || '';
  const pedir  = A.fnSrc(limpio, '_vacDeshacer') || '';
  const ahora  = A.fnSrc(limpio, '_vacDeshacerAhora') || '';

  m.check('el aviso de «movido» ofrece deshacer', /texto: 'Undo'/.test(sub), sub.slice(-400));
  m.check('...con la tanda que acaba de usar, no con una lista de ids — ' +
          'AC.BATCH_ID existe desde la v17.2 justo para esto',
    /_vacDeshacer\(tanda,/.test(sub));
  m.check('...y el aviso dura más que un «hecho»: hay que mirar el mapa y decidir',
    /'ok', 20000/.test(sub));
  m.check('se pregunta antes — es lo más definitivo de esta ventana y llega ' +
          'desde un botón pequeño que se va solo', /_showConfirm\(/.test(pedir));
  m.check('...y la pregunta dice que las filas se QUITAN, no se invierten',
    /removed, not reversed/.test(pedir), pedir);
  m.check('se repite mientras el servidor diga que queda más',
    /res\.more[\s\S]{0,80}_vacDeshacerAhora\(tanda, n\)/.test(ahora), ahora);
  m.check('cero no se cuenta como «deshecho»', /Nothing to undo/.test(ahora));
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('3 · Ajustes no pregunta nada mientras queda trabajo detrás');
{
  const limpio = A.sinComentarios(HTML);
  const refr   = A.fnSrc(limpio, '_refrescarAjustesAbiertos') || '';

  m.check('se sale si quedan escrituras o borrados en la cola',
    /if \(_hayMasEscrituras\(\)\) return;/.test(refr), refr);
  /* Y ANTES DE PEDIR NADA, no después: si la guarda estuviera detrás de las
   * llamadas no serviría de nada. */
  m.check('...y lo hace ANTES de pedir el catálogo',
    refr.indexOf('_hayMasEscrituras') < refr.indexOf('_loadSettings'), refr);

  const cola = A.fnSrc(limpio, '_hayMasEscrituras') || '';
  m.check('la cola que se mira es la de verdad: escrituras Y borrados',
    /_wq\.length > 0 \|\| _delQueue\.length > 0/.test(cola), cola);

  /* EL REFRESCO NO SE PIERDE, SE JUNTA. Cuando la cola se vacía, el cierre de
   * tanda pide la recarga, la recarga pinta, y pintar vuelve a pasar por aquí
   * — una vez, con todo hecho. Sin esta cadena, saltarse el refresco mientras
   * se trabaja dejaría Ajustes viejo para siempre. */
  const cierre = A.fnSrc(limpio, '_cierreDeTanda') || '';
  m.check('y cuando la cola se vacía, el cierre de tanda pide la recarga',
    /loadDataFromGoogle|_reloadWhenIdle|_pedirRecarga/.test(cierre), cierre);

  const render = A.fnSrc(limpio, 'renderAll') || '';
  m.check('...y pintar vuelve a pasar por aquí, así que el refresco ocurre una ' +
          'vez y con todo hecho', /_refrescarAjustesAbiertos\(\)/.test(render));
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('4 · deshacer devuelve TAMBIÉN las reservas (v17.8)');
{
  /* Jose, 10/12, imágenes 7 y 8: deshizo la mudanza, el material volvió a
   * MIRRORS/SHOWERS —bien— pero las diez reservas se quedaron en M, señalando
   * un estante vacío. La tira las marcó: «holds nothing». Tenía razón al
   * decir *"yo nunca quité los reservados"*.
   *
   * La causa es de la v17.4: la reserva VIAJA con el material en un traslado.
   * Deshacer quitaba las filas y dejaba los candados donde los puso la ida.
   * Media mudanza deshecha. */
  const limpio = A.sinComentarios(GS);
  const cuerpo = A.fnSrc(limpio, 'undoMoveBatch');

  m.check('lee las filas de la tanda ANTES de borrarlas — después ya no están',
    cuerpo.indexOf('AC.BATCH_ID') < cuerpo.indexOf('borrarFilasEnTanda_'), 'orden');
  m.check('y le pide a la MISMA función que las mudó a la ida que las devuelva — ' +
          'no hay una segunda regla sobre a dónde va una reserva',
    /moverReservasDeTraslados_\(/.test(cuerpo));
  m.check('...con los pares al revés: lo que fue destino es ahora el origen',
    /src:\s*d0,[\s\S]{0,80}dest:\s*s0/.test(cuerpo), cuerpo.match(/src:[^\n]*/));
  m.check('...y la foto del almacén se construye DESPUÉS de borrar, que es ' +
          'cuando el material ya está donde estaba',
    cuerpo.indexOf('borrarFilasEnTanda_') < cuerpo.indexOf('buildStockSnapshot_'));
  m.check('...en su propio try: una reserva que no consigue volver no puede ' +
          'tumbar un deshacer que ya está hecho',
    /try \{\s*\n?\s*moverReservasDeTraslados_/.test(cuerpo), cuerpo.slice(cuerpo.indexOf('res.movidas && deVuelta'), cuerpo.indexOf('res.movidas && deVuelta') + 220));
}

m.seccion('5 · la papelera se vacía por tandas (v17.8)');
{
  /* Jose, 10/12, por segunda vez: *"acabo de intentar vaciar la papelera pero
   * aún no me deja"*. Borraba miles de filas en UNA llamada, se quedaba sin los
   * seis minutos de Apps Script, y lo que se ve entonces no es un error: es un
   * botón que no hace nada. */
  const limpio = A.sinComentarios(GS);
  const bloque = limpio.slice(limpio.indexOf("op === 'emptyTrash'"),
                              limpio.indexOf("op === 'listTrash'"));
  m.check('usa el mismo tope que el resto de lo que borra mucho',
    /MAX_BORRADO_POR_TANDA/.test(bloque), bloque.slice(0, 200));
  m.check('...y contesta si queda más', /more:/.test(bloque));
  m.check('borra las de ABAJO: hacerlo por arriba mueve los índices de las ' +
          'demás, y repetir tandas sobre índices que se mueven borra lo que no era',
    /getLastRow\(\) - n \+ 1/.test(bloque), bloque.match(/deleteRows\([^)]*\)/));

  const cli = A.sinComentarios(HTML);
  const seguir = A.fnSrc(cli, '_emptyTrashSeguir') || '';
  m.check('el navegador vuelve a pedir hasta que no queda',
    /res\.more[\s\S]{0,60}_emptyTrashSeguir\(btn, n\)/.test(seguir), seguir);
  m.check('...y NO vuelve a preguntar: la persona ya dijo que sí',
    !/_showConfirm/.test(seguir));
}

m.seccion('6 · y Ajustes no pregunta en cada latido (v17.8)');
{
  /* Jose, 10/12, vídeo 3: *"deleted movements y stock total se sigue
   * recalculando cada varios segundos"*. La v17.7 calló la cola; faltaba el
   * latido de veinte segundos, que recarga, repinta Ajustes y vuelve a
   * preguntar por cajas que nadie tocó. */
  const cli  = A.sinComentarios(HTML);
  const load = A.fnSrc(cli, '_sysLoad') || '';
  const rec  = A.fnSrc(cli, '_sysRemember') || '';
  m.check('se guarda el sello con el que se preguntó', /stamp: _dataStamp/.test(rec), rec);
  m.check('...y con el mismo sello no se viaja',
    /known\.stamp === _dataStamp/.test(load), load);
  m.check('...pero sin sello todavía sí se pregunta: la primera carga no tiene ' +
          'con qué comparar', /_dataStamp !== null/.test(load));
}

m.fin();
