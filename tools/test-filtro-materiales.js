// EL FILTRO Y EL CAMBIO DE CATEGORÍA EN LOTE.
//
// Jose, 2026-12-30, con el caso delante: necesita crear DOOR SCREENS y pasar a
// esa categoría sólo las screens que están en P1C…P4C. *«Ya existe el cambio de
// categoría pero tendría que ir y cambiar uno por uno; lo bueno y rápido sería
// seleccionar y cambiar, pero la ventana de edit no me deja hacer eso.»*
//
// Y la razón por la que no hay ninguna regla que escribir, que es lo que hace
// esto sencillo: el estante es donde él ha venido guardando una información que
// la app NO guarda — que el mismo nombre es cuatro cosas físicas distintas
// (ventana, door screen, window screen, herraje) y que no pueden compartir
// estante porque las ventanas pesan y dañarían las screens. Él sabe cuál es
// cuál. Lo que le faltaba era poder elegirlas.
//
// LO QUE ESTO MIDE, Y POR QUÉ CADA COSA:
//   · que la lista traiga lo que hace falta para filtrar, y que mire el
//     HISTÓRICO (antes no, y un material archivado desaparecía de la pantalla);
//   · que el lote cambie la categoría y NADA MÁS — ni nombre, ni cantidad, ni
//     locación, ni una unidad;
//   · que una pasada atienda a todos, no una por material;
//   · y que se niegue entera cuando dos de los elegidos se convertirían en el
//     mismo material, porque eso es una fusión que nadie pidió y no se deshace.

const vm = require('vm');
const A  = require('./andamio.js');
const { Hoja, Libro, CABECERA, filaDeMovimiento } = require('./hoja-falsa.js');

const GS = A.fuente('gs');
const m  = A.marcador('filtro-materiales');

/* ── EL MUNDO ───────────────────────────────────────────────────────────────
 *
 * Dos screens en estantes de puerta (P1C, P2C), dos en estantes normales, y
 * una quinta QUE SÓLO VIVE EN EL HISTÓRICO: ésa es la que destapó el fallo. */
