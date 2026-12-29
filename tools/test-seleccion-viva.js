#!/usr/bin/env node
/* ─────────────────────────────────────────────────────────────────────────────
   LO MARCADO ES LO QUE SE VE.

   Jose, 2026-09-16: "a parte sucedió algo irregular al seleccionar los
   elementos que quería borrar, en algún momento, al estar seleccionando más
   movimientos se borraron todos los checks, eso es raro".

   No era raro. Era reproducible, y tenía dos mitades.

   LA QUE SE VE. _TAB_RENDERS.movements hacía `_movPage = 1` antes de pintar, y
   a ese mapa lo llama renderAll — o sea, CADA RECARGA SILENCIOSA. Trabajando
   con dos cuentas eso es cada veinte segundos. La tabla se plegaba a la primera
   página, las filas marcadas de la página 2 en adelante dejaban de pintarse, y
   las casillas desaparecían delante de él.

   LA QUE NO SE VE, Y ES LA PELIGROSA. La selección NO se perdía.
   _selectedMovements recorre la lista ENTERA, no lo pintado, así que el botón
   Delete seguía armado sobre filas que ya no estaban en pantalla. Marcar ocho,
   ver cero casillas, y que borrar se lleve ocho es peor que perder la
   selección: la selección perdida se nota, ésta no.

   Las dos se arreglan con reglas distintas y por eso las dos se prueban:
     1. una recarga de datos no cambia de página — volver a la 1 significa algo
        cuando cambias de pantalla o de filtro, no cuando llegan datos;
     2. y pase lo que pase, lo que no está pintado no está seleccionado.

   Aquí se EJECUTA renderMovements de verdad contra una tabla de mentira, y se
   mira qué queda en _movSelection. Comprobar que la línea `_movPage = 1` ya no
   está sería comprobar el arreglo, no el fallo.
   ───────────────────────────────────────────────────────────────────────── */

const vm = require('vm');
const A  = require('./andamio.js');

const HTML = A.fuente('html');
const m    = A.marcador('selección viva');

/* Una tabla de mentira que se porta como la de verdad en lo único que importa
   aquí: cuando se le escribe innerHTML, las casillas que quedan pintadas son
   las de las filas que ese HTML contiene. */
function tabla(){
  /* `escrituras` y `scrollTop` llegan con la v17.14. La tabla dejó de
     reescribirse cuando no cambia nada, y eso no se puede medir mirando lo
     pintado —queda igual— sino contando si se TOCÓ el DOM. Y `scrollTop`
     porque el sitio donde estabas mirando es justo lo que se perdía en cada
     recarga silenciosa. */
  const nodo = { html: '', casillas: [], escrituras: 0, scrollTop: 0 };
  nodo.querySelectorAll = (sel) => {
    if (sel !== '.mov-select-cb' && sel !== '[data-row]') return [];
    if (sel === '[data-row]') return [];
    return nodo.casillas;
  };
  Object.defineProperty(nodo, 'innerHTML', {
    get(){ return nodo.html; },
    set(v){
      nodo.html = v;
      nodo.escrituras++;
      // Cada data-movid del HTML es una casilla pintada.
      const ids = (v.match(/data-movid="([^"]*)"/g) || [])
        .map(x => x.replace(/.*data-movid="([^"]*)".*/, '$1'))
        .filter(Boolean);
      nodo.casillas = ids.map(id => ({
        checked: false, disabled: false,
        getAttribute: (k) => (k === 'data-movid' ? id : null)
      }));
    }
  });
  return nodo;
}

