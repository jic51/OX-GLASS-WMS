// MU-59 (tercera) · FUSIONAR DOS MATERIALES QUE SON EL MISMO.
//
// Jose eligió esto el 30/12: la única de las tres propuestas que arregla **las
// filas ya escritas**. Las otras dos evitan el próximo caso.
//
// ── LO QUE MEDÍ ANTES DE TOCAR NADA ─────────────────────────────────────────
//
// Fusionar materiales **ya existía** (`manageMaterial`, `op: 'merge'`, con su
// pantalla en Settings → Materials). Lo que no existía era la fusión que el lío
// de Jose pide: la que **cruza categorías**. El comentario del servidor lo
// decía en voz alta —*«Rename all rows of sourceName → targetName (same
// category)»*— y escribía sólo la columna del NOMBRE.
//
// Medido sobre su caso, fusionando `RIVER MEADOWS 3060 S` (SCREEN) en
// `SCREENS - RIVER MEADOWS 3060 S` (BONEYARD):
//
//     antes:   BONEYARD ||| SCREENS - RIVER MEADOWS 3060 S
//              BONEYARD ||| SREENS - RIVER MEADOWS 3060 S
//              SCREEN   ||| RIVER MEADOWS 3060 S             ← el −24
//
//     después: BONEYARD ||| SCREENS - RIVER MEADOWS 3060 S
//              BONEYARD ||| SREENS - RIVER MEADOWS 3060 S
//              SCREEN   ||| SCREENS - RIVER MEADOWS 3060 S   ← el −24, intacto
//
// Tres materiales antes y **tres después**. El −24 no se movió: cambió de
// nombre, a uno que nadie había tecleado nunca. Y la respuesta era
// `{status:'success', merged:1}`. **Una herramienta que informa de un trabajo
// que no hizo es peor que no tenerla**: Jose la habría dado por arreglada.
//
// `moverDependencias_` se llevaba el mismo error: recibía `catNuevo: SCREEN`,
// así que movía envases, coste medio y mínimos a un material inexistente.
//
// Un material ES categoría + nombre. Fusionar dos es, por fuerza, escribir las
// dos columnas — y por eso esta prueba mide **qué materiales quedan**, no
// cuántas filas se tocaron.
//
// Uso:  node tools/test-fusionar-materiales.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const HT = A.fuente('html');
const m  = A.marcador('fusionar materiales');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

function Hoja(nombre, filas){ this.nombre = nombre; this.rows = (filas || []).map(r => r.slice()); }
Hoja.prototype.getName       = function(){ return this.nombre; };
Hoja.prototype.getMaxColumns = function(){ return AC_W; };
Hoja.prototype.getLastColumn = function(){ return AC_W; };
Hoja.prototype.getLastRow    = function(){
  let n = 0;
  this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n;
};
Hoja.prototype.getDataRange = function(){
  const s = this; return { getValues: () => s.rows.map(r => r.slice()) };
};
Hoja.prototype.getRange = function(f, c, nf, nc){
  const s = this;
  return {
    getValues(){
      const out = [];
      for (let i = 0; i < (nf || 1); i++){
        const r = s.rows[f - 1 + i] || [], fi = [];
        for (let j = 0; j < (nc || 1); j++) fi.push(r[c - 1 + j] === undefined ? '' : r[c - 1 + j]);
        out.push(fi);
      }
      return out;
    },
    setValues(v){
      for (let i = 0; i < v.length; i++){
        if (!s.rows[f - 1 + i]) s.rows[f - 1 + i] = new Array(AC_W).fill('');
        for (let j = 0; j < v[i].length; j++){
          let cell = v[i][j];
          /* LA TRAMPA DE LA COMILLA, otra vez. En Sheets de verdad la comilla
           * que pone `textCell_` es un FORMATO: `getValues()` devuelve `C2B`,
           * nunca `'C2B`. Un mock que la guarde tal cual inventa materiales
           * llamados `'SCREEN` y produce rojos que parecen fallos del producto
           * y son fallos del andamio. Me costó nueve comprobaciones el 29/12. */
          if (typeof cell === 'string' && cell.charAt(0) === "'") cell = cell.slice(1);
          s.rows[f - 1 + i][c - 1 + j] = cell;
        }
      }
      return this;
    }
  };
};

