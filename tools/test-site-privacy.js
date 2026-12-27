// SITE PRIVACY — the lock on the door between Jose's papers and the internet.
//
// The public site is built by tools/build-site.js from a list that names every
// published file. That list is default-deny, which is the right shape. But a
// list is a decision somebody made once, and this whole codebase is a museum of
// decisions that were right when written and quietly stopped being true:
//
//   the header comment naming the app's public entry points, five names stale
//   the paragraph saying every role display went through _displayRole, false
//   an assertion copied off a call site, freezing the bug it was meant to guard
//
// Each of those cost weeks. None of them could cost Jose his margins. This one
// could, so it gets two locks that do not depend on each other:
//
//   LOCK 1 — the SET. Re-derive what build-site.js publishes and refuse any
//   file that is not one of the seven documents and four pages agreed as
//   public. A file added to docs/ tomorrow fails here rather than shipping.
//
//   LOCK 2 — the CONTENT. Grep the BUILT OUTPUT for the things that must never
//   leave, whatever file they are in. Lock 1 cannot catch a public document
//   that grows a paragraph about the OAuth client; this can.
//
// Usage:  node tools/test-site-privacy.js
//         (run tools/build-site.js first — this reads _site/)

const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT  = path.join(ROOT, '_site');

let ok = 0, fail = 0;
function check(label, cond) {
  if (cond) { ok++; console.log('  ok  ', label); }
  else { fail++; console.log('  FAIL ', label); }
}

if (!fs.existsSync(OUT)) {
  console.error('\n  _site/ does not exist. Run: node tools/build-site.js\n');
  process.exit(2);
}

function walk(dir, base) {
  base = base || dir;
  let out = [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p, base));
    else out.push(path.relative(base, p).split(path.sep).join('/'));
  });
  return out;
}

const built = walk(OUT).sort();

// ── LOCK 1 — nothing outside the agreed set ─────────────────────────────────
console.log('\n═══ lock 1 — only what was agreed is there ═══\n');

// Written out by hand rather than imported from build-site.js. Importing the
// list would mean the guard and the thing it guards share one source of truth,
// so a mistake in that list would be invisible to both. Two independent
// statements of the same intent is the entire point.
const ALLOWED = [
  'CNAME', 'README.md', '.nojekyll',
  'index.html', 'detalle.html', 'changelog.html', 'novedades.html',
  'terms.html', 'privacy.html',
  'docs/instalacion.html', 'docs/setup.html',
  'docs/vista-por-pasillo.html', 'docs/soporte.html',
  // El documento del cliente para volver a una copia. Escrito desde cero: el
  // RESTAURAR-UN-BACKUP.md privado NO es su fuente y sigue sin publicarse.
  'docs/restaurar.html',
  // The mark and the tab icon. Added deliberately, and only after this guard
  // refused them — which is the arrangement working: a file appearing in _site/
  // has to be argued for here before it can ship. They replace a hotlink to a
  // file in Jose's Drive, so the site's own logo stops depending on that file
  // staying shared.
  'logo.png', 'favicon.svg',
  // La tarjeta que se ve al pegar el enlace en un WhatsApp o un correo. Se
  // dibuja con tools/build-og-image.js a partir del logo y de una frase que ya
  // está en la portada — no lleva nada que no estuviera ya publicado.
  'og.jpg',
  // Los tres que no son páginas, y los tres salen de la MISMA lista de
  // build-site.js que decide qué se publica. Por eso no pueden filtrar nada: si
  // un documento no está en esa lista, no está en el sitio y tampoco en éstos.
  //
  //   sitemap.xml  las direcciones de las páginas de arriba, con su fecha
  //   robots.txt   dice que todo está abierto y apunta al sitemap
  //   llms.txt     los mismos títulos y descripciones, para un asistente.
  //                SIN PRECIOS Y SIN COMPARACIONES: es un índice, no un sitio
  //                donde contar más de lo que cuentan las páginas.
  'sitemap.xml', 'robots.txt', 'llms.txt',
  // Las cinco direcciones viejas de los documentos de cliente, ahora
  // redirecciones a su copia de docs/. No llevan contenido: una línea, un
  // canonical y un salto. Estaban publicadas desde antes y tenían DENTRO la
  // versión vieja del documento; esto es lo que las deja de tener.
  'setup.html', 'instalacion.html', 'restaurar.html', 'soporte.html',
  'vista-por-pasillo.html',
  // La misma portada en su propia dirección española, con su propia tarjeta de
  // compartir. Mismo fichero fuente, mismo contenido, distinto idioma: lo que
  // se pega en un grupo en español.
  'es/index.html', 'og-es.jpg'
  // restaurar-backup.html is deliberately absent — see build-site.js. This
  // guard is what removed it, on its first run, by reading what it said.
];

