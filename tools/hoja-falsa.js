// UNA HOJA DE CÁLCULO DE MENTIRA, EN UN SOLO SITIO.
//
// Llevo cuatro copias de esto repartidas por las pruebas —`test-adjust-ve-el-
// rojo`, `test-la-deuda-llega-a-la-pantalla`, `test-fusionar-materiales`,
// `test-invariantes`— y cada una con sus pequeñas diferencias. Eso es,
// literalmente, el fallo organizador de este proyecto: **dos cosas que tienen
// que coincidir sin que nada lo obligue.** Cuatro.
//
// El robot necesitaba una quinta. En vez de escribirla, está aquí.
//
// ── LA TRAMPA DE LA COMILLA, QUE ES POR LO QUE ESTO MERECE UN ARCHIVO ───────
//
// `textCell_` antepone `'` a cada celda para que Sheets no se trague "07-6329"
// como una fecha. **En Sheets de verdad esa comilla es un FORMATO, no parte del
// valor**: `getValues()` devuelve `C2B`, nunca `'C2B`.
//
// Una hoja falsa que la guarde tal cual miente, y miente de la peor forma:
// produce materiales llamados `'SCREEN` y existencias en estantes llamados
// `'C2B`, o sea rojos que parecen fallos del producto y son fallos del andamio.
// Me costó nueve comprobaciones el 29/12 y una hora de buscar en el sitio
// equivocado. Aquí se quita una vez y no vuelve a pasar.

const AC_WIDTH = 28;

function Hoja(nombre, filas, ancho) {
  this.nombre = nombre;
  this.ancho  = ancho || AC_WIDTH;
  this.rows   = (filas || []).map(r => r.slice());
  this.notas  = {};
}

Hoja.prototype.getName       = function () { return this.nombre; };
Hoja.prototype.getMaxColumns = function () { return this.ancho; };
Hoja.prototype.getMaxRows    = function () { return Math.max(1000, this.rows.length); };
Hoja.prototype.getLastColumn = function () { return this.ancho; };

Hoja.prototype.getLastRow = function () {
  let n = 0;
  this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n;
};

Hoja.prototype.getDataRange = function () {
  const s = this;
  return { getValues: () => s.rows.map(r => r.slice()) };
};

Hoja.prototype.appendRow = function (r) {
  this.rows.push(limpiarFila(r, this.ancho));
  return this;
};

Hoja.prototype.insertRows   = function () { return this; };

/* `ensureTrashSheet_` ensancha la papelera si se quedó estrecha. Aquí sólo
 * tiene que ensanchar de verdad: devolver `this` y no crecer dejaría la hoja
 * más angosta que la fila que se le va a escribir, y el error que sale
 * entonces —«cannot write outside the sheet»— no dice nada del producto. */
Hoja.prototype.insertColumnsAfter = function (_desde, cuantas) {
  this.ancho += (cuantas || 1);
  this.rows.forEach(r => { while (r.length < this.ancho) r.push(''); });
  return this;
};
Hoja.prototype.insertColumnsBefore = function (_d, c) { return this.insertColumnsAfter(1, c); };
Hoja.prototype.deleteColumns = function (_d, c) {
  this.ancho = Math.max(1, this.ancho - (c || 1));
  return this;
};
Hoja.prototype.setFrozenRows = function () { return this; };
Hoja.prototype.autoResizeColumn = function () { return this; };

Hoja.prototype.deleteRow = function (fila) {
  this.rows.splice(fila - 1, 1);
  return this;
};

Hoja.prototype.deleteRows = function (fila, cuantas) {
  this.rows.splice(fila - 1, cuantas || 1);
  return this;
};

Hoja.prototype.clearContents = function () {
  this.rows = this.rows.slice(0, 1);
  return this;
};

/** El `'` que `textCell_` pone delante es formato, no valor. Ver la nota de arriba. */
function sinApostrofo(c) {
  return (typeof c === 'string' && c.charAt(0) === "'") ? c.slice(1) : c;
}

function limpiarFila(r, ancho) {
  const out = new Array(ancho).fill('');
  for (let i = 0; i < Math.min(r.length, ancho); i++) out[i] = sinApostrofo(r[i]);
  return out;
}

