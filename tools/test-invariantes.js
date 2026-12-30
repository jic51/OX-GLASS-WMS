// LAS INVARIANTES · lo que tiene que ser verdad pase lo que pase.
//
// Idea de Jose, 28/09 y 27/10: *"alguien que supervise que los datos sean
// coherentes y que no cambien porque sí"*. Y el 30/12, cuando le dije que un
// agente mío no puede trabajar mientras él duerme: *"trabajemos con las
// invariantes"*. Un disparador a las 4 sí trabaja mientras duerme, y no necesita
// ninguna IA ni ninguna credencial de nadie.
//
// ── CÓMO ESTÁ CONSTRUIDA ESTA PRUEBA, Y POR QUÉ ASÍ ─────────────────────────
//
// Una prueba de un inspector tiene una trampa propia: es fácil escribir una que
// compruebe que el inspector **se ejecuta** en vez de que **encuentra**. Por eso
// aquí cada invariante se mide dos veces: con los datos sanos (no debe decir
// nada) y con el fallo metido a propósito (tiene que cazarlo, y nombrarlo).
//
// Y el caso del fallo no es inventado. **La invariante 1 se mide con el fallo
// real del 29/12**: una deuda de estante que valía −24 por el camino completo y
// 0 por las hojas derivadas, porque `refreshDerivedSheets_` no escribía la fila
// negativa. La app no se quejó: contestaba dos números distintos según a quién
// le preguntaras. Esa noche las invariantes habrían gritado.
//
// Uso:  node tools/test-invariantes.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const m  = A.marcador('invariantes');

const AC_W = 28;
const TRASH_W = AC_W + 3;
const CAB = new Array(AC_W).fill('').map((_, i) => 'C' + i);

function Hoja(nombre, filas, ancho){
  this.nombre = nombre;
  this.ancho = ancho || AC_W;
  this.rows = (filas || []).map(r => r.slice());
}
Hoja.prototype.getName       = function(){ return this.nombre; };
Hoja.prototype.getMaxColumns = function(){ return this.ancho; };
Hoja.prototype.getLastColumn = function(){ return this.ancho; };
Hoja.prototype.getLastRow    = function(){
  let n = 0;
  this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n;
};
Hoja.prototype.getDataRange = function(){
  const s = this; return { getValues: () => s.rows.map(r => r.slice()) };
};
Hoja.prototype.appendRow = function(r){ this.rows.push(r.slice()); return this; };
Hoja.prototype.setFrozenRows = function(){ return this; };
Hoja.prototype.getRange = function(f, c, nf, nc){
  const s = this;
  const api = {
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
        if (!s.rows[f - 1 + i]) s.rows[f - 1 + i] = new Array(s.ancho).fill('');
        for (let j = 0; j < v[i].length; j++){
          let cell = v[i][j];
          // La comilla de textCell_ es un FORMATO, no parte del valor. Ver la
          // nota larga en test-la-deuda-llega-a-la-pantalla.js.
          if (typeof cell === 'string' && cell.charAt(0) === "'") cell = cell.slice(1);
          s.rows[f - 1 + i][c - 1 + j] = cell;
        }
      }
      return api;
    },
    setFontWeight(){ return api; }
  };
  return api;
};

function fila(o){
  const r = new Array(AC_W).fill('');
  r[0] = o.ts || new Date(2026, 3, 1);
  r[1] = o.cat; r[2] = o.name;
  r[5] = (o.qty === undefined ? 1 : o.qty);
  r[6] = 'UNIT';
  r[7] = o.ts || new Date(2026, 3, 1);
  r[8] = o.src || ''; r[17] = o.dest || '';
  r[18] = (o.type === undefined ? 'ENTRY' : o.type);
  r[22] = (o.movId === undefined ? 'MV-' + Math.random().toString(36).slice(2, 7) : o.movId);
  if (o.po !== undefined) r[o.poCol !== undefined ? o.poCol : 9] = o.po;
  return r;
}