function fila(o){
  const r = new Array(AC_W).fill('');
  r[0] = new Date(2026, 3, 1);
  r[1] = o.cat; r[2] = o.name; r[5] = o.qty; r[6] = 'UNIT';
  r[7] = new Date(2026, 3, 1);
  r[8] = o.src || ''; r[17] = o.dest || ''; r[18] = o.type; r[22] = o.movId;
  return r;
}

/** El servidor, con un archivo y un histórico de verdad detrás. */
function servidor(filasArchivo, filasHistorico){
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(filasArchivo || []));
  const history = new Hoja('ARCHIVE_HISTORY',   [CAB].concat(filasHistorico || []));
  const hojas = { MASTER_ARCHIVE_V3: archive, ARCHIVE_HISTORY: history };
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: n => hojas[n] || null }) },
    Session: { getScriptTimeZone: () => 'UTC' },
    Utilities: { formatDate: () => '' }
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH', 'MOVEMENT_OPS']), ctx);
  vm.runInContext(A.levantar(GS,
    ['manageMaterialLocked_', 'rewriteArchiveColumn_', 'normalizeString'],
    { dobles: ['ensureArchiveHistorySheet_', 'moverDependencias_', 'refreshOrDefer_',
               'auditLog_', 'requireAuth_', 'textCell_'] }), ctx);
  vm.runInContext(`
    function textCell_(v){ return (v === '' || v === null || v === undefined) ? '' : "'" + String(v); }
    function ensureArchiveHistorySheet_(ss){ return ss.getSheetByName('ARCHIVE_HISTORY'); }
    var depLlamadas = [];
    function moverDependencias_(ss, vc, vn, nc, nn, fus){
      depLlamadas.push({ catViejo:vc, nomViejo:vn, catNuevo:nc, nomNuevo:nn, fusionando:!!fus });
      return { resumen: '' };
    }
    var refrescos = 0;
    function refreshOrDefer_(){ refrescos++; }
    var auditoria = [];
    function auditLog_(ss, a, e, b, c, d){ auditoria.push([a,b,c,d].join(' | ')); }
    function requireAuth_(){ return { role:'ADMIN', email:'j@x.com' }; }
  `, ctx);
  return {
    correr: (carga) => vm.runInContext('manageMaterialLocked_(' + JSON.stringify(carga) +
                                       ", { email:'j@x.com' })", ctx),
    leer:   (expr)  => vm.runInContext(expr, ctx),
    archive, history,
    /** Qué materiales distintos quedan, que es la pregunta de verdad. */
    materiales: function(){
      const k = {};
      [archive, history].forEach(h => h.rows.slice(1).forEach(r => {
        if (r[2]) k[String(r[1]) + ' ||| ' + String(r[2])] = (k[String(r[1]) + ' ||| ' + String(r[2])] || 0) + 1;
      }));
      return k;
    }
  };
}

/* EL CASO DE JOSE, con una de las entradas ya archivada: la fusión tiene que
 * alcanzar las dos hojas, que es justo lo que MU-61 dejó alcanzable. */
const ARCHIVO = [
  fila({ type:'ENTRY', cat:'BONEYARD', name:'SCREENS - RIVER MEADOWS 3060 S', qty:13, dest:'C2B', movId:'MV-2' }),
  fila({ type:'ENTRY', cat:'BONEYARD', name:'SREENS - RIVER MEADOWS 3060 S',  qty:6,  dest:'C2B', movId:'MV-3' }),
  fila({ type:'EXIT',  cat:'SCREEN',   name:'RIVER MEADOWS 3060 S', qty:24, src:'C2B',
         dest:'RIVER MEADOWS', movId:'MV-SALIDA' })
];
const HISTORICO = [
  fila({ type:'ENTRY', cat:'BONEYARD', name:'SCREENS - RIVER MEADOWS 3060 S', qty:5, dest:'C2B', movId:'MV-1' })
];

