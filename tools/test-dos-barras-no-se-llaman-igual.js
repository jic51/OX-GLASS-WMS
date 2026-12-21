// DOS BARRAS CON EL MISMO RÓTULO Y NÚMEROS DISTINTOS.
//
// Jose, 19/12, al pedir que revisara las gráficas. El rótulo de la barra del
// «Top 8 items in warehouse» se cortaba a 20 caracteres por el final:
//
//     GOLDEN ACRE APARTMENTS A  →  GOLDEN ACRE APARTMEN…
//     GOLDEN ACRE APARTMENTS H  →  GOLDEN ACRE APARTMEN…
//
// Los dos existen en los datos de OX. Dos barras con el mismo nombre y números
// distintos no son un rótulo feo: son una gráfica que no se puede leer, y el
// Top 8 es justamente la pantalla donde se mira cuál es cuál.
//
// ── LO QUE FALLABA NO ERA EL LARGO, ERA POR DÓNDE SE CORTA ──────────────────
//
// En este almacén lo que DISTINGUE un material está al final: la letra del
// edificio, `PHASE 2`, `2W`, `LOT1001`. Cortar por el final se come exactamente
// eso y deja la parte que todos comparten.
//
// ── LA REGLA QUE SE MIDE AQUÍ ───────────────────────────────────────────────
//
//   De ocho barras no pueden salir dos rótulos iguales.
//
// No «el rótulo mide menos de N», que es lo que la línea vieja cumplía
// perfectamente mientras producía dos nombres idénticos. La prueba pide la
// propiedad, no la forma: así sigue valiendo el día que alguien cambie el
// número 22, el carácter de corte o la manera de acortar.
//
// Uso:  node tools/test-dos-barras-no-se-llaman-igual.js

const vm = require('vm');
const A  = require('./andamio.js');
const H  = A.fuente('html');
const m  = A.marcador('dos barras no se llaman igual');

const ctx = vm.createContext({ String, Number, Array, Object, Math, JSON, console });
vm.runInContext(A.levantar(H, ['_rotulosDeBarra']), ctx);
const rotulos = (lista) => ctx._rotulosDeBarra(lista);