/* El inspector, con hojas de verdad detrás. `derivadas` dice qué escribir en
 * LIVE_STOCK: pasando null se deja vacía, que es el caso «nunca refrescadas». */
function inspector(opts){
  opts = opts || {};
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(opts.archivo || []));
  const history = new Hoja('ARCHIVE_HISTORY',   [CAB].concat(opts.historico || []));
  const live    = new Hoja('LIVE_STOCK',
    [['Category','Name','Project','Location','Qty','Unit']].concat(opts.live || []), 6);
  const site    = new Hoja('SITE_STOCK',
    [['Category','Name','Project','Qty','Unit']].concat(opts.site || []), 5);
  const waste   = new Hoja('WASTED_STOCK',
    [['Category','Name','Project','Qty','Unit']].concat(opts.waste || []), 5);
  const trash   = opts.papelera
    ? new Hoja('MOVEMENT_TRASH', [new Array(TRASH_W).fill('')].concat(opts.papelera), TRASH_W)
    : null;

  const hojas = { MASTER_ARCHIVE_V3: archive, ARCHIVE_HISTORY: history,
                  LIVE_STOCK: live, SITE_STOCK: site, WASTED_STOCK: waste };
  if (trash) hojas.MOVEMENT_TRASH = trash;
  if (opts.sinArchivo) delete hojas.MASTER_ARCHIVE_V3;

  const creadas = [];
  const ss = {
    getSheetByName: n => hojas[n] || null,
    insertSheet: n => { creadas.push(n); hojas[n] = new Hoja(n, [], 5); return hojas[n]; }
  };

  const correos = [];
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    Session: { getScriptTimeZone: () => 'UTC', getEffectiveUser: () => ({ getEmail: () => 'j@x.com' }) },
    Utilities: { formatDate: () => '' },
    MailApp: { sendEmail: (to, subj, body) => correos.push({ to, subj, body }) },
    ScriptApp: { getProjectTriggers: () => [], newTrigger: () => ({
      timeBased: () => ({ everyDays: () => ({ atHour: () => ({ create: () => {} }) }) }) }) }
  });
  vm.runInContext(A.constantes(GS, ['SHEETS','AC','AC_WIDTH','TR','TRASH_WIDTH',
    'INV_EJEMPLOS','INV_TOLERANCIA']), ctx);
  vm.runInContext(A.levantar(GS, [
    'runInvariants_', 'invariantsNightlyTrigger', 'invariantsLog_',
    'buildStockSnapshot_', 'buildStockFromDerivedSheets_', 'movementValues_', 'historyValues_',
    'getMaterialId', 'normalizeString', 'tipoDeMovimiento_', 'anotarRotulo_',
    'aplicarAEstantes_', 'totalEnEstantes_', 'saldarEstantes_', 'safeStr_', 'textCell_'
  ], { dobles: ['adminNotifyEmail_', 'requireAuth_', 'applyReservationsAndFinalize_', 'requireOwnerContext_'] }), ctx);
  vm.runInContext(`
    function adminNotifyEmail_(){ return 'j@x.com'; }
    function requireAuth_(){ return { role:'ADMIN', email:'j@x.com' }; }
    // El disparador de verdad exige que lo llame el dueño; aquí se da por bueno
    // para poder medir lo que hace DESPUÉS. Que la comprobación exista se mide
    // aparte, leyendo la fuente, al final del archivo.
    function requireOwnerContext_(){ return true; }
  `, ctx);

  return {
    correr: () => vm.runInContext('runInvariants_(SpreadsheetApp.getActiveSpreadsheet())', ctx),
    noche:  () => vm.runInContext('invariantsNightlyTrigger()', ctx),
    correos, creadas, hojas
  };
}

/** ¿Qué invariantes se rompieron? */
const rotas = (r) => (r.findings || []).map(f => f.invariant);

