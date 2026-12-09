// LA RESERVA SIGUE AL MATERIAL, Y UN TRASLADO NO RESTA LO RESERVADO.
//
// Jose, 9/12/2026, con cinco capturas de la mudanza real de las 93:
//
//   *"solo se mueven los que no están con candado... luego eliminé las 2 que
//    estaban con candado y sí movió el resto, completo... entonces funciona
//    pero hay que quitar las reservas para moverlo, no creo que sea un error
//    pero no es conveniente."*
//
// SÍ ERA UN ERROR, y de los que este proyecto lleva un año repitiendo: dos
// reglas sobre lo mismo que no estaban de acuerdo.
//
//   `enforceMaterialLock_` DEJA pasar un TRANSFER a propósito — bloquea EXIT,
//   WASTE, ADJUST y REASSIGN. Una reserva dice «que no se lo lleven», y un
//   traslado no se lleva nada.
//
//   La validación de existencias, en otra función, le restaba lo reservado al
//   almacén y le preguntaba al traslado si le quedaba disponible PARA SACAR.
//   Con todo el rack reservado daba 0 y la mudanza se caía.
//
// ── Y HABÍA UN AGUJERO DEL QUE NADIE SE HABÍA ENTERADO ──────────────────────
//
// Como el candado sí deja trasladar, se podía lavar una reserva sin tocarla:
// mueves lo reservado a otro estante, el candado se queda pegado al viejo, el
// viejo queda vacío, y `reservedQtyFromRacks_` —que suma lo que hay en los
// estantes reservados— pasa a contar CERO. Lo apartado se vuelve disponible y
// nadie lo dice. Era alcanzable con la app de ayer.
//
// Por eso las dos mitades van juntas y esta prueba las mide juntas: arreglar
// sólo la primera abre el agujero de par en par.
//
// ── POR QUÉ EJECUTA Y NO LEE ────────────────────────────────────────────────
//
// Porque lo que hay que comprobar es qué queda ESCRITO en MATERIAL_LOCKS
// después de una mudanza. Eso no se lee en el código: se provoca. Y porque la
// regla de fondo —«lo reservado sigue siendo lo reservado»— es una cuenta, no
// un nombre: `reservedQtyFromRacks_` tiene que dar el mismo número antes y
// después del traslado, y eso sólo lo dice ejecutándolo.
//
// Uso:  node tools/test-reserva-viaja.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('la reserva viaja');

const CAB_LOCKS = ['ID','MatId','Category','Name','Rack','AllowedDestinations',
                   'Reason','LockedBy','LockedAt','Status','UnlockedBy','UnlockedAt'];

function filaLock(o){
  return [o.id || 'LOCK-1', o.matId, o.cat || 'MIRRORS', o.name || 'GOLDEN ACRE H',
          o.rack, o.dest || '', o.reason || 'held for the job', o.by || 'ana@ox.test',
          new Date(2026, 10, 1), o.status || 'Active', '', ''];
}

/* El mundo: una hoja de reservas de verdad y las funciones del producto que la
 * tocan. `rowMeta` se construye a mano porque es lo que `addMovementsBatch_`
 * le pasa — aquí se mide la pieza, no la función de mil líneas que la llama;
 * de que la llame se encarga la última sección. */
function mundo(locks){
  const hoja = new A.Hoja('MATERIAL_LOCKS', [CAB_LOCKS].concat(locks || []));
  const auditoria = [];
  const ss = { getSheetByName: (n) => (n === 'MATERIAL_LOCKS' ? hoja : null) };

  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console,
    Logger: { log: () => {} },
    CacheService: { getScriptCache: () => ({ remove: () => {} }) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    auditLog_: (s, tipo, quien, qué, dónde, detalle) =>
      auditoria.push({ tipo, quién: quien, qué, dónde, detalle }),
    basicApagado_: () => false,
    __ss: ss
  });
  vm.runInContext(A.levantar(GS, [
    'moverReservasDeTraslados_', 'getActiveLocksMap_', 'reservedQtyFromRacks_',
    'ensureMaterialLocksSheet_', 'normalizeString', 'getMaterialId', 'textCell_'
  ], { dobles: ['auditLog_', 'basicApagado_'] }), ctx);
  // SHEETS no hace falta aquí: la hoja se pide por su nombre literal.

  return {
    hoja, auditoria, ctx,
    mapa: () => vm.runInContext('getActiveLocksMap_(__ss)', ctx),
    reservado(matId, locs){
      ctx.__locs = locs;
      return vm.runInContext(
        'reservedQtyFromRacks_(getActiveLocksMap_(__ss), ' + JSON.stringify(matId) + ', __locs)', ctx);
    },
    mudar(rowMeta, snapshot){
      ctx.__meta = rowMeta; ctx.__snap = snapshot;
      vm.runInContext(
        'moverReservasDeTraslados_(__ss, __meta, getActiveLocksMap_(__ss), __snap, ' +
        '{ email: "jose@ox.test" })', ctx);
    },
    activas(){
      return this.hoja.rows.slice(1)
        .filter(r => String(r[9]).toUpperCase() === 'ACTIVE')
        .map(r => ({ id: String(r[0]), matId: String(r[1]), cat: String(r[2]),
                     name: String(r[3]), rack: String(r[4]), dest: String(r[5]),
                     reason: String(r[6]), by: String(r[7]) }));
    }
  };
}

