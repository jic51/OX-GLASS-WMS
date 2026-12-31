// LA CARPETA QUE SE LE MANDA A JOSE, HECHA POR UNA MÁQUINA.
//
// 31/12/2026. Jose, mirando los tres últimos paquetes:
//
//   > *"¿ya no le ponías los textos y comentarios a los códigos? ¿por qué
//   > ahora sí? … desde que empezaste a enviarme los archivos para el básico y
//   > el pro separados los pusiste otra vez."*
//
// Tenía razón, y lo vio él antes que yo. `build-paste.js` existe desde el
// 15/10 y escribe en `pegar/` exactamente lo que hay que pegar: el mismo
// producto, el mismo sello, sin la prosa, **la mitad de tamaño**. Desde que
// empecé a separar Básica y Pro estuve copiando a mano los archivos del
// REPOSITORIO en vez de los de `pegar/`, y le mandé tres paquetes con un
// megabyte de notas internas dentro — por el camino más frágil que tiene este
// proyecto, que es un pegado a mano en el editor de Apps Script.
//
// ── POR QUÉ UNA HERRAMIENTA Y NO UNA NOTA EN EL RITUAL ─────────────────────
//
// Porque el fallo no fue olvidar una regla: fue escribir `cp Code_v3_fixed.gs`
// en vez de `cp pegar/Code_v3_fixed.gs`. Una nota que diga «acuérdate de usar
// pegar/» es otra lista que alguien tiene que mantener en la cabeza, que es el
// fallo organizador de este proyecto con otra cara: **dos cosas que tienen que
// coincidir sin que nada lo obligue.** Aquí el único camino hacia la carpeta de
// entrega pasa por `pegar/`, y no hay forma de equivocarse porque no hay otra
// forma.
//
// ── LO QUE COMPRUEBA ANTES DE COPIAR NADA ──────────────────────────────────
//
// Regenera `pegar/` —no se fía de lo que hubiera— y después:
//   · que los tres archivos lleven el MISMO sello de build;
//   · que el Index sea idéntico para las dos ediciones, que es la promesa que
//     va escrita en cada LEEME;
//   · que los dos `.gs` compilen después de quitarles los comentarios;
//   · y que no quede ni un comentario dentro.
// Si algo falla no copia nada. Más vale no dar carpeta que dar una mala.
//
// Uso:  NODE_PATH="$(npm root -g)" node tools/entregar.js <carpeta>
//       NODE_PATH="$(npm root -g)" node tools/entregar.js --check

const fs   = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

/* `acorn` va global, como en build-paste.js y por los mismos motivos. */
let acorn;
try { acorn = require('acorn'); }
catch (e) {
  console.error('\n  Falta acorn. Escribe:  npm install -g acorn\n' +
                '  y ejecuta con  NODE_PATH="$(npm root -g)"\n');
  process.exit(2);
}

const RAIZ   = path.join(__dirname, '..');
const PEGAR  = path.join(RAIZ, 'pegar');
const SALIDA = [
  { de: 'Code_v3_fixed.gs',        a: 'PRO-Code.gs',        que: 'las 4 copias Pro → Code.gs' },
  { de: 'basica/Code_v3_fixed.gs', a: 'BASICA-Code.gs',     que: 'la copia gratuita → Code.gs' },
  { de: 'Index_v3_fixed.html',     a: 'Index-LAS-DOS.html', que: 'las cinco → Index.html' }
];

function sello(txt) {
  const m = txt.match(/APP_BUILD\s*=\s*'([0-9a-f]{8})'/);
  return m ? m[1] : null;
}

function morir(msg) {
  console.error('\n  \u001b[31m\u2717\u001b[0m ' + msg + '\n  No se copió nada.\n');
  process.exit(1);
}