// ════════════════════════════════════════════════════════════════════════════

/* UNA BODEGA SANA: 18 en A5C, y las hojas derivadas de acuerdo. */
const SANO = {
  archivo: [
    fila({ type:'ENTRY', cat:'BONEYARD', name:'SCREENS - RIVER MEADOWS 3060 S', qty:18, dest:'A5C', movId:'MV-1' })
  ],
  live: [['BONEYARD','SCREENS - RIVER MEADOWS 3060 S','','A5C',18,'UNIT']]
};

m.seccion('con los datos sanos no dice nada');
{
  const i = inspector(SANO);
  const r = i.correr();
  m.check('no encuentra nada', r.ok === true, rotas(r));
  m.check('...y dice cuántas invariantes miró', r.checked >= 8, r.checked);
  m.check('...y cuántas filas', r.rows === 1, r.rows);

  /* QUE NO DIGA NADA ES LA MITAD DEL VALOR. Un inspector que avisa cada noche
   * sin motivo deja de escucharse en una semana, y entonces el aviso que
   * importa tampoco se lee. */
  const n = i.noche();
  m.check('y una noche buena no manda correo', i.correos.length === 0, i.correos.length);
  m.check('...pero sí deja constancia', i.creadas.indexOf('DATA_CHECK_LOG') !== -1, i.creadas);
  m.check('...diciendo OK',
    (i.hojas['DATA_CHECK_LOG'].rows[1] || [])[3] === 'OK',
    (i.hojas['DATA_CHECK_LOG'].rows[1] || [])[3]);
}

m.seccion('1 · el fallo real del 29/12, y lo que midiéndolo descubrí');
{
  /* EL CASO DE VERDAD. Una ENTRADA de 10 y una SALIDA de 24 del mismo estante
   * dejan el estante en −14 por el recorrido completo. `refreshDerivedSheets_`
   * no escribía la fila negativa, así que las hojas derivadas decían otra cosa.
   * Aquí se reproduce dejando fuera de LIVE_STOCK justo esa fila. */
  const i = inspector({
    archivo: [
      fila({ type:'ENTRY', cat:'SCREEN', name:'RIVER MEADOWS 3060 S', qty:10, dest:'C2B', movId:'MV-1' }),
      fila({ type:'EXIT',  cat:'SCREEN', name:'RIVER MEADOWS 3060 S', qty:24, src:'C2B',
             dest:'RIVER MEADOWS', movId:'MV-2' })
    ],
    /* LA REPRODUCCIÓN FIEL, y la primera que escribí no lo era. Puse
     * `live: []` y eso deja LIVE_STOCK sólo con su cabecera, que es el caso
     * «nunca refrescadas» — otra cosa. Lo que de verdad pasaba el 29/12 es que
     * `refreshDerivedSheets_` escribía únicamente las filas con `q > 0`, así
     * que un material cuyo único estante estaba en negativo se quedaba con su
     * fila de cero (la decisión del 19/12: «un material a cero sigue siendo un
     * material»). O sea: la hoja decía 0 y el recorrido completo decía −14. */
    live: [['SCREEN','RIVER MEADOWS 3060 S','','',0,'UNIT']]
  });
  /* LO QUE MEDIR ESTO ME ENSEÑÓ, y es la razón de que esta prueba exista:
   * **mi primera invariante comparaba sólo la bodega**. Con estos datos las dos
   * cuentas dan 0 ahí —`saldarEstantes_` ya tapa el negativo en el recorrido
   * completo— y difieren en LA OBRA: los movimientos dicen 24 fuera y las hojas
   * derivadas dicen 0. Comparando sólo la bodega, el inspector habría dado por
   * bueno justo el caso que existe para cazar. Lo encontró la prueba, no yo. */
  const r = i.correr();
  m.check('lo caza', rotas(r).indexOf('stock-paths') !== -1, rotas(r));
  const f = (r.findings || []).find(x => x.invariant === 'stock-paths') || {};
  m.check('...y lo llama desacuerdo entre las dos cuentas', f.severity === 'drift', f.severity);
  m.check('...nombrando el material, y diciendo que es lo que está fuera',
    (f.examples || []).some(e => /RIVER MEADOWS 3060 S/.test(e) && /out on site/.test(e)),
    f.examples);
  m.check('...con las dos cifras',
    (f.examples || []).some(e => /24/.test(e) && /0/.test(e)), f.examples);

  /* Y UNA NOCHE MALA SÍ MANDA CORREO, diciendo que no tocó nada. */
  const n = i.noche();
  m.check('manda correo', i.correos.length === 1, i.correos.length);
  m.check('...y deja claro que no cambió nada',
    /Nothing was changed/.test((i.correos[0] || {}).body || ''), (i.correos[0] || {}).subj);
  m.check('...y que no son errores de quien usó la app',
    /should be true no matter what anybody did/.test((i.correos[0] || {}).body || ''));
}

