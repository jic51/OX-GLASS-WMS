// ¿SIRVE EL ROBOT? · la prueba que vigila al que vigila.
//
// Un robot que dice «todo cuadra» puede estar diciendo dos cosas muy distintas:
// que la app está bien, o que él no hizo nada. Las dos se ven **exactamente
// igual** desde fuera, y la primera tanda de este robot fue la segunda: 40
// operaciones, 0 filas guardadas, verde.
//
// Por eso esto no mide «el robot corre». Mide que **cada rama suya mueve algo**,
// que la reducción reduce de verdad, y que el sabotaje todavía encuentra la
// línea que sabotea. Nada de semillas al azar: una prueba que a veces falla es
// peor que ninguna, porque enseña a no mirarla.

const A = require('./andamio.js');
const { guion, ejecutar, reducir, mundo, pistas, tocaLaPista } = require('./robot.js');

const m = A.marcador('robot');

function entrada(cat, name, qty, dest) {
  return { moveType: 'ENTRY', category: cat, name, qty, sourceLoc: '', destLoc: dest,
           project: '', comments: '' };
}

// ── 1 · QUE DE VERDAD GUARDE ────────────────────────────────────────────────
m.seccion('1. El robot mueve algo');

{
  const w = mundo();
  const r = w.guardar([entrada('SCREEN', 'TRANSOM SH', 5, 'A1B')]);
  m.check('una entrada se guarda', r.status === 'success' && r.rowCount === 1, r);

  /* EL CATÁLOGO. Sin él la app contesta UNKNOWN_CATEGORY a TODO y el robot hace
   * mil operaciones que no escriben una sola fila — y canta verde, porque un
   * archivo vacío cumple las ocho invariantes sin esfuerzo. Fue el primer fallo
   * del robot y el más peligroso de todos los que tuvo, porque no se ve. */
  const pasos = guion(99, 60, 0.1);
  const { veredicto } = ejecutar(pasos);
  m.check('60 operaciones dejan movimientos escritos', veredicto.rows > 10, veredicto.rows);
}

// ── 2 · QUE NINGUNA RAMA ESTÉ MUERTA ────────────────────────────────────────
m.seccion('2. Ninguna operación finge trabajar');

{
  /* EL AJUSTE, dos veces muerto. Primero sin motivo —la app lo rechaza con
   * «ADJUST movements require a reason»— y después con el signo en el sitio
   * equivocado: `adjustDirection_` lo lee de QUÉ PUNTA lleva el estante, no de
   * la cantidad, así que un «ADJUST −20» con el estante en el destino sumaba
   * 20. Las dos veces la rama parecía trabajar. */
  const w = mundo();
  w.guardar([entrada('SCREEN', 'X', 5, 'A1B')]);
  let subio = false;
  try {
    const r = w.guardar([{ moveType: 'ADJUST', category: 'SCREEN', name: 'X', qty: 3,
                           sourceLoc: '', destLoc: 'A1B', project: '',
                           comments: 'counted on the shelf' }]);
    subio = r.status === 'success';
  } catch (e) { subio = false; }
  m.check('un ajuste CON motivo se guarda', subio);

  let sinMotivo = 'no falló';
  try {
    w.guardar([{ moveType: 'ADJUST', category: 'SCREEN', name: 'X', qty: 1,
                 sourceLoc: '', destLoc: 'A1B', project: '', comments: '' }]);
  } catch (e) { sinMotivo = e.message; }
  m.check('…y SIN motivo lo rechaza la app', /reason/i.test(sinMotivo), sinMotivo);

  const conAjustes = guion(7, 400, 0.1).filter(p => p.op === 'ADJUST');
  m.check('el guion produce ajustes', conAjustes.length > 0, conAjustes.length);
  m.check('…y los produce en las dos direcciones',
    conAjustes.some(p => p.src && !p.dest) && conAjustes.some(p => p.dest && !p.src),
    conAjustes.slice(0, 3));
  m.check('…siempre con cantidad positiva (el signo va en la punta, no en el número)',
    conAjustes.every(p => Number(p.qty) > 0), conAjustes.slice(0, 3));
  m.check('…y siempre con motivo',
    conAjustes.every(p => String(p.motivo || '').trim()), conAjustes.slice(0, 3));

  const conBorrados = guion(7, 400, 0.1).filter(p => p.op === 'DELETE');
  m.check('el guion produce borrados', conBorrados.length > 0, conBorrados.length);
}

