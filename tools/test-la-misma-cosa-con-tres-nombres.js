// MU-59 · LA MISMA COSA CON MÁS DE UN NOMBRE, Y LOS AYUDANTES QUE SE CALLARON.
//
// Jose, 29 de diciembre de 2026, con «Check my data» delante: *"son las mismas
// 24 screens, dime cuál es el problema aquí"*. El informe le decía que
// `RIVER MEADOWS 3060 S` estaba en −24 y que la causa era *el orden de los
// movimientos, o un movimiento que no se hizo, o que la app está borrando
// movimientos*. **No era ninguna de las tres.**
//
//   SCREENS - RIVER MEADOWS 3060 S   BONEYARD   +5 +13, TRANSFER 18   ✔
//   SREENS - RIVER MEADOWS 3060 S    BONEYARD   +6,     TRANSFER 6    ✔   (dedazo)
//   RIVER MEADOWS 3060 S             SCREEN     EXIT −24              ✘
//
// **5 + 13 + 6 = 24 entraron. 24 salieron.** La aritmética cuadra perfecta. Lo
// único que no cuadra es que entraron con dos nombres y salieron con un
// tercero, en otra categoría.
//
// ── LO QUE MEDÍ, Y CAMBIÓ EL ARREGLO ENTERO ─────────────────────────────────
//
// Iba a construir un aviso al escribir el nombre. **Ya existía** — tres
// ayudantes distintos, de hecho, y los tres podían habérselo enseñado:
//
//   · la caja flotante de las líneas de EXIT (`_checkExitMatSuggest`)
//   · la caja del campo único (`stockSuggestBox`)
//   · la tarjeta de «Similar material exists» (`_findSimilarMaterial`)
//
// Los tres se callaron, y no por casualidad: los tres filtraban por la
// categoría que había puesta, y **la categoría era justo el dato equivocado**.
// Filtrar por ella garantizaba el silencio exactamente cuando hacía falta
// hablar. Un ayudante que sólo funciona cuando ya lo tienes bien no ayuda.
//
// Y la tarjeta fallaba además por su cuenta, por 0,033. Medido con los nombres
// de verdad, no supuesto:
//
//     RIVER MEADOWS 3060 S  vs  SCREENS - RIVER MEADOWS 3060 S  →  0.667
//     ACC STUDENT           vs  ACC STUDENT HOUSING             →  0.667
//
// con el umbral en 0.70. Dos causas distintas: el guion contaba como palabra
// (`split(' ')` sobre `SCREENS - RIVER…` da seis trozos, uno de ellos `-`), y
// la fórmula divide por el nombre MÁS LARGO, así que castiga al subconjunto —
// `ACC STUDENT` comparte todas sus palabras con `ACC STUDENT HOUSING` y aun así
// puntúa 2/3. El comentario decía «both directions checked to handle subsets»:
// la intención estaba escrita, la fórmula no la cumplía.
//
// Uso:  node tools/test-la-misma-cosa-con-tres-nombres.js

const vm = require('vm');
const A  = require('./andamio.js');
const GS = A.fuente('gs');
const HT = A.fuente('html');
const m  = A.marcador('la misma cosa con tres nombres');

const AC_W = 28;
const CAB  = new Array(AC_W).fill('').map((_, i) => 'C' + i);

// ════════════════════════════════════════════════════════════════════════════
//  PARTE 1 — la pantalla: los tres ayudantes que se callaron
// ════════════════════════════════════════════════════════════════════════════

/** El stock tal como lo tiene el navegador, con los tres nombres de Jose. */
function stockDeJose(){
  return {
    'BONEYARD|||SCREENS - RIVER MEADOWS 3060 S': {
      category: 'BONEYARD', name: 'SCREENS - RIVER MEADOWS 3060 S',
      warehouseQty: 18, availableQty: 18, reservedQty: 0,
      warehouseLocs: { 'A5C': 18 }, warehouseDebts: {}, unit: 'UNIT' },
    'BONEYARD|||SREENS - RIVER MEADOWS 3060 S': {
      category: 'BONEYARD', name: 'SREENS - RIVER MEADOWS 3060 S',
      warehouseQty: 6, availableQty: 6, reservedQty: 0,
      warehouseLocs: { 'A5C': 6 }, warehouseDebts: {}, unit: 'UNIT' },
    'SCREEN|||OTRA COSA DISTINTA': {
      category: 'SCREEN', name: 'OTRA COSA DISTINTA',
      warehouseQty: 40, availableQty: 40, reservedQty: 0,
      warehouseLocs: { 'B6A': 40 }, warehouseDebts: {}, unit: 'UNIT' }
  };
}