m.seccion('1 bis · dos errores que se compensan siguen siendo dos errores');
{
  /* El total cuadra y los estantes no: dieciocho en el estante que no es sigue
   * siendo material que nadie encuentra. Un inspector que sólo mirara el total
   * daría esto por bueno. */
  const i = inspector({
    archivo: [fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'MV-1' })],
    live: [['BONEYARD','X','','B6A',18,'UNIT']]     // mismo total, otro estante
  });
  const r = i.correr();
  m.check('lo caza aunque el total cuadre', rotas(r).indexOf('stock-paths') !== -1, rotas(r));
  const f = (r.findings || []).find(x => x.invariant === 'stock-paths') || {};
  m.check('...y nombra el estante',
    (f.examples || []).some(e => /@ (A5C|B6A)/.test(e)), f.examples);
}

m.seccion('1 ter · un material que sobra o que falta, en las dos direcciones');
{
  const sobra = inspector({
    archivo: [fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'MV-1' })],
    live: [['BONEYARD','X','','A5C',18,'UNIT'],
           ['BONEYARD','FANTASMA','','A5C',7,'UNIT']]
  });
  m.check('un material en las hojas derivadas que los movimientos no conocen',
    rotas(sobra.correr()).indexOf('stock-paths') !== -1, rotas(sobra.correr()));

  const falta = inspector({
    archivo: [
      fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'MV-1' }),
      fila({ type:'ENTRY', cat:'BONEYARD', name:'OLVIDADO', qty:4, dest:'A5C', movId:'MV-2' })
    ],
    live: [['BONEYARD','X','','A5C',18,'UNIT']]
  });
  m.check('y un material que los movimientos conocen y las hojas no',
    rotas(falta.correr()).indexOf('stock-paths') !== -1, rotas(falta.correr()));
}

m.seccion('2 y 3 · el nombre de cada movimiento');
{
  const sinId = inspector({
    archivo: [fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'' })],
    live: [['BONEYARD','X','','A5C',18,'UNIT']]
  });
  const r1 = sinId.correr();
  m.check('un movimiento sin ID se caza', rotas(r1).indexOf('mov-id-missing') !== -1, rotas(r1));
  const f1 = (r1.findings || []).find(x => x.invariant === 'mov-id-missing') || {};
  m.check('...y se dice dónde se arregla', /Movement IDs/.test(f1.summary || ''), f1.summary);

  /* REPETIDO ENTRE LAS DOS HOJAS, que es como pasa de verdad: una fila pegada a
   * mano, o devuelta de un respaldo. `findMovementById_` se queda con la
   * primera, así que editar o borrar actúa sobre la que no es. */
  const repe = inspector({
    archivo:   [fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:9, dest:'A5C', movId:'MV-1' })],
    historico: [fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:9, dest:'A5C', movId:'MV-1' })],
    live: [['BONEYARD','X','','A5C',18,'UNIT']]
  });
  const r2 = repe.correr();
  m.check('un ID repetido se caza', rotas(r2).indexOf('mov-id-duplicate') !== -1, rotas(r2));
  m.check('...y además se nombra como fila en las dos hojas',
    rotas(r2).indexOf('row-in-both-sheets') !== -1, rotas(r2));
  /* Los dos a la vez a propósito: el mismo síntoma con dos causas y dos
   * remedios distintos. Uno se arregla renumerando; el otro, mirando por qué el
   * archivado nocturno se paró a medias. */
}