/* ── LAS CAPTURAS, QUE SON LA ÚNICA EXCEPCIÓN A LA LISTA NOMBRADA ──────────
 *
 * Todo lo de arriba está escrito a mano, uno por uno y con su motivo, porque
 * «¿esto es público?» es una decisión que hay que volver a tomar cada vez. Las
 * capturas no pueden ir así: son once, se REGENERAN con un comando cuando
 * cambia el CSS, y la doceava llegará sin que nadie se acuerde de este
 * archivo. Una lista a mano que tiene que coincidir con una carpeta que
 * cambia sola es exactamente la falta que este proyecto repite más.
 *
 * Así que la regla es por prefijo — pero NO a ciegas. Lo que de verdad
 * importa no es cómo se llama el fichero, es de dónde salió: si es idéntico,
 * byte a byte, al que hay en `landing/assets/capturas/`, entonces lo dibujó
 * `tools/build-capturas.js` con el almacén inventado y no puede llevar
 * clientes, obras ni proveedores de verdad. Si alguien copia a mano un
 * pantallazo del OX real dentro de `_site/capturas/`, no coincide con nada de
 * esa carpeta y esto se pone rojo.
 *
 * Y sólo imágenes: un `.html` o un `.gs` debajo de `capturas/` no se cuela por
 * la puerta que se abrió para unos PNG. */
const CAPS_SRC = path.join(ROOT, 'landing', 'assets', 'capturas');
const capsPub  = built.filter(f => f.indexOf('capturas/') === 0);
const noImagen = capsPub.filter(f => !/\.(png|jpe?g|webp)$/i.test(f));
check('bajo capturas/ sólo se publican imágenes' +
      (noImagen.length ? ' — COLADAS: ' + noImagen.join(', ') : ''), noImagen.length === 0);

const impostoras = capsPub.filter(function (f) {
  const orig = path.join(CAPS_SRC, f.slice('capturas/'.length));
  if (!fs.existsSync(orig)) return true;
  return !fs.readFileSync(orig).equals(fs.readFileSync(path.join(OUT, f)));
});
check('cada captura publicada es, byte a byte, la que dibuja build-capturas.js ' +
      'con el almacén inventado — no un pantallazo del almacén de verdad' +
      (impostoras.length ? ' — SIN ORIGEN: ' + impostoras.join(', ') : ''),
      impostoras.length === 0);
check('y hay capturas publicadas, que es lo que la portada enseña', capsPub.length > 0);

const extra = built.filter(f => ALLOWED.indexOf(f) === -1 && capsPub.indexOf(f) === -1);
check('no file was published that this guard does not also recognise' +
      (extra.length ? ' — UNEXPECTED: ' + extra.join(', ') : ''), extra.length === 0);

const missing = ALLOWED.filter(f => built.indexOf(f) === -1);
check('every agreed file was actually built' +
      (missing.length ? ' — MISSING: ' + missing.join(', ') : ''), missing.length === 0);
/* El recuento sigue contando a ojo lo que se cuenta a ojo: las páginas y los
 * ficheros nombrados. Las capturas se cuentan aparte porque su número cambia
 * a propósito; lo que las vigila es el párrafo de arriba, no esta cifra. */
check('the site is ' + (built.length - capsPub.length) + ' named files plus ' +
      capsPub.length + ' screenshots, which is a number a person can check by eye',
  built.length - capsPub.length === ALLOWED.length);

// The two files that ARE the product.
check('Code_v3_fixed.gs is not in the site', built.indexOf('Code_v3_fixed.gs') === -1);
check('Index_v3_fixed.html is not in the site', built.indexOf('Index_v3_fixed.html') === -1);
check('no .gs file of any name reached the site',
  built.every(f => !/\.gs$/i.test(f)));