function mundo(opc) {
  opc = opc || {};
  const archivo = [CABECERA,
    filaDeMovimiento({ cat:'SCREEN', name:'ACC STUDENT',      qty:10, dest:'P1C', movId:'M1' }),
    filaDeMovimiento({ cat:'SCREEN', name:'MAPLE 3060',       qty:6,  dest:'P2C', movId:'M2' }),
    filaDeMovimiento({ cat:'SCREEN', name:'CEDAR TRANSOM',    qty:8,  dest:'A4B', movId:'M3' }),
    filaDeMovimiento({ cat:'WINDOW', name:'ACC STUDENT',      qty:4,  dest:'A4B', movId:'M4' }),
    filaDeMovimiento({ cat:'SCREEN', name:'ELM SIDELITE',     qty:3,  dest:'P1C', movId:'M5' }),
    filaDeMovimiento({ cat:'SCREEN', name:'ACC STUDENT', qty:2, src:'P1C',
                       dest:'MAPLE STREET REMODEL', type:'EXIT', movId:'M6',
                       ts:new Date(2026, 10, 15) })
  ];
  /* EL HISTÓRICO LLEVA CABECERA, igual que el de verdad, y eso no es un detalle
   * de adorno: `historyValues_` sólo lo lee si `getLastRow() > 1`, así que un
   * histórico sin cabecera se descarta entero y la prueba mediría otra cosa.
   * Me costó un rojo que parecía del producto y era del andamio. */
  const historico = opc.sinHistorico ? [] : [CABECERA,
    filaDeMovimiento({ cat:'SCREEN', name:'VIEJO DE SOLO HISTORICO', qty:5, dest:'P3C',
                       movId:'H1', ts:new Date(2025, 2, 3) })
  ];

  const hojas = {
    MASTER_ARCHIVE_V3: new Hoja('MASTER_ARCHIVE_V3', archivo),
    ARCHIVE_HISTORY:   new Hoja('ARCHIVE_HISTORY',   historico),
    LIVE_STOCK: new Hoja('LIVE_STOCK', [
      ['Category','Name','Project','Location','Qty','Unit'],
      ['SCREEN','ACC STUDENT','','P1C',8,'UNIT'],
      ['SCREEN','MAPLE 3060','','P2C',6,'UNIT'],
      ['SCREEN','CEDAR TRANSOM','','A4B',8,'UNIT'],
      ['WINDOW','ACC STUDENT','','A4B',4,'UNIT'],
      ['SCREEN','ELM SIDELITE','','P1C',3,'UNIT'],
      ['SCREEN','VIEJO DE SOLO HISTORICO','','P3C',5,'UNIT']
    ], 6),
    SITE_STOCK:   new Hoja('SITE_STOCK',   [['Category','Name','Project','Qty','Unit'],
                                            ['SCREEN','ACC STUDENT','MAPLE STREET REMODEL',2,'UNIT']], 5),
    WASTED_STOCK: new Hoja('WASTED_STOCK', [['Category','Name','Project','Qty','Unit']], 5),
    AUDIT_LOG:    new Hoja('AUDIT_LOG',    [['Timestamp','Action','User','Details','D2','D3']], 6)
  };
  const libro = new Libro(hojas);

  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat,
    RegExp, Error, isNaN,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => libro, flush: () => {} },
    Session: { getScriptTimeZone: () => 'UTC',
               getEffectiveUser: () => ({ getEmail: () => 'jose@example.invalid' }),
               getActiveUser:    () => ({ getEmail: () => 'jose@example.invalid' }) },
    Utilities: { formatDate: () => '', getUuid: () => 'uuid', sleep: () => {} },
    LockService: { getScriptLock: () => ({ waitLock: () => true, releaseLock: () => {} }) },
    PropertiesService: { getDocumentProperties: () => ({ getProperty: () => null,
                                                         setProperty: () => {} }) }
  });

  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH', 'MOVEMENT_OPS']), ctx);
  vm.runInContext(A.levantar(GS, [
    'listMaterials', 'manageMaterialLocked_', 'movementValues_', 'historyValues_',
    'buildStockFromDerivedSheets_', 'rewriteArchiveColumn_', 'textCell_', 'textSafeRow_',
    'readWidth_', 'getMaterialId', 'normalizeString', 'squashKey_', 'cleanDisplay_', 'safeStr_'
  ], { dobles: [
    'requireAuth_', 'ensureArchiveHistorySheet_', 'moverDependencias_',
    'refreshOrDefer_', 'auditLog_', 'refreshDerivedSheets_', 'requirePerm_', 'withStockLock_'
  ] }), ctx);

  vm.runInContext(`
    function requireAuth_(){ return { role:'ADMIN', email:'jose@example.invalid' }; }
    function requirePerm_(){ return true; }
    function withStockLock_(f){ return f(); }
    function ensureArchiveHistorySheet_(ss){ return ss.getSheetByName('ARCHIVE_HISTORY'); }
    var DEPS = [];
    function moverDependencias_(ss, c1, n1, c2, n2){
      DEPS.push(c1 + '|' + n1 + ' -> ' + c2 + '|' + n2);
      return { movidas: 0, fallos: 0, resumen: '' };
    }
    var REFRESCOS = 0;
    function refreshOrDefer_(){ REFRESCOS++; }
    function refreshDerivedSheets_(){ REFRESCOS++; }
    var AUDIT = [];
    function auditLog_(ss, accion, quien, d1, d2, d3){ AUDIT.push([accion, d1, d2, d3]); }
  `, ctx);

  return {
    libro, ctx,
    lista()      { return vm.runInContext('listMaterials()', ctx); },
    gestionar(d) { return vm.runInContext('manageMaterialLocked_(' + JSON.stringify(d) +
                     ', { role:"ADMIN", email:"jose@example.invalid" })', ctx); },
    deps()       { return vm.runInContext('DEPS', ctx); },
    refrescos()  { return vm.runInContext('REFRESCOS', ctx); },
    audit()      { return vm.runInContext('AUDIT', ctx); },
    materiales() {
      const f = this.libro.getSheetByName('MASTER_ARCHIVE_V3').rows.slice(1)
        .concat(this.libro.getSheetByName('ARCHIVE_HISTORY').rows.slice(1));
      const o = {};
      f.forEach(r => { if (r[2]) o[r[1] + '|||' + r[2]] = (o[r[1] + '|||' + r[2]] || 0) + 1; });
      return o;
    }
  };
}