/** Las funciones de la pantalla, con ese stock dentro. */
function pantalla(stock){
  const ctx = vm.createContext({
    String, Number, Object, Math, JSON, console, isFinite, parseFloat, RegExp, Array,
    stockData: stock || stockDeJose()
  });
  vm.runInContext(A.levantar(HT, [
    '_materialesParecidos', '_stockMatchesFor', '_findSimilarMaterial',
    '_tokensDeNombre', 'nt'
  ]), ctx);
  return (expr) => vm.runInContext(expr, ctx);
}

m.seccion('las cajas flotantes: su categoría primero, y si no hay, las demás');
{
  const corre = pantalla();

  /* EL CASO DE JOSE. Tecleando el nombre de la salida con SCREEN puesto, que es
   * exactamente lo que hizo: en SCREEN no hay nada que se parezca, y en
   * BONEYARD están las 24 repartidas en dos nombres. */
  const r = corre('_materialesParecidos("river meadows 3060 s", "SCREEN")');
  m.check('encuentra los dos nombres que tienen las unidades',
    r.length === 2, r.map(s => s.name));
  m.check('...el que más tiene primero',
    r.length === 2 && r[0].availableQty === 18 && r[1].availableQty === 6,
    r.map(s => s.availableQty));

  /* VAN MARCADOS. Sin la marca, una fila de BONEYARD en una pantalla de SCREEN
   * parece un fallo de la app en vez de la pista que es — y la cabecera de la
   * caja depende de esta marca para decir por qué sale. */
  m.check('y vienen marcados como de otra categoría',
    r.length === 2 && r.every(s => s.__otraCategoria === true), r.map(s => s.__otraCategoria));

  /* LA CATEGORÍA SIGUE MANDANDO CUANDO SIRVE. Si en la suya hay algo, no se
   * cruza nada: enseñar BONEYARD mientras alguien trabaja bien en SCREEN sería
   * ruido, y el ruido es cómo un ayudante deja de leerse. */
  const propio = corre('_materialesParecidos("otra cosa", "SCREEN")');
  m.check('con algo en su propia categoría, no se cruza a las demás',
    propio.length === 1 && propio[0].name === 'OTRA COSA DISTINTA' && !propio[0].__otraCategoria,
    propio.map(s => s.name));
}

m.seccion('las dos direcciones, porque el error pasa en las dos');
{
  const corre = pantalla();

  /* `indexOf` sólo encontraba el nombre que CONTIENE lo tecleado. El caso de
   * Jose va así. El de vuelta pasa igual de a menudo: teclear el nombre largo
   * cuando lo guardado es el corto. */
  const alReves = corre('_materialesParecidos("screens - river meadows 3060 s - extra", "BONEYARD")');
  m.check('el nombre guardado dentro de lo tecleado también cuenta',
    alReves.length >= 1 && alReves.some(s => s.name === 'SCREENS - RIVER MEADOWS 3060 S'),
    alReves.map(s => s.name));
}

m.seccion('cada pantalla sigue mirando la cantidad que le toca');
{
  /* Lo único que de verdad era distinto entre las tres copias: una entrada mira
   * la bodega y una salida mira lo DISPONIBLE. Eso se queda, porque es una
   * diferencia real y no una copia que se quedó atrás. */
  const stock = stockDeJose();
  stock['BONEYARD|||SCREENS - RIVER MEADOWS 3060 S'].availableQty = 0;   // todo reservado
  const corre = pantalla(stock);

  const paraSalir = corre('_materialesParecidos("river meadows 3060 s", "SCREEN")');
  m.check('para una salida, lo reservado no cuenta como ofrecible',
    paraSalir.length === 1 && paraSalir[0].name === 'SREENS - RIVER MEADOWS 3060 S',
    paraSalir.map(s => s.name));

  const paraEntrar = corre('_stockMatchesFor("river meadows 3060 s", "SCREEN")');
  m.check('para una entrada sí, porque la pregunta es si ya está en la bodega',
    paraEntrar.length === 2, paraEntrar.map(s => s.name));
}