check('no raw .md reached the site except the generated README — the source ' +
      'documents live in the private repository and are converted on the way out',
  built.filter(f => /\.md$/i.test(f)).join() === 'README.md');

// ── The private documents, named ────────────────────────────────────────────
console.log('\n═══ the papers that must never be published ═══\n');
{
  // Named individually, with what each would cost. A count would be cheaper to
  // write and would say nothing when it failed.
  const NEVER = {
    'PROTEGER-EL-CODIGO':   'the map for walking past the code protections',
    'PRECIOS-Y-COMPETENCIA':'the margins and the competitor research',
    'PLAN-5-ANIOS':         'the five-year plan',
    'VENTAS':               'the sales guide',
    'ANTES-DE-VENDER':      'Jose\'s own pre-sale checklist',
    'RUNBOOK-INSTALACION':  'the installer runbook — names the OAuth client and Script Properties',
    'ACCESO-Y-LOGIN':       'how login is wired, including what to check when it breaks',
    'MASTER-TEMPLATE':      'how the master copy is built',
    'BACKLOG':              'everything not built yet, and every bug not fixed yet',
    'CONCURRENCIA':         'a frank analysis of what is still at risk under load, and ' +
                            'the script for the live test — which names the two open findings',
    'SPEC':                 'the internal specification',
    'LICENCIA-E-INTEGRIDAD':'how misuse would be detected',
    'CUANDO-SE-LLENE':      'the plan for when a customer sheet fills up',
    'ICONO-DE-PESTANA':     'internal working note',
    'UNIDADES-Y-CONVERSIONES':'internal design note',
    'FINDING-drive-file':   'internal research note',
    'LANDING':              'the plan for this very site',
    'WELCOME-EMAIL':        'the template Jose sends, not something to publish',
    // Estuvo PUBLICADO hasta el 01/09, aprobado en la lista y sin que ninguno
    // de los dos candados chistara: no filtra ningún secreto, filtra el
    // DESTINATARIO. Es el manual de Jose —"casos que van a aparecer y qué
    // contestar", qué plazos son propuesta y qué decisión suya, si factura como
    // persona natural o como LLC— leído por el comprador. Lo reemplaza
    // SOPORTE-Y-PAGOS.md, escrito para el cliente.
    'SOPORTE-Y-DEVOLUCIONES':'Jose\'s own playbook: what to answer when a customer complains, ' +
                            'which deadlines are proposals, and whether he has an LLC yet'
  };
  const leaked = Object.keys(NEVER).filter(stem =>
    built.some(f => f.toUpperCase().indexOf(stem.toUpperCase()) !== -1));
  check('not one of the ' + Object.keys(NEVER).length + ' private documents reached the site' +
        (leaked.length ? ' — LEAKED: ' + leaked.map(k => k + ' (' + NEVER[k] + ')').join('; ') : ''),
    leaked.length === 0);

  // And they still exist where they belong — a "fix" that deleted them would
  // also pass the check above.
  const gone = Object.keys(NEVER).filter(stem => {
    const hits = fs.readdirSync(path.join(ROOT, 'docs'))
      .filter(f => f.toUpperCase().indexOf(stem.toUpperCase()) !== -1);
    return hits.length === 0;
  });
  check('...and they are all still in the private repository, where they belong' +
        (gone.length ? ' — cannot find: ' + gone.join(', ') : ''), gone.length === 0);
}

