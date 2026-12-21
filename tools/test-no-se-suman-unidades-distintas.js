// 1.240 UNIDADES MÁS 32 CAJAS NO SON 1.272 DE NADA.
//
// Jose, 19/12, al pedir que revisara las gráficas y los SKU. Tres tarjetas del
// tablero —«In Warehouse», «Dispatched» y «Total Wasted»— sumaban las nueve
// unidades de medida de la app (UNIT, BOX, CASE, PALLET, BAG, SET, ROLL, SHEET,
// LF) y enseñaban el resultado como si fuera una cantidad. No lo es.
//
// Jose eligió el arreglo el 20/12: **un total por unidad de medida**.
//
// ── LO QUE DE VERDAD HAY QUE VIGILAR AQUÍ ───────────────────────────────────
//
// No es que sepa partir el número: es que **con una sola unidad de medida no
// cambie nada**. Todo lo que se ve en los vídeos de OX está en `UNIT`, así que
// el día que Jose pegue esta versión las tres tarjetas tienen que salir con el
// mismo número y el mismo texto que ayer. Un arreglo de algo que no le pasa a
// nadie hoy no puede permitirse mover un número que sí mira todos los días.
//
// Por eso la primera sección compara contra la cuenta vieja, escrita aquí tal
// como estaba en el archivo, en vez de contra una cifra a mano: así la prueba
// sigue valiendo aunque mañana cambien los datos de ejemplo.
//
// ── Y LA SEGUNDA REGLA ──────────────────────────────────────────────────────
//
//   Con varias unidades, ninguna cantidad se pierde y ninguna se suma con otra.
//
// Uso:  node tools/test-no-se-suman-unidades-distintas.js

const vm = require('vm');
const A  = require('./andamio.js');
const H  = A.fuente('html');
const m  = A.marcador('no se suman unidades distintas');

const ctx = vm.createContext({ String, Number, Array, Object, Math, JSON, console });
vm.runInContext(A.levantar(H, ['_porUnidadDeMedida', '_cifraPorUnidad']), ctx);
const porUnidad = (items, campo) => ctx._porUnidadDeMedida(items, campo);
const cifra     = (lista, a, b) => ctx._cifraPorUnidad(lista, a, b);

/** La cuenta VIEJA, copiada de cómo estaba en el archivo antes del arreglo.
 *  Es la referencia: con una sola unidad de medida el total tiene que coincidir
 *  con esto exactamente. */
function comoAntes(items, campo){
  return items.reduce(function(a, s){ return a + Math.max(0, s[campo] || 0); }, 0);
}

