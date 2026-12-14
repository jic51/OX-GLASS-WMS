#!/usr/bin/env node
/* EL ÍNDICE DEL MAPA, HECHO A MÁQUINA.
 *
 * Jose, 13/12: *"quiero que no solo me digas hay algo mal sino que anotes cada
 * cosa que hace cada función y cálculo y cada cosa que va conectada a eso, para
 * que al hacer cambio la revises y los cambios no se dañen entre ellos."*
 *
 * El mapa tiene DOS MITADES, y están separadas a propósito:
 *
 *   · `docs/MAPA-DE-LA-APP.md`  — escrito a mano. Las cuentas, lo que tiene que
 *     cuadrar con qué, y por qué. Es la mitad que atrapa errores.
 *   · `docs/MAPA-INDICE.md`     — esto. 1.300 funciones con quién las llama y a
 *     quién llaman. Es la mitad que NUNCA puede estar desactualizada, porque se
 *     vuelve a sacar del código con un comando.
 *
 * POR QUÉ LA MITAD MECÁNICA NO SE ESCRIBE A MANO: ya lo sabemos medido. Una
 * lista de dependencias mantenida a mano no se mantiene — ésa es la nota entera
 * que abre `tools/andamio.js`, con seis roturas de la suite para demostrarlo.
 * Un índice de 1.300 entradas escrito a mano estaría mal a la semana.
 *
 *   node tools/mapa.js            → reescribe docs/MAPA-INDICE.md
 *   node tools/mapa.js --check    → falla si el fichero no coincide (para la suite)
 *   node tools/mapa.js --quien X  → quién llama a X y a quién llama X
 */
const fs   = require('fs');
const path = require('path');
const A    = require('./andamio.js');

const RAIZ = path.join(__dirname, '..');
const SALIDA = path.join(RAIZ, 'docs', 'MAPA-INDICE.md');

/* Las mismas palabras que no son funciones que usa el andamio, más las del
 * navegador: aquí se lee también el HTML, donde `document` y `window` salen en
 * cada línea. */
const RUIDO = new Set([
  'if','for','while','switch','catch','function','return','typeof','new','delete',
  'void','in','of','do','else','try','throw','String','Number','Boolean','Array',
  'Object','Date','Math','JSON','RegExp','Error','parseInt','parseFloat','isNaN',
  'isFinite','document','window','console','setTimeout','clearTimeout','alert',
  'setInterval','clearInterval','google','localStorage','sessionStorage','Promise'
]);