// ── LOCK 2 — the content of what WAS published ──────────────────────────────
console.log('\n═══ lock 2 — what the published files actually say ═══\n');
{
  const corpus = built
    .filter(f => f !== '.nojekyll')
    .map(f => ({ f: f, t: fs.readFileSync(path.join(OUT, f), 'utf8') }));

  // Each pattern is a thing that has no business on a public page, whatever
  // file it turns up in. This is the lock that catches a PUBLIC document
  // growing a private paragraph — which lock 1 cannot see.
  const FORBIDDEN = [
    [/OAUTH_CLIENT_SECRET/,        'the OAuth client secret property name'],
    [/OAUTH_CLIENT_ID/,            'the OAuth client id property name'],
    [/SESSION_SECRET/,             'the session signing key property name'],
    [/GOCSPX-/,                    'a Google client secret, verbatim'],
    // Deployment ids are checked below rather than here, because exactly ONE is
    // allowed and a blanket ban would have been answered by deleting the rule.
    // See "the one endpoint that is meant to be public".
    // Las direcciones de hoja se comprueban abajo y no aquí, por lo mismo que
    // los ids de despliegue: desde el 27/12 hay EXACTAMENTE UNA permitida —la
    // plantilla gratis— y una prohibición sin excepción es una prohibición que
    // alguien borra el primer día que estorba. Ver «la única hoja que debe ser
    // pública».
    // Jose's Gmail is NOT here, and deleting the check was not the fix.
    //
    // It failed on the first run, correctly: a personal Gmail standing as the
    // public contact of a commercial site is a thing to decide, not to
    // discover. Jose decided on 2026-08-29 — acopio.net has no mailbox yet, so
    // the Gmail stands in for now.
    //
    // A decision is not the same as no check. The address is named below as
    // CONTACT_EMAIL and asserted to appear ONLY where a contact belongs, and no
    // OTHER personal address may appear anywhere. So the day the mailbox
    // exists, changing it is one edit here and three in the sources — and until
    // then, the placeholder cannot quietly spread into a doc page.
    [/\bmargen(es)?\b/i,           'margin talk'],
    [/precio de costo/i,           'cost-price talk'],
    [/Script Propert/i,            'instructions about Script Properties'],
    [/\bcompetencia\b/i,           'the competitor research'],
    [/withStockLock_|requireAuth_|getInitialData/, 'internal function names — the shape of the source'],
    // A note to ourselves that reached the page as READABLE TEXT.
    //
    // The legal markdown opens with an HTML comment naming the source of truth
    // and saying the text is mirrored inside the app's own file. build-site.js
    // stripped comments AFTER converting the markdown — by which point mdToHtml
    // had escaped <!-- into &lt;!-- and wrapped it in a <p>. Nothing was
    // stripped, and the note stood at the top of the published terms and
    // privacy pages in full view of every visitor.
    //
    // Both locks passed it. Lock 1 only asks WHICH files shipped, and this list
    // had no pattern for it. Jose found it by reading his own site.
    //
    // Three patterns, because they fail differently: the note itself; any
    // escaped comment marker at all, which catches the next document that opens
    // with a comment nobody has thought of yet; and the names of the two
    // application files, which a public page has no reason to mention.
    [/SOURCE OF TRUTH/i,             'the "source of truth" note, as visible text'],
    [/&lt;!--/,                      'an HTML comment escaped into readable text instead ' +
                                     'of stripped — see stripComments in build-site.js'],
  ];

  FORBIDDEN.forEach(([re, what]) => {
    const hits = corpus.filter(c => re.test(c.t)).map(c => c.f);
    check('no published page contains ' + what +
          (hits.length ? ' — found in: ' + hits.join(', ') : ''), hits.length === 0);
  });

  // ── WHO IS THIS WRITTEN TO? ───────────────────────────────────────────
  //
  // The leak neither lock could see, found on 2026-09-01.
  //
  // docs/SOPORTE-Y-DEVOLUCIONES.md was published for weeks. It carries no
  // secret — no credential, no property name, no margin — so lock 2 had nothing
  // to grep for. And it was NAMED in build-site.js, deliberately, because the
  // reasoning was right: a promise nobody can read is not a promise. So lock 1
  // waved it through too.
  //
  // What was wrong was the READER. Its first line says "Este documento es para
  // Jose". It has a section called "Casos que van a aparecer, y qué contestar".
  // It marks which deadlines are my proposal rather than his decision, and it
  // says in writing that he has not yet decided whether to invoice as a person
  // or as an LLC. Every customer could read the seller's own playbook, and see
  // that the policy they were agreeing to was still being argued about.
  //
  // So this asks the question the other two cannot: does a published page
  // address the SELLER? A document written to Jose says "Jose" in the second
  // person, tells him what to answer, and marks its own open decisions. Those
  // are the phrases, not a vague tone check — a guard that needs judgement is a
  // guard that gets argued with.
  {
    const SELLER_FACING = [
      [/\bpara Jose\b/i,                  'says out loud that it is written for Jose'],
      [/qu[eé] contestar/i,                'tells the seller what to answer a customer'],
      [/propuesta m[ií]a/i,                'marks its own policy as not yet decided'],
      [/decisi[oó]n de Jose|decidi[oó] Jose/i, 'discusses whose decision a clause was'],
      [/\bno lo puedo hacer yo\b/i,        'assigns homework to the seller'],
      [/\bLLC\b/,                          'the seller\'s own company structure, undecided'],
      [/lo que falta decidir/i,             'a list of things still undecided']
      // Había un octavo patrón, /v11\.\d+/, para los números de versión usados
      // como cita ("decidido por Jose (v11.23)"). Se quitó en su primera
      // corrida: marcó changelog.html y novedades.html, que SON listas de
      // versiones — ahí el número es el contenido.
      //
      // No se arregló acotándolo a esas dos páginas, porque el patrón no
      // distinguía la cita del listado y sólo iba a volver a marcar la próxima
      // página que hablara de versiones. Lo que sí es fuga —atribuir una
      // cláusula a una decisión interna— ya lo atrapa /decisión de Jose/.
      //
      // Un candado que marca contenido legítimo es un candado que alguien
      // borra, y con él se van los siete que sí servían.
    ];
    const talking = [];
    corpus.filter(c => /\.html$/.test(c.f)).forEach(c => {
      SELLER_FACING.forEach(([re, what]) => {
        if (re.test(c.t)) talking.push(c.f + ' — ' + what);
      });
    });
    check('no published page is written TO the seller instead of the customer' +
          (talking.length ? '\n         ' + talking.join('\n         ') : ''),
      talking.length === 0);
  }

  // ── The one endpoint that is meant to be public ───────────────────────
  // A /exec address on a public page IS the address of a live Apps Script
  // deployment, and the rule that bans them is right: every customer install
  // has one, and publishing any of those hands a stranger the front door of
  // somebody's warehouse.
  //
  // This one is different in kind, not in degree. It is the contact form's
  // receiver — a standalone project that shares no sheet, no properties and no
  // permissions with any installation. It has to be public or the form cannot
  // post to it, and the worst anyone gets by abusing it is junk in a leads
  // sheet. Jose deployed it on 2026-08-31.
  //
  // So it is named here, exactly, and every OTHER deployment id is still
  // refused. A ban with no exception is a ban that gets deleted the first time
  // it is inconvenient; this one survives because the exception is written down.
  {
    const FORM_ENDPOINT = 'AKfycbxZGYzzytX6zAQe-IDddM4LQwzQia17Dtl9Ape4YWmmAcQgcRXPV9QfezwpWtk28Wo3';
    // Las DOS portadas, porque son el mismo fichero fuente publicado en dos
    // direcciones (inglés y español) para que la tarjeta de compartir salga en
    // el idioma correcto. Es el mismo formulario, no un segundo.
    const MAY_CARRY_ENDPOINT = ['index.html', 'es/index.html'];

    const strays = [];
    corpus.forEach(c => {
      (c.t.match(/AKfycb[A-Za-z0-9_-]{20,}/g) || []).forEach(id => {
        if (id !== FORM_ENDPOINT) strays.push(c.f + ' → ' + id.slice(0, 16) + '…');
        else if (MAY_CARRY_ENDPOINT.indexOf(c.f) === -1) strays.push(c.f + ' → the form endpoint');
      });
    });
    check('the only deployment id on the site is the contact form\'s receiver, ' +
          'and only on ' + MAY_CARRY_ENDPOINT.join(', ') +
          (strays.length ? ' — ALSO FOUND: ' + strays.join('; ') : ''), strays.length === 0);

    const onForm = corpus.some(c => c.f === 'index.html' && c.t.indexOf(FORM_ENDPOINT) !== -1);
    check('...and it is actually there, so the form is not silently back to ' +
          'opening a mail client', onForm);
  }

  // ── La única hoja que debe ser pública ────────────────────────────────
  // Una dirección de hoja de cálculo en una página pública es, normalmente, el
  // peor fallo posible de este sitio: la hoja de OX es el almacén entero —
  // clientes, obras, proveedores, costos— y basta el enlace para abrirla.
  //
  // Ésta es de otra clase, no de otro grado. Es la PLANTILLA de la versión
  // gratis: una copia vacía que existe para que cualquiera la copie, y el
  // enlace es el producto. Jose la pasó el 27/12 para ponerla en la portada.
  //
  // Tres cosas se exigen, y las tres por un motivo distinto:
  //
  //   1. Que el id sea EXACTAMENTE éste. Cualquier otra hoja sigue prohibida,
  //      así que el día que alguien pegue otro enlace esto se pone rojo y lo
  //      decide una persona, que es lo que la regla original protegía.
  //   2. Que termine en `/copy` y NO en `/edit`. La misma hoja con `/edit`
  //      invita a entrar en el original en vez de llevarse una copia — y si
  //      alguna vez se compartiera como editor, a cambiarlo para todos.
  //   3. Que esté SÓLO en las dos portadas. En una guía o en los Términos no
  //      pinta nada, y ahí es donde se cuela sin que nadie lo note.
  //
  // LO QUE ESTO NO COMPRUEBA, Y HAY QUE SABERLO: que la plantilla esté limpia.
  // Una copia de Google se lleva TODAS las pestañas, así que una
  // `ACOPIO_CONFIG_SNAPSHOT` olvidada dentro viajaría a cada cliente con las
  // propiedades del script en texto plano. Eso no se ve desde aquí: se
  // comprueba en la app, con 🔧 Advanced → 🔎 Check if this copy is a clean
  // template, y está escrito en docs/MASTER-TEMPLATE.md.
  {
    const PLANTILLA = '1kZdo7Vgydzlw4hyVecoOvl65P5q0NUxHMYnyZ8vJsFY';
    const MAY_CARRY_SHEET = ['index.html', 'es/index.html'];
    const sueltas = [];
    corpus.forEach(c => {
      (c.t.match(/docs\.google\.com\/spreadsheets\/d\/([A-Za-z0-9_-]{20,})(\/\w+)?/g) || [])
        .forEach(u => {
          const id = u.split('/d/')[1].split('/')[0];
          if (id !== PLANTILLA) sueltas.push(c.f + ' → ' + id.slice(0, 12) + '…');
          else if (MAY_CARRY_SHEET.indexOf(c.f) === -1) sueltas.push(c.f + ' → la plantilla');
          else if (!/\/copy$/.test(u)) sueltas.push(c.f + ' → la plantilla sin /copy: ' + u.slice(-12));
        });
    });
    check('la única hoja enlazada es la plantilla gratis, con /copy y sólo en ' +
          MAY_CARRY_SHEET.join(', ') +
          (sueltas.length ? ' — TAMBIÉN: ' + sueltas.join('; ') : ''), sueltas.length === 0);

    const enPortada = corpus.some(c => c.f === 'index.html' && c.t.indexOf(PLANTILLA) !== -1);
    check('...y está puesta, así que la página no ha vuelto a «pide el enlace» ' +
          'mientras promete que te la instalas tú solo', enPortada);
  }

  // ── The application's own filenames ───────────────────────────────────
  // Not on the FORBIDDEN list above, because two pages have to name them and a
  // blanket ban would have been answered by deleting the check.
  //
  //   docs/instalacion.html — the customer pastes those two files into Apps
  //   Script. Naming them IS the document.
  //
  //   README.md — names them in order to forbid them.
  //
  // Everywhere else there is no reason, and twice there was no reason: both the
  // landing and the overview carried a CSS comment saying the palette came from
  // Index_v3_fixed.html. Harmless on its own, and exactly the class of leftover
  // that put the "source of truth" note on the terms page — a note to ourselves
  // that shipped because nothing was looking.
  {
    const MAY_NAME_SOURCES = ['docs/instalacion.html', 'README.md'];
    const named = corpus
      .filter(c => /Index_v3_fixed|Code_v3_fixed/.test(c.t))
      .map(c => c.f)
      .filter(f => MAY_NAME_SOURCES.indexOf(f) === -1);
    check('the application filenames appear only where a reader needs them ' +
          '(' + MAY_NAME_SOURCES.join(', ') + ')' +
          (named.length ? ' — also in: ' + named.join(', ') : ''), named.length === 0);
  }

  // ── The public contact address ────────────────────────────────────────
  // PLACEHOLDER, on the record. Jose, 2026-08-29: "aún no tengo correo de
  // acopio, pero puedes poner joseisrael5101@gmail.com por ahora." Replacing
  // it later is one line here and three in the sources.
  const CONTACT_EMAIL = 'joseisrael5101@gmail.com';
  // docs/soporte.html se sumó el 01/09, y sólo después de que este candado lo
  // rechazara — que es el arreglo funcionando. Es la página que PROMETE
  // respuesta en un día hábil; una promesa de contestar sin decir a dónde
  // escribir es media promesa.
  const MAY_CARRY_CONTACT = ['index.html', 'es/index.html', 'terms.html',
                             'privacy.html', 'docs/soporte.html'];

  const carriers = corpus.filter(c => c.t.indexOf(CONTACT_EMAIL) !== -1).map(c => c.f);
  check('the contact address is on the pages where a reader looks for it (' +
        carriers.join(', ') + ')', carriers.length >= 1);
  const strays = carriers.filter(f => MAY_CARRY_CONTACT.indexOf(f) === -1);
  check('...and NOWHERE else — a placeholder that spreads is a placeholder ' +
        'nobody manages to replace' +
        (strays.length ? ' — also in: ' + strays.join(', ') : ''), strays.length === 0);

  // Any OTHER address is either a leak or a mistake. The support one is a
  // business address by definition; a second personal one is neither.
  //
  // SÓLO EN LOS FICHEROS DE TEXTO, y conviene explicar por qué no es aflojar el
  // candado. El patrón de un correo es flojo a propósito —tiene que serlo para
  // cazar uno cualquiera— y dentro de una imagen hay bytes al azar: al publicar
  // og.jpg, esta comprobación "encontró" la dirección `2@6.fh`, que no es de
  // nadie. Una prueba que acusa de una fuga que no existe deja de leerse, y
  // entonces no caza la que sí.
  //
  // Las comprobaciones de CADENAS CONCRETAS de arriba siguen mirando el sitio
  // ENTERO, imágenes incluidas: unos bytes al azar pueden parecer un correo,
  // pero no van a deletrear OAUTH_CLIENT_SECRET. Se quita el falso positivo sin
  // quitar ni una sola cobertura real.
  const BINARIO = /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|otf|pdf)$/i;
  const addrs = {};
  corpus.filter(c => !BINARIO.test(c.f))
    .forEach(c => (c.t.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [])
    .forEach(a => { if (a !== CONTACT_EMAIL) addrs[a.toLowerCase()] = 1; }));
  const others = Object.keys(addrs).filter(a => !/@(example|acopio)\./.test(a));
  check('no second personal address appears in any text file on the site' +
        (others.length ? ' — found: ' + others.join(', ') : ''), others.length === 0);

  const support = corpus.filter(c => /soporte|terms|privacy/.test(c.f));
  check('the support and legal pages were built (' + support.length + ')', support.length >= 3);
}

