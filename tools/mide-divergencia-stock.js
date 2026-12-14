#!/usr/bin/env node
/* ¿DICE LO MISMO LA PANTALLA QUE EL VALIDADOR? — LA MEDIDA, NO LA OPINIÓN.
 *
 * Jose, 13/12, dos vídeos del 11/12 grabados en la app de OX: la pantalla dice
 * `✓ Available: 72 units | B2B (72)` y al guardar sale *"Nothing left. Someone
 * else took the last of… — nothing was saved"*. Nadie se llevó nada.
 *
 * Esto NO es una prueba de la suite y por eso no se llama `test-`: no hay nada
 * que aprobar todavía. Es la regla medida, para poder enseñar el número antes
 * de decidir el arreglo y volver a medirlo después. Ver `docs/HALLAZGOS.md`
 * MU-21 y `docs/MAPA-DE-LA-APP.md` §2.
 *
 *   node tools/mide-divergencia-stock.js
 */
const vm   = require('vm');
const path = require('path');
const A    = require(path.join(__dirname, 'andamio.js'));
const GS   = A.fuente('gs');

const ctx = vm.createContext({
  console,
  Logger: { log(){} },
  Utilities: { formatDate: (d) => d.toISOString().slice(0, 10) },
  Session: { getScriptTimeZone: () => 'UTC' },
  SpreadsheetApp: {}
});
vm.runInContext(A.constantes(GS, ['AC', 'AC_WIDTH', 'SHEETS']), ctx);
vm.runInContext('function auditLog_(){}', ctx);
vm.runInContext(A.levantar(GS, [
  'refreshDerivedSheets_', 'buildStockFromDerivedSheets_', 'buildStockSnapshot_'
], { dobles: ['auditLog_'] }), ctx);

const AC     = vm.runInContext('AC', ctx);
const W      = vm.runInContext('AC_WIDTH', ctx);
const SHEETS = vm.runInContext('SHEETS', ctx);

function fila(mt, qty, src, dest) {
  const r = new Array(W).fill('');
  r[AC.TIMESTAMP] = new Date('2026-01-05T10:00:00Z');
  r[AC.MOVETYPE]  = mt;
  r[AC.CATEGORY]  = 'SCREEN';
  r[AC.NAME]      = '2PER SAGE@COMPASS';
  r[AC.QTY]       = qty;
  r[AC.SRC_LOC]   = src  || '';
  r[AC.DEST_LOC]  = dest || '';
  r[AC.UNIT]      = 'UNIT';
  r[AC.MAT_ID]    = 'SCREEN|||2PER SAGE@COMPASS';
  return r;
}

/* DOS FILAS. Una entrada de 72 a B2B y una salida de 12 SIN estante de origen
 * —una fila vieja, una importación, una edición a mano—. Nada más hace falta. */
const cabecera = new Array(W).fill('');
cabecera[AC.TIMESTAMP] = 'Timestamp';
const filas = [fila('ENTRY', 72, '', 'B2B'), fila('EXIT', 12, '', '')];

const H = A.Hoja;
const hojas = {};
hojas[SHEETS.ARCHIVE]         = new H(SHEETS.ARCHIVE, [cabecera].concat(filas), W);
hojas[SHEETS.LIVE]            = new H(SHEETS.LIVE,  [['Category','Name','Project','Location','Qty','Unit']], 8);
hojas[SHEETS.SITE]            = new H(SHEETS.SITE,  [['Category','Name','Project','Qty','Unit']], 8);
hojas[SHEETS.WASTE]           = new H(SHEETS.WASTE, [['Category','Name','Qty','Unit']], 6);
hojas[SHEETS.ARCHIVE_HISTORY] = new H(SHEETS.ARCHIVE_HISTORY, [cabecera], W);
const ss = {
  getSheetByName: n => hojas[n] || null,
  insertSheet:    n => (hojas[n] = new H(n, [], W))
};

vm.runInContext('refreshDerivedSheets_', ctx)(ss);

console.log('FILAS:  ENTRY 72 → B2B  ·  EXIT 12 sin estante de origen');
console.log('');
console.log('LIVE_STOCK escrito por refreshDerivedSheets_:');
hojas[SHEETS.LIVE].rows.slice(1).forEach(r => console.log('   ', JSON.stringify(r.slice(0, 6))));

const pantalla = vm.runInContext('buildStockFromDerivedSheets_', ctx)(ss);
const kp = Object.keys(pantalla)[0];
console.log('PANTALLA  (buildStockFromDerivedSheets_ → el stockData del navegador):');
console.log('   warehouseQty =', pantalla[kp].warehouseQty,
            '  locs =', JSON.stringify(pantalla[kp].warehouseLocs));

const foto = vm.runInContext('buildStockSnapshot_', ctx)([cabecera].concat(filas));
const kf = Object.keys(foto)[0];
console.log('VALIDADOR (buildStockSnapshot_ → lo que decide si se guarda):');
console.log('   wh           =', foto[kf].wh,
            '  locs =', JSON.stringify(foto[kf].locs));
console.log('');
console.log(pantalla[kp].warehouseQty === foto[kf].wh
  ? 'CUADRAN.'
  : 'NO CUADRAN: la pantalla dice ' + pantalla[kp].warehouseQty +
    ' y el validador ' + foto[kf].wh + '. Las ' +
    (pantalla[kp].warehouseQty - foto[kf].wh) +
    ' unidades que salieron se restaron de dos sitios distintos.');