Hoja.prototype.getRange = function (f, c, nf, nc) {
  const s = this;
  const api = {
    getValues() {
      const out = [];
      for (let i = 0; i < (nf || 1); i++) {
        const r = s.rows[f - 1 + i] || [], fila = [];
        for (let j = 0; j < (nc || 1); j++) fila.push(r[c - 1 + j] === undefined ? '' : r[c - 1 + j]);
        out.push(fila);
      }
      return out;
    },
    setValues(v) {
      for (let i = 0; i < v.length; i++) {
        if (!s.rows[f - 1 + i]) s.rows[f - 1 + i] = new Array(s.ancho).fill('');
        for (let j = 0; j < v[i].length; j++) {
          s.rows[f - 1 + i][c - 1 + j] = sinApostrofo(v[i][j]);
        }
      }
      return api;
    },
    setValue(v) { return api.setValues([[v]]); },
    clearContent() {
      const vacio = [];
      for (let i = 0; i < (nf || 1); i++) vacio.push(new Array(nc || 1).fill(''));
      return api.setValues(vacio);
    },
    clear() { return api.clearContent(); },
    getNumRows() { return nf || 1; },
    getNumColumns() { return nc || 1; },
    getRow() { return f; },
    getColumn() { return c; },
    getValue()  { return api.getValues()[0][0]; },
    // Lo que no cambia datos no hace nada aquí, pero tiene que existir: el
    // código de verdad encadena estas llamadas y una que falte es un error que
    // no dice nada sobre el producto.
    setFontWeight() { return api; },
    setBackground() { return api; },
    setFontColor()  { return api; },
    setNumberFormat() { return api; },
    setNote(n) { s.notas[f + ',' + c] = n; return api; },
    setWrap() { return api; },
    setHorizontalAlignment() { return api; },
    protect() { return { setDescription: () => ({ removeEditors: () => ({}) }),
                         removeEditors: () => ({}) }; }
  };
  return api;
};

/* ── EL LIBRO ENTERO ────────────────────────────────────────────────────────
 *
 * `crear` lleva la cuenta de las hojas que se crean DESPUÉS del arranque, que
 * es lo que permite a una prueba exigir que un inspector no fabrique nada:
 * mirar es mirar. */
function Libro(hojas) {
  this.hojas   = hojas || {};
  this.creadas = [];
}

Libro.prototype.getSheetByName = function (n) { return this.hojas[n] || null; };
Libro.prototype.getSheets      = function () {
  return Object.keys(this.hojas).map(k => this.hojas[k]);
};
Libro.prototype.insertSheet = function (n, ancho) {
  this.creadas.push(n);
  this.hojas[n] = new Hoja(n, [], ancho || 12);
  return this.hojas[n];
};
Libro.prototype.deleteSheet = function (h) {
  Object.keys(this.hojas).forEach(k => { if (this.hojas[k] === h) delete this.hojas[k]; });
};
Libro.prototype.getId  = function () { return 'libro-falso'; };
Libro.prototype.getUrl = function () { return 'https://example.invalid/libro-falso'; };
Libro.prototype.toast  = function () {};

/** Una fila del archivo, por nombre de campo y no por número de columna. */
function filaDeMovimiento(o) {
  const r = new Array(AC_WIDTH).fill('');
  const t = o.ts || new Date(2026, 3, 1);
  r[0]  = t;                 // TIMESTAMP
  r[1]  = o.cat || '';       // CATEGORY
  r[2]  = o.name || '';      // NAME
  r[3]  = o.project || '';   // PROJECT
  r[5]  = (o.qty === undefined ? 1 : o.qty);
  r[6]  = o.unit || 'UNIT';
  r[7]  = t;                 // DATE
  r[8]  = o.src  || '';      // SOURCE_LOC
  r[9]  = o.po   || '';
  r[17] = o.dest || '';      // DEST_LOC
  r[18] = (o.type === undefined ? 'ENTRY' : o.type);
  r[22] = o.movId || '';     // MOV_ID
  return r;
}

const CABECERA = new Array(AC_WIDTH).fill('').map((_, i) => 'C' + i);

module.exports = { Hoja, Libro, filaDeMovimiento, CABECERA, AC_WIDTH, sinApostrofo };
