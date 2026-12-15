// LA RESERVA VIAJA CON EL MATERIAL, Y TIENE QUE VOLVER CON ÉL.
//
// Jose, 14/12, vídeo 3: *"al deshacer el traslado de materiales de un rack a
// otro, regresan bien pero las reservas no se quedan como reservas — las hice
// en mirrors/showers warehouse y al deshacer el traslado no se actualiza la
// reserva."*
//
// Las dos mitades existen desde hace versiones y cada una tiene su prueba:
// `moverReservasDeTraslados_` lleva la reserva al estante nuevo (v17.4,
// test-reserva-viaja) y `undoMoveBatch` la recorre al revés (v17.8,
// test-deshacer-mudanza). Lo que NO había es una prueba que haga **las dos
// seguidas**, que es lo único que Jose hace de verdad: mover y arrepentirse.
//
// Y el estante de su vídeo lleva una BARRA — `MIRRORS/SHOWERS WAREHOUSE` —, que
// es justo el carácter que `normalizeString` convierte en `_`. Esta prueba lo
// usa a propósito: si la ida y la vuelta no escriben la clave igual, aquí se ve.
//
// Uso:  node tools/test-la-reserva-vuelve-al-deshacer.js

const vm = require('vm');
const A  = require('./andamio.js');
const m  = A.marcador('la reserva vuelve al deshacer');

const GS = A.fuente('gs');

const ORIGEN  = 'MIRRORS/SHOWERS WAREHOUSE';   // con barra, a propósito
const DESTINO = 'B2B';
const CAT     = 'WINDOW';
const NOMBRE  = 'GOLDEN ACRE APARTMENTS A';
const MATID   = CAT + '|||' + NOMBRE;