function mat(qty, unit, campo){
  const s = { name: 'X', category: 'MIRRORS', unit: unit,
              warehouseQty: 0, siteQty: 0, wastedQty: 0 };
  s[campo || 'warehouseQty'] = qty;
  return s;
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('con una sola unidad de medida NO CAMBIA NADA — la regla que protege a OX');
{
  const items = [ mat(1240, 'UNIT'), mat(43, 'UNIT'), mat(7, 'UNIT') ];
  const lista = porUnidad(items, 'warehouseQty');
  const total = lista.reduce(function(a, u){ return a + u.qty; }, 0);

  m.check('el total es EL MISMO que daba la cuenta vieja',
    total === comoAntes(items, 'warehouseQty'), { ahora: total, antes: comoAntes(items, 'warehouseQty') });

  const c = cifra(lista, 'units across all racks', 'across all racks');
  m.check('el número grande sale sin unidad pegada, como siempre',
    c.val === '1,290', c.val);
  m.check('...la línea de debajo es la de siempre, con su palabra «units»',
    c.sub === 'units across all racks', c.sub);
  m.check('...y a la ayuda no se le añade nada',
    c.ayuda === '', c.ayuda);
}

m.seccion('...incluso si esa única unidad no es UNIT');
{
  /* Un almacén entero en pies lineales. Antes decía «410 / units across all
   * racks», que era mentira por partida doble: ni son «units» ni se sabía de
   * qué. Ahora la unidad va en el número y la palabra sobrante desaparece. */
  const lista = porUnidad([ mat(410, 'LF') ], 'warehouseQty');
  const c = cifra(lista, 'units across all racks', 'across all racks');
  m.check('el número dice en qué está medido', c.val === '410 LF', c.val);
  m.check('...y debajo ya no se llama «units» a lo que no lo es',
    c.sub === 'across all racks', c.sub);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('con varias, ni se suman ni se pierde ninguna');
{
  const items = [ mat(1240, 'UNIT'), mat(32, 'BOX'), mat(410, 'LF'), mat(60, 'UNIT') ];
  const lista = porUnidad(items, 'warehouseQty');

  m.check('salen las tres unidades de medida, no una',
    lista.length === 3, lista);
  m.check('...de mayor a menor, que es el orden en que se mira una tarjeta',
    lista[0].unit === 'UNIT' && lista[1].unit === 'LF' && lista[2].unit === 'BOX', lista);
  m.check('cada unidad suma SÓLO lo suyo — los dos UNIT juntos, 1300',
    lista[0].qty === 1300 && lista[1].qty === 410 && lista[2].qty === 32, lista);
  m.check('y nada se queda fuera: lo repartido es todo lo que había',
    lista.reduce(function(a, u){ return a + u.qty; }, 0) === comoAntes(items, 'warehouseQty'),
    lista);

  const c = cifra(lista, 'units across all racks', 'across all racks');
  m.check('el número grande es el de la unidad que más tiene, con su nombre',
    c.val === '1,300 UNIT', c.val);
  m.check('...y las otras dos van debajo, no apretadas en el número grande',
    c.sub === '+ 410 LF · 32 BOX', c.sub);
  m.check('la ayuda dice que son tres y que no se pueden sumar',
    c.ayuda.indexOf('3 different units') !== -1 && c.ayuda.indexOf('cannot be added') !== -1,
    c.ayuda);
  m.check('...y las nombra TODAS, la grande incluida',
    c.ayuda.indexOf('1,300 UNIT') !== -1 && c.ayuda.indexOf('410 LF') !== -1 &&
    c.ayuda.indexOf('32 BOX') !== -1, c.ayuda);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('las esquinas, que es donde una tarjeta se queda en blanco');
{
  m.check('sin nada en el almacén, el número es 0 y el texto el de siempre',
    cifra(porUnidad([], 'warehouseQty'), 'units across all racks', 'x').val === '0' &&
    cifra(porUnidad([], 'warehouseQty'), 'units across all racks', 'x').sub === 'units across all racks');

  m.check('un material sin unidad escrita cuenta como UNIT, no como una unidad vacía',
    JSON.stringify(porUnidad([ { warehouseQty: 5 } ], 'warehouseQty')) ===
    JSON.stringify([{ unit: 'UNIT', qty: 5 }]),
    porUnidad([ { warehouseQty: 5 } ], 'warehouseQty'));

  m.check('«unit» y «UNIT » son la misma unidad, no dos',
    porUnidad([ mat(3, 'unit'), mat(4, 'UNIT ') ], 'warehouseQty').length === 1,
    porUnidad([ mat(3, 'unit'), mat(4, 'UNIT ') ], 'warehouseQty'));

  /* UN NEGATIVO NO LE RESTA A OTRO MATERIAL. La cuenta vieja clampaba cada
   * material a cero por separado (`Math.max(0, …)`) y ésta tiene que hacer lo
   * mismo: un dato roto en un material no puede bajarle el total al almacén. */
  const rotos = [ mat(-5, 'UNIT'), mat(10, 'UNIT') ];
  m.check('un negativo se clampa a cero, igual que antes',
    porUnidad(rotos, 'warehouseQty')[0].qty === comoAntes(rotos, 'warehouseQty') &&
    porUnidad(rotos, 'warehouseQty')[0].qty === 10,
    porUnidad(rotos, 'warehouseQty'));

  m.check('un material a cero no inventa una unidad de medida en la lista',
    porUnidad([ mat(0, 'BOX'), mat(5, 'UNIT') ], 'warehouseQty').length === 1,
    porUnidad([ mat(0, 'BOX'), mat(5, 'UNIT') ], 'warehouseQty'));
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('las tres tarjetas usan esto, cada una con su campo');
{
  /* Las funciones de arriba pueden estar perfectas y la tarjeta seguir sumando:
   * lo que se mide aquí es que `renderStats` las LLAME, y con el campo que le
   * toca a cada tarjeta. */
  const src = A.fnSrc(H, 'renderStats');
  m.check('In Warehouse se arma por unidad', src.indexOf("_porUnidadDeMedida(items, 'warehouseQty')") !== -1);
  m.check('Dispatched también',               src.indexOf("_porUnidadDeMedida(items, 'siteQty')")      !== -1);
  m.check('Total Wasted también',             src.indexOf("_porUnidadDeMedida(items, 'wastedQty')")    !== -1);
  m.check('...y ninguna de las tres vuelve a sumar `warehouseQty` a mano',
    src.indexOf('a + Math.max(0, s.warehouseQty)') === -1, 'quedó la suma vieja');
  m.check('las tres cifras salen de _cifraPorUnidad',
    (src.match(/_cifraPorUnidad\(/g) || []).length === 3,
    (src.match(/_cifraPorUnidad\(/g) || []).length);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('y la tarjeta, pintada de verdad');
{
  /* Lo de arriba mide las piezas. Esto pinta `renderStats` entero y lee lo que
   * sale, que es lo único que ve Jose. */
  function pantalla(stock){
    const nodos = {};
    function nodo(id){
      return (nodos[id] = nodos[id] || {
        id: id, innerHTML: '', style: {},
        classList: { add: () => {}, remove: () => {}, contains: () => false },
        querySelectorAll: () => [], querySelector: () => null,
        addEventListener: () => {}, appendChild: () => {}, dataset: {},
        getBoundingClientRect: () => ({ width: 0, height: 0 })
      });
    }
    const c = vm.createContext({
      String, Number, Array, Object, Date, Math, JSON, console, Set, isFinite,
      document: { getElementById: nodo, querySelectorAll: () => [], querySelector: () => null,
                  createElement: () => nodo('x'), body: nodo('body') },
      window: {}, localStorage: { getItem: () => null, setItem: () => {} }
    });
    vm.runInContext(A.levantar(H, ['renderStats'], {
      dobles: ['_buildStockDetailPanel', '_statLabel', '_canSeeCosts', '_reservasResumen',
               '_alertasDeStock', '_he']
    }), c);
    vm.runInContext(`
      function _statLabel(t, h){ return '[['+t+']]'+(h||'')+'[[/]]'; }
      function _canSeeCosts(){ return true; }
      function _reservasResumen(){ return { n:0, unidades:0, estantes:0, lista:[], vacias:0 }; }
      function _alertasDeStock(){ return { zero:[], below:[], mirados:0, total:0 }; }
      function _buildStockDetailPanel(){}
      function _he(s){ return String(s); }
      var stockData = ${JSON.stringify(stock)};
      var movements = [];
      var config = { avgCost: {}, minStock: {} };
      var monitoredMaterials = null;
      var totalesTablero = null;
    `, c);
    vm.runInContext('renderStats()', c);
    return nodos['statsRow'].innerHTML;
  }

  const unaSola = pantalla({
    a: { cat:'A', name:'A', unit:'UNIT', warehouseQty: 100, siteQty: 20, wastedQty: 5, availableQty: 100 },
    b: { cat:'A', name:'B', unit:'UNIT', warehouseQty:  40, siteQty:  0, wastedQty: 0, availableQty:  40 }
  });
  m.check('con todo en UNIT, In Warehouse sale como ayer: 140 y «units across all racks»',
    unaSola.indexOf('>140</div><div class="sub">units across all racks<') !== -1,
    unaSola.slice(unaSola.indexOf('In Warehouse'), unaSola.indexOf('In Warehouse') + 220));
  m.check('...y Dispatched igual',
    unaSola.indexOf('>20</div><div class="sub">units sent to site<') !== -1, 'Dispatched');
  m.check('...y Total Wasted igual',
    unaSola.indexOf('>5</div><div class="sub">units recorded as waste<') !== -1, 'Total Wasted');

  const mezcla = pantalla({
    a: { cat:'A', name:'A', unit:'UNIT', warehouseQty: 100, siteQty: 0, wastedQty: 0, availableQty: 100 },
    b: { cat:'A', name:'B', unit:'BOX',  warehouseQty:  32, siteQty: 0, wastedQty: 0, availableQty:  32 }
  });
  m.check('con unidades mezcladas, el número grande lleva su unidad',
    mezcla.indexOf('>100 UNIT</div>') !== -1, 'val');
  m.check('...y la otra va en la línea de debajo',
    mezcla.indexOf('<div class="sub">+ 32 BOX</div>') !== -1, 'sub');
  m.check('...y ya NO aparece el 132 por ningún lado',
    mezcla.indexOf('>132<') === -1, 'se coló la suma');
}

m.fin();