// ── The domain ──────────────────────────────────────────────────────────────
console.log('\n═══ the domain ═══\n');
{
  const cname = fs.readFileSync(path.join(OUT, 'CNAME'), 'utf8').trim();
  check('CNAME names exactly one host (' + cname + ') — two names without a ' +
        'redirect is two sites to a search engine and to a cookie',
    cname === 'www.acopio.net');
  check('...and it is the www form Jose chose', /^www\./.test(cname));
  check('.nojekyll is present, so GitHub Pages serves the files as written ' +
        'rather than running them through Jekyll',
    fs.existsSync(path.join(OUT, '.nojekyll')));
  check('the README says the repository is generated, so nobody edits a page ' +
        'here and loses it on the next build',
    /do not edit here/i.test(fs.readFileSync(path.join(OUT, 'README.md'), 'utf8')));
}

console.log('\n' + '─'.repeat(72));
console.log('Two locks, deliberately independent: the allow-list here is written');
console.log('out by hand rather than imported from build-site.js, so one wrong');
console.log('list cannot satisfy both. Nothing is pushed until this passes.');
console.log('─'.repeat(72));

console.log('\nsite privacy: ' + (fail === 0 ? 'ok' : (fail + ' FAILED')));
process.exit(fail === 0 ? 0 : 1);