function mundo(nMovs){
  const movs = [];
  for (let i = 1; i <= nMovs; i++){
    movs.push({
      movId: 'M' + i, rowIdx: i, archived: false,
      moveType: 'ENTRY', qty: 1, unit: 'UNIT', name: 'MAT ' + i,
      category: 'WINDOW', date: '2026-09-16', po: '', project: '',
      sourceLoc: '', destLoc: 'A1', user: 'jose@ox.com', receivedBy: '',
      comments: '', supplier: '', gc: ''
    });
  }

  const tc = tabla();
  const barra = {};
  const ctx = {
    Math, Date, String, Number, JSON, Array, Object, RegExp, console,
    movements: movs,
    oldMovements: [],
    /* MU-61 · desde que `_selectedMovements` cuenta también el histórico, esta
       marca forma parte de los globales que la tabla necesita. */
    _oldHistoryLoaded: false,
    userRole: 'ADMIN',
    rolePerms: { canEditMovements: true },
    _movPage: 1,
    _MOV_PAGE_SZ: 10,
    _movRenderedRows: [],
    _movSelection: {},
    /* Desde el 2/11: lo que distingue «llegaron filas nuevas» de «se plegó la
       tabla». Empieza en 0 —la tabla no se ha pintado nunca— igual que en la
       app, y esta prueba comprueba justo el plegado, donde no crece. */
    _movPageAnterior: 0,
    _colEdit: { mov: false },
    // Cuántas columnas hay visibles no dice nada aquí: sólo entra en el
    // colspan del pie. Un doble, y así el trozo extraído corre tal cual.
    _visibleColCount: () => 10,
    barra
  };
  ctx.document = {
    getElementById: (id) => {
      if (id === 'tableContainer') return tc;
      if (id === 'movSelAll')  return { checked:false, indeterminate:false, disabled:false };
      if (id === 'movActBar')  return { style: {} };
      if (id === 'btnMovDel')  return barra.del  || (barra.del  = { disabled:true, title:'' });
      if (id === 'btnMovEdit') return barra.edit || (barra.edit = { disabled:true, title:'' });
      if (id === 'movSelCount')return barra.cnt  || (barra.cnt  = { textContent:'' });
      return null;
    },
    querySelectorAll: () => tc.casillas
  };

  /* Sólo la parte de renderMovements que este archivo mide: la paginación y lo
     que pasa con la selección después de pintar. El cuerpo entero arrastra el
     formateo de veinte columnas, que aquí no dice nada. Se SACA del archivo,
     no se copia — si mañana cambia, esto cambia con él. */
  const cuerpo = A.fnSrc(HTML, 'renderMovements');
  if (!cuerpo) throw new Error('no está renderMovements');
  const iPag = cuerpo.indexOf('// ── Pagination');
  /* El final del trozo se movió en la v17.14: enganchar los manejadores pasó a
     estar DENTRO de `if (_tablaReescrita)` —si no se reescribe la tabla no se
     puede volver a enganchar, o se duplicarían— así que la marca de antes caía
     dentro de un bloque y el trozo salía con las llaves descuadradas. Se corta
     en el comentario que abre ese bloque, que es el borde de verdad. */
  const iFin = cuerpo.indexOf('/* ── Y ESTO SÓLO SI SE ESCRIBIERON NODOS NUEVOS');
  if (iPag === -1 || iFin === -1) throw new Error('renderMovements cambió de forma');

  /* Se le da `filtered` hecho y se le quitan tres cosas que aquí no dicen
     nada: el formateo de las veinte columnas, el pie y el botón de "Load
     more". Se cortan POR MARCAS, no con expresiones: una expresión sobre
     código ajeno acierta hoy y falla el día que alguien mueve una llave, y
     falla en silencio — deja medio bloque dentro y la caja revienta por algo
     que no tiene que ver con lo que se está midiendo. Cortar entre dos marcas
     conocidas se cae en el sitio, diciendo cuál falta. */
  function cortar(txt, desde, hasta, porQue){
    const a = txt.indexOf(desde);
    if (a === -1) throw new Error('renderMovements cambió: no está "' + desde + '"');
    const b = txt.indexOf(hasta, a + desde.length);
    if (b === -1) throw new Error('renderMovements cambió: no está "' + hasta + '"');
    return txt.slice(0, a) + porQue + txt.slice(b + hasta.length);
  }

  let trozo = cuerpo.slice(iPag, iFin);
  /* La fila de mentira lleva DOS cosas de la de verdad, y las dos por el mismo
     motivo: son las que esta prueba mide. El `data-movid`, porque es como se
     reconoce una casilla; y el `checked`, **escrito igual que en el archivo**
     (`_movSelection[m.movId] ? ' checked' : ''`), porque desde la v17.14 la
     tabla sólo se reescribe cuando el HTML cambia — y marcar una fila es un
     cambio que SÓLO se ve ahí. Sin esto, la caja diría que marcar no repinta,
     que es verdad de la caja y mentira del producto. */
  trozo = cortar(trozo, 'var rows = paged.map(function(m){', "\n  }).join('');",
    "var rows = paged.map(function(m){ return '<tr><td>" +
    "<input class=\"mov-select-cb\" data-movid=\"' + m.movId + '\"'" +
    " + (m.movId && _movSelection[m.movId] ? ' checked' : '') + '></td></tr>'; }).join('');");
  trozo = cortar(trozo, 'var foot = total',       '\n  var loadMoreBtn', "var foot = '';\n  var loadMoreBtn");
  trozo = cortar(trozo, 'var loadMoreBtn',        '\n\n  var tc',        "var loadMoreBtn = '';\n\n  var tc");
  /* Lo de la cabecera se quita porque aquí no se mide la cabecera — pero se
   * quita EXIGIENDO que esté. Un `.replace` que no encuentra su marca no avisa:
   * devuelve el texto igual, y la caja revienta más tarde por otra cosa o, peor,
   * pasa en verde midiendo algo distinto de lo que dice medir. */
  function quitar(txt, marca, por){
    if (txt.indexOf(marca) === -1) throw new Error('renderMovements cambió: no está "' + marca + '"');
    return txt.split(marca).join(por === undefined ? '' : por);
  }
  trozo = quitar(trozo, "if (_colEdit.mov) _wireColEdit('mov');");
  trozo = quitar(trozo, "_colHeadRowHtml('mov')", "''");
  // El mínimo de la tabla es reparto de anchos, y eso sólo existe con un
  // navegador delante. Lo mide tools/test-columnas.js, que abre uno.
  trozo = quitar(trozo, "_fijarMinTabla('mov', headHtml);");
  // Las tarjetas del teléfono, por lo mismo: `_sincronizarTarjetasMov` lee la
  // tabla YA PINTADA y le cuelga una tarjeta a cada fila, y eso necesita un
  // navegador delante. Lo mide tools/test-tarjetas-en-el-telefono.js, que abre
  // uno. Se quita EXIGIENDO que esté, igual que todo lo de arriba: el día que
  // esa llamada cambie de nombre, esta caja lo dice en vez de reventar más
  // tarde por otra cosa. (Llegó en la v15.3 y dejó esta prueba roja: la caja no
  // la tenía definida y `_pintar` moría al llamarla.)
  trozo = quitar(trozo, "_sincronizarTarjetasMov();");
  // Y el botón de filtros de la v15.4, por la misma razón y con la misma regla.
  trozo = quitar(trozo, "_sincronizarBotonFiltros();");

  /* `_pintarSiCambia` entra en la v17.14: es la guarda compartida —tabla,
     cajón del estante y mapa— y se levanta de VERDAD, no se finge. Fingirla
     sería fingir justo lo que estas dos secciones miden. */
  const caja = A.montar(ctx, HTML, ['_syncMovSelectAll', '_updateMovActionBar',
                                    '_selectedMovements', '_movCanAct',
                                    'toggleMovSelect', 'toggleMovSelectAll',
                                    '_pintarSiCambia'], {});
  // isAdmin se calcula unas líneas por encima del trozo extraído, así que se
  // recalcula igual que lo hace el archivo — no se pasa a mano: si mañana la
  // regla de quién puede actuar cambia, esta caja cambia con ella.
  vm.runInContext('function _pintar(filtered){\n  var isAdmin = _movCanAct();\n' +
                  trozo + '\n}', caja);

  return {
    ctx: caja, tc, movs,
    pintar(){ caja._pintar(caja.movements); },
    /** Marca por id, como haría un clic. */
    marcar(ids){
      ids.forEach(id => {
        const cb = tc.casillas.filter(c => c.getAttribute('data-movid') === id)[0];
        if (!cb) return;
        cb.checked = true;
        caja.toggleMovSelect(cb);
      });
    },
    marcados(){ return Object.keys(caja._movSelection).sort(); },
    pintadas(){ return tc.casillas.map(c => c.getAttribute('data-movid')); },
    /** Llega un movimiento NUEVO, como después de guardar: la lista se recibe
     *  entera otra vez, con las filas nuevas delante (la app pinta de la más
     *  nueva a la más vieja). No se muta la de antes: `loadDataFromGoogle`
     *  REEMPLAZA `movements` por objetos recién parseados, y copiarlo mal aquí
     *  haría pasar en verde un caso que en la app no existe. */
    llegaUnoNuevo(id){
      const nuevo = { movId: id, rowIdx: 0, archived: false,
        moveType: 'ENTRY', qty: 1, unit: 'UNIT', name: 'MAT ' + id,
        category: 'WINDOW', date: '2026-09-16', po: '', project: '',
        sourceLoc: '', destLoc: 'A1', user: 'jose@ox.com', receivedBy: '',
        comments: '', supplier: '', gc: '' };
      caja.movements = [nuevo].concat(caja.movements.map(m => Object.assign({}, m)));
    },
    /** Los que siguen marcados Y además siguen pintados. Marcado sin pintar es
     *  la mitad peligrosa: Delete armado sobre filas que no se ven. */
    marcadosYVisibles(){
      const vistos = {};
      tc.casillas.forEach(c => { vistos[c.getAttribute('data-movid')] = 1; });
      return Object.keys(caja._movSelection).filter(id => vistos[id]).sort();
    }
  };
}

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('el fallo del video, ejecutado');