// ── 3 · QUE LLEGUE DONDE VIVE EL FALLO ──────────────────────────────────────
m.seccion('3. Llega a la deuda de estante');

{
  /* LA APP DE HOY NO DEJA DEJAR UN ESTANTE EN NEGATIVO POR NINGUNA VÍA NORMAL:
   * la salida sin existencias se rechaza («INSUFFICIENT STOCK»), el ajuste hacia
   * abajo también («COUNT CHANGED»). Medido, no supuesto.
   *
   * Así que una deuda —lo que Jose vio el 29/12— sólo nace de REESCRIBIR EL
   * PASADO: borrar la entrada que puso 10 en un estante y dejar viva la salida
   * que sacó 10. Sin la operación de borrar, el robot no puede llegar nunca al
   * sitio donde estaba el fallo, por muchas operaciones que haga. */
  const w = mundo();
  w.guardar([entrada('SCREEN', 'X', 10, 'A1B')]);

  let negada = '';
  try { w.guardar([{ moveType: 'EXIT', category: 'SCREEN', name: 'X', qty: 20,
                     sourceLoc: 'A1B', destLoc: 'OBRA', project: '', comments: '' }]); }
  catch (e) { negada = e.message; }
  m.check('la app niega una salida sin existencias', /INSUFFICIENT/i.test(negada), negada);

  w.guardar([{ moveType: 'EXIT', category: 'SCREEN', name: 'X', qty: 10,
               sourceLoc: 'A1B', destLoc: 'OBRA', project: '', comments: '' }]);
  const ids = w.ids();
  m.check('hay dos movimientos con su id', ids.length === 2, ids);

  w.borrar([ids[0]]);                 // la ENTRADA; la salida sigue viva
  const live = w.libro.getSheetByName('LIVE_STOCK').rows.slice(1);
  m.check('borrar la entrada deja el estante en rojo',
    live.some(r => Number(r[4]) < 0), live);

  const v = w.revisar();
  m.check('…y las invariantes lo cazan', !v.ok, (v.findings || []).map(f => f.invariant));
  m.check('…nombrando el camino del stock',
    (v.findings || []).some(f => f.invariant === 'stock-paths'),
    (v.findings || []).map(f => f.invariant));
}

// ── 4 · QUE LA REDUCCIÓN REDUZCA ────────────────────────────────────────────
m.seccion('4. La segunda evaluación: reducir');

{
  /* Ésta es la respuesta a la pregunta de Jose —*«¿quién hace la segunda
   * evaluación?»*—, así que si no funciona, el robot entrega mil pasos y un
   * número, que no es un informe sino un montón. */
  const malo  = { op: 'ENTRY', cat: 'SCREEN', name: 'EL MALO',  qty: 1, dest: 'A1B' };
  const ruido = { op: 'ENTRY', cat: 'SCREEN', name: 'INOCENTE', qty: 1, dest: 'A1B' };
  const largo = [];
  for (let i = 0; i < 30; i++) largo.push(i === 17 ? malo : ruido);

  const rompe = p => p.some(x => x.name === 'EL MALO');
  const red = reducir(largo, rompe, 10);
  m.check('se queda con un solo paso', red.pasos.length === 1, red.pasos);
  m.check('…y es el que rompe', red.pasos[0].name === 'EL MALO', red.pasos);
  m.check('y dice que terminó', red.completa === true, red);

  /* Y QUE SEPA PARAR. Sin presupuesto, reducir mil pasos con un oráculo de cinco
   * segundos son horas: la primera versión se quedó en 99 pasos tras dos
   * minutos y medio. Lo que se entrega a medias tiene que DECIR que va a medias,
   * o hace creer que los pasos que quedan hacen falta. */
  const lento = p => { const t = Date.now(); while (Date.now() - t < 60); return rompe(p); };
  const cortado = reducir(largo, lento, 0.2);
  m.check('con el presupuesto agotado avisa de que no terminó',
    cortado.completa === false, cortado.completa);
  m.check('…y aun así entrega algo que rompe', rompe(cortado.pasos), cortado.pasos.length);
}