m.seccion('la tarjeta de «parecido»: los dos casos que fallaban por 0,033');
{
  const corre = pantalla();

  /* EL GUION. `split(' ')` lo contaba como palabra y bajaba la nota de 0.8 a
   * 0.667, justo por debajo del umbral. La forma `PREFIJO - NOMBRE` es la que
   * usa media bodega de Jose, así que el fallo pegaba donde más material hay. */
  m.check('el guion ya no cuenta como palabra',
    corre('_tokensDeNombre("SCREENS - RIVER MEADOWS 3060 S").length') === 5,
    corre('JSON.stringify(_tokensDeNombre("SCREENS - RIVER MEADOWS 3060 S"))'));

  m.check('y ahora sí encuentra el nombre con el prefijo',
    corre('_findSimilarMaterial("RIVER MEADOWS 3060 S", "BONEYARD")') ===
      'SCREENS - RIVER MEADOWS 3060 S',
    corre('_findSimilarMaterial("RIVER MEADOWS 3060 S", "BONEYARD")'));

  /* EL SUBCONJUNTO. `ACC STUDENT` comparte TODAS sus palabras con `ACC STUDENT
   * HOUSING` y puntuaba 2/3 porque el divisor era el nombre más largo. Que un
   * nombre esté entero dentro de otro es una señal fuerte por sí sola. */
  const corre2 = pantalla({
    'WINDOW|||ACC STUDENT HOUSING': {
      category: 'WINDOW', name: 'ACC STUDENT HOUSING',
      warehouseQty: 12, availableQty: 12, warehouseLocs: { 'B6A': 12 }, unit: 'UNIT' }
  });
  m.check('un nombre contenido entero en otro se reconoce',
    corre2('_findSimilarMaterial("ACC STUDENT", "WINDOW")') === 'ACC STUDENT HOUSING',
    corre2('_findSimilarMaterial("ACC STUDENT", "WINDOW")'));

  /* EL GUARDARRAÍL DEL SUBCONJUNTO. Sin él, `SCREEN` estaría dentro de medio
   * almacén y la tarjeta saldría siempre — que es la forma de que deje de
   * leerse. Dos palabras y seis caracteres mínimo. */
  m.check('pero una sola palabra corta NO arrastra medio almacén',
    corre2('_findSimilarMaterial("ACC", "WINDOW")') === null,
    corre2('_findSimilarMaterial("ACC", "WINDOW")'));
}

m.seccion('la tarjeta cruza categorías, y lo dice');
{
  const corre = pantalla();
  /* La otra mitad del caso de Jose: el parecido está en BONEYARD y él tenía
   * SCREEN. Sin el cruce, la tarjeta no tenía nada que ofrecer. */
  m.check('con SCREEN puesto encuentra el de BONEYARD',
    corre('_findSimilarMaterial("RIVER MEADOWS 3060 S", "SCREEN")') ===
      'SCREENS - RIVER MEADOWS 3060 S',
    corre('_findSimilarMaterial("RIVER MEADOWS 3060 S", "SCREEN")'));

  /* Y EL BOTÓN TIENE QUE PONER TAMBIÉN LA CATEGORÍA, o no arregla nada: un
   * material es categoría + nombre, así que poner sólo el nombre deja el
   * formulario apuntando a algo que sigue sin existir y el guardado volvería a
   * fallar por lo mismo — después de que la app dijera que lo arreglaba. */
  const aplicar = A.fnSrc(HT, 'applySimilarHint') || '';
  m.check('y al aplicarlo se pone la categoría del parecido, no sólo el nombre',
    /_similarHintCat/.test(aplicar) && /getElementById\('mType'\)/.test(aplicar), aplicar.slice(0, 120));
  m.check('...y sólo si esa categoría existe en el desplegable',
    /sel\.options/.test(aplicar));

  /* Y SI NO ESTÁ, SE DICE. Pasa cuando la categoría se quitó del catálogo
   * después de apuntar sus movimientos. Poner el nombre y callarse dejaría el
   * formulario con pinta de arreglado apuntando a algo que sigue sin existir,
   * y el guardado fallaría por lo mismo — que es peor que no haber ayudado. */
  m.check('y si esa categoría ya no está en el catálogo, lo avisa',
    /not in your categories/.test(aplicar) && /showToast/.test(aplicar));

  /* La tarjeta enseña la categoría al lado del nombre: «Similar material
   * exists: RIVER MEADOWS 3060 S» sin decir BONEYARD esconde el dato entero. */
  const disparo = A.fnSrc(HT, 'triggerSimilarCheck') || '';
  m.check('la tarjeta enseña de qué categoría es el parecido',
    /_similarHintCat \? '  \(' \+ _similarHintCat/.test(disparo), disparo.slice(-200));
}

// ════════════════════════════════════════════════════════════════════════════
//  PARTE 2 — el revisor: que nombre esta causa, con el ejemplo delante
// ════════════════════════════════════════════════════════════════════════════

