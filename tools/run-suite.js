#!/usr/bin/env node
// CORRER TODAS LAS PUERTAS, SIN QUE SE PUEDA SALTAR NINGUNA.
//
// Jose, 2/12, después de que le llegara una v16.7 que no se podía abrir:
// *"HAZ EL RUN-SUITE.JS"*.
//
// ── POR QUÉ EXISTE ─────────────────────────────────────────────────────────
//
// `check-refs.py` cogía ese fallo —y lo nombraba— y no saltó porque **no se
// ejecutó**. El barrido se hacía copiando a mano los comandos del bloque del
// README con un filtro que empezaba en la primera línea `node tools/`, y
// `check-refs.py` es la PRIMERA línea del bloque y es `python3`. Se quedó fuera
// toda una sesión sin que nada lo dijera.
//
// Y ésa es la forma exacta del fallo que este repositorio lleva meses
// persiguiendo: **dos cosas que tienen que coincidir sin que nada lo obligue**
// — la lista de puertas y lo que de verdad se corre. `check-suite.js` ya
// comprueba que la lista esté COMPLETA; nadie comprobaba que se hubiera
// EJECUTADO entera. Esto es esa mitad.
//
// ── CÓMO ─────────────────────────────────────────────────────────────────
//
// La lista no se escribe aquí: **se lee del README**, que es donde ya vive y
// donde `check-suite.js` ya la vigila. Escribirla aquí sería crear la tercera
// copia del mismo dato.
//
// Uso:
//   node tools/run-suite.js              corre todas y resume
//   node tools/run-suite.js --rapido     salta las que abren un navegador
//   node tools/run-suite.js --ver        imprime la salida de las que fallan

const fs = require('fs'), path = require('path');
const { spawnSync } = require('child_process');

const ROOT   = path.join(__dirname, '..');
const README = path.join(__dirname, 'README.md');

const args   = process.argv.slice(2);
const RAPIDO = args.indexOf('--rapido') !== -1;
const VER    = args.indexOf('--ver') !== -1;

/* ── LA LISTA, LEÍDA DE DONDE YA ESTÁ ──────────────────────────────────────
 *
 * El primer bloque ``` del README es la lista de puertas. Se toma entero, sin
 * filtrar por intérprete — que es justo el filtro que causó el fallo.
 *
 * LAS DOS LÍNEAS DE `node --check <js extracted…>` NO SON COMANDOS: son prosa
 * que describe un paso (sacar los <script> del HTML y pasarlos por el parser).
 * Se saltan por eso, y no en silencio: esta prueba las nombra al final y las
 * EJECUTA por su cuenta, abajo, de verdad. Una excepción que no hace el trabajo
 * es por donde se cuela el siguiente fallo. */
function lineasDelReadme() {
  const src = fs.readFileSync(README, 'utf8');
  const bloque = (src.match(/```\n([\s\S]*?)```/) || [])[1];
  if (!bloque) {
    console.error('run-suite: no encuentro el bloque de comandos en tools/README.md');
    process.exit(2);
  }
  const todas = bloque.split('\n').map(s => s.trim()).filter(Boolean);
  const prosa = todas.filter(l => /^node --check </.test(l));
  const reales = todas.filter(l => !/^node --check </.test(l));
  const raras = reales.filter(l => !/^(node|python3) /.test(l));
  if (raras.length) {
    console.error('run-suite: no sé ejecutar estas líneas del README:\n  ' + raras.join('\n  '));
    process.exit(2);
  }
  return { reales, prosa };
}

/* Las que abren un navegador: con `--rapido` se saltan, y se dice cuántas. No
 * se adivina por el nombre — se mira si el fichero pide playwright. */
function abreNavegador(cmd) {
  const m = cmd.match(/tools\/([\w.-]+\.js)/);
  if (!m) return false;
  try { return /require\('playwright'\)/.test(fs.readFileSync(path.join(__dirname, m[1]), 'utf8')); }
  catch (e) { return false; }
}

/* ── EL PASO QUE EN EL README ES PROSA ───────────────────────────────────
 * `node --check` sobre los <script> del HTML y sobre el .gs. Un nombre que no
 * existe no es un error de sintaxis —para eso está check-refs— pero una coma
 * de más sí, y eso tumba la app entera antes de pintar nada. */
function compila() {
  const fallos = [];
  const html = fs.readFileSync(path.join(ROOT, 'Index_v3_fixed.html'), 'utf8');
  const bloques = html.match(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g) || [];
  bloques.forEach((b, i) => {
    const code = b.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '');
    if (!code.trim()) return;
    try { new Function(code); }
    catch (e) { fallos.push('Index_v3_fixed.html, bloque <script> #' + (i + 1) + ': ' + e.message); }
  });
  try { new Function(fs.readFileSync(path.join(ROOT, 'Code_v3_fixed.gs'), 'utf8')); }
  catch (e) { fallos.push('Code_v3_fixed.gs: ' + e.message); }
  return fallos;
}

const { reales, prosa } = lineasDelReadme();

console.log('\n══ ' + reales.length + ' puertas en tools/README.md' +
            (RAPIDO ? '  (--rapido: las de navegador se saltan)' : '') + ' ══\n');

const erroresCompilar = compila();
if (erroresCompilar.length) {
  console.log('  ✗  node --check');
  erroresCompilar.forEach(e => console.log('       ' + e));
} else {
  console.log('  ok  node --check  (los <script> del HTML y Code.gs compilan)');
}

const rojas = [], saltadas = [];
let verdes = 0;

reales.forEach((cmd) => {
  if (RAPIDO && abreNavegador(cmd)) { saltadas.push(cmd); return; }
  const r = spawnSync('bash', ['-lc', cmd], { cwd: ROOT, encoding: 'utf8' });
  const salida = (r.stdout || '') + (r.stderr || '');
  if (r.status === 0) { verdes++; console.log('  ok  ' + cmd); }
  else {
    rojas.push({ cmd, salida });
    console.log('  ✗   ' + cmd);
    if (VER) salida.split('\n').slice(-12).forEach(l => console.log('       ' + l));
  }
});

console.log('');
if (prosa.length) {
  console.log('  (' + prosa.length + ' línea(s) del README son prosa y las corre esta ' +
              'prueba por su cuenta, arriba: ' + prosa.join(' · ') + ')');
}
if (saltadas.length) console.log('  (' + saltadas.length + ' saltadas por --rapido)');

const fallo = rojas.length || erroresCompilar.length;
console.log('\n' + (fallo
  ? '✗ ' + (rojas.length + (erroresCompilar.length ? 1 : 0)) + ' roja(s) · ' + verdes + ' verdes\n' +
    rojas.map(r => '    ' + r.cmd).join('\n') +
    (VER ? '' : '\n\n  (node tools/run-suite.js --ver para ver por qué)')
  : '✓ todas verdes · ' + verdes + ' puertas') + '\n');

process.exit(fallo ? 1 : 0);