{
  /* Veinticinco movimientos, página de diez. Jose carga hasta la tercera
     página, marca cinco repartidos y en ese momento llega la recarga
     silenciosa que el latido pidió. */
  const w = mundo(25);
  w.pintar();
  m.check('la primera página pinta diez', w.pintadas().length === 10);

  w.ctx._movPage = 3;
  w.pintar();
  m.check('tras "Load more" dos veces se ven los veinticinco', w.pintadas().length === 25);

  w.marcar(['M3', 'M12', 'M15', 'M22', 'M24']);
  m.check('cinco marcados, de tres páginas distintas', w.marcados().length === 5);
  m.check('...y el botón Delete está armado sobre los cinco',
    w.ctx.barra.del.disabled === false && /Delete 5 movements/.test(w.ctx.barra.del.title),
    w.ctx.barra.del.title);

  // LA RECARGA. Antes esto hacía _movPage = 1 y se llevaba las casillas por
  // delante; ahora repinta lo mismo que había.
  w.pintar();
  m.check('una recarga de datos NO te devuelve a la primera página',
    w.ctx._movPage === 3, w.ctx._movPage);
  m.check('...las veinticinco filas siguen pintadas', w.pintadas().length === 25);
  m.check('...y los cinco checks siguen ahí — es lo que Jose vio desaparecer',
    w.marcados().join(',') === 'M12,M15,M22,M24,M3', w.marcados());
  m.check('...y Delete sigue armado sobre los mismos cinco',
    /Delete 5 movements/.test(w.ctx.barra.del.title));
}