// ── 1 · LA LISTA TRAE LO QUE HACE FALTA ─────────────────────────────────────
m.seccion('1. La lista de materiales');

{
  const w = mundo();
  const l = w.lista();
  const por = {};
  l.forEach(x => { por[x.category + '|||' + x.name] = x; });

  /* EL FALLO QUE NADIE HABÍA VISTO. `listMaterials` leía SÓLO
   * `MASTER_ARCHIVE_V3`, así que un material cuyas filas ya se archivaron
   * desaparecía de Settings → Materials: no se podía renombrar, ni cambiar de
   * categoría, ni fusionar. Con el cambio en lote importa mucho más, porque un
   * material que falta de la lista se saltaría EN SILENCIO. */
  m.check('ve un material que sólo vive en el histórico',
    !!por['SCREEN|||VIEJO DE SOLO HISTORICO'], Object.keys(por));

  const acc = por['SCREEN|||ACC STUDENT'];
  m.check('trae los estantes donde hay existencias',
    acc && acc.locs.indexOf('P1C') !== -1, acc && acc.locs);
  m.check('trae la cantidad', acc && acc.qty === 8, acc && acc.qty);
  m.check('trae los tipos de movimiento',
    acc && acc.tipos.indexOf('ENTRY') !== -1 && acc.tipos.indexOf('EXIT') !== -1, acc && acc.tipos);
  m.check('trae la fecha de la primera entrada', acc && acc.primeraEntrada > 0, acc && acc.primeraEntrada);
  m.check('trae la fecha de la última salida',   acc && acc.ultimaSalida   > 0, acc && acc.ultimaSalida);

  /* DOS MATERIALES DISTINTOS CON EL MISMO NOMBRE. Es el caso de Jose, literal:
   * ACC STUDENT es una screen y también una ventana. La lista tiene que traer
   * los dos por separado, o el filtro por estante mezclaría las dos cosas que
   * él quiere separar. */
  m.check('el mismo nombre en dos categorías son dos materiales',
    !!por['SCREEN|||ACC STUDENT'] && !!por['WINDOW|||ACC STUDENT'],
    Object.keys(por).filter(k => k.indexOf('ACC STUDENT') !== -1));
  m.check('…y cada uno con sus propios estantes',
    por['WINDOW|||ACC STUDENT'].locs.join() === 'A4B',
    por['WINDOW|||ACC STUDENT'].locs);
}

{
  /* SIN HOJAS DERIVADAS no se inventa stock: `qty` queda en null y `locs` vacío.
   * Decir «0 unidades en ningún estante» sería afirmar algo que no se ha
   * medido, y el filtro por estante escondería justo lo que habría que mirar. */
  const w = mundo();
  w.libro.getSheetByName('LIVE_STOCK').rows = [['Category','Name','Project','Location','Qty','Unit']];
  const l = w.lista();
  m.check('sin hojas derivadas no inventa existencias',
    l.every(x => x.qty === null && x.locs.length === 0),
    l.slice(0, 2).map(x => ({ n: x.name, qty: x.qty, locs: x.locs })));
  m.check('…pero sigue listando los materiales', l.length >= 5, l.length);
}