/** Un material del almacén, lo justo para la gráfica. */
function mat(name, qty, cat, unit){
  return { name: name, warehouseQty: qty, category: cat || 'MIRRORS', unit: unit || 'UNIT' };
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('el caso de Jose, tal cual');
{
  const r = rotulos([
    mat('GOLDEN ACRE APARTMENTS A', 120),
    mat('GOLDEN ACRE APARTMENTS H', 80)
  ]);
  m.check('los dos rótulos son distintos — esto es el fallo, reproducido',
    r[0] !== r[1], r);
  m.check('...y la letra que los distingue SIGUE en el rótulo',
    /A$/.test(r[0]) && /H$/.test(r[1]), r);
  m.check('...y el principio también, para saber de qué obra se habla',
    r[0].indexOf('GOLDEN') === 0 && r[1].indexOf('GOLDEN') === 0, r);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('el mismo nombre en dos categorías son dos existencias distintas');
{
  /* El MatID es categoría + nombre, así que `MIRRORS / PANEL` y
   * `SHOWERS / PANEL` son dos materiales de verdad, con dos cantidades. En la
   * gráfica eran dos barras gemelas. */
  const r = rotulos([ mat('PANEL', 90, 'MIRRORS'), mat('PANEL', 40, 'SHOWERS') ]);
  m.check('se distinguen', r[0] !== r[1], r);
  m.check('...nombrando la categoría, que es lo que los distingue',
    r[0].indexOf('MIRRORS') !== -1 && r[1].indexOf('SHOWERS') !== -1, r);
}

m.seccion('...y cuando NO hace falta, la categoría no se gasta sitio');
{
  const r = rotulos([ mat('PANEL', 90, 'MIRRORS'), mat('DOOR', 40, 'SHOWERS') ]);
  m.check('con nombres que ya se distinguen, el rótulo es el nombre y nada más',
    r[0] === 'PANEL' && r[1] === 'DOOR', r);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('ocho barras, y ninguna pareja repetida');
{
  /* Nombres largos que comparten los primeros veinte caracteres Y los últimos,
   * que es el caso que rompe cualquier corte por un solo lado. Lo que pide la
   * prueba es la propiedad: ocho rótulos, ocho distintos. */
  const lista = [
    mat('GOLDEN ACRE APARTMENTS BUILDING A WEST', 10),
    mat('GOLDEN ACRE APARTMENTS BUILDING B WEST', 9),
    mat('GOLDEN ACRE APARTMENTS BUILDING C WEST', 8),
    mat('SUNRIDGE TOWNHOMES PHASE 1', 7),
    mat('SUNRIDGE TOWNHOMES PHASE 2', 6),
    mat('LGI LOT1001 2W', 5),
    mat('LGI LOT1001 3W', 4),
    mat('SHORT', 3)
  ];
  const r = rotulos(lista);
  m.check('salen ocho rótulos', r.length === 8, r);
  m.check('y los ocho son DISTINTOS — la regla entera de esta prueba',
    new Set(r).size === 8, r);
  m.check('ninguno queda vacío ni se queda en los puntos suspensivos',
    r.every(t => t && t.replace(/[…\s]/g, '').length > 3), r);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('si no hay forma de acortarlos sin repetirlos, se quedan enteros');
{
  /* Dos nombres que sólo se diferencian EN MEDIO. Cortar por el medio los
   * volvería a igualar, y un rótulo corto que miente es peor que uno largo. */
  const r = rotulos([
    mat('GOLDEN ACRE APARTMENTS NORTH BUILDING WEST', 10),
    mat('GOLDEN ACRE APARTMENTS SOUTH BUILDING WEST', 9)
  ]);
  m.check('se distinguen igualmente', r[0] !== r[1], r);
  m.check('...quedándose con el nombre entero, que es lo legible',
    r[0].indexOf('NORTH') !== -1 && r[1].indexOf('SOUTH') !== -1, r);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('la unidad de medida sale cuando no todas miden lo mismo');
{
  /* MU-30 punto 5 sigue abierto: el ranking ordena por una cantidad que suma
   * unidades distintas, así que 40 PALLET salen por encima de 300 UNIT. El
   * arreglo de la suma es otra conversación; mientras tanto, que al menos el
   * rótulo diga en qué está medida cada barra. */
  const mezcla = rotulos([ mat('PANEL', 40, 'MIRRORS', 'PALLET'),
                           mat('DOOR',  30, 'SHOWERS', 'UNIT') ]);
  m.check('con unidades mezcladas, cada rótulo dice la suya',
    mezcla[0].indexOf('PALLET') !== -1 && mezcla[1].indexOf('UNIT') !== -1, mezcla);

  const iguales = rotulos([ mat('PANEL', 40, 'MIRRORS', 'UNIT'),
                            mat('DOOR',  30, 'SHOWERS', 'UNIT') ]);
  m.check('...y cuando todas miden lo mismo no se repite ocho veces la palabra',
    iguales[0] === 'PANEL' && iguales[1] === 'DOOR', iguales);
}

// ════════════════════════════════════════════════════════════════════════════
m.seccion('la gráfica usa estos rótulos, no los suyos');
{
  /* Lo de arriba mide la función. Esto mide que `drawInventoryCharts` la
   * LLAME: una función perfecta a la que nadie llama deja la gráfica como
   * estaba, y esta prueba pasaría en verde. */
  const src = A.fnSrc(H, 'drawInventoryCharts');
  m.check('drawInventoryCharts arma las barras con _rotulosDeBarra',
    src && src.indexOf('_rotulosDeBarra(') !== -1, src && src.slice(0, 80));
  m.check('...y ya no corta el nombre por su cuenta',
    src && src.indexOf('substring(0,20)') === -1, src && src.slice(0, 80));
}

m.fin();
