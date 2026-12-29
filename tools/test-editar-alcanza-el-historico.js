// MU-61 · LA EDICIÓN ALCANZA LA OTRA HOJA, Y ESCRIBE EN LA FILA QUE ES.
//
// La mitad del servidor de lo que Jose pidió el 29/12: *"la edición debería
// poder alcanzar el archive ya que todos los movimientos ahora tienen un id."*
//
// ── EL PELIGRO EXACTO QUE ESTO MIDE ─────────────────────────────────────────
//
// Las dos hojas tienen una fila 4 cada una. Mientras la edición localizaba la
// fila por su NÚMERO contra `MASTER_ARCHIVE_V3`, mandarle el número de un
// movimiento archivado no habría dado error: **habría escrito encima de otro
// movimiento**, con su razón, su correo de aviso y su línea de auditoría — todo
// diciendo que fue bien.
//
// Por eso la prueba no se conforma con que la edición no falle. Después de
// cada escritura mira **la otra hoja**, y exige que no se haya movido nada.
// Ése es el fallo que esto tiene que hacer imposible, y es silencioso.
//
// ── Y LA OTRA MITAD: LAS DOS PUERTAS ────────────────────────────────────────
//
// Una fila anterior al relleno de ids no tiene ninguno, y cerrarle la edición
// sería quitar algo que hoy funciona. Así que sin id se sigue entrando por el
// número de fila, contra el archivo reciente y con su guardia de siempre —
// que, con id, estorba y se salta: `findMovementById_` ya ha ido a buscar la
// fila DONDE ESTÉ, así que «esta fila ha cambiado» sería el texto exactamente
// equivocado para un movimiento que sólo se ha mudado de hoja.
//
// Uso:  node tools/test-editar-alcanza-el-historico.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('editar alcanza el histórico');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

function Hoja(nombre, filas){
  this.nombre = nombre;
  this.rows   = filas.map(r => r.slice());
}
Hoja.prototype.getName       = function(){ return this.nombre; };
Hoja.prototype.getMaxColumns = function(){ return AC_W; };
Hoja.prototype.getLastColumn = function(){ return AC_W; };
Hoja.prototype.getLastRow    = function(){
  let n = 0; this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n; };
Hoja.prototype.getDataRange  = function(){
  const self = this;
  return { getValues: () => self.rows.map(r => r.slice()) };
};
Hoja.prototype.getRange = function(fila, col, nf, nc){
  const self = this;
  return {
    getValues: function(){
      const out = [];
      for (let i = 0; i < (nf || 1); i++){
        const r = self.rows[fila - 1 + i] || [];
        out.push(r.slice(col - 1, col - 1 + (nc || 1)));
      }
      return out;
    },
    setValues: function(vals){
      vals.forEach(function(v, i){
        const idx = fila - 1 + i;
        while (self.rows.length <= idx) self.rows.push(new Array(AC_W).fill(''));
        for (let j = 0; j < v.length; j++) self.rows[idx][col - 1 + j] = v[j];
      });
      return this;
    },
    setValue: function(v){ return this.setValues([[v]]); },
    setFontWeight: function(){ return this; }
  };
};

/** Una fila por las posiciones de AC. */
function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts   || new Date(2026, 3, 1);   // TIMESTAMP
  r[1]  = o.cat  || 'SCREEN';               // CATEGORY
  r[2]  = o.name || 'RIVER MEADOWS 3060 S'; // NAME
  r[5]  = o.qty === undefined ? 24 : o.qty; // QTY
  r[6]  = 'UNIT';                           // UNIT
  r[7]  = o.ts   || new Date(2026, 3, 1);   // DATE_REC
  r[8]  = o.src  || 'C2B';                  // SRC_LOC
  r[17] = o.dest || '';                     // DEST_LOC
  r[18] = o.type || 'EXIT';                 // MOVETYPE
  r[22] = o.movId || '';                    // MOV_ID
  return r;
}