/** Toda función `function nombre(` del archivo, con su línea y su cuerpo. */
function funcionesDe(src, archivo) {
  const out = [];
  const re = /^function ([A-Za-z0-9_$]+)\s*\(/gm;
  let m;
  while ((m = re.exec(src))) {
    const nombre = m[1];
    const cuerpo = A.fnSrc(src, nombre);
    out.push({
      nombre: nombre,
      archivo: archivo,
      linea: src.slice(0, m.index).split('\n').length,
      cuerpo: cuerpo || '',
      largo: cuerpo ? cuerpo.split('\n').length : 0
    });
  }
  return out;
}

/** Qué nombres del conjunto `declaradas` aparecen en este cuerpo.
 *
 *  SIN COMENTARIOS. Este archivo tiene más prosa que código y la prosa nombra
 *  funciones todo el rato ("ver `moverReservasDeTraslados_`"); contarlas como
 *  llamadas llenaría el mapa de aristas que no existen. Es el mismo motivo por
 *  el que test-concurrency mide distancias sobre el código y no sobre el texto. */
function llamadasEn(cuerpo, declaradas, yo) {
  /* `A.sinComentarios` sólo quita las líneas que EMPIEZAN por `//`, a propósito
   * (para no partir un `https://…` por la mitad). Aquí hace falta quitar también
   * el comentario que va DETRÁS del código — `s.project = proj; // igual que
   * calculateStock()` daba una arista que no existe— así que se quita con la
   * misma precaución: sólo cuando no viene pegado a los dos puntos de una URL. */
  const limpio = A.sinComentarios(cuerpo)
    .split('\n').map(l => l.replace(/([^:])\/\/.*$/, '$1')).join('\n');
  const out = new Set();
  const re = /\b([A-Za-z_$][A-Za-z0-9_$]*)\b/g;
  let m;
  while ((m = re.exec(limpio))) {
    const n = m[1];
    if (n === yo || RUIDO.has(n) || !declaradas.has(n)) continue;
    out.add(n);
  }
  return [...out].sort();
}

function construir() {
  const fuentes = [
    { clave: 'gs',   archivo: 'Code_v3_fixed.gs' },
    { clave: 'html', archivo: 'Index_v3_fixed.html' }
  ];
  const todas = [];
  for (const f of fuentes) todas.push(...funcionesDe(A.fuente(f.clave), f.archivo));

  const declaradas = new Set(todas.map(f => f.nombre));
  const porNombre  = {};
  todas.forEach(f => { porNombre[f.nombre] = f; });

  // A quién llama cada una, y —dándole la vuelta— quién la llama a ella.
  const llamados = {};
  todas.forEach(f => { llamados[f.nombre] = []; });
  todas.forEach(f => {
    f.llama = llamadasEn(f.cuerpo, declaradas, f.nombre);
    f.llama.forEach(n => { if (llamados[n]) llamados[n].push(f.nombre); });
  });
  todas.forEach(f => { f.llamadaPor = llamados[f.nombre].sort(); });

  return todas;
}

function aMarkdown(todas) {
  const L = [];
  L.push('# Índice de funciones — generado, no se edita a mano');
  L.push('');
  L.push('> `node tools/mapa.js` lo reescribe. `node tools/mapa.js --check` falla si');
  L.push('> no coincide con el código, y eso lo comprueba la suite.');
  L.push('>');
  L.push('> **La mitad que piensa está en [`MAPA-DE-LA-APP.md`](MAPA-DE-LA-APP.md)**:');
  L.push('> las cuentas, lo que tiene que cuadrar con qué, y qué se rompe si cambias');
  L.push('> cada cosa. Esto de aquí es sólo el callejero.');
  L.push('');
  const gs   = todas.filter(f => f.archivo === 'Code_v3_fixed.gs');
  const html = todas.filter(f => f.archivo === 'Index_v3_fixed.html');
  L.push('| | funciones |');
  L.push('|---|---|');
  L.push('| `Code_v3_fixed.gs` (servidor) | ' + gs.length + ' |');
  L.push('| `Index_v3_fixed.html` (navegador) | ' + html.length + ' |');
  L.push('| **total** | **' + todas.length + '** |');
  L.push('');

  /* LAS QUE NADIE LLAMA, delante de todo. No todas sobran —las que el navegador
   * llama por `onclick=` en el HTML, y los puntos de entrada de Apps Script
   * (`doGet`, `onOpen`) no aparecen como llamadas— pero es la lista donde
   * aparece el código muerto, y conviene mirarla cuando crece. */
  const huerfanas = todas.filter(f => !f.llamadaPor.length);
  L.push('## Sin llamadas desde el código (' + huerfanas.length + ')');
  L.push('');
  L.push('Ojo: aquí caen también las que se llaman desde un `onclick=` del HTML y');
  L.push('los puntos de entrada de Apps Script. No es una lista de código muerto;');
  L.push('es dónde mirar para encontrarlo.');
  L.push('');
  L.push(huerfanas.map(f => '`' + f.nombre + '`').join(' · '));
  L.push('');

  for (const grupo of [{ t: 'Servidor — `Code_v3_fixed.gs`', fs: gs },
                       { t: 'Navegador — `Index_v3_fixed.html`', fs: html }]) {
    L.push('## ' + grupo.t);
    L.push('');
    L.push('| función | línea | líneas | llama a | la llaman |');
    L.push('|---|---:|---:|---|---|');
    grupo.fs.slice().sort((a, b) => a.nombre.localeCompare(b.nombre)).forEach(f => {
      L.push('| `' + f.nombre + '` | ' + f.linea + ' | ' + f.largo + ' | ' +
             (f.llama.map(n => '`' + n + '`').join(' ') || '—') + ' | ' +
             (f.llamadaPor.map(n => '`' + n + '`').join(' ') || '—') + ' |');
    });
    L.push('');
  }
  return L.join('\n') + '\n';
}

// ── Línea de comandos ────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const todas = construir();

if (args[0] === '--quien') {
  const n = args[1];
  const f = todas.filter(x => x.nombre === n)[0];
  if (!f) { console.error('No existe esa función: ' + n); process.exit(1); }
  console.log(f.nombre + '  (' + f.archivo + ':' + f.linea + ', ' + f.largo + ' líneas)');
  console.log('  llama a   : ' + (f.llama.join(', ') || '—'));
  console.log('  la llaman : ' + (f.llamadaPor.join(', ') || '—'));
  process.exit(0);
}

const texto = aMarkdown(todas);
if (args[0] === '--check') {
  const actual = fs.existsSync(SALIDA) ? fs.readFileSync(SALIDA, 'utf8') : '';
  if (actual !== texto) {
    console.error('docs/MAPA-INDICE.md no coincide con el código. Corre: node tools/mapa.js');
    process.exit(1);
  }
  console.log('OK  docs/MAPA-INDICE.md al día (' + todas.length + ' funciones)');
  process.exit(0);
}

fs.writeFileSync(SALIDA, texto);
console.log('Escrito docs/MAPA-INDICE.md — ' + todas.length + ' funciones');