{
  /* ── EL CASO QUE FALTABA, Y POR ESO EL ARREGLO DEL 2/11 SALIÓ VERDE ROTO ──
   *
   * Jose, 3/11: *"la casilla se desmarca cada vez que aparecen más de 4-5
   * movimientos"*. El arreglo del 2/11 ensanchaba la ventana «sólo si la lista
   * ha crecido», y **la lista crece una vez y se repinta DOS**:
   *
   *     guardar → _pintarGuardado()    → renderMovements()   ← crece
   *             → loadDataFromGoogle() → renderAll()
   *                                    → renderMovements()   ← ya no «creció»
   *
   * El primer repintado gastaba la condición y el segundo dejaba caer lo
   * marcado. Ninguna prueba lo pilló porque **todas pintaban una sola vez**.
   *
   * Aquí se pinta DOS VECES seguidas con los mismos datos, que es lo que la
   * app hace de verdad cada vez que se guarda algo. */
  const w = mundo(25);
  w.ctx._movPage = 2;        // 20 de 25 a la vista
  w.pintar();
  w.marcar(['M3', 'M18']);
  m.check('dos marcados, uno de ellos cerca del borde de la ventana',
    w.marcados().length === 2);

  /* Llegan cinco filas nuevas POR ARRIBA, como al guardar una tanda. El
     `unshift` no es un detalle: la tabla pinta de lo más nuevo a lo más viejo,
     así que cada fila que entra EMPUJA una por abajo fuera de la ventana. Con
     `push` las nuevas caerían al final, nada saldría, y esta prueba pasaría
     sin medir nada — que es exactamente lo que hacía en su primera versión. */
  for (let i = 1; i <= 5; i++) w.ctx.movements.unshift({ movId: 'N' + i, rowIdx: 100 + i });

  w.pintar();                // 1 · _pintarGuardado
  m.check('tras el primer repintado los dos siguen marcados',
    w.marcados().length === 2, w.marcados());

  w.pintar();                // 2 · la recarga silenciosa, con los MISMOS datos
  m.check('y tras el SEGUNDO repintado también — que es donde se perdían',
    w.marcados().join(',') === 'M18,M3', w.marcados());

  w.pintar(); w.pintar();
  m.check('...y aguantan repintados de más: no es una carrera',
    w.marcados().length === 2, w.marcados());
}