function caja(filasArchivo, filasHistorico, enLaPapelera){
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(filasArchivo   || []));
  const history = new Hoja('ARCHIVE_HISTORY',   [CAB].concat(filasHistorico || []));
  const hojas = { MASTER_ARCHIVE_V3: archive, ARCHIVE_HISTORY: history, TRASH: null };
  const ss = { getSheetByName: (n) => hojas[n] || null, insertSheet: () => null };

  const apuntado = { auditoria: [], correos: [] };

  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isNaN, parseInt, parseFloat,
    Logger: { log: () => {} },
    Utilities: { formatDate: () => '2026-12-29 10:00:00' },
    Session:   { getScriptTimeZone: () => 'UTC' },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    MailApp:   { sendEmail: (a, b, c) => apuntado.correos.push({ a: a, b: b, c: c }) },
    __ss: ss, __apuntado: apuntado, __papelera: !!enLaPapelera
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH', 'PRODUCT_NAME']), ctx);
  vm.runInContext(A.levantar(GS, ['modifyMovementLocked_'], { dobles: [
    'auditLog_', 'refreshOrDefer_', 'stockAfterParaIds_', 'canSeeCosts_',
    'basicApagado_', 'loadConfig', 'companySettings_', 'adminNotifyEmail_',
    'findTrashedById_', 'ensureArchiveHistorySheet_'
  ] }), ctx);
  vm.runInContext(`
    function auditLog_(ss, a, b, c, d, e){ __apuntado.auditoria.push([a,b,c,d,e]); }
    function refreshOrDefer_(){ return true; }
    function stockAfterParaIds_(){ return null; }
    function canSeeCosts_(){ return true; }
    function basicApagado_(){ return false; }
    function loadConfig(){ return {}; }
    function companySettings_(){ return { name: 'OX' }; }
    function adminNotifyEmail_(){ return 'admin@x.com'; }
    function findTrashedById_(){ return __papelera ? { rowIdx: 2 } : null; }
    function ensureArchiveHistorySheet_(s){ return s.getSheetByName(SHEETS.ARCHIVE_HISTORY); }
  `, ctx);

  const auth = { email: 'j@ox-glass.com', role: 'ADMIN' };
  return {
    archive, history, apuntado,
    edita: (data) => vm.runInContext(
      'modifyMovementLocked_(' + JSON.stringify(data) + ', ' + JSON.stringify(auth) + ')', ctx)
  };
}

const leer = (hoja, f, col) => hoja.rows[f - 1][col];