// ── 2 · EL LOTE CAMBIA LA CATEGORÍA Y NADA MÁS ──────────────────────────────
m.seccion('2. El cambio en lote');

{
  const w = mundo();
  const antes = JSON.stringify(w.libro.getSheetByName('MASTER_ARCHIVE_V3').rows);

  const r = w.gestionar({ op: 'changeCategoryBatch', newCategory: 'DOOR SCREENS',
    materials: [{ category: 'SCREEN', name: 'ACC STUDENT' },
                { category: 'SCREEN', name: 'MAPLE 3060' },
                { category: 'SCREEN', name: 'ELM SIDELITE' }] });

  m.check('contesta success', r.status === 'success', r);
  m.check('dice cuántos materiales movió', r.materials === 3, r.materials);
  /* CUATRO: dos de ACC STUDENT (su entrada y su salida), una de MAPLE 3060 y
   * una de ELM SIDELITE. Se cuentan las FILAS, no los materiales, porque es lo
   * que el aviso le dice a Jose: cuánto historial se reescribió. */
  m.check('…y cuántas filas tocó', r.updated === 4, r.updated);

  const m2 = w.materiales();
  m.check('las tres están en la categoría nueva',
    !!m2['DOOR SCREENS|||ACC STUDENT'] && !!m2['DOOR SCREENS|||MAPLE 3060'] &&
    !!m2['DOOR SCREENS|||ELM SIDELITE'], Object.keys(m2));
  m.check('la screen de un estante normal NO se movió',
    !!m2['SCREEN|||CEDAR TRANSOM'], Object.keys(m2));
  /* LA PRUEBA DEL ALGODÓN DEL CASO DE JOSE: la ventana que se llama IGUAL que
   * una de las movidas tiene que quedarse donde está. Si se moviera, el lote
   * estaría trabajando por nombre y no por material, que es el fallo que tuvo
   * la fusión hasta hoy. */
  m.check('la VENTANA que se llama igual se queda donde estaba',
    !!m2['WINDOW|||ACC STUDENT'] && !m2['DOOR SCREENS|||ACC STUDENT'] === false &&
    Object.keys(m2).indexOf('DOOR SCREENS|||ACC STUDENT') !== -1,
    Object.keys(m2).filter(k => k.indexOf('ACC STUDENT') !== -1));
  m.check('…y sigue siendo WINDOW', !!m2['WINDOW|||ACC STUDENT'], Object.keys(m2));

  /* NADA MÁS CAMBIA. Fila por fila, columna por columna: lo único distinto
   * puede ser la categoría. Es la promesa que Jose pidió por escrito —*«que
   * sólo cambiará la categoría y nada más»*— y la única forma de comprobarla es
   * comparar el archivo entero. */
  const despues = w.libro.getSheetByName('MASTER_ARCHIVE_V3').rows;
  const antesR  = JSON.parse(antes);
  let soloCat = true, cambiadas = 0;
  for (let i = 0; i < antesR.length; i++) {
    for (let j = 0; j < antesR[i].length; j++) {
      if (JSON.stringify(antesR[i][j]) !== JSON.stringify(despues[i][j])) {
        if (j === 1) cambiadas++; else soloCat = false;
      }
    }
  }
  m.check('NO cambia ni una celda que no sea la categoría', soloCat);
  m.check('…y cambia exactamente las que debía', cambiadas === 4, cambiadas);

  /* UNA SOLA RECONSTRUCCIÓN, no una por material: era lo que lo hacía lento. */
  m.check('refresca las existencias UNA vez, no tres', w.refrescos() === 1, w.refrescos());
  m.check('mueve las dependencias de cada uno', w.deps().length === 3, w.deps());
  m.check('deja constancia en la auditoría',
    w.audit().some(a => a[0] === 'CHANGE_CAT_BATCH'), w.audit());
}