{
  /* LA MITAD PELIGROSA, forzada a mano: se pliega la tabla con cosas marcadas
     fuera. Da igual por qué se pliegue — lo que no está pintado no puede
     quedar armado. */
  const w = mundo(25);
  w.ctx._movPage = 3;
  w.pintar();
  w.marcar(['M3', 'M12', 'M22']);
  m.check('tres marcados', w.marcados().length === 3);

  w.ctx._movPage = 1;      // como fuera: un filtro, entrar a la pestaña
  w.pintar();

  m.check('al plegarse la tabla, los que ya no se ven dejan de estar marcados',
    w.marcados().join(',') === 'M3', w.marcados());
  m.check('...y el botón cuenta UNO, no tres — antes decía tres sobre dos ' +
          'filas que nadie estaba mirando',
    /Delete 1 movement\b/.test(w.ctx.barra.del.title), w.ctx.barra.del.title);
}

{
  // Y el caso de dos cuentas: la otra persona borró una fila que tú tenías
  // marcada. Desaparece de la lista, y tiene que desaparecer de la selección.
  const w = mundo(12);
  w.ctx._movPage = 2;
  w.pintar();
  w.marcar(['M4', 'M9']);
  m.check('dos marcados', w.marcados().length === 2);

  w.ctx.movements = w.ctx.movements.filter(x => x.movId !== 'M9');
  w.pintar();
  m.check('lo que otra persona borró deja de estar marcado, sin que nadie ' +
          'tenga que acordarse de limpiarlo',
    w.marcados().join(',') === 'M4', w.marcados());
  m.check('...y el botón baja a uno', /Delete 1 movement\b/.test(w.ctx.barra.del.title));
}