m.seccion('la fusión que cruza categorías: la que su lío pide');
{
  const s = servidor(ARCHIVO, HISTORICO);
  const antes = Object.keys(s.materiales()).length;
  m.check('antes hay tres materiales', antes === 3, Object.keys(s.materiales()));

  const res = s.correr({ op:'merge', name:'RIVER MEADOWS 3060 S', category:'SCREEN',
                         targetName:'SCREENS - RIVER MEADOWS 3060 S', targetCategory:'BONEYARD' });

  /* LA PREGUNTA DE VERDAD no es cuántas filas se tocaron sino cuántos
   * materiales quedan. Antes contestaba `success` con tres. */
  const quedan = Object.keys(s.materiales());
  m.check('después quedan dos, no tres', quedan.length === 2, quedan);
  m.check('...y ninguno es el nombre viejo',
    !quedan.some(k => k.indexOf('||| RIVER MEADOWS 3060 S') !== -1), quedan);
  m.check('...ni queda nada en SCREEN',
    !quedan.some(k => k.indexOf('SCREEN |||') === 0), quedan);

  m.check('la respuesta dice que movió la categoría',
    res.movedCategory === true && res.intoCategory === 'BONEYARD',
    { movedCategory: res.movedCategory, intoCategory: res.intoCategory });
}

m.seccion('alcanza las dos hojas, y no toca lo que no es suyo');
{
  const s = servidor(ARCHIVO, HISTORICO);
  s.correr({ op:'merge', name:'RIVER MEADOWS 3060 S', category:'SCREEN',
             targetName:'SCREENS - RIVER MEADOWS 3060 S', targetCategory:'BONEYARD' });

  /* La entrada archivada no era del material que se fusionó, así que tiene que
   * salir intacta: una reescritura por columna escribe la columna ENTERA, y ése
   * es el riesgo que paga la ida y vuelta única. */
  const h = s.history.rows[1];
  m.check('la fila del histórico sigue con su nombre y su categoría',
    h[1] === 'BONEYARD' && h[2] === 'SCREENS - RIVER MEADOWS 3060 S', [h[1], h[2]]);

  /* El dedazo NO se toca: es un material distinto y nadie ha dicho que sea el
   * mismo. Fusionarlo de regalo sería decidir por Jose. */
  const dedazo = s.archive.rows.slice(1).find(r => r[22] === 'MV-3');
  m.check('el dedazo sigue como estaba, porque nadie dijo que fuera el mismo',
    dedazo[1] === 'BONEYARD' && dedazo[2] === 'SREENS - RIVER MEADOWS 3060 S',
    [dedazo[1], dedazo[2]]);

  /* Y LA FILA QUE SÍ: las dos columnas escritas, y el resto de la fila igual. */
  const salida = s.archive.rows.slice(1).find(r => r[22] === 'MV-SALIDA');
  m.check('la salida quedó con las DOS columnas cambiadas',
    salida[1] === 'BONEYARD' && salida[2] === 'SCREENS - RIVER MEADOWS 3060 S',
    [salida[1], salida[2]]);
  m.check('...y lo demás de esa fila intacto',
    Number(salida[5]) === 24 && salida[18] === 'EXIT' && salida[8] === 'C2B',
    [salida[5], salida[18], salida[8]]);
}

m.seccion('las dependencias van al material que de verdad sobrevive');
{
  const s = servidor(ARCHIVO, HISTORICO);
  s.correr({ op:'merge', name:'RIVER MEADOWS 3060 S', category:'SCREEN',
             targetName:'SCREENS - RIVER MEADOWS 3060 S', targetCategory:'BONEYARD' });
  const dep = s.leer('depLlamadas')[0] || {};
  /* Antes recibía `catNuevo: SCREEN` y movía envases, coste medio y mínimos a
   * un material que no existía. */
  m.check('moverDependencias_ recibe la categoría del destino',
    dep.catNuevo === 'BONEYARD' && dep.nomNuevo === 'SCREENS - RIVER MEADOWS 3060 S',
    dep);
  m.check('...y sabe que es una fusión, no un renombrado',
    dep.fusionando === true, dep.fusionando);
}

m.seccion('la auditoría dice a dónde fue, no sólo que fue');
{
  const s = servidor(ARCHIVO, HISTORICO);
  s.correr({ op:'merge', name:'RIVER MEADOWS 3060 S', category:'SCREEN',
             targetName:'SCREENS - RIVER MEADOWS 3060 S', targetCategory:'BONEYARD' });
  const log = s.leer('auditoria').join(' ');
  m.check('el registro nombra la categoría de destino',
    /MERGE_MATERIAL/.test(log) && /BONEYARD \/ SCREENS - RIVER MEADOWS 3060 S/.test(log), log);
  m.check('...y de dónde venía', /SCREEN \| RIVER MEADOWS 3060 S/.test(log), log);
}