function Hoja(nombre, filas){
  this.nombre = nombre;
  this.rows   = (filas || []).map(r => r.slice());
}
Hoja.prototype.getName       = function(){ return this.nombre; };
Hoja.prototype.getMaxColumns = function(){ return AC_W; };
Hoja.prototype.getLastColumn = function(){ return AC_W; };
Hoja.prototype.getLastRow    = function(){
  let n = 0;
  this.rows.forEach((r, i) => { if (r && r.some(c => c !== '' && c != null)) n = i + 1; });
  return n;
};
Hoja.prototype.getDataRange  = function(){
  const self = this;
  return { getValues: () => self.rows.map(r => r.slice()) };
};
Hoja.prototype.getRange = function(fila, col, nf, nc){
  const self = this;
  return { getValues: function(){
    const out = [];
    for (let i = 0; i < (nf || 1); i++){
      const r = self.rows[fila - 1 + i] || [];
      const f = [];
      for (let j = 0; j < (nc || 1); j++) f.push(r[col - 1 + j] === undefined ? '' : r[col - 1 + j]);
      out.push(f);
    }
    return out;
  } };
};

function fila(o){
  const r = new Array(AC_W).fill('');
  r[0]  = o.ts || new Date(2026, 3, 1);
  r[1]  = o.cat;
  r[2]  = o.name;
  r[5]  = o.qty;
  r[6]  = 'UNIT';
  r[7]  = o.ts || new Date(2026, 3, 1);
  r[8]  = o.src  || '';
  r[17] = o.dest || '';
  r[18] = o.type;
  r[22] = o.movId || 'MV-X';
  return r;
}