function main() {
  const destino = process.argv.find(a => a !== '--check' && !a.endsWith('node') &&
                                         !a.endsWith('entregar.js'));
  const soloMirar = process.argv.indexOf('--check') !== -1;
  if (!soloMirar && !destino) {
    console.error('\n  Uso: node tools/entregar.js <carpeta>   (o --check)\n');
    process.exit(2);
  }

  /* SE REGENERA SIEMPRE. Un `pegar/` de ayer con un sello de hoy es justo la
   * clase de mentira silenciosa que esto viene a cerrar. */
  console.log('\n  regenerando pegar/\u2026');
  execFileSync(process.execPath, [path.join(__dirname, 'build-paste.js')],
               { cwd: RAIZ, stdio: 'ignore' });

  const leidos = SALIDA.map(f => {
    const p = path.join(PEGAR, f.de);
    if (!fs.existsSync(p)) morir('falta ' + f.de + ' en pegar/');
    return Object.assign({}, f, { txt: fs.readFileSync(p, 'utf8'), ruta: p });
  });

  // 1 · el mismo sello en los tres
  const sellos = leidos.map(f => sello(f.txt));
  if (sellos.some(s => !s)) morir('algún archivo no lleva APP_BUILD');
  if (new Set(sellos).size !== 1) {
    morir('sellos distintos: ' + leidos.map((f, i) => f.a + '=' + sellos[i]).join(', '));
  }

  // 2 · el Index es el mismo para las dos ediciones
  const idxBasica = path.join(PEGAR, 'basica', 'Index_v3_fixed.html');
  if (!fs.existsSync(idxBasica)) morir('falta el Index de la gratuita en pegar/basica/');
  const idxPro = leidos.find(f => f.de === 'Index_v3_fixed.html').txt;
  if (fs.readFileSync(idxBasica, 'utf8') !== idxPro) {
    morir('el Index NO es idéntico en las dos ediciones, y cada LEEME lo promete');
  }

  // 3 · los dos .gs compilan ya sin comentarios
  leidos.filter(f => f.a.endsWith('.gs')).forEach(f => {
    try { new Function(f.txt); }
    catch (e) { morir(f.a + ' no compila tras quitarle los comentarios: ' + e.message); }
  });

  /* 4 · NO QUEDA PROSA. Es la comprobación por la que existe este archivo, así
   * que no se da por hecha: se cuenta.
   *
   * Y SE CUENTA CON UN PARSER, no con una expresión regular. La primera
   * versión de esta función buscaba `/*` a pelo y cantó 14 comentarios en un
   * archivo que tenía CERO: lo que había encontrado era el `/*` de
   * `accept="image/\*"`. Es exactamente la trampa contra la que avisa
   * `build-paste.js` en su propia cabecera —`'http://x'` lleva un `//`
   * dentro— y caí en ella al escribir el envoltorio. Un guardia que grita por
   * el motivo equivocado es peor que no tenerlo: la próxima vez que grite no
   * se le creerá. */
  leidos.forEach(f => {
    let n = 0;
    if (f.a.endsWith('.gs')) {
      const c = []; acorn.parse(f.txt, { ecmaVersion: 2020, onComment: c }); n = c.length;
    } else {
      /* En el HTML hay tres sitios donde cabe prosa, y los tres se miran:
       * los comentarios de HTML, los de CSS dentro de <style> —que para
       * `build-paste` son texto normal, que es justo el agujero de MU-57 en
       * la página web— y el JavaScript de cada <script>. */
      n += (f.txt.match(/<!--(?!\[if)[\s\S]*?-->/g) || []).length;
      (f.txt.match(/<style[^>]*>([\s\S]*?)<\/style>/g) || []).forEach(b => {
        n += (b.match(/\/\*[\s\S]*?\*\//g) || []).length;
      });
      let m; const re = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g;
      while ((m = re.exec(f.txt))) {
        const c = [];
        try { acorn.parse(m[1], { ecmaVersion: 2020, onComment: c }); n += c.length; }
        catch (e) { morir(f.a + ': un <script> no compila — ' + e.message); }
      }
    }
    if (n > 0) morir(f.a + ' todavía lleva ' + n + ' comentario(s): ' +
                     'parece el archivo del repositorio, no el de pegar/');
  });

  console.log('  \u001b[32m\u2713\u001b[0m build ' + sellos[0] +
              ' \u00b7 Index id\u00e9ntico \u00b7 sin comentarios \u00b7 los .gs compilan\n');

  if (soloMirar) { console.log('  (--check: no se copió nada)\n'); return; }

  fs.mkdirSync(destino, { recursive: true });
  leidos.forEach(f => {
    fs.writeFileSync(path.join(destino, f.a), f.txt);
    console.log('   ' + f.a.padEnd(22) +
                String(Math.round(Buffer.byteLength(f.txt) / 1024)).padStart(5) + ' KB   ' + f.que);
  });
  console.log('\n  en ' + destino + '\n  Falta el LEEME: ése se escribe a mano, ' +
              'porque dice qué probar y eso no se deduce.\n');
}

if (require.main === module) main();
module.exports = { sello };