function mundo() {
  const ctxC = vm.createContext({});
  vm.runInContext(A.constantes(GS, ['AC', 'AC_WIDTH', 'SHEETS']), ctxC);
  const AC = vm.runInContext('AC', ctxC);
  const W  = vm.runInContext('AC_WIDTH', ctxC);
  const SH = vm.runInContext('SHEETS', ctxC);

  const cab = new Array(W).fill(''); cab[AC.TIMESTAMP] = 'Timestamp';
  const entrada = new Array(W).fill('');
  entrada[AC.TIMESTAMP] = new Date(Date.now() - 86400000);   // ayer: ver test-no-caduca
  entrada[AC.MOVETYPE]  = 'ENTRY';
  entrada[AC.CATEGORY]  = CAT;
  entrada[AC.NAME]      = NOMBRE;
  entrada[AC.QTY]       = 9;
  entrada[AC.DEST_LOC]  = ORIGEN;
  entrada[AC.UNIT]      = 'UNIT';
  entrada[AC.MAT_ID]    = MATID;

  const hojas = {};
  hojas[SH.ARCHIVE] = new A.Hoja(SH.ARCHIVE, [cab, entrada], W);
  hojas[SH.ARCHIVE_HISTORY] = new A.Hoja(SH.ARCHIVE_HISTORY, [cab], W);
  hojas[SH.LIVE]  = new A.Hoja(SH.LIVE,  [['Category','Name','Project','Location','Qty','Unit']], 8);
  hojas[SH.SITE]  = new A.Hoja(SH.SITE,  [['Category','Name','Project','Qty','Unit']], 8);
  hojas[SH.WASTE] = new A.Hoja(SH.WASTE, [['Category','Name','Qty','Unit']], 6);
  hojas[SH.TRASH] = new A.Hoja(SH.TRASH, [cab.slice()], W);
  /* La reserva, puesta donde Jose la puso: en el estante de la barra. */
  hojas['MATERIAL_LOCKS'] = new A.Hoja('MATERIAL_LOCKS', [
    ['ID','MatId','Category','Name','Rack','AllowedDestinations','Reason',
     'LockedBy','LockedAt','Status','UnlockedBy','UnlockedAt'],
    ['L1', MATID, CAT, NOMBRE, ORIGEN, '', 'held for the job',
     'jose@ox', new Date(), 'ACTIVE', '', '']
  ], 12);

  const ss = {
    getSheetByName: n => hojas[n] || null,
    insertSheet:    n => (hojas[n] = new A.Hoja(n, [], W))
  };

  const ctx = {
    console, Math, Number, String, Object, Array, isFinite, JSON, Date, RegExp,
    Logger: { log(){} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock(){}, releaseLock(){} }) },
    Utilities: { formatDate: d => String(d), getUuid: () => 'U1' },
    Session:   { getScriptTimeZone: () => 'UTC' },
    // Lo que no se mide: permisos, candado, correo, auditoría, costes.
    withStockLock_: f => f(),
    requireAuth_: () => ({ email: 'jose@ox', role: 'ADMIN', canEditMovements: true }),
    requirePerm_: () => {},
    basicApagado_: () => false,
    loadConfig: () => ({ categories: [CAT], locations: [ORIGEN, DESTINO], avgCost: {} }),
    mapaDeUbicaciones_: () => {
      const o = {}; o[ORIGEN.toUpperCase()] = ORIGEN; o[DESTINO] = DESTINO;
      // la clave con la que el producto busca es la normalizada
      o['MIRRORS_SHOWERS WAREHOUSE'] = ORIGEN;
      return o;
    },
    auditLog_: () => {}, logError_: () => {},
    refreshDerivedSheets_: () => {}, refreshOrDefer_: () => {},
    saveAvgCostUpdates_: () => {}, enviarCorreosDeTanda_: () => null,
    guardarDocumentos_: () => null, dataStamp_: () => '1', nuevoMovId_: () => 'M1',
    parseArchiveRow: () => ({}), newRequestId_: () => 'R1'
  };
  vm.createContext(ctx);
  vm.runInContext([
    A.constantes(GS, ['AC', 'AC_WIDTH', 'SHEETS']),
    A.levantar(GS, ['addMovementsBatch_', 'undoMoveBatch', 'getActiveLocksMap_'], {
      dobles: ['withStockLock_', 'requireAuth_', 'requirePerm_', 'basicApagado_',
               'loadConfig', 'mapaDeUbicaciones_', 'auditLog_', 'logError_',
               'refreshDerivedSheets_', 'refreshOrDefer_', 'saveAvgCostUpdates_',
               'enviarCorreosDeTanda_', 'guardarDocumentos_', 'dataStamp_',
               'nuevoMovId_', 'parseArchiveRow', 'newRequestId_']
    })
  ].join('\n'), ctx);

  const auth = { email: 'jose@ox', role: 'ADMIN', canEditMovements: true };
  return {
    ctx, ss, hojas, AC, W, SH, auth,
    /** En qué estante está la reserva ahora mismo, leída de la hoja. */
    estanteDeLaReserva: () => String(hojas['MATERIAL_LOCKS'].rows[1][4] || ''),
    estadoDeLaReserva:  () => String(hojas['MATERIAL_LOCKS'].rows[1][9] || ''),
    cuantasReservas:    () => hojas['MATERIAL_LOCKS'].rows.length - 1
  };
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('la ida: la reserva viaja con el material');
let w = mundo();
{
  m.check('empieza donde Jose la puso', w.estanteDeLaReserva() === ORIGEN,
    w.estanteDeLaReserva());

  vm.runInContext('addMovementsBatch_', w.ctx)(
    w.ss, w.hojas[w.SH.ARCHIVE],
    [{ moveType: 'TRANSFER', category: CAT, name: NOMBRE, qty: 9,
       sourceLoc: ORIGEN, destLoc: DESTINO, unit: 'UNIT',
       forceSubmit: true, batchId: 'B1' }],
    w.auth, {});

  m.check('al vaciarse el estante, la reserva se va con el material',
    w.estanteDeLaReserva().toUpperCase() === DESTINO,
    w.estanteDeLaReserva());
  m.check('y sigue siendo UNA reserva, no dos', w.cuantasReservas() === 1,
    w.cuantasReservas());
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('la vuelta: y al deshacer, vuelve con él');
{
  /* ESTO ES LO QUE JOSE GRABÓ. Las dos mitades estaban probadas por separado;
   * nadie las había hecho seguidas, que es lo único que se hace de verdad. */
  const res = vm.runInContext('undoMoveBatch', w.ctx)({ batchId: 'B1' }, w.auth);

  m.check('el deshacer quita las filas que escribió la mudanza',
    res && res.removed === 1, res);
  m.check('LA RESERVA VUELVE AL ESTANTE DE DONDE SALIÓ',
    w.estanteDeLaReserva().toUpperCase() === ORIGEN.toUpperCase(),
    w.estanteDeLaReserva());
  m.check('...y sigue activa, no suelta', w.estadoDeLaReserva() === 'ACTIVE',
    w.estadoDeLaReserva());
  m.check('...y sigue siendo UNA, no dos', w.cuantasReservas() === 1,
    w.cuantasReservas());
}

// ───────────────────────────────────────────────────────────────────────────
m.seccion('la barra del nombre del estante no parte nada');
{
  /* `MIRRORS/SHOWERS WAREHOUSE` → `MIRRORS_SHOWERS WAREHOUSE` al normalizar.
   * Si la ida y la vuelta no escribieran la clave igual, el estante guardado
   * acabaría con el guion bajo dentro — el fantasma de la v17.6, esta vez en
   * una hoja y para siempre. */
  m.check('el estante guardado se escribe como Jose lo escribió, con su barra',
    w.estanteDeLaReserva().indexOf('/') !== -1,
    w.estanteDeLaReserva());
  m.check('...y no con el guion bajo de la clave de comparar',
    w.estanteDeLaReserva().indexOf('_') === -1,
    w.estanteDeLaReserva());
}

m.fin();