{
  // Nada marcado: Delete apagado, y lo dice.
  const w = mundo(5);
  w.pintar();
  m.check('sin nada marcado, Delete está apagado', w.ctx.barra.del.disabled === true);
  m.check('...y explica por qué', /Tick a row first/.test(w.ctx.barra.del.title));
}

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('MU-15 · llega un movimiento nuevo con filas marcadas');
{
  /* ── EL CASO DE JOSE, QUE NO ESTABA MEDIDO ────────────────────────────────
   *
   * Jose, 10/12: *"los checkboxes de los movimientos siguen desapareciendo
   * luego de hacer algún movimiento o después de que la app ha hecho un
   * movimiento"*.
   *
   * Lo de septiembre —la tabla plegándose a la página 1— está arreglado y
   * medido arriba. Esto es lo OTRO: la lista no se pliega, **crece por
   * delante**. La ventana pintada es `filtered.slice(0, pageEnd)`, y `pageEnd`
   * es un NÚMERO: cada fila nueva que entra por arriba empuja una por abajo.
   *
   * Si la que cae era una de las marcadas, la poda de después la borra de
   * `_movSelection` —no está pintada— y la casilla desaparece sin que nadie
   * la haya tocado. Eso es exactamente lo que Jose describe.
   *
   * Y la app recibe la lista ENTERA otra vez, con objetos nuevos, así que aquí
   * también: ver `llegaUnoNuevo`. */
  const w = mundo(25);
  w.pintar();
  w.ctx._movPage = 2;
  w.pintar();
  m.check('se ven veinte de veinticinco', w.pintadas().length === 20, w.pintadas().length);

  w.marcar(['M2', 'M19', 'M20']);
  m.check('tres marcados, uno de ellos el último de la ventana',
    w.marcados().join(',') === 'M19,M2,M20', w.marcados());

  /* Llegan DOS movimientos nuevos, que es lo que pasa al guardar una entrada
   * de dos materiales. La ventana sigue siendo de veinte. */
  w.llegaUnoNuevo('N1');
  w.llegaUnoNuevo('N2');
  w.pintar();

  m.check('los tres siguen marcados después de que llegue lo nuevo',
    w.marcados().join(',') === 'M19,M2,M20', w.marcados());
  m.check('...y los tres se siguen VIENDO, que es lo que Jose mira',
    w.marcadosYVisibles().join(',') === 'M19,M2,M20', {
      marcados: w.marcados(), pintadas: w.pintadas().length,
      visibles: w.marcadosYVisibles() });
}

m.seccion('MU-26 · si no cambió nada, la tabla no se toca');
{
  /* ── LA REGLA DE JOSE, EN LA PANTALLA DONDE TRABAJA ──────────────────────
   *
   * Jose, 14/12: *"al actualizarse no debe repintarse todo ni recalcular todo,
   * solo debe aparecer o desaparecer lo que falta o se borró."*
   *
   * `renderAll` corre en CADA recarga silenciosa —cada veinte segundos si otra
   * cuenta guardó algo— y esta tabla se reescribía entera cada vez. Reescribir
   * el `innerHTML` no «redibuja lo mismo»: tira los nodos y hace otros, y con
   * ellos se va el sitio donde estabas mirando y el foco.
   *
   * Esto no se puede medir mirando lo pintado —queda idéntico, que es el
   * punto— sino contando si se tocó el DOM. */
  const w = mundo(12);
  w.pintar();
  const trasLaPrimera = w.tc.escrituras;
  m.check('la primera vez sí se pinta', trasLaPrimera === 1, trasLaPrimera);

  w.pintar(); w.pintar(); w.pintar();
  m.check('tres recargas silenciosas con los mismos datos NO tocan la tabla',
    w.tc.escrituras === trasLaPrimera, w.tc.escrituras);

  /* Y EN CUANTO CAMBIA ALGO DE VERDAD, SE PINTA. Una guarda que se queda
   * pegada es peor que no tenerla: la pantalla dejaría de enterarse. */
  w.llegaUnoNuevo('N1');
  w.pintar();
  m.check('...y llega un movimiento nuevo y sí se pinta',
    w.tc.escrituras === trasLaPrimera + 1, w.tc.escrituras);
  m.check('...y el nuevo se ve', w.pintadas().indexOf('N1') !== -1, w.pintadas().slice(0, 3));

  /* MARCAR TAMBIÉN ES UN CAMBIO, y tiene que repintarse: la fila lleva su
   * `checked` dentro del HTML, así que si la guarda no lo notara, marcar
   * dejaría de verse. Es la prueba de que comparar el HTML entero —y no una
   * lista de campos que hay que acordarse de mantener— era lo correcto. */
  const antesDeMarcar = w.tc.escrituras;
  w.marcar(['M5']);
  w.pintar();
  m.check('marcar una fila cuenta como cambio y se repinta',
    w.tc.escrituras === antesDeMarcar + 1, w.tc.escrituras);
}

m.seccion('MU-26 · y cuando sí se pinta, la vista no se va arriba');
{
  /* Jose, 4/10, con «Load more»: *"la vista siempre se va al final… debe
   * quedarse viendo los movimientos que ya se veían"*. Se arregló entonces con
   * `_repintarSinSaltar`, pero sólo lo usaban los dos botones de cargar más: la
   * recarga silenciosa repintaba y te mandaba arriba igual. La guarda vive
   * ahora dentro del único sitio que escribe esta tabla. */
  const w = mundo(30);
  w.pintar();
  w.tc.scrollTop = 420;          // la persona estaba mirando por la mitad
  w.llegaUnoNuevo('N9');
  w.pintar();
  m.check('tras repintar, la vista sigue donde estaba', w.tc.scrollTop === 420,
    w.tc.scrollTop);
}