m.seccion('4 · lo que se escribió como texto sigue siendo texto');
{
  /* EL `07-6329` DE SEPTIEMBRE. `safeStr_` devuelve '' ante un Date, así que el
   * material desaparecía del stock sin que nada fallara. */
  const f = fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'MV-1' });
  f[2] = new Date(2026, 6, 6329 % 28);          // el nombre convertido en fecha
  const i = inspector({ archivo: [f], live: [['BONEYARD','X','','A5C',18,'UNIT']] });
  const r = i.correr();
  m.check('un nombre vuelto fecha se caza',
    rotas(r).indexOf('text-became-date') !== -1, rotas(r));
  const hallazgo = (r.findings || []).find(x => x.invariant === 'text-became-date') || {};
  m.check('...y se explica la consecuencia, no sólo el síntoma',
    /drops out of stock/.test(hallazgo.summary || ''), hallazgo.summary);
}

m.seccion('5 y 8 · cantidades y tipos que la app no entiende');
{
  const mala = inspector({
    archivo: [fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:'doce', dest:'A5C', movId:'MV-1' })],
    live: []
  });
  m.check('una cantidad que no es número se caza',
    rotas(mala.correr()).indexOf('qty-not-a-number') !== -1, rotas(mala.correr()));

  const raro = inspector({
    archivo: [fila({ type:'SCREEN-MOVE', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'MV-1' })],
    live: []
  });
  const r = raro.correr();
  m.check('un tipo desconocido se caza', rotas(r).indexOf('unknown-move-type') !== -1, rotas(r));
  const f = (r.findings || []).find(x => x.invariant === 'unknown-move-type') || {};
  m.check('...nombrando el tipo y cuántas veces sale',
    (f.examples || []).some(e => /SCREEN-MOVE × 1/.test(e)), f.examples);
}

m.seccion('7 · lo borrado está borrado');
{
  const viva = fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'MV-1' });
  const copia = viva.slice();
  while (copia.length < TRASH_W) copia.push('');
  copia[AC_W] = new Date(2026, 8, 9);
  copia[AC_W + 1] = 'alguien@x.com';
  const i = inspector({
    archivo: [viva],
    live: [['BONEYARD','X','','A5C',18,'UNIT']],
    papelera: [copia]
  });
  const r = i.correr();
  m.check('un movimiento en la papelera y vivo a la vez se caza',
    rotas(r).indexOf('deleted-but-alive') !== -1, rotas(r));
  const f = (r.findings || []).find(x => x.invariant === 'deleted-but-alive') || {};
  m.check('...y se dice que sigue contando',
    /still count/.test(f.summary || ''), f.summary);
}

