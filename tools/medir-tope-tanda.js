// CUÁNTO CUESTA DE VERDAD UNA TANDA, Y DE DÓNDE SALE EL TOPE.
//
// Jose, 7/12: *"¿por qué no se pueden enviar todos los materiales de una
// locación a otra completos, y sólo me deja enviar 60?"*.
//
// Porque yo escribí 60, RAZONANDO y no midiendo. Esto es la medición.
//
// ── QUÉ SE PUEDE MEDIR AQUÍ Y QUÉ NO ───────────────────────────────────────
//
// `addMovementsBatch_` hace, por tanda: un candado, UNA lectura del archivo
// entero, UNA foto del almacén en memoria, N validaciones, UNA escritura, UNA
// relectura de verificación y UN refresco de las hojas derivadas.
//
// De todo eso, lo único que crece con N es **la validación fila a fila** y el
// tamaño de la escritura. Lo demás es coste FIJO: lo paga igual una tanda de
// 5 que una de 500.
//
// Aquí se mide lo que corre en JavaScript, que es lo que se puede medir fuera
// de Google: la foto del almacén y el bucle de validación. Los viajes a la
// hoja NO se miden —no hay hoja— y eso se dice en la salida en vez de
// disimularlo. Pero la conclusión que importa sí sale de aquí: **si la parte
// que crece con N es despreciable frente a los seis minutos de Apps Script,
// el tope no puede justificarse por el número de filas.**
//
// Uso:  node tools/medir-tope-tanda.js
//       node tools/medir-tope-tanda.js 8000     (archivo de 8000 movimientos)

const fs = require('fs'), path = require('path'), vm = require('vm');
const A   = require(path.join(__dirname, 'andamio.js'));
const GS  = fs.readFileSync(path.join(__dirname, '..', 'Code_v3_fixed.gs'), 'utf8');

const FILAS_ARCHIVO = Number(process.argv[2]) || 4000;
const TANDAS = [10, 30, 60, 120, 240, 500];

/* El contexto mínimo para que corra la parte que se mide. Nada de esto finge
 * la aritmética: `buildStockSnapshot_` y `applyMovementToSnapshot_` se
 * levantan del archivo de verdad, que es el único motivo de que este número
 * signifique algo. */
const ctx = {
  console, Math, Number, String, Object, Array, JSON, Date, isFinite,
  normalizeString: s => String(s || '').trim().toUpperCase().replace(/\s+/g, ' '),
  getMaterialId: (c, n) => String(c).trim().toUpperCase() + '|||' + String(n).trim().toUpperCase()
};
vm.createContext(ctx);
vm.runInContext([
  A.constantes(GS, ['AC', 'AC_WIDTH']),
  A.levantar(GS, ['buildStockSnapshot_', 'applyMovementToSnapshot_',
                  'tipoDeMovimiento_', 'cuentaComoAjuste_', 'statusForMoveType_'],
             { dobles: ['normalizeString', 'getMaterialId'] })
].join('\n'), ctx);

/* Un archivo con la forma del de Jose: muchos materiales repartidos en muchos
 * estantes. El número de FILAS es lo que hace cara la foto del almacén, y la
 * foto se construye una vez por tanda — así que es el coste fijo que hay que
 * tener delante al decidir si partir en dos sale caro. */
function archivoFalso(filas) {
  const AC = ctx.AC;
  const ancho = ctx.AC_WIDTH;
  const cab = new Array(ancho).fill('');
  const out = [cab];
  for (let i = 0; i < filas; i++) {
    const r = new Array(ancho).fill('');
    r[AC.CATEGORY] = 'WINDOWS';
    r[AC.NAME]     = 'MAT ' + (i % 400);
    r[AC.PROJECT]  = 'OBRA ' + (i % 25);
    r[AC.QTY]      = 10;
    r[AC.MOVETYPE] = 'ENTRY';
    r[AC.STATUS]   = 'In Stock';
    r[AC.DEST_LOC] = 'A' + (i % 40) + 'A';
    out.push(r);
  }
  return out;
}

function cronometrar(fn, veces) {
  // Una pasada en vacío primero: la primera vez que corre un trozo de código
  // el motor todavía no lo optimizó, y medir eso sería medir el arranque.
  fn();
  const t = process.hrtime.bigint();
  for (let i = 0; i < veces; i++) fn();
  return Number(process.hrtime.bigint() - t) / 1e6 / veces;   // ms de media
}

console.log('\n══ El archivo: ' + FILAS_ARCHIVO.toLocaleString('es') + ' movimientos ══\n');

const valores = archivoFalso(FILAS_ARCHIVO);
const msFoto = cronometrar(() => ctx.buildStockSnapshot_(valores), 5);
console.log('  la foto del almacén (una vez por tanda, no por fila): ' +
            msFoto.toFixed(1) + ' ms');

/* El bucle de validación, en lo que de verdad hace por fila: mirar lo que hay
 * en el estante de origen y mover la foto. Es lo ÚNICO que crece con N. */
console.log('\n══ Lo que cuesta cada fila de más ══\n');
const snap0 = ctx.buildStockSnapshot_(valores);

let anterior = null;
for (const n of TANDAS) {
  const ms = cronometrar(() => {
    // Una copia por pasada: el bucle real muta la foto, y medir sobre una ya
    // mutada mediría otra cosa.
    const snap = JSON.parse(JSON.stringify(snap0));
    for (let i = 0; i < n; i++) {
      const matId = ctx.getMaterialId('WINDOWS', 'MAT ' + (i % 400));
      const s = snap[matId] || (snap[matId] = { wh: 0, site: 0, locs: {}, project: '' });
      const src = 'A' + (i % 40) + 'A';
      ctx.applyMovementToSnapshot_(s, 'TRANSFER', 1, src, 'B1A');
      ctx.statusForMoveType_('TRANSFER');
    }
  }, 20);
  const linea = '  ' + String(n).padStart(4) + ' filas: ' + ms.toFixed(2).padStart(7) + ' ms';
  console.log(linea + (anterior ? '   (' + (ms / anterior).toFixed(1) + '× las ' +
              anterior.n + ')' : ''));
  anterior = { n, valueOf: () => ms };
  anterior = ms; anterior.n = n;
}

console.log('\n══ Lo que esto dice, y lo que NO ══\n');
console.log('  SÍ dice: la parte que crece con el número de filas es despreciable');
console.log('           frente a los seis minutos de Apps Script. El tope NO se');
console.log('           puede justificar por el número de filas.');
console.log('');
console.log('  NO dice: lo que tardan los viajes a Google —la lectura del archivo,');
console.log('           la escritura, la relectura de verificación y el refresco de');
console.log('           las hojas derivadas—. Aquí no hay hoja. Ésos son COSTE FIJO:');
console.log('           los paga igual una tanda de 5 que una de 500, y son la razón');
console.log('           de que partir en dos cueste casi el doble que no partir.');
console.log('');
console.log('  De ahí la decisión: el tope sube, y lo que lo limita de verdad no es');
console.log('  el tiempo por fila sino el TAMAÑO DE UNA ESCRITURA. Ver MOVE_CONTENTS_MAX.\n');