{
  /* EL HISTÓRICO TAMBIÉN. Un material a medias entre las dos hojas sería dos
   * materiales a partir del cambio, que es el daño exacto que esto evita. */
  const w = mundo();
  w.gestionar({ op: 'changeCategoryBatch', newCategory: 'DOOR SCREENS',
    materials: [{ category: 'SCREEN', name: 'VIEJO DE SOLO HISTORICO' }] });
  const h = w.libro.getSheetByName('ARCHIVE_HISTORY').rows;
  m.check('alcanza las filas archivadas', h[1][1] === 'DOOR SCREENS', h[1].slice(0, 3));
}

// ── 3 · LO QUE SE NIEGA, Y POR QUÉ ──────────────────────────────────────────
m.seccion('3. Lo que se niega entero');

{
  /* LA FUSIÓN QUE NADIE PIDIÓ. Mandar a DOOR SCREENS el ACC STUDENT de SCREEN
   * **y** el de WINDOW los convierte en uno solo: sus historiales se juntan y
   * eso no se deshace. Se refusa ANTES de tocar nada, y se dice cuál choca —
   * un «no se puede» sin el nombre deja a Jose probando de uno en uno. */
  const w = mundo();
  const antes = JSON.stringify(w.materiales());
  let msg = 'no falló';
  try {
    w.gestionar({ op: 'changeCategoryBatch', newCategory: 'DOOR SCREENS',
      materials: [{ category: 'SCREEN', name: 'ACC STUDENT' },
                  { category: 'WINDOW', name: 'ACC STUDENT' }] });
  } catch (e) { msg = e.message; }
  m.check('niega la fusión accidental', msg !== 'no falló', msg);
  m.check('…nombrando el material que choca', /ACC STUDENT/.test(msg), msg);
  m.check('…y diciendo las dos categorías', /SCREEN/.test(msg) && /WINDOW/.test(msg), msg);
  m.check('NO tocó nada antes de negarse',
    JSON.stringify(w.materiales()) === antes, w.materiales());
}

{
  const w = mundo();
  let msg = '';
  try { w.gestionar({ op: 'changeCategoryBatch', newCategory: '', materials: [{ category:'SCREEN', name:'X' }] }); }
  catch (e) { msg = e.message; }
  m.check('exige una categoría de destino', /category required/i.test(msg), msg);

  msg = '';
  try { w.gestionar({ op: 'changeCategoryBatch', newCategory: 'DOOR SCREENS', materials: [] }); }
  catch (e) { msg = e.message; }
  m.check('exige al menos un material', /No materials/i.test(msg), msg);
}

{
  /* YA ESTÁN DONDE VAN: no es un error, no se escribe nada, y se dice. Tratarlo
   * como error haría dudar de si algo se rompió; tratarlo como éxito callado
   * dejaría creer que movió algo. */
  const w = mundo();
  const r = w.gestionar({ op: 'changeCategoryBatch', newCategory: 'SCREEN',
    materials: [{ category: 'SCREEN', name: 'ACC STUDENT' }] });
  m.check('los que ya están en destino no son un error', r.status === 'success', r);
  m.check('…y dice que no hizo nada', r.updated === 0 && /already/i.test(r.message || ''), r);
  m.check('…sin reconstruir las existencias', w.refrescos() === 0, w.refrescos());
}

// ── 4 · LO QUE LA PANTALLA MANDA ────────────────────────────────────────────
m.seccion('4. El lado del navegador');