function revisor(filas){
  const archive = new Hoja('MASTER_ARCHIVE_V3', [CAB].concat(filas || []));
  const history = new Hoja('ARCHIVE_HISTORY',   [CAB]);
  const hojas = { MASTER_ARCHIVE_V3: archive, ARCHIVE_HISTORY: history };
  const ss = { getSheetByName: (n) => hojas[n] || null };
  const ctx = vm.createContext({
    String, Number, Array, Object, Date, Math, JSON, console, isFinite, parseFloat,
    Logger: { log: () => {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => ss }
  });
  vm.runInContext(A.constantes(GS, ['SHEETS', 'AC', 'AC_WIDTH', 'DQ_SIMILAR_CAP']), ctx);
  vm.runInContext(A.levantar(GS, [
    'runDataQualityScan', 'dqReadRows_', 'dqId_', 'getMaterialId', 'normalizeString',
    'tipoDeMovimiento_', 'squashKey_'
  ], { dobles: ['requireAuth_', 'loadConfig', 'getActiveLocksMap_', 'canSeeCosts_'] }), ctx);
  vm.runInContext(`
    function requireAuth_(){ return { role:'ADMIN', email:'j@x.com' }; }
    function loadConfig(){ return { locations: [], projects: [], categories: [], suppliers: [] }; }
    function getActiveLocksMap_(){ return {}; }
    function canSeeCosts_(){ return true; }
  `, ctx);
  const res = vm.runInContext('runDataQualityScan({})', ctx);
  const todos = (res && res.findings) || res || [];
  return (todos.filter ? todos : []).filter(f => f.kind === 'negative');
}

/* El historial exacto de Jose. Los TRANSFER no entran en esta cuenta a
 * propósito (mueven entre estantes y netean a cero), así que los dos nombres de
 * BONEYARD se quedan con sus 18 y sus 6 dentro. */
const EL_CASO = [
  fila({ type: 'ENTRY', cat: 'BONEYARD', name: 'SCREENS - RIVER MEADOWS 3060 S', qty: 5,  dest: 'C2B' }),
  fila({ type: 'ENTRY', cat: 'BONEYARD', name: 'SCREENS - RIVER MEADOWS 3060 S', qty: 13, dest: 'C2B' }),
  fila({ type: 'ENTRY', cat: 'BONEYARD', name: 'SREENS - RIVER MEADOWS 3060 S',  qty: 6,  dest: 'C2B' }),
  fila({ type: 'EXIT',  cat: 'SCREEN',   name: 'RIVER MEADOWS 3060 S', qty: 24,
         src: 'C2B', dest: 'RIVER MEADOWS', ts: new Date(2026, 7, 26), movId: 'MV-SALIDA' })
];

m.seccion('el revisor nombra la causa, con los nombres y las cifras');
{
  const rojos = revisor(EL_CASO);
  m.check('sigue habiendo un solo material en rojo', rojos.length === 1, rojos.map(f => f.name));
  const f = rojos[0] || {};
  m.check('...y es el de la salida', f.name === 'RIVER MEADOWS 3060 S', f.name);
  m.check('en −24, como decía el informe de Jose', f.value === -24, f.value);

  m.check('ahora dice QUIÉN tiene las unidades que faltan',
    (f.parecidos || []).length === 2, (f.parecidos || []).map(p => p.name));
  m.check('...los dos nombres de BONEYARD, con sus cifras',
    (f.parecidos || []).map(p => p.name + '=' + p.qty).sort().join(' | ') ===
      'SCREENS - RIVER MEADOWS 3060 S=18 | SREENS - RIVER MEADOWS 3060 S=6',
    (f.parecidos || []).map(p => p.name + '=' + p.qty));

  /* LO QUE CONVIERTE UNA PISTA EN UNA RESPUESTA: que las cifras cuadren
   * exactas. Faltan 24 y entre los dos sobran exactamente 24. Decirlo en voz
   * alta no afirma nada que no esté en las sumas. */
  m.check('y que la suma cuadra exacta: faltan 24, sobran 24',
    f.cuadra === true && f.sobran === 24, { cuadra: f.cuadra, sobran: f.sobran });
}

m.seccion('el revisor cruza categorías, que es media causa');
{
  /* El que está en rojo es SCREEN y los que tienen las unidades son BONEYARD.
   * Un cruce que respetara la categoría —que es lo que hacían los ayudantes de
   * la pantalla, y por eso se callaron— se perdería justo esto. */
  const f = revisor(EL_CASO)[0] || {};
  m.check('los parecidos son de otra categoría y salen igual',
    (f.parecidos || []).every(p => p.category === 'BONEYARD'),
    (f.parecidos || []).map(p => p.category));
}

m.seccion('el revisor no inventa parecidos donde no los hay');
{
  const solo = revisor([
    fila({ type: 'EXIT', cat: 'SCREEN', name: 'ALGO QUE NADIE MAS TIENE', qty: 3, src: 'B6A' })
  ]);
  m.check('un rojo sin nada parecido no trae lista',
    solo.length === 1 && (solo[0].parecidos || []).length === 0, solo[0] && solo[0].parecidos);
  m.check('...y no dice que cuadre nada',
    solo.length === 1 && solo[0].cuadra === false, solo[0] && solo[0].cuadra);

  /* EL GUARDARRAÍL. Un material llamado `SCREEN` estaría contenido en medio
   * almacén, y una lista con medio almacén dentro no es una pista. */
  const cortos = revisor([
    fila({ type: 'ENTRY', cat: 'BONEYARD', name: 'AB', qty: 10, dest: 'C2B' }),
    fila({ type: 'EXIT',  cat: 'SCREEN',   name: 'AB', qty: 3,  src: 'B6A' })
  ]);
  m.check('un nombre demasiado corto no arrastra a nadie',
    cortos.length === 1 && (cortos[0].parecidos || []).length === 0,
    cortos[0] && cortos[0].parecidos);
}

m.seccion('la tarjeta cuenta la causa primero, y lo otro después');
{
  const tarjeta = A.fnSrc(HT, '_dqCard') || HT;
  const trozo = (/f\.kind === 'negative'[\s\S]{0,4200}?\} else if/.exec(tarjeta) || [''])[0];

  m.check('la tarjeta nombra la causa cuando la hay',
    /same thing under more than one name/.test(trozo), trozo.length);
  m.check('y lo dice ANTES de mandar a mirar la papelera',
    trozo.indexOf('more than one name') < trozo.indexOf('Deleted movements'),
    { causa: trozo.indexOf('more than one name'), papelera: trozo.indexOf('Deleted movements') });
  m.check('dice las cifras exactas cuando cuadran',
    /exactly the/.test(trozo) && /f\.cuadra/.test(trozo));
  m.check('enseña la categoría de cada parecido',
    /p\.category/.test(trozo));

  /* Y EXPLICA POR QUÉ LA CATEGORÍA IMPORTA, porque es lo que no es obvio: un
   * material es categoría + nombre, así que lo mismo bajo dos categorías son
   * dos materiales para la app. Sin esa frase, la lista parece arbitraria. */
  m.check('y explica por qué la categoría importa',
    /its category <em>and<\/em> its name/.test(trozo));

  /* La papelera no se quita: sigue siendo la respuesta cuando NO hay parecidos.
   * Lo que cambia es que deja de ser lo primero que se lee cuando hay algo
   * mejor que decir. */
  m.check('y sin parecidos, sigue estando el consejo de siempre',
    /Deleted movements/.test(trozo));
}

m.fin();