m.seccion('dónde SÍ se vuelve a la página 1');

{
  /* La vuelta a la primera página no se borró: se movió a donde significa
     algo. Si se pierde del todo, "Load more" cinco veces te deja con quinientas
     filas pintadas para siempre. */
  const showTab = A.fnSrc(HTML, 'showTab');
  m.check('entrar a una pestaña empieza por arriba',
    /_movPage = 1;/.test(showTab));
  m.check('...y también limpia la selección, que es la regla de Jose sobre ' +
          'cambiar de pantalla', /_clearMovSelection\(\);/.test(showTab));

  const tres = (HTML.match(/_clearMovSelection\(\); _movPage=1; renderMovements\(\);/g) || []).length;
  m.check('los tres filtros siguen haciendo las dos cosas', tres === 3, tres);

  /* Y EL QUE CAUSÓ EL FALLO YA NO LO HACE. Es una comprobación de texto a
     propósito: lo que se guarda es que esa línea no VUELVA, y volvería como una
     línea, no como un comportamiento que esta caja pueda provocar. */
  m.check('repintar por datos nuevos ya NO vuelve a la página 1',
    /movements: function\(\)\{ renderMovements\(\); \}/.test(HTML));
}

// ─────────────────────────────────────────────────────────────────────────────
m.seccion('la tarjeta del hover, siempre del mismo tamaño');

{
  /* Jose, con video: "quiero que el pop-up al hacer hover sobre el nombre y
     correo sea del mismo tamaño no importa el nombre y el correo... se mueve o
     aparece en un lugar diferente y de un largo diferente dependiendo del
     correo".

     Una sola causa para las dos quejas: width:max-content medía lo que midiera
     el correo, y una tarjeta más ancha tiene que apartarse más para no salirse
     de la ventana. */
  /* SIN COMENTARIOS. La primera versión de esta comprobación buscaba
     "width:max-content" en el bloque entero y fallaba — porque el comentario
     que explica el arreglo NOMBRA lo que se quitó. Una prueba que lee prosa
     mide prosa. */
  // Con el limpiador compartido, no con el regex a mano: éste era el octavo
  // sitio con la misma copia, y la copia tomaba el `/*` de accept="image/*" por
  // una apertura de comentario. En este trozo de CSS concreto no hacía daño —no
  // hay ningún tipo MIME dentro—, pero dejar la copia mala aquí es dejarla para
  // el siguiente que copie de aquí. Ver andamio.sinComentarios.
  const css = A.sinComentarios(
    HTML.slice(HTML.indexOf('#acPerson{'), HTML.indexOf('#acPerson{') + 1600));
  m.check('la tarjeta ya no mide lo que mida el correo',
    !/width:max-content/.test(css), css.slice(0, 120));
  m.check('...tiene un ancho fijo', /width:min\(300px,90vw\)/.test(css));

  const linea = HTML.slice(HTML.indexOf('.ap-name,.ap-mail{'), HTML.indexOf('.ap-name,.ap-mail{') + 200);
  m.check('el nombre y el correo van en UNA línea: partirse en dos cambiaría ' +
          'el alto y volvería a no ser del mismo tamaño',
    /white-space:nowrap/.test(linea) && /text-overflow:ellipsis/.test(linea));

  const card = A.fnSrc(HTML, '_personShow');
  m.check('lo que no cabe se puede leer igual: el nombre lleva su title',
    /class="ap-name" title="' \+ _escAttr\(nombre\)/.test(card));
  m.check('...y el correo también', /class="ap-mail" title="' \+ _escAttr\(mail\)/.test(card));
  m.check('...y siguen escapados, que salen de una hoja que edita una persona',
    /_he\(nombre\)/.test(card) && /_he\(mail\)/.test(card));
}

m.fin();