m.seccion('la fusión de siempre sigue igual');
{
  /* DENTRO DE LA MISMA CATEGORÍA no cambia nada: una pasada, la del nombre. Era
   * correcta y sigue siéndolo; lo que no podía era ser la única que hay. Y una
   * pantalla vieja que no mande `targetCategory` se comporta como antes. */
  const s = servidor([
    fila({ type:'ENTRY', cat:'BONEYARD', name:'SREENS - RIVER MEADOWS 3060 S', qty:6, dest:'C2B', movId:'MV-3' }),
    fila({ type:'ENTRY', cat:'BONEYARD', name:'SCREENS - RIVER MEADOWS 3060 S', qty:5, dest:'C2B', movId:'MV-1' })
  ]);
  const res = s.correr({ op:'merge', name:'SREENS - RIVER MEADOWS 3060 S', category:'BONEYARD',
                         targetName:'SCREENS - RIVER MEADOWS 3060 S' });
  const quedan = Object.keys(s.materiales());
  m.check('el dedazo se une al bueno y queda uno solo', quedan.length === 1, quedan);
  m.check('...sin decir que movió categoría', res.movedCategory === false, res.movedCategory);
  m.check('...y las dos filas suman 11 en el mismo material',
    s.archive.rows.slice(1).reduce((a, r) => a + Number(r[5] || 0), 0) === 11);
}

m.seccion('lo que se niega a hacer');
{
  const s = servidor(ARCHIVO, HISTORICO);
  let err = '';
  try {
    s.correr({ op:'merge', name:'RIVER MEADOWS 3060 S', category:'SCREEN',
               targetName:'RIVER MEADOWS 3060 S', targetCategory:'SCREEN' });
  } catch (e) { err = String(e.message || e); }
  /* FUSIONAR ALGO CONSIGO MISMO no es un trabajo pequeño: es ninguno, y antes
   * contestaba `success` después de reescribir la columna entera para nada. */
  m.check('fusionar un material consigo mismo se niega', /same material/i.test(err), err);
  m.check('...y no tocó nada', Object.keys(s.materiales()).length === 3, Object.keys(s.materiales()));

  let err2 = '';
  try { s.correr({ op:'merge', name:'RIVER MEADOWS 3060 S', category:'SCREEN' }); }
  catch (e) { err2 = String(e.message || e); }
  m.check('sin destino se niega', /Target name required/i.test(err2), err2);
}

m.seccion('la pantalla manda la categoría y avisa de que cambia');
{
  const barra = A.fnSrc(HT, '_matBarra') || '';
  m.check('la fusión manda targetCategory',
    /targetCategory: *catInto/.test(barra), barra.length);
  m.check('y avisa cuando las categorías no coinciden',
    /in a different category/.test(barra));
  m.check('...nombrando a dónde van',
    /' to ' \+ catInto/.test(barra));

  /* Y QUE EL TEXTO SE LEA. Con un solo material «One of them is» hablaba de un
   * grupo que no hay; con varios marcados y uno solo cruzando, sí. Lo vi en el
   * navegador, no en esta prueba, así que aquí queda medido. */
  m.check('con uno solo dice «It is», no «One of them is»',
    /from\.length === 1 \? 'It is' : 'One of them is'/.test(barra), barra.length);

  /* LA CATEGORÍA DEL MARCADO, no la del primero que se llame igual: dos
   * materiales pueden compartir nombre en categorías distintas —el lío de
   * MU-59— y entonces la fusión mandaba las filas de uno a la categoría del
   * otro. */
  const catDe = A.fnSrc(HT, '_matCatDe') || '';
  m.check('_matCatDe prefiere el material marcado',
    /:checked/.test(catDe), catDe);

  /* Y LA PINTADA LOCAL, o la lista miente hasta la siguiente recarga. */
  const pintar = HT;
  m.check('al pintar en local también cambia la categoría',
    /if \(p\.targetCategory\) m\.category = p\.targetCategory;/.test(pintar));
  m.check('...y las unidades se le suman al destino de verdad, no al homónimo',
    /targetCat && String\(m\.category \|\| ''\)\.toUpperCase\(\) !== targetCat/.test(pintar));
}

m.fin();