{
  const html = A.fuente('html');

  /* EL FALLO QUE CAZÓ EL NAVEGADOR Y NO LAS PRUEBAS. La acción construía su
   * lista con `_matCatDe(nombre)`, que busca la casilla POR NOMBRE — y con
   * ACC STUDENT marcado en SCREEN y en WINDOW devolvía la misma categoría para
   * los dos. El aviso salía diciendo «is in both SCREEN and SCREEN»; el daño de
   * verdad era que el lote habría mandado SCREEN dos veces y la ventana no se
   * habría movido nunca, sin decir nada.
   *
   * Un material es categoría + nombre. La casilla ya trae las dos: `data-val` y
   * `data-cat`. Esto vigila que se sigan leyendo de ahí. */
  const accion = A.fnSrc(html, '_matBarra') || '';
  m.check('la acción lee la CASILLA, no el nombre',
    /querySelectorAll\('\.mat-pick:checked'\)/.test(accion) &&
    /getAttribute\('data-cat'\)/.test(accion), accion.slice(-900));
  /* Se mira SÓLO el trozo de la acción de categoría: `fusionar` sigue usando
   * `_matCatDe` más arriba en la misma función, y tiene el mismo problema
   * latente con dos materiales del mismo nombre (anotado como MU-65). Mezclar
   * las dos cosas en una comprobación haría que arreglar una tapara la otra. */
  const trozoCat = accion.slice(accion.indexOf("id: 'CatBtn'"));
  /* Se busca la LLAMADA, no la palabra: el comentario de ahí al lado nombra
   * `_matCatDe` para explicar por qué ya no se usa, y buscar la palabra suelta
   * haría que la prueba midiera el comentario en vez del código. */
  m.check('…y ese trozo ya no deduce la categoría por el nombre',
    !/=\s*_matCatDe\(/.test(trozoCat), trozoCat.slice(0, 300));

  /* `conVarias` es el cambio entero: sin él el botón sólo sale con una marcada,
   * que es el muro contra el que chocó Jose. */
  m.check('el botón de categoría sale con varias marcadas',
    /id: 'CatBtn'[\s\S]{0,120}conVarias: true/.test(accion), accion.slice(0, 400));

  /* UN SOLO CAMINO para una y para varias; dos serían dos cosas que tienen que
   * coincidir sin que nada lo obligue. */
  m.check('con una manda changeCategory y con varias el lote',
    /op: 'changeCategory'/.test(accion) && /op: 'changeCategoryBatch'/.test(accion), '');

  const local = A.fnSrc(html, '_applyMatChangeLocally') || '';
  m.check('el pintado local del lote compara categoría Y nombre',
    /changeCategoryBatch/.test(local) && /\|\|\|/.test(local), local.slice(-500));

  /* YA NO HAY TOPE DE 80, Y ESTA COMPROBACIÓN ERA LA CONTRARIA.
   *
   * Cuando escribí esto, el tope existía y lo que se podía exigir era que al
   * menos AVISARA: la barra sólo ve las casillas que están en pantalla, así
   * que con 120 resultados marcarlas todas marcaba 80 y decía 80 — parcial con
   * cara de completo. Jose, 31/12: *"en la demo que sí muestra la lista sólo
   * muestra 80 materiales"*. Medido, pintarlos todos costaba 66 ms con 2.000,
   * o sea que el tope no compraba nada; se quitó, y con él el aviso.
   *
   * Dejo escrito por qué una prueba cambia de bando, que no es lo normal: el
   * aviso era correcto y estaba bien redactado, y aun así era el síntoma. Una
   * regla que la persona tiene que sostener en la cabeza mientras trabaja
   * —«acuérdate de estrechar el filtro o se quedan fuera»— es la misma forma
   * de fallo que este proyecto persigue en todas partes, sólo que escrita en
   * la pantalla en vez de escondida en el código.
   *
   * Que se pinten TODOS se mide en `test-lista-materiales-visible.js`, con el
   * navegador abierto y contando filas de verdad. Aquí sólo se cierra la
   * puerta a que el tope vuelva por descuido. */
  const lista = A.fnSrc(html, '_filterMatList') || '';
  m.check('ya no hay tope de pintado en la lista de materiales',
    !/slice\(0,\s*80\)/.test(lista) && !/not on screen/.test(lista), lista.slice(-400));
}

m.fin();