// ════════════════════════════════════════════════════════════════════════════
m.seccion('por id, un movimiento del histórico se edita donde está');
{
  /* LAS DOS HOJAS TIENEN UNA FILA 4. Si la edición siguiera yendo por número
   * de fila, esto escribiría en la del archivo reciente y diría que fue bien. */
  const c = caja(
    [ fila({ movId: 'MV-RECIENTE', name: 'NO ME TOQUES', qty: 7 }),
      fila({ movId: 'MV-OTRA',     name: 'TAMPOCO',      qty: 8 }),
      fila({ movId: 'MV-TERCERA',  name: 'NI YO',        qty: 9 }) ],
    [ fila({ movId: 'MV-VIEJA',    name: 'RIVER MEADOWS 3060 S', qty: 24 }),
      fila({ movId: 'MV-VIEJA-2',  name: 'OTRA DEL HISTORICO',   qty: 5 }),
      fila({ movId: 'MV-VIEJA-3',  name: 'Y OTRA MAS',           qty: 6 }) ]
  );

  const res = c.edita({ movId: 'MV-VIEJA', reason: 'Era un traslado, no una salida',
                        moveType: 'TRANSFER', destLoc: 'A5C' });
  m.check('la edición sale bien', res.status, 'success');

  m.check('la fila del HISTÓRICO cambió de tipo',
    leer(c.history, 2, 18), 'TRANSFER');
  m.check('...y recibió el destino',
    leer(c.history, 2, 17), 'A5C');

  /* LA COMPROBACIÓN QUE IMPORTA. La fila 2 del archivo reciente es la que
   * habría recibido el golpe con el camino viejo. */
  m.check('y NADA se movió en el archivo reciente: fila 2 intacta',
    [leer(c.archive, 2, 2), leer(c.archive, 2, 5), leer(c.archive, 2, 18)],
    ['NO ME TOQUES', 7, 'EXIT']);
  m.check('...ni la 3, ni la 4',
    [leer(c.archive, 3, 2), leer(c.archive, 4, 2)], ['TAMPOCO', 'NI YO']);
  m.check('...y en el histórico sólo se tocó la suya',
    [leer(c.history, 3, 2), leer(c.history, 4, 2)], ['OTRA DEL HISTORICO', 'Y OTRA MAS']);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('el rastro dice QUÉ movimiento y EN QUÉ hoja');
{
  const c = caja(
    [ fila({ movId: 'MV-RECIENTE' }) ],
    [ fila({ movId: 'MV-VIEJA', name: 'RIVER MEADOWS 3060 S' }) ]
  );
  c.edita({ movId: 'MV-VIEJA', reason: 'prueba', qty: 20 });

  const linea = (c.apuntado.auditoria[0] || [])[2] || '';
  m.check('la auditoría lleva el id delante', /^MV-VIEJA/.test(linea), linea);
  m.check('...y dice en qué hoja estaba', /ARCHIVE_HISTORY/.test(linea), linea);
  m.check('...y la razón que dio la persona', /Reason: prueba/.test(linea), linea);

  const correo = c.apuntado.correos[0] || {};
  m.check('el aviso por correo nombra el movimiento en el asunto',
    /MV-VIEJA/.test(correo.b || ''), correo.b);
  m.check('...y dentro dice la hoja de verdad, no MASTER_ARCHIVE_V3 a secas',
    /ARCHIVE_HISTORY/.test(correo.c || '') && !/row \d+ and restore[\s\S]*MASTER_ARCHIVE_V3/.test(correo.c || ''),
    (correo.c || '').split('\n').filter(l => /WHERE|revert/.test(l)));
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('sin id se sigue entrando por el número de fila, como siempre');
{
  const c = caja([ fila({ movId: '', name: 'VIEJA SIN NOMBRE', qty: 3 }) ], []);
  const res = c.edita({ rowIdx: 2, reason: 'sin id', qty: 11,
                        expectedCategory: 'SCREEN', expectedName: 'VIEJA SIN NOMBRE' });
  m.check('se edita igual que antes', res.status, 'success');
  m.check('...y escribe en su fila', leer(c.archive, 2, 5), 11);

  /* EL GUARDIA SIGUE PUESTO en este camino, y tiene que seguir: sin id, el
   * número de fila es todo lo que hay, y un número de fila se mueve. */
  const c2 = caja([ fila({ movId: '', name: 'OTRA COSA' }) ], []);
  let err = null;
  try { c2.edita({ rowIdx: 2, reason: 'x', qty: 1,
                   expectedCategory: 'SCREEN', expectedName: 'VIEJA SIN NOMBRE' }); }
  catch (e) { err = e.message; }
  m.check('si la fila ya no es la que el navegador creía, se niega',
    /this row has changed/i.test(err || ''), err);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('con id, el guardia de «esta fila ha cambiado» no estorba');
{
  /* El caso real: el navegador cargó la pantalla, el archivado nocturno pasó
   * la fila al histórico, y la persona pulsa Editar. El número de fila que
   * tiene en la mano ya no vale — y da igual, porque no se usa. */
  const c = caja(
    [ fila({ movId: 'MV-OTRA', name: 'OTRA COSA' }) ],
    [ fila({ movId: 'MV-SE-MUDO', name: 'RIVER MEADOWS 3060 S' }) ]
  );
  const res = c.edita({ movId: 'MV-SE-MUDO', rowIdx: 2, reason: 'se mudó',
                        qty: 99, expectedCategory: 'VIEJO', expectedName: 'LO QUE SEA' });
  m.check('se edita sin quejarse de una fila que sólo cambió de sitio',
    res.status, 'success');
  m.check('...en el histórico', leer(c.history, 2, 5), 99);
  m.check('...y sin tocar el archivo reciente', leer(c.archive, 2, 2), 'OTRA COSA');
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('un id que ya no está se contesta, no se adivina');
{
  const c = caja([ fila({ movId: 'MV-A' }) ], [ fila({ movId: 'MV-B' }) ]);
  let err = null;
  try { c.edita({ movId: 'MV-NO-EXISTE', reason: 'x', qty: 1 }); }
  catch (e) { err = e.message; }
  m.check('dice que ya no está en el archivo',
    /no longer in the archive/i.test(err || ''), err);
  m.check('...y no escribió en ninguna de las dos hojas',
    [leer(c.archive, 2, 5), leer(c.history, 2, 5)], [24, 24]);

  /* «BORRADO» ES UNA RESPUESTA DISTINTA DE «NO EXISTE», y la persona necesita
   * saber cuál de las dos: una se arregla restaurándolo, la otra no. */
  const c2 = caja([ fila({ movId: 'MV-A' }) ], [], true);
  let err2 = null;
  try { c2.edita({ movId: 'MV-EN-LA-PAPELERA', reason: 'x', qty: 1 }); }
  catch (e) { err2 = e.message; }
  m.check('si está en la papelera, lo dice y manda a restaurarlo',
    /deleted[\s\S]*Restore it/i.test(err2 || ''), err2);
}

m.fin();