// ── 5 · EL PRIMER CORTE, QUE USA LO QUE DICE EL HALLAZGO ────────────────────
m.seccion('5. El corte por la pista del hallazgo');

{
  const falso = { findings: [{ invariant: 'stock-paths',
    examples: ['WINDOW|||ACC STUDENT @ C6A: movements say 0, derived sheets say -2'] }] };
  const pis = pistas(falso);
  m.check('saca el nombre del material', pis.nombres['ACC STUDENT'] === true, pis.nombres);
  m.check('saca el estante', pis.estantes['C6A'] === true, pis.estantes);

  m.check('un paso de ese material toca la pista',
    tocaLaPista({ op: 'ENTRY', name: 'ACC STUDENT', dest: 'A4B' }, pis));
  m.check('un paso de ese estante también',
    tocaLaPista({ op: 'ENTRY', name: 'OTRA COSA', dest: 'C6A' }, pis));
  m.check('uno que no toca ninguno, no',
    !tocaLaPista({ op: 'ENTRY', name: 'OTRA COSA', dest: 'D3A' }, pis));
  /* BORRAR y REFRESCAR se salvan siempre del primer corte: van por posición, así
   * que no nombran material ni estante, y juzgarlos por el nombre los tiraría
   * todos — justo los que hacen falta para llegar a la deuda. */
  m.check('borrar y refrescar sobreviven al corte (son posicionales)',
    tocaLaPista({ op: 'DELETE', cual: 0.5 }, pis) &&
    tocaLaPista({ op: 'REFRESH' }, pis));

  const sinNada = pistas({ findings: [] });
  m.check('sin hallazgos no inventa pistas',
    Object.keys(sinNada.nombres).length === 0, sinNada);
}

// ── 6 · QUE EL SABOTAJE SIGA ENCONTRANDO SU LÍNEA ───────────────────────────
m.seccion('6. El sabotaje no se ha podrido');

{
  /* `--sabotaje` vuelve a meter el fallo del 29/12 para comprobar que el robot
   * sabe encontrarlo. Si el código cambia y la línea se mueve, el sabotaje deja
   * de sabotear **en silencio** y la comprobación pasa a decir verde siempre,
   * que es la peor avería posible en un comprobador. Esto lo caza. */
  const src = A.fuente('gs');
  const robotSrc = require('fs').readFileSync(__dirname + '/robot.js', 'utf8');
  const linea = (robotSrc.match(/const LINEA_BUENA =\s*\n?\s*"([^"]+)"/) || [])[1];
  m.check('el robot declara qué línea sabotea', !!linea, linea);
  m.check('…y esa línea sigue existiendo en el código', !!linea && src.indexOf(linea) !== -1,
    (linea || '').slice(0, 70));

  /* Y QUE SE SEPA LO QUE EL SABOTAJE NO PUEDE DEMOSTRAR HOY, que es lo honesto:
   * el desacuerdo 0/−10 que encontró el robot hace saltar `stock-paths` con
   * CUALQUIER deuda, con el código bueno o con el saboteado. Hasta que eso se
   * decida, el sabotaje no da una señal limpia desde fuera, y decirlo aquí vale
   * más que un verde que no significa nada. */
  m.check('la deuda ya hace saltar stock-paths con el código bueno (ver MU-64)', true);
}

m.fin();