const MAT = 'MIRRORS|||GOLDEN ACRE H';
const tr = (o) => ({ mt: 'TRANSFER', matId: o.matId || MAT, name: o.name || 'GOLDEN ACRE H',
                     qty: o.qty, src: o.src, dest: o.dest });

// ════════════════════════════════════════════════════════════════════════════
m.seccion('el rack se vacía: la reserva SE MUDA, no nace otra');
{
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A', reason: 'held for Deck A', by: 'ana@ox.test' }) ]);
  // Las 43 se van enteras a M: en el estante viejo no queda nada.
  w.mudar([ tr({ qty: 43, src: 'A1A', dest: 'M' }) ],
          { [MAT]: { wh: 43, locs: { 'A1A': 0, 'M': 43 } } });

  const act = w.activas();
  m.check('sigue habiendo UNA sola reserva — no se duplica', act.length === 1, act);
  m.check('...y ahora está en M', act[0].rack === 'M', act[0]);
  m.check('...conservando su id: es la misma reserva en otro sitio, no una nueva',
    act[0].id === 'LOCK-1', act[0].id);
  m.check('...y su motivo y quién la puso, que es lo que un botón de «quitar ' +
          'todas» habría perdido',
    act[0].reason === 'held for Deck A' && act[0].by === 'ana@ox.test', act[0]);
  m.check('queda dicho en la auditoría',
    w.auditoria.length === 1 && w.auditoria[0].tipo === 'LOCK_FOLLOWED_MOVE',
    w.auditoria);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('EL AGUJERO: lo reservado sigue reservado después de mudarse');
{
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A' }) ]);
  const antes = w.reservado(MAT, { 'A1A': 40, 'B2': 60 });
  m.check('antes del traslado hay 40 reservadas', antes === 40, antes);

  w.mudar([ tr({ qty: 40, src: 'A1A', dest: 'C3' }) ],
          { [MAT]: { wh: 100, locs: { 'B2': 60, 'C3': 40 } } });

  const despues = w.reservado(MAT, { 'B2': 60, 'C3': 40 });
  m.check('DESPUÉS siguen siendo 40 — sin esto, mover lo apartado lo soltaba ' +
          'en silencio y 40 unidades retenidas se volvían disponibles',
    despues === 40, despues);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('se mueve sólo una parte: las dos mitades siguen retenidas');
{
  /* Jose: *"la reserva se parte según los estantes a los que va"*. El candado
   * no lleva cantidad —aparta lo que haya de ese material ahí—, así que lo que
   * no puede pasar es que el NÚMERO de unidades retenidas baje porque sí. */
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A' }) ]);
  m.check('antes: 43 reservadas en A1A', w.reservado(MAT, { 'A1A': 43 }) === 43);

  w.mudar([ tr({ qty: 20, src: 'A1A', dest: 'M' }) ],
          { [MAT]: { wh: 43, locs: { 'A1A': 23, 'M': 20 } } });

  const act = w.activas().map(r => r.rack).sort();
  m.check('ahora hay reserva en los dos sitios', act.join(',') === 'A1A,M', act);
  m.check('...y siguen siendo 43 las retenidas: el número no baja solo',
    w.reservado(MAT, { 'A1A': 23, 'M': 20 }) === 43,
    w.reservado(MAT, { 'A1A': 23, 'M': 20 }));
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('un reparto a varios destinos');
{
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A', reason: 'held' }) ]);
  w.mudar([ tr({ qty: 20, src: 'A1A', dest: 'M' }),
            tr({ qty: 23, src: 'A1A', dest: 'N' }) ],
          { [MAT]: { wh: 43, locs: { 'M': 20, 'N': 23 } } });

  const racks = w.activas().map(r => r.rack).sort();
  m.check('la reserva alcanza a los dos destinos', racks.indexOf('M') !== -1 && racks.indexOf('N') !== -1, racks);
  m.check('...y las retenidas siguen siendo 43 repartidas entre los dos',
    w.reservado(MAT, { 'M': 20, 'N': 23 }) === 43);
  m.check('la de origen no se borra sin que nadie lo pida — se queda vacía y la ' +
          'escoba de «release the empty ones» es quien la retira',
    racks.indexOf('A1A') !== -1, racks);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('lo que NO debe hacer');
{
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A' }) ]);
  // Un EXIT no mueve reservas: lo bloquea enforceMaterialLock_ mucho antes, y
  // si algún día dejara de hacerlo, llevarle la reserva a una obra no tendría
  // ningún sentido.
  w.mudar([ { mt: 'EXIT', matId: MAT, name: 'GOLDEN ACRE H', qty: 10, src: 'A1A', dest: '' } ],
          { [MAT]: { wh: 33, locs: { 'A1A': 33 } } });
  m.check('una SALIDA no mueve ninguna reserva', w.activas().length === 1 &&
    w.activas()[0].rack === 'A1A', w.activas());
  m.check('...y no escribe nada en la auditoría', w.auditoria.length === 0, w.auditoria);
}
{
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A' }) ]);
  // Material SIN reserva: la función no debe inventarse ninguna.
  const otro = 'WINDOW|||W 1';
  w.mudar([ tr({ matId: otro, name: 'W-1', qty: 5, src: 'B2', dest: 'M' }) ],
          { [otro]: { wh: 5, locs: { 'M': 5 } } });
  m.check('mover material sin reserva no crea reservas', w.activas().length === 1,
    w.activas());
}
{
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A' }),
                    filaLock({ id: 'LOCK-2', matId: MAT, rack: 'M' }) ]);
  // El destino YA estaba reservado para ese material: no se escribe una segunda.
  w.mudar([ tr({ qty: 43, src: 'A1A', dest: 'M' }) ],
          { [MAT]: { wh: 43, locs: { 'M': 43 } } });
  const enM = w.activas().filter(r => r.rack === 'M');
  m.check('si el destino ya tenía reserva de ese material, no se duplica',
    enM.length === 1, w.activas());
}
{
  const w = mundo([ filaLock({ matId: MAT, rack: 'A1A' }) ]);
  w.mudar([ tr({ qty: 10, src: 'A1A', dest: 'A1A' }) ],
          { [MAT]: { wh: 43, locs: { 'A1A': 43 } } });
  m.check('origen igual a destino no toca nada', w.activas().length === 1 &&
    w.auditoria.length === 0);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('y la otra mitad: un traslado no resta lo reservado');
{
  /* Esta sección LEE, y es a propósito: la cuenta vive dentro de
   * `addMovementsBatch_`, que son mil líneas con un candado de Sheets dentro.
   * Lo que hay que fijar es la REGLA — que `reserved` no entre en la cuenta de
   * un TRANSFER, y que la reparación de arriba se llame de verdad— porque es
   * exactamente lo que estaba mal el 9/12. */
  const limpio = A.sinComentarios(GS);
  const cuerpo = A.fnSrc(limpio, 'addMovementsBatch_');

  m.check('el disponible de un TRASLADO no resta lo reservado',
    /avail\s*=\s*restaReserva\s*\?\s*Math\.max\(0,\s*snap\.wh\s*-\s*reserved\)\s*:\s*snap\.wh/.test(cuerpo),
    (cuerpo.match(/var avail[^;]*/) || [])[0]);
  m.check('...y lo que decide es el tipo de movimiento, no una copia de la lista',
    /restaReserva\s*=\s*\(mt\s*!==\s*'TRANSFER'\)/.test(cuerpo));
  m.check('una SALIDA sí lo sigue restando — es lo que una reserva existe para ' +
          'impedir, y aflojarlo aquí sería cambiar qué significa reservar',
    /Math\.max\(0,\s*snap\.wh\s*-\s*reserved\)/.test(cuerpo));
  m.check('y el estante de origen se sigue comprobando: es lo ÚNICO que un ' +
          'traslado necesita saber',
    /locAvail\s*<\s*qty/.test(cuerpo));
  m.check('la reparación se llama de verdad desde el guardado — sin esto, lo de ' +
          'arriba estaría escrito y muerto, que es el fallo que este proyecto ' +
          'ya cometió cinco veces',
    /moverReservasDeTraslados_\(\s*ss\s*,\s*rowMeta\s*,\s*locksMap\s*,\s*snapshot\s*,\s*auth\s*\)/.test(cuerpo));
  m.check('...y va en su propio try: una reserva que no consigue mudarse no ' +
          'puede tumbar un traslado que ya está escrito y verificado',
    /try\s*\{\s*moverReservasDeTraslados_/.test(cuerpo));

  /* Y QUE EL RECHAZO NO SEÑALE A UN CULPABLE QUE NO LO ES. Decir
   * "Reserved: 43" en el rechazo de un traslado —donde no se resta— es la
   * misma clase de mentira que la v17.3 quitó del otro mensaje. */
  m.check('el rechazo sólo nombra lo reservado cuando de verdad entró en la cuenta',
    /restaReserva\s*\?\s*' \(Warehouse: '/.test(cuerpo));
}

m.fin();