m.seccion('lo que el inspector NO hace, que es la mitad del diseño');
{
  /* NO ARREGLA NADA. Una reparación silenciosa es indistinguible de que el
   * fallo no existiera, y entonces vuelve el mes que viene sin que nadie sepa
   * que se fue. */
  const antes = [
    fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'' }),
    fila({ type:'SCREEN-MOVE', cat:'BONEYARD', name:'Y', qty:3, dest:'A5C', movId:'MV-9' })
  ];
  const i = inspector({ archivo: antes, live: [] });
  const copiaAntes = JSON.stringify(i.hojas['MASTER_ARCHIVE_V3'].rows);
  i.correr();
  m.check('no tocó ni una celda del archivo',
    JSON.stringify(i.hojas['MASTER_ARCHIVE_V3'].rows) === copiaAntes);
  m.check('...ni de las hojas derivadas',
    i.hojas['LIVE_STOCK'].getLastRow() === 1, i.hojas['LIVE_STOCK'].getLastRow());

  /* NO CREA NINGUNA HOJA. Como `dqReadRows_`: un inspector que crea cosas ha
   * cambiado lo que venía a mirar. La pestaña del registro la crea el
   * disparador, que es lo único que escribe — y por eso están separados. */
  m.check('y no creó ninguna hoja al mirar', i.creadas.length === 0, i.creadas);

  /* NO REFRESCA ANTES DE COMPARAR. Refrescar y comparar después mide si el
   * refresco funciona, no si las hojas que la app está usando AHORA son
   * correctas — que es la pregunta. */
  const fuente = A.fnSrc(GS, 'runInvariants_') || '';
  m.check('no llama a refreshDerivedSheets_ antes de comparar',
    !/refreshDerivedSheets_/.test(fuente));
  m.check('...y lo deja escrito', /no se refresca nada antes de comparar/i.test(fuente));
}

m.seccion('cuando el inspector mismo se cae, eso es un hallazgo');
{
  const i = inspector({ sinArchivo: true });
  const r = i.correr();
  m.check('sin hoja de archivo lo dice en vez de reventar',
    rotas(r).indexOf('sheets') !== -1 && r.ok === false, rotas(r));

  /* Y la noche: que el inspector se caiga significa que la forma de las hojas
   * ya no es lo que el código cree, que es de los fallos gordos. */
  const n = i.noche();
  m.check('y la noche manda correo igual', i.correos.length === 1, i.correos.length);
}

m.seccion('las hojas derivadas nunca refrescadas no son un fallo');
{
  /* Una app recién puesta no tiene hojas derivadas. Decir «las dos cuentas no
   * coinciden» ahí sería avisar de que todavía no hay nada que comparar, y una
   * alarma que suena el primer día es una alarma que se apaga el segundo. */
  const i = inspector({
    archivo: [fila({ type:'ENTRY', cat:'BONEYARD', name:'X', qty:18, dest:'A5C', movId:'MV-1' })]
    // sin `live`: LIVE_STOCK queda sólo con su cabecera
  });
  const r = i.correr();
  const f = (r.findings || []).find(x => x.invariant === 'stock-paths') || {};
  m.check('lo dice como forma, no como desacuerdo', f.severity === 'shape', f.severity);
  m.check('...y nombra el remedio', /Run Reconciliation/.test(f.summary || ''), f.summary);
}

m.seccion('el disparador va DESPUÉS del respaldo y del archivado');
{
  /* El respaldo corre a las 2 y el archivado a las 3. Comprobar antes de que
   * acaben de moverse las filas mediría un estado a medias y daría falsos
   * hallazgos cada noche. */
  const instalar = A.fnSrc(GS, 'installInvariantsTrigger') || '';
  m.check('se instala a las 4', /atHour\(4\)/.test(instalar), instalar.slice(-160));

  /* Y EL DISPARADOR SE DEFIENDE. El nombre de un disparador es un global
   * público, o sea una puerta: sin esto, cualquier cuenta con la dirección de
   * la app podía llamarlo y hacer salir el correo cuando quisiera. Lo cazó
   * `test-endpoint-auth` en cuanto escribí la función, que es para lo que está. */
  const noche2 = A.fnSrc(GS, 'invariantsNightlyTrigger') || '';
  m.check('el disparador comprueba que lo llama el dueño',
    /requireOwnerContext_\(\)/.test(noche2), noche2.slice(0, 160));
  m.check('...y se traga la negativa, para no mandar un fallo cada mañana',
    /catch \(eDueno\)/.test(noche2) && /return \{ ok: true/.test(noche2));
  m.check('...y borra el suyo antes, para no duplicarlo',
    /deleteTrigger/.test(instalar));

  /* Y LA GRATIS LO DICE ELLA MISMA. `ScriptApp.newTrigger` necesita un permiso
   * que su manifiesto no pide. Lo cazó `test-gratis-escribe-igual`, que lleva la
   * cuenta de las funciones todavía sin apagar y falla si sube: subir el techo
   * habría sido tapar la medida en vez de atender lo que mide. */
  m.check('en la gratis se declara apagada en vez de dejarlo al constructor',
    /basicApagado_\(\)/.test(instalar), instalar.slice(0, 200));
  m.check('...diciendo que es de Pro, no fallando',
    /part of Acopio Pro/.test(instalar));

  /* PERO LA COMPROBACIÓN A MANO SE QUEDA EN LA GRATIS: es leer la hoja de uno
   * mismo, que es justo para lo que está, y lo más útil que se le puede dar a
   * alguien con los datos revueltos. */
  const aMano = A.fnSrc(GS, 'runInvariants') || '';
  m.check('la comprobación a mano NO se apaga en la gratis',
    !/basicApagado_/.test(aMano), aMano);

  /* Y LA PESTAÑA DEL REGISTRO TIENE SU GRUPO DE FORMATO. Lo cazó
   * `test-formato-plantilla` en cuanto la hoja existió: una pestaña sin grupo
   * sale sin color, sin proteger y sin nota, y la nota es lo que explica qué
   * es. Va en «registro» y no en «calculada» porque su nota dice la verdad de
   * esta hoja: sólo se añaden filas, nada la reconstruye, y corregir una línea
   * aquí no corrige nada. */
  const grupos = A.fnSrc(GS, 'gruposDeFormato_') || '';
  m.check('la pestaña del registro está en el grupo «registro»',
    /SHEETS\.INVARIANTS/.test(grupos) && /A record of what happened/.test(grupos),
    grupos.slice(-320));
}

m.seccion('la pantalla: dos botones, y ninguno que arregle');
{
  const HT = A.fuente('html');
  const ahora = A.fnSrc(HT, '_runInvariants') || '';
  const noche = A.fnSrc(HT, '_turnOnInvariants') || '';

  m.check('hay un botón para mirar ahora', /action: 'runInvariants'/.test(ahora), ahora.length);
  m.check('y uno para encender lo de cada noche',
    /action: 'installInvariantsTrigger'/.test(noche), noche.length);

  /* NO HAY BOTÓN DE ARREGLAR, y no es un olvido. Lo que esto encuentra no son
   * errores de quien usó la app: son fallos del programa, y el remedio es
   * cambiar el código, no la celda. Un botón que «arregla» un desacuerdo entre
   * las dos cuentas lo único que hace es taparlo hasta la próxima vez. */
  m.check('y ningún botón que pretenda arreglarlo',
    !/_dqApply|action: 'fixInvariant'|applyInvariant/.test(ahora), ahora.slice(0, 200));
  m.check('...y se dice en pantalla que no cambió nada',
    /only looks/.test(ahora), ahora.length);

  /* Y QUE EL HALLAZGO LLEGUE CON SU CONSECUENCIA. «stock-paths» no le dice nada
   * a nadie; la frase que lo acompaña sí. */
  m.check('cada hallazgo se pinta con su explicación, no sólo su nombre',
    /f\.summary/.test(ahora) && /f\.examples/.test(ahora));

  /* LA SECCIÓN SE EXPLICA FRENTE A «CHECK MY DATA», que es la pregunta que
   * cualquiera se hace al ver dos cosas que suenan igual. */
  m.check('la sección dice en qué se diferencia de «Check my data»',
    /about the app, not about what was typed/.test(HT));
  m.check('...y que corre a las 4 y sólo avisa cuando algo va mal',
    /runs at 4am and only writes to you when/.test(HT));
}

m.fin();
