# tools/

Checks that run before anything is sent to Jose. All of them, every time.

**Córrelas con `node tools/run-suite.js`**, que lee este mismo bloque y ejecuta
cada línea, sea `node` o `python3`. No las copies a mano: así es como la v16.7
llegó rota — el filtro que se usaba empezaba en la primera línea `node tools/`,
y `check-refs.py` es la primera del bloque y es `python3`, así que llevaba una
sesión entera sin ejecutarse. Cogía el fallo y lo nombraba.

`check-suite.js` comprueba que esta lista esté **completa**; `run-suite.js`
comprueba que se haya **ejecutado entera**. Hacen falta las dos.

```
python3 tools/check-refs.py Index_v3_fixed.html Code_v3_fixed.gs
node --check <js extracted from the HTML <script> blocks>
node --check <Code_v3_fixed.gs copied to .js>
node tools/test-modal-shield.js
node tools/test-button-states.js
node tools/test-topbar-deck.js
node tools/test-checkin.js
node tools/test-pricing.js
node tools/test-project-cost.js
node tools/test-role-label.js
node tools/test-waste-cost.js
node tools/test-rack-drawer.js
node tools/test-backup-status.js
node tools/test-backup-backfill.js
node tools/test-tooltip-edge.js
node tools/test-tip-in-settings.js
node tools/test-stock-cat-column.js
node tools/test-estado-stock.js
node tools/test-stock-levels-bar.js
node tools/test-splash-notes.js
node tools/test-account-tooltip.js
node tools/test-favicon.js
node tools/test-responsive-polish.js
node tools/test-price-alert.js
node tools/test-account-tooltip-delay.js
node tools/test-bell-tooltip-collision.js
node tools/test-rowmode-stable.js
node tools/test-header-merge.js
node tools/test-menu-lateral.js
node tools/test-telefono-home.js
node tools/test-cache-arranque.js
node tools/test-sysactivity-dismiss.js
node tools/test-morning-arrived.js
node tools/test-legal-sync.js
node tools/test-config-snapshot.js
node tools/test-concurrency.js
node tools/test-category-rename.js
node tools/test-cfg-rename-reload.js
node tools/test-space-usage.js
node tools/test-ai-key.js
node tools/test-correo-mal-escrito.js
node tools/test-respaldo-parado.js
node tools/test-se-ve-al-guardar.js
node tools/test-borrar-y-editar-se-ven.js
node tools/test-editar-alcanza-el-historico.js
node tools/test-editar-lo-archivado.js
node tools/test-borrar-usuario.js
node tools/test-borrar-de-verdad.js
node tools/test-atar-la-entrega.js
node tools/test-reasignar.js
node tools/test-tarjetas-de-stock.js
node tools/test-fila-fantasma.js
node tools/test-vuelta-del-login.js
node tools/test-cinco-sin-riesgo.js
node tools/test-escala.js
node tools/test-espaciado.js
node tools/test-topes.js
node tools/test-proyecto-nuevo.js
node tools/test-ubicacion-avisa.js
node tools/test-novedades.js
node tools/test-qr.js
node tools/test-etiqueta-ubicacion.js
node tools/test-franja-conexion.js
node tools/test-escanear.js
node tools/test-vigilante-arranque.js
node tools/test-escanear-boton.js
node tools/test-boneyard.js
node tools/test-gratis-escribe-igual.js
node tools/test-limite-6min.js
node tools/test-equis-campos.js
node tools/test-return-fuera.js
node tools/test-return-lista.js
node tools/test-avisos-que-se-apilan.js
node tools/test-candados-hablan-de-lo-mismo.js
node tools/test-ventana-limpia.js
node tools/test-basica-sin-menu.js
node tools/test-la-puerta-al-principio.js
node tools/test-el-aviso-se-puede-tocar.js
node tools/test-el-mapa-vacio-lleva-a-crear.js
node tools/build-basica.js && node tools/test-basica.js
node tools/test-la-copia-nueva-se-arregla-sola.js
node tools/test-pegar.js
node tools/test-importar-sin-perder.js
node tools/test-borrar-en-tanda.js
node tools/test-fusionar-y-ver-errores.js
node tools/test-seguro-que-si.js
node tools/test-dentro-y-fuera.js
node tools/test-mes-del-changelog.js
node tools/test-ediciones-coinciden.js
node tools/test-errorlog-fila-nueva.js
node tools/test-ajustes-no-se-quedan-grises.js
node tools/test-ajustes-al-dia.js
node tools/test-labels-caben.js
node tools/test-vaciar-locacion.js
node tools/test-version-y-pro-arriba.js
node tools/test-locaciones-sin-catalogar.js
node tools/test-stock-mira-las-dos-hojas.js
node tools/test-reserva-viaja.js
node tools/test-reserva-no-deja-salir.js
node tools/test-envolturas-reenvian.js
node tools/test-estantes-fantasma.js
node tools/test-deshacer-mudanza.js
node tools/test-vigilante-arranque.js pegar/Index_v3_fixed.html
node tools/test-telefono.js
node tools/test-verdad-y-huerfanos.js
node tools/test-fotos-y-mayusculas.js
node tools/test-brand-corner.js
node tools/test-terms-checkbox.js
node tools/test-entry-autofill.js
node tools/test-packs.js
node tools/test-form-symmetry.js
node tools/test-pack-prompt.js
node tools/test-start-here.js
node tools/test-transfer-project.js
node tools/test-edit-gaps.js
node tools/test-incoming.js
node tools/test-incoming-delete.js
node tools/test-adjust.js
node tools/test-adjust-form.js
node tools/test-adjust-ve-el-rojo.js
node tools/test-la-deuda-llega-a-la-pantalla.js
node tools/test-de-un-sitio-al-mismo-sitio.js
node tools/test-la-misma-cosa-con-tres-nombres.js
node tools/test-fusionar-materiales.js
node tools/test-invariantes.js
node tools/test-robot.js
node tools/test-filtro-materiales.js
node tools/test-lista-materiales-visible.js
node tools/test-data-quality.js
node tools/test-landing-i18n.js
node tools/test-endpoint-auth.js
node tools/test-local-dates.js
node tools/test-fractional-qty.js
node tools/test-cost-privacy.js
node tools/test-html-escaping.js
node tools/test-window-stack.js
node tools/test-use-before-var.js
node tools/test-indice.js
node tools/test-la-misma-version.js
node tools/test-nombres-que-no-se-pisan.js
node tools/test-los-dos-escapes.js
node tools/test-auditoria-nombra-el-movimiento.js
node tools/test-papelera-se-alinea-sola.js
node tools/test-importacion-con-nombre-propio.js
node tools/test-deshacer-no-llena-la-papelera.js
node tools/test-el-aviso-dice-la-verdad.js
node tools/test-hoja-estrecha-no-revienta.js
node tools/test-vuelven-a-su-sitio.js
node tools/test-las-tres-del-2-de-noviembre.js
node tools/test-la-importacion-deshecha-se-va.js
node tools/test-precio-al-material.js
node tools/test-las-tres-del-3-de-noviembre.js
node tools/test-guardar-y-la-franja.js
node tools/test-categorias-marcar-y-actuar.js
node tools/test-la-cuota-se-desliza.js
node tools/test-el-fichero-sucio.js
node tools/test-aviso-de-stock-bajo.js
node tools/test-importar-elegir-y-corregir.js
node tools/test-asistente-una-lista.js
node tools/test-el-dinero-no-se-desvia.js
node tools/test-nada-se-mueve.js
node tools/test-casilla-dedo-y-ojo.js
node tools/test-etiqueta-dice-lo-guardado.js
node tools/test-la-foto-llena-la-hoja.js
node tools/test-fotos-en-rafaga.js
node tools/test-cerrar-y-seguir.js
node tools/test-tarjetas-en-el-telefono.js
node tools/test-barra-que-cabe.js
node tools/test-lo-del-16-11.js
node tools/test-url-de-la-app.js
node tools/test-no-saltar-al-cargar.js
node tools/test-config-escritura.js
node tools/test-pie-de-ventana.js
node tools/test-barra-conexion.js
node tools/test-revocar-acceso.js
node tools/test-acceso-denegado.js
node tools/test-enlace-pulsable.js
node tools/test-ubicacion-que-no-existe.js
node tools/test-informe-diario-hora.js
node tools/test-renombrar-de-uno-en-uno.js
node tools/test-sysact-followthrough.js
node tools/test-daily-report.js
node tools/test-morning-closes.js
node tools/test-morning-arrivals.js
node tools/test-user-column.js
node tools/test-derived-refresh.js
node tools/test-row-leave.js
node tools/test-bell-count.js
node tools/test-also-arrived.js
node tools/test-labels.js
node tools/test-selection-survives.js
node tools/test-site-links.js
node tools/test-site-seo.js
node tools/test-arrived-to-entry.js
node tools/test-settings-reopen.js
node tools/test-settings-system-tab.js
node tools/test-topbar-sticky.js
node tools/test-product-link.js
node tools/test-quiet-reload.js
node tools/test-busy-retry.js
node tools/test-live-pulse.js
node tools/test-lock-visible.js
node tools/test-inc-supplier.js
node tools/test-no-caduca.js
node tools/test-entry-todo-corre.js
node tools/test-carrera-incoming.js
node tools/test-andamio.js
node tools/test-refresco-tanda.js
node tools/test-tanda-borrado.js
node tools/test-salidas-animadas.js
node tools/test-seleccion-viva.js
node tools/test-sello-antes.js
node tools/test-usuarios-barra.js
node tools/test-short-stock.js
node tools/test-settings-boxes.js
node tools/test-toast-and-buttons.js
node tools/test-live-exit-unlock.js
node tools/test-load-race.js
node tools/test-movement-id.js
node tools/test-archivo-nocturno.js
node tools/test-canario-archivo.js
node tools/test-historico-tandas.js
node tools/test-papelera-ciclo.js
node tools/test-dependencias-material.js
node tools/test-formato-plantilla.js
node tools/test-demo-nombres.js
node tools/test-trash.js
node tools/test-role-permissions.js
node tools/test-move-tabs.js
node tools/test-delete-queue.js
node tools/test-mov-columns.js
node tools/test-locations.js
node tools/test-text-stays-text.js
node tools/test-write-queue.js
node tools/test-restore-batch.js
node tools/test-stock-basket.js
node tools/test-headers-repair.js
node tools/test-incoming-week.js
node tools/test-mazo-contador.js
node tools/test-pintar-al-confirmar.js
node tools/test-reservas.js
node tools/test-reservas-tira.js
node tools/test-incoming-duplicado.js
node tools/test-capas.js
node tools/test-ventanas.js
node tools/test-columnas.js
node tools/test-una-mala-no-tumba-las-demas.js
node tools/test-sin-autorrelleno.js
node tools/test-gemelos-que-se-leen-igual.js
node tools/test-deshacer-pasados-los-20-segundos.js
node tools/test-vaciar-la-papelera.js
node tools/test-la-reserva-vuelve-al-deshacer.js
node tools/test-la-pantalla-no-parpadea.js
node tools/test-soltar-contesta-enseguida.js
node tools/test-el-tablero-cuenta-todo-el-archivo.js
node tools/test-dos-barras-no-se-llaman-igual.js
node tools/test-un-material-a-cero-sigue-estando.js
node tools/test-no-se-suman-unidades-distintas.js
node tools/test-la-lista-del-navegador-se-fue.js
node tools/test-el-anillo-de-los-veinte-segundos.js
node tools/test-el-candado-es-un-interruptor.js
node tools/test-la-categoria-no-viene-elegida.js
node tools/test-el-catalogo-se-guarda-igual.js
node tools/test-el-rotulo-ocupa-sitio.js
node tools/test-dos-cosas-a-la-vez.js
node tools/test-landing-verdad.js
node tools/test-tres-tarjetas-de-precio.js
node tools/build-site.js && node tools/test-site-privacy.js
node tools/check-changelog.js
node tools/check-publicado.js
node tools/test-solo-ingles.js
node tools/sync-legal.js --check
node tools/mapa.js --check
node tools/build-fingerprint.js --check
node tools/check-suite.js
```

Seis de esas pruebas llevaban entre uno y cuatro días escritas y **ninguna
estaba en esta lista**. Corrían porque yo me acordaba de correrlas, que es
exactamente la garantía que no tiene ninguna. Es el agujero que
`test-endpoint-auth` describe para las funciones públicas —nada contaba las
puertas— aplicado a las propias pruebas. `check-suite.js` es lo que ahora pone
la suite en rojo cuando alguien escribe una prueba y se olvida de esta lista.

Y cuando el release toca la landing, el changelog o los documentos públicos,
falta un paso más — **el que se olvidó durante catorce días**:

```
node tools/publish-site.js          # dice qué cambiaría
node tools/publish-site.js --push   # lo publica
```

Escribir el cambio y publicarlo son dos actos en dos repositorios: las fuentes
viven aquí, en `landing/`, y el sitio que la gente ve se sirve desde
`jic51/acopio-site`. En septiembre de 2026 las fuentes estuvieron corregidas y
probadas dos semanas mientras acopio.net seguía enseñando la página del día 3 —
la suite en verde, el changelog al día, y nada mirando el segundo paso. Lo
encontró Jose abriendo su propia web. `check-publicado.js` es lo que ahora pone
la suite roja cuando vuelve a pasar.

`tools/audit-responsive.js` and `tools/test-scale.js` are tape measures, not
tests — run them when the thing they measure changes, read the numbers, fix
what they show, run again. `audit-responsive.js` measures layout at six device
sizes; `test-scale.js` measures how calculateStock() behaves as one
installation's archive grows (it was linear to 100k movements when last run,
which answered "does the stock engine have a ceiling?" — no — and pointed the
remaining scale risk at Sheets I/O and concurrency instead).

The browser tests need `npm install playwright` once; Chromium is already on
the machine (`/opt/pw-browsers/chromium-*/chrome-linux/chrome`, override with
`CHROME_PATH`).

## Why there are browser tests at all

`node --check` parses. It does not run. `check-refs.py` finds calls to
functions nobody defined. Between them they catch typos and missing code, and
they caught nothing at all when v9.63 shipped code that was valid and simply
never stopped — an observer loop that starved the page and left the app on a
blank loading screen.

Anything that behaves over TIME — an observer, a timer, a state a button has to
come back from — is invisible to both. Those get a browser test.

- `test-modal-shield.js` — the window shield: one sync at startup and no loop,
  background frozen, front window live, stacking in both directions, everything
  released on close.
- `test-button-states.js` — the busy/done helpers: a button always gets its
  label back, on success and on failure, and the callback never runs before the
  tick or gets lost when the button is missing.
- `test-topbar-deck.js` — the notification pile's open/close (driven from JS
  because CSS `:hover` fed back into itself and made the front card resize three
  times), the scroll lock while it is open, the exit animation, and a
  MEASUREMENT that the tab bar is centred. That last one is the argument for
  browser tests in one line: the old auto-margin layout put the tabs 146px off
  centre and looked almost right.
- `audit-responsive.js` — opens the real app at six device sizes, on every tab,
  and reports sideways page scroll, controls too small for a thumb, anything
  past the right edge, and page errors. Screenshots land in ./audit/.
- `test-checkin.js` — runCheckin_'s milestone bookkeeping (Code_v3_fixed.gs),
  run in a Node vm with Apps Script's globals stubbed and time itself faked:
  fires once per milestone, never twice, catches up a backlog of overdue
  milestones as ONE email not several, stays silent when the customer is
  actually using the app, stays silent with no SUPPORT_EMAIL configured, and
  backfills SETUP_COMPLETED_AT on a pre-existing install without a false alarm.
- `test-pricing.js` — the weighted-average cost engine (addMovementsBatch_'s
  pricing branch, saveAvgCostUpdates_, and their real dependencies), lifted
  verbatim into a Node vm against fake in-memory sheets: bootstraps on a
  material's first cost, blends by quantity on the next one, a blank cost
  changes nothing, EXIT/WASTE always price from the average and ignore
  whatever a client sends, an unpriced material gets a blank cost (never a
  misleading 0), a purchase split across racks still blends correctly, cents
  round properly, and the CONFIG write-back updates one row per material
  rather than appending a duplicate on every entry.

- `test-project-cost.js` — renderProjectView's "Project Cost" tile, lifted
  verbatim into a Node vm against synthetic movements: sums EXIT.totalCost only
  (a RETURN or WASTE in the mix must not count), an uncosted EXIT contributes
  nothing rather than NaN, no priced EXIT at all hides the tile instead of
  showing $0, a legacy DISPATCHED row still normalizes to EXIT and counts, and
  the tile never renders for a role without canSeeCosts.
- `test-role-label.js` — the customizable WAREHOUSE-role display name
  (`_displayRole`, `_roleBadge`), lifted verbatim into a Node vm: ADMIN and
  VIEWER are never affected by a WAREHOUSE-only label, the badge still carries
  the `role-badge-warehouse` CSS class regardless of label text, the literal
  internal value never leaks once relabeled, and a label containing
  HTML-sensitive characters renders escaped rather than as live markup.

- `test-waste-cost.js` — renderStats's "Waste Cost" dashboard tile, lifted
  verbatim into a Node vm against synthetic movements: sums the cost STAMPED
  on each WASTE row (never today's average — waste from last year must not
  reprice itself), ENTRY/EXIT don't count, an uncosted WASTE row contributes
  nothing rather than NaN, no priced WASTE hides the tile instead of showing
  $0, a legacy DISPATCHED row normalizes to EXIT and stays excluded, and the
  tile never renders for a role without canSeeCosts.

- `test-rack-drawer.js` — the redesigned Rack Drawer (Warehouse Map → click a
  location), a full Playwright run against the real app: the photo section is
  gone, the Exit/Transfer/Waste menu stays collapsed until a material name is
  tapped, tapping Exit/Transfer/Waste opens the real movement modal with
  category/name/source rack pre-filled and qty left blank, and tapping the
  green "N avail" figure fills qty with that number — in the EXIT rows, the
  TRANSFER row, and the single-field WASTE stock check. This is the one that
  actually clicks the menu open and reads the resulting form fields, not just
  the HTML string that would build it. Also covers three data-integrity bugs
  Jose caught by using the app: an already-open drawer re-rendering (or
  auto-closing, if the rack is now empty) the moment fresh stock data lands
  instead of keeping showing a material that already left, the EXIT
  destination / single-material category fields actually resetting between
  two movements in a row instead of silently carrying over what was typed
  into the PREVIOUS one, and the TRANSFER row's "avail" figure showing the
  moment a rack is picked instead of staying blank until qty is typed —
  which made the whole tap-to-fill-qty shortcut impossible on a row the Rack
  Drawer had just pre-filled with a blank qty on purpose. Also covers
  switching type INSIDE an already-open modal (the Exit/Transfer/Return/
  Waste bar at the top): Entry and Return stay hidden for the life of a Rack
  Drawer material session (neither has a "from this exact rack" reading), and
  switching between Exit/Transfer/Waste keeps the same material instead of
  landing on an empty form — the two types keep completely separate fields
  (exit-cat-1/exit-name-1 vs the shared mType/mName), so nothing carried over
  on its own before this.
- `test-backup-status.js` — the backup box in Settings → System
  (`_drawBackupBox`), lifted verbatim into a Node vm: hidden on a fresh
  install with nothing recorded yet, shown with the right relative time and a
  working Drive link once there is one, an HTML-sensitive file name renders
  escaped, and the line survives even with the nightly schedule turned off
  (schedule and history are separate facts). Also covers the v9.93 full list
  — Jose asked what a customer does when they want YESTERDAY's backup, and
  the answer was "go hunting in Drive", since only the newest was ever
  linked. Every backup is now reachable, collapsed behind a count so ~30
  near-identical rows do not take over the tab, escaped in the list too, not
  offered at all when there is only one, and absent without crashing on an
  install whose server has not been redeployed yet. The list is built from
  the Drive folder (`listBackups_`) rather than AUDIT_LOG on purpose: the
  folder says what still EXISTS, so a backup the customer deleted stops
  being listed instead of being listed with a link that lands on Drive's
  "unable to open the file at this time". Writing LAST_BACKUP_AT/NAME/
  FILE_ID Script Properties on every backup (runBackupNow_) exists because
  AUDIT_LOG's ~1500-row readable tail can scroll a backup entry past in under
  a day on a busy install, even though the file is safe in Drive the whole
  time.
- `test-backup-backfill.js` — the one-time Drive backfill for installs that
  were already backing up before LAST_BACKUP_AT existed (getBackupStatus /
  _findMostRecentBackup_), lifted verbatim into a Node vm with DriveApp and
  PropertiesService stubbed: picks the actual NEWEST of several existing
  backup files (not first-in-list, not oldest), remembers what it found so
  the next load never re-scans Drive, does nothing false on a genuinely fresh
  install with no backups at all, and the trivial one-file case works too.
- `test-tooltip-edge.js` — the shared .tip tooltip's edge-avoidance
  (`_positionTip`), a Playwright run measuring real layout: an icon near the
  left or right edge of the window gets the bubble anchored to that same
  side instead of centred off past the viewport, one in the middle stays
  centred, and hovering back and forth leaves no stale edge class behind.
- `test-splash-notes.js` — the loading screen's rotating phrases and manual
  reload fallback (SPLASH_NOTES / `_showSplashReload`), a Playwright run
  using clock mocking to fast-forward through the real 3.5s rotation instead
  of actually waiting ~18 seconds per run: starts on the first phrase,
  rotates through all of them in order, the last one says the wait is longer
  than expected and stays there instead of looping back to "Connecting…", a
  working Reload control appears only once the phrases run out (not before),
  and hiding the splash for a real successful load stops the rotation for
  good.
- `test-account-tooltip.js` — the account button's tooltip
  (`_setAccountIdentity`'s data-tip build), lifted verbatim into a Node vm:
  shows the real name over the role (not the old static "Your account"),
  honors a custom WAREHOUSE role label instead of the raw internal value,
  falls back to email when there's no name on record, and confirms a name
  with HTML-sensitive characters is safe by construction (CSS `attr()` is
  never parsed as markup).
- `test-favicon.js` — the browser-tab icon, real Playwright against the real
  app: a real Acopio-branded icon from first paint instead of the generic
  Apps Script one Jose was seeing, swaps to the company's own uploaded logo
  the moment one exists (no second upload), and reverts to the default mark
  if the logo is removed.
- `test-responsive-polish.js` — three of Jose's screen-size reports, real
  viewport geometry at real sizes (nothing here is knowable from source
  alone): the topbar brand (logo/name/Acopio badge) stacks vertically and
  left-aligned on a real screen with the version number gone from there
  entirely, the SAME topbar stays the original row layout on a phone (only
  large screens were asked for), the version tag is hidden everywhere either
  way, the "not on your lists yet" bell panel measures out to two-thirds of
  a phone's width instead of half, and the Rack Drawer measures out to
  two-thirds instead of nearly the whole screen.
- `test-price-alert.js` — the ENTRY price-change alert (`_checkPriceChange`),
  lifted verbatim into a Node vm: no alert inside the ±15% threshold (noise,
  not a real change), warns on a real increase and informs on a real
  decrease with the right percentage and dollar figures in each direction,
  no alert for a material with no cost history yet to compare against, no
  crash on a blank cost/name/zero, and an alert that actually clears once
  the number is corrected back toward the average rather than staying stuck.
- `test-account-tooltip-delay.js` — the account button's 4-second hover
  delay (Jose: unlike the instant info icons, this one is for someone who
  lingers), a Playwright run reading the real computed `transition-delay`
  Chromium will animate with (CSS transitions run on the compositor's own
  clock, not page.clock's faked JS timers, so waiting 4 real seconds isn't
  needed): 4s while hovering the account button, every other `.tip` tooltip
  on the page stays instant (0s), and the tooltip is invisible at rest.
- `test-bell-tooltip-collision.js` — the account tooltip vs. the
  notification bell on a narrow phone: below 720px the bell sits directly
  under the avatar with the exact same 8px gap the tooltip drops down by,
  so Jose caught the bell rendering right through the tooltip's name/role
  text. v9.88 pushed the tooltip down to clear it; Jose (v9.90) wanted it
  back at its natural position instead, so now the bell fades out while the
  tooltip is up — timed to the same 4s hover delay, back instantly the
  moment the hover ends, and inert to taps while invisible
  (pointer-events:none). A wide screen, where the bell doesn't exist at all
  (the corner deck takes over), is unaffected by hovering the avatar.
- `test-rowmode-stable.js` — the Movements table's Edit/Delete row-mode
  toggle buttons, real Playwright clicks at three widths: clicking Edit (which
  makes a hint sentence appear) must not move the buttons, the hint has to
  render below them rather than beside them, and toggling Edit back off must
  return to the exact same spot. Root cause was the hint sharing a flex line
  with the "⚙ Columns" button above the table — long enough, it didn't fit and
  shoved the whole row down to a new toolbar line. The row-mode bar now lives
  on its own dedicated line from the start.
- `test-concurrency.js` — which write paths take the script lock, and what it
  costs when they do not. Two halves, deliberately labelled as different kinds
  of evidence: Part 1 is FACT read out of Code_v3_fixed.gs (who locks, whether
  the archive read happens inside the lock, whether it is released in a
  finally); Part 2 is a MODEL of read-modify-write showing a lost update with
  and without the lock — it does not execute addMovementsBatch_, which needs
  real Sheets. Neither proves a live installation survives four people at
  once; that still needs a deployed copy and several browsers. It earned its
  place immediately by finding a seventh unlocked stock-writer that reading
  the code by eye had cleared: renaming a category rewrites the Category cell
  of every matching archive row, which reads as a settings change. The
  known-gap list is spelled out by hand so that fixing one, or adding a new
  one, both force it to be updated rather than quietly passing.
- `test-category-rename.js` — the bulk Category-column rewrite
  (`renameCategoryColumn_`), lifted verbatim into a Node vm and run against a
  fake Sheet that records every round trip. Written because v10.1 replaced a
  setValue-per-row loop with one setValues, and that trade moves the risk: a
  mistake no longer corrupts rows slowly, it corrupts the whole column at
  once. So the assertion that matters is not "did the right cells change" but
  "did every OTHER cell come out byte-identical" — plus IGUANA surviving a
  rename of IGU, an empty cell staying empty, and a no-match rename writing
  nothing at all. It also reads the CALL SITE, because a correct helper
  pointed at one sheet is still a bug: renaming has to touch ARCHIVE_HISTORY
  as well as the archive (refreshDerivedSheets_ reads the two concatenated, so
  renaming only one splits a category into two materials the first time old
  rows are archived), rebuild the derived sheets afterwards, and write CONFIG
  from the same uppercased value the archive gets. That last one is the bug
  that started it: the catalog held "IGU (isolated glass unit)" while the
  movements held "IGU (ISOLATED GLASS UNIT)".
- `test-cfg-rename-reload.js` — the browser half of the same bug, and the one
  the server fix did not cover. v10.1 renamed the category correctly
  everywhere on the server; the tab still held movement rows saying the old
  name while the filter dropdown had already been patched to the new one, so
  filtering by a renamed category returned an empty table until the page was
  reloaded by hand. The fix is one line, which is exactly the kind of thing a
  later refactor drops silently, so both halves are asserted: a category
  rename MUST reload (skipCache + quiet), and add / delete / a project rename
  must NOT — `_applyCfgChangeLocally` exists so that entering ten categories
  is not ten round trips. Runs the real function in a vm with the browser
  stubbed.
- `test-space-usage.js` — the storage indicator's ESTIMATE, which is the only
  part of it that can lie. The bar reports a fact; the projection is where a
  wrong number either panics a customer with fifteen years of room or
  reassures one with nine months. Runs the real `spaceEstimate_` in a vm
  against fake timestamp columns, holding both failure modes shut: the opening
  inventory (hundreds of movements in three days) must not set the pace, and a
  rising pace must BRACKET a second figure rather than compound into a curve.
  It earned its place immediately by catching an off-by-one — `age <= 90`
  made the recent window 91 days wide, so every steady installation measured
  as growing 1% and would have been shown a "if your pace keeps growing"
  sentence that meant nothing. Fixed with strict bounds plus a 15% floor
  below which volume is treated as weather, not a trend.
- `test-ai-key.js` — the Gemini key, now settable from Settings → System
- `test-correo-mal-escrito.js` — una errata en un correo de usuario: se puede corregir desde la app, con sus guardas, y se avisa del dominio casi-igual antes de guardar
- `test-respaldo-parado.js` — que la app diga que el respaldo nocturno dejó de correr, y que se calle cuando no pasa nada
- `test-se-ve-al-guardar.js` — lo guardado se ve en el mismo segundo: el servidor devuelve las filas que escribió y las tres pantallas las pintan sin volver a preguntar
- `test-borrar-y-editar-se-ven.js` — lo mismo para borrar y editar: las cifras de después cuando el refresco de verdad ocurrió, y la fila editada tal como quedó en la hoja
- `test-editar-alcanza-el-historico.js` — **MU-61 · la edición llega a la otra hoja, y escribe en la fila que es.** Jose, 29/12, sobre seis filas que no podía tocar: *«la edición debería poder alcanzar el archive ya que todos los movimientos ahora tienen un id»*. Los movimientos viejos viven en `ARCHIVE_HISTORY` y la edición localizaba la fila por su **número** contra `MASTER_ARCHIVE_V3`: mandarle el número de un archivado no habría dado error, **habría escrito encima de otro movimiento**, con su razón, su correo y su línea de auditoría, todo diciendo que fue bien. Por eso la prueba no se conforma con que la edición funcione: monta las dos hojas **con una fila 4 cada una** y, después de cada escritura, mira la otra y exige que no se haya movido nada. Comprueba además que el rastro diga **qué** movimiento y **en qué** hoja —un «fila 814» que vale para dos hojas no señala a ninguna—, que **las dos puertas** sigan abiertas (sin id se entra por el número de fila, con su guardia de siempre; con id ese guardia se salta, porque `findMovementById_` ya fue a buscarla *donde esté* y «esta fila ha cambiado» sería el texto exactamente equivocado para una que sólo se mudó), y que un id que ya no existe se conteste en vez de adivinarse — distinguiendo **borrado** de **no existe**, que se arreglan de formas distintas
- `test-editar-lo-archivado.js` — la otra mitad, en un navegador de verdad: **que la pantalla deje tocarlo**. Jose fotografió el síntoma —un check puesto encima de Edit y Delete apagados— y tenía dos causas, no una: la fila archivada **no llevaba casilla** (`m.archived ? '' :`), y `_selectedMovements` recorría sólo `movements`, así que una selección sobre el histórico **existía y el que la contaba no la veía**. La prueba marca una fila archivada y exige que la barra se entere; que la ventana nombre el movimiento por su **id** y lleve dentro **su** número de fila (la 4 del histórico, no la 4 del archivo); que el guardado mande el `movId`; que el aviso de antigüedad salga sobre lo viejo y **no** sobre lo de ayer —uno que sale siempre deja de leerse a la tercera vez—; que una fila archivada **sin id** siga sin botón, porque ahí el callejón sin salida sigue siendo real; y que al guardar la fila se repinte **en su propia lista** conservando su 📜, porque el servidor devuelve la fila con `parseArchiveRow`, que no sabe de qué hoja salió
- `test-borrar-usuario.js` — borrar de verdad una fila de usuario, con el rastro escrito antes y la lista vieja de CONFIG limpiada para que no vuelva sola
- `test-borrar-de-verdad.js` — H-09: la ✕ de un documento manda el fichero a la papelera de Drive, no sólo quita el enlace. EJECUTA `updateDocument_` sobre un Drive de mentira que apunta quién fue a la papelera, porque comprobar que el archivo «contiene setTrashed» pasaría igual con la llamada detrás de un `if` que nunca se cumple. Defiende las tres cosas que serían peores que no borrar: tirar un fichero de FUERA de nuestras carpetas (un `DOC_LINKS` es una celda y una celda la escribe una persona), tirar uno al que todavía apunta la PAPELERA de movimientos —restaurar un movimiento tiene que devolver sus documentos— y que un fallo de Drive tumbe el guardado. Cubre también las fotos de estante por sus dos lados: reemplazar ya no deja la vieja tirada, y quitarla, que no existía
- `test-atar-la-entrega.js` — que una entrada guarde DE QUÉ ENTREGA vino, y que la revisión de datos lo note. Corre `addMultiEntry` de verdad y comprueba que la columna va en TODAS las filas de la tanda y no sólo en la primera: una entrega de 24 ventanas en tres estantes son tres movimientos, y los tres vienen de ella — ponerlo sólo en el primero haría que «¿tiene esta entrega su entrada?» dependiera de cuál se mire. Corre también `runDataQualityScan` sobre una hoja de entregas y una de reservas. **Su comprobación más importante es un silencio:** si NINGÚN movimiento lleva la columna todavía, la revisión no dice una palabra de entregas, porque una entrega marcada como llegada antes de que la columna existiera no tiene a nadie apuntándola y eso no significa que le falte la entrada. Sin ese silencio, el primer barrido acusaría a Jose de cien entradas que sí hizo, y una revisión que miente cien veces la primera vez no se vuelve a abrir. Defiende además lo que NO se hace: corregir una entrega no toca su movimiento (si decía 24 y el movimiento guardó 22 porque llegaron dos rotas, poner 25 no debe poner 25 en el almacén), y `FROM_INCOMING` no está en la lista blanca de `modifyMovement`, que es la garantía que H-22 enseñó a pedir
- `test-reasignar.js` — M-05: «estas unidades pasan a ser aquellas». CORRE EL MOTOR DE STOCK DE VERDAD sobre los números de la captura de Jose —entran 10 PAT.SEI902 para TOWNHOME 2, 4 se montan en LAKESHORE como MH 145— y comprueba el resultado: 6 y 10, las dos en el MISMO estante, el total de la bodega sin cambiar, **nada instalado en una obra y nada desperdiciado**. Esas dos últimas son las que impiden las mentiras de la aritmética equivocada: con la de EXIT las unidades aparecerían montadas en una casa, con la de WASTE tiradas, y las dos serían falsas porque siguen en el almacén. Comprueba además que los dos lectores de stock que se pueden ejecutar aquí coincidan, que el coste VIAJE con las unidades —sin eso, mover material barato a un material caro inventa dinero—, que las dos filas se nombren la una a la otra en su motivo (trazabilidad que no depende de ningún puntero ni de un comentario editable, que es la lección de H-22), que ningún error escriba media reasignación, y que soltar la reserva de origen sea de ADMIN y quede dicho en la auditoría que la soltó una reasignación y no una mano anónima
- `test-tarjetas-de-stock.js` — M-01, el resto: el Stock Dashboard en tarjetas, MEDIDO en un navegador de verdad en tres teléfonos. Abre la app con ocho materiales de nombre largo y comprueba que la página no se arrastre de lado — y en particular que **la barra de existencias no se desborde**, que era el riesgo apuntado en `docs/PLAN-TELEFONO.md` antes de escribir una línea porque se dibuja con anchos en píxeles, el mismo fallo que salió en M-01 con la barra de selección en 320 px. Comprueba además qué manda con la tarjeta cerrada (la insignia de estado y la barra: esconderlas tras un toque dejaría la tarjeta bonita y muda), que el toque abra **todo** en un solo gesto —datos y panel de fotos—, que la fila del panel NO se dibuje como una tarjeta más (si lo hiciera, la lista se leería como el doble de materiales de los que hay) y que en el ordenador siga siendo exactamente la misma tabla
- `test-fila-fantasma.js` — N-08: que la fila gris de «guardando» APAREZCA EN LA PANTALLA. Abre un navegador, lanza el guardado de verdad con un servidor que no contesta hasta que la prueba lo diga —la única forma de mirar lo que se ve DURANTE la espera— y comprueba que la fila existe, que está arriba, que se ve (alto y ancho mayores que cero), que su animación está resuelta y no sólo escrita, y que el aviso lleva el anillo girando. **Existe porque `test-cerrar-y-seguir` pasó en verde tres versiones con esto roto:** su DOM de mentira contesta a `getElementById` con un elemento para cualquier id, y la función pedía `movBody`, que no existe. Un DOM de mentira no puede decir si una fila apareció, sólo si se llamó a una función. Su primera comprobación es, a propósito, que `movBody` NO exista — si alguien lo crea mañana, esto lo dice en vez de dejar dos caminos
- `test-ajustes-al-dia.js` — MU-02: que **Ajustes se ponga al día sin cerrarlo y volverlo a abrir**. Jose, 25/11: *"si elimino un material en Settings, y luego voy a Locations esa locación aún no actualiza… debemos actualizar todo, PRIMERO LO QUE EL USUARIO ESTÁ VIENDO, LUEGO LO DEMÁS, así todo se actualiza sin tener que salir y volver a entrar"*. Eran dos fallos: el catálogo sólo se pedía **al abrir** la ventana, así que cada panel posterior leía una foto fija; y `renderAll` sólo conocía las cinco secciones de `_TAB_RENDERS`, mientras Ajustes es una ventana con trece solapas por encima de ellas, así que ninguna entraba nunca en el reparto. Abre un navegador porque las cuatro cosas que deciden aquí son estado acumulado al USAR la pantalla —`activeElement`, `scrollTop`, `classList.contains('show')` y, sobre todo, **si el número que hay en pantalla cambió**—. No pregunta si se llamó a una función: mueve el stock en `stockData`, corre `renderAll()` y **lee el `title` del motivo en la fila de ESE estante**, con la cadena real del panel de Locations levantada del archivo (`_renderLocationsTab`, `_redrawLocGroups`, `_renderLocGroup`, `_locUsage`, `_locWhyKept`). Su primer intento preguntaba por todo el HTML del panel y pasaba igual cuando las 40 unidades se habían mudado de fila: el texto seguía ahí, en otro sitio — la misma trampa de la fila fantasma, medir que algo existe en vez de medir que está donde toca. **Y falla también con un `console.error`**, no sólo con un `pageerror`, porque `renderAll` envuelve esta llamada en un `try` a propósito y eso convierte un crash en una línea de consola: con la prueba mirando sólo `pageerror`, un ReferenceError hizo pasar en verde la comprobación de «el repintado se aplazó» cuando lo que pasaba era que no pasaba nada. Encontró además un fallo que nadie había pedido: **un cambio de solapa no empezaba por arriba**, porque `settingsTabContent` es un solo elemento y el navegador no reinicia su scroll al reemplazar los hijos
- `test-labels-caben.js` — que **el cuadro de etiquetas quepa en la pantalla y que el nombre no se pegue a la cantidad**. Jose, 2/12, con dos capturas: *“al tener muchos label se hace muy grande y se sale de la ventana (arriba y abajo)”* y *“si el nombre termina en número y empieza la descripción con la cantidad se confunde”* — tenía la prueba en su propia captura: `VINEYARD13C.P1-TTPART1OF2` seguido de `20 UNIT` se lee **1OF220 UNIT**. Lo primero es grave por una razón que no es estética: `.cconfirm-overlay` centra con flex, así que lo que sobra se va **por los dos lados a la vez** y no hay forma de llegar al botón de imprimir — se ve el cuadro entero menos lo único que hay que pulsar. Abre un navegador con **veinte** etiquetas en cuatro tamaños (el portátil de Jose 1400×963, media altura 700, un portátil bajo 560 y un teléfono 390×844) y mide que el cuadro no se sale por arriba ni por abajo y que el botón **se ve entero**, no sólo su borde. Y para lo segundo no comprueba que el CSS diga `display:block` — eso sería comprobar que alguien escribió algo, no que acabaron en renglones distintos, y un `float`, un `flex` del padre o un `inline` más específico lo deshacen sin tocar esa línea: pregunta por las DOS CAJAS de verdad y exige que la descripción empiece más abajo que el nombre, en el mismo margen izquierdo y con letra más pequeña, más el texto visible sin `1OF220`. Comprobada en rojo contra la versión anterior, donde sale con los síntomas exactos de su captura: `top: -41`, `-88`, `-22` y la cadena `TTPART1OF220 UNIT`. Incluye además la comprobación de que el zoom de la miniatura es **un solo número** (`--lbl-zoom`): estaba escrito cinco veces, y es lo que un navegador no puede ver porque con los cinco mal puestos la página se pinta igual, sólo que con un agujero
- `test-vaciar-locacion.js` — MU-03: **vaciar una locación en otras, de cualquiera a cualquiera**. Jose, 24/11: *“¿la app actualmente puede manejar el movimiento masivo de materiales entre locaciones?”*, y el 27/11 corrigiéndome el alcance: *“no necesariamente es P en D sino también A1A en B1A, o P1C en C3B”*. **Lo primero que comprueba es que sean TRANSFER y no REASSIGN** — yo lo escribí mal en HALLAZGOS y se corrigió el 2/12: REASSIGN contesta *¿de quién es?*, TRANSFER contesta *¿dónde está?*, y una mudanza cambia dónde, no de quién. **No vuelve a correr el motor de stock, y eso está argumentado dentro:** `moveLocationContents` no tiene motor — no valida existencias, no mira candados, no lleva el coste y no escribe —, arma filas y se las da a `addMovementsBatch_`, que tiene sus propias pruebas. Así que mide lo único nuevo: qué filas arma, qué rechaza antes de armarlas, y —la que de verdad importa— **que no lleve aritmética de existencias propia**, porque un quinto lector del almacén sería la peor versión del fallo que este proyecto repite. Comprueba también que el proyecto va **en blanco** (la app no guarda el proyecto por material+estante en ningún sitio, así que mandarlo sería inventarlo) y que el motor sigue rellenándolo. Y que el tope de 60 está escrito en los **dos** archivos con el mismo número. La pantalla sí va en un navegador de verdad: el origen no se ofrece como destino, elegir arriba manda sobre las líneas, el reparto a varios destinos llega entero al envío, y la pantalla no le manda al servidor su propia cuenta de lo que hay. **Encontró un fallo de carrera:** con `onchange` en la casilla de cantidad el aviso de «pides más de lo que hay» no saltaba hasta salir del campo, así que el clic en Move iba por delante del aviso — ahora es `oninput`, y `_mcSubmit` lo vuelve a comprobar antes de mandar
- `test-version-y-pro-arriba.js` — dos cosas de Jose del 2/12. (1) **La versión y el sello en Ajustes**, *“para no cerrar y volver a abrir”*: lo que se vigila no es que salga, sino **que no haya dos sitios armando esa línea** — la del menú de la cuenta llevaba versiones puesta y la de Ajustes es nueva, así que copiar la concatenación habría sido dos cosas que tienen que coincidir sin que nada lo obligue, y la que se quedara atrás sería justo la que alguien mira cuando algo va mal. Cuenta las costuras de `' · build '` en el archivo y exige **una**, comprueba que las dos pasen por `_lineaVersion`, y en el navegador que digan lo mismo EN PANTALLA y que una carga nueva repinte la de Ajustes **con la ventana abierta**. (2) **Los avisos de Pro arriba**: su propia caja y no la pila de abajo, que un aviso normal siga abajo, y los dos tiempos **cronometrados de verdad** — con el ratón encima no se va aunque pasen los 2 s, y al quitarlo se va a los 1,5 s. Mirar la variable del reloj no habría servido: `clearTimeout` no la pone a cero, así que la prueba habría pasado o fallado por una razón que no es la que importa
- `test-locaciones-sin-catalogar.js` — **las locaciones que tienen material y no están en la lista**. Jose, 3/12, tras comprobarlo él mismo en Ajustes: *“esas locaciones están en mi edición MY WAREHOUSE… esos datos ya estaban ahí cuando empecé esa versión de la app”*. Se puede SACAR material de ellas y no se puede METER, y hasta ahora nada lo decía. Su propuesta: sugerirlas en Settings → Locations **y** poder añadirlas desde el mapa. **Lo que esta prueba vigila es la forma**: una sola función las encuentra, y **un solo sitio las añade** — el mapa marca y lleva a Ajustes; añadir en dos sitios serían dos reglas sobre duplicados, mayúsculas y cuándo se guarda, y acabarían discrepando. Comprueba que `_locacionesHuerfanas` compare contra `config.locations` (lo que el servidor acepta, no lo que hay en los movimientos — el fallo de la v16.7), que adoptar pase por `_locCreate` sin empujar a `_locLayout` por su cuenta, y que el mapa no tenga ninguna función de añadir. En el navegador: que no proponga `UNASSIGNED` (no es un sitio, es la palabra para «llegó sin estante»), que el aviso diga **las dos mitades** —se puede sacar, no se puede meter—, y que al pulsar la marca del mapa se abra Ajustes → Locations **y no además el cajón del estante**, que es lo que pasaría sin cortar el reparto de acciones. **Encontró dos fallos:** `_locCreate` también crea grupos y decide por `_locNewKind`, así que sin fijarlo adoptar después de crear un grupo creaba **otro grupo** con el nombre del estante —verde en pantalla, nada añadido—; y repintar la pestaña entera para quitar el aviso reconstruía `_locLayout` desde el catálogo del servidor y **se llevaba por delante lo recién añadido**
- `test-stock-mira-las-dos-hojas.js` — **el historial de movimientos son DOS hojas, y quien decide leía una.** Jose, 8/12, con un vídeo: *“un problema al mover materiales, si hay la locación, si hay la cantidad de material, los materiales están con el stock calculado, pero la app dice que no hay material para mover, ni siquiera mueve un material.”* En su pantalla, 43 unidades; en el rechazo del servidor, `Available: 0`, del mismo material y el mismo segundo. **Leían hojas distintas**: el trabajo nocturno mueve lo viejo de `MASTER_ARCHIVE_V3` a `ARCHIVE_HISTORY` —su propia pantalla decía «All older history loaded (542)»— y `LIVE_STOCK` contaba las dos mientras `buildStockSnapshot_`, que es **quien aprueba un guardado**, contaba sólo el archivo reciente. Todo material cuya entrada ya había cruzado el corte le parecía material inexistente, y como la tanda es atómica una sola fila así tumbaba las noventa y tres. No lo trajo ninguna versión: **se encendió solo** la noche en que se archivaron las primeras filas, y estaba *predicho por escrito* en dos comentarios que daban por buena la ceguera. La prueba **ejecuta, no lee**: reproduce el caso de Jose (la entrada en el histórico, el archivo vacío) y exige que `buildStockSnapshot_`, `calculateStock` y `getCurrentStockForItem` den **el mismo número** sobre las mismas filas. Comprueba además que el histórico vaya **delante** —sus filas son las más viejas, y contarlas después hace que el suelo de cero de `warehouseQty` se trague material que sí existía—, que la hoja vacía no se lea (los ~400 ms que se pagarían en cada guardado) y que el archivo no se lea dos veces. Y la última sección **sí lee el código**, a propósito: si mañana alguien vuelve a escribir `buildStockSnapshot_(archiveValues)`, las secciones de arriba seguirían verdes porque la caja de pruebas le da lo que le da, y Jose volvería a no poder mover nada
- `test-reserva-viaja.js` — **la reserva sigue al material, y un traslado no resta lo reservado.** Jose, 9/12, con cinco capturas de la mudanza real: *“sólo se mueven los que no están con candado… entonces funciona pero hay que quitar las reservas para moverlo, no creo que sea un error pero no es conveniente”*. **Sí era un error:** `enforceMaterialLock_` deja pasar un TRANSFER a propósito —una reserva dice *que no se lo lleven* y un traslado no se lleva nada— pero la validación de existencias, en otra función, le restaba lo reservado al almacén y le preguntaba al traslado si le quedaba disponible **para sacar**. Con el rack entero reservado daba 0 y la mudanza se caía. Dos reglas sobre lo mismo que no estaban de acuerdo. **Y buscando eso apareció un agujero abierto:** como el candado sí deja trasladar, se podía lavar una reserva sin tocarla —mueves lo apartado a otro estante, el candado se queda pegado al viejo, el viejo queda vacío, y `reservedQtyFromRacks_` pasa a contar **cero**—. Por eso las dos mitades van juntas y la prueba las mide juntas: arreglar sólo la primera abre el agujero de par en par. **Ejecuta y no lee**, porque lo que hay que comprobar es qué queda ESCRITO en MATERIAL_LOCKS y porque la regla de fondo es una cuenta: `reservedQtyFromRacks_` tiene que dar el mismo número antes y después. Cubre el rack que se vacía (la fila se **muda** conservando id, motivo y autor — no se crea una nueva), el movimiento parcial (reserva en los dos sitios, y las retenidas siguen siendo las mismas — *“la reserva se parte según los estantes a los que va”*), el reparto a varios destinos, y lo que **no** debe hacer: una salida no mueve reservas, material sin reserva no las inventa, y origen igual a destino no toca nada. **Encontró un fallo:** con una reserva ya puesta en el destino, mudar la fila dejaba **dos activas** sobre el mismo (material, estante) — un duplicado que no se ve en pantalla y que sobrevive a soltarla
- `test-reserva-no-deja-salir.js` — **un botón que no puede funcionar no se ofrece encendido.** Jose, 9/12: *“al intentar hacer exit de un material reservado me deja ingresar los datos… y al dar clic en save to system aparece el anillo de carga y luego un mensaje que dice error… la app no debería siquiera dejar que el botón de exit esté activo”*. Es la regla de MU-11 — **no dejes hacer todo el trabajo para decir que no al final**. Lo que esta prueba vigila de verdad es que **las dos listas digan lo mismo**: qué impide una reserva está escrito en `enforceMaterialLock_` (servidor) y en `RESV_BLOQUEA` (navegador), no se pueden compartir —uno corre en Apps Script y el otro en el navegador— y son por tanto dos cosas que tienen que coincidir sin que nada lo obligue. Lo que las obliga es esto. El caso que más importa de los cinco es el que NO está: **TRANSFER no se bloquea**, porque una reserva dice *que no se lo lleven* y un traslado no se lleva nada — si alguien lo mete en la lista «arreglando» algo, la mudanza vuelve a pararse y esto se pone rojo antes de llegar a la pantalla de Jose. En el navegador: el botón apagado **dice por qué** y con las palabras de quien reservó, forzar la llamada no abre el formulario sino una ventana que lo explica y ofrece soltarla a un admin, a quien no puede soltarla no se le enseña un «Cancel» que no cancela nada, y un TRASLADO sí abre su formulario. Y la última sección: un `RESERVED:` que llega del servidor entra por la **puerta compartida** `_errorConocido` y sale como ventana, no como el «error…» rojo que Jose vio
- `test-la-reserva-vuelve-al-deshacer.js` — **mover y arrepentirse, seguidas.** Jose, 14/12, vídeo 3: *“al deshacer el traslado, las reservas no se quedan como reservas”*. Las dos mitades existían y cada una tenía su prueba — la reserva viaja al estante nuevo (v17.4) y el deshacer recorre la regla al revés (v17.8) — pero **ninguna las hacía seguidas**, que es lo único que se hace de verdad. El estante del vídeo lleva una barra, `MIRRORS/SHOWERS WAREHOUSE`, que es el carácter que `normalizeString` convierte en `_`: la prueba lo usa a propósito, porque si la ida y la vuelta no escribieran la clave igual, el guión bajo acabaría guardado en la hoja para siempre. **Salió verde**, así que el servidor hace lo correcto y lo que fallaba era la pantalla — ver la siguiente
- `test-soltar-contesta-enseguida.js` — **MU-28: la fila se va al pulsar, no al volver el servidor.** Jose, 14/12: *“al hacer release de una reserva no hay feedback, se puede aplastar el botón algunas veces y la app solo le pone x2, x3 al toast”*. Los datos nunca sufrieron — la segunda pulsación no suelta nada y lo dice — pero **una pantalla que no contesta se vuelve a pulsar**. La prueba ejecuta el soltado con un servidor que contesta **cuando ella le dice**, que es la única forma de mirar el instante de en medio: la fila fuera, la llamada en el aire y todavía ningún aviso. Mide las cuatro cosas que Jose especificó, incluida la que importa de verdad — que al fallar la fila **vuelve a su sitio**, no al final, con un texto que distingue «el sistema está ocupado» de «esto no se puede». Y una sección final que protege la nota de la v12.59: adelantar la fila **no** es que el navegador vuelva a adivinar la lista — el `locksAfter` del servidor la sigue pisando al contestar — pero es exactamente la clase de cosa que se rompe por despiste
- `test-el-tablero-cuenta-todo-el-archivo.js` — **tres tarjetas del tablero contaban un trozo del almacén y lo enseñaban como el total.** Jose, 19/12: *«analiza las gráficas y los sku y dime si lo que muestran es real o se lo inventan»*. Nada se lo inventaba — las cinco llamadas a `Math.random` del producto son temblor de gráfica, identificadores y estado de OAuth — pero *«Waste Cost — N of M»* y *«Active Projects»* se contaban sobre `movements`, que es **sólo la hoja reciente**: en la instalación de Jose, 514 de 1.068 filas fuera. Y *«N with stock»* contaba `availableQty`, lo **disponible**, así que un material con sus 43 unidades enteras reservadas —que está ahí, se puede tocar y se puede trasladar— no contaba. Es **la regla del 8/12 vista del otro lado**: allí dos lectores daban números distintos sobre las mismas filas, aquí el tablero daba un número sobre la mitad de las filas. La prueba ejecuta las dos mitades —el servidor contando al guardar y `renderStats` pintando— porque un `grep` pasaría en verde sobre un `renderStats` que recibe los totales y luego no los usa; y mide también el camino de respaldo, el de antes del primer guardado, donde `GENERIC` seguía contando como obra y dos formas de escribir el mismo proyecto contaban dos veces
- `test-dos-barras-no-se-llaman-igual.js` — **MU-30 punto 4: la gráfica del Top 8 daba dos barras con el mismo nombre.** El rótulo se cortaba a 20 caracteres por el final, y en este almacén lo que DISTINGUE un material está al final: `GOLDEN ACRE APARTMENTS A` y `GOLDEN ACRE APARTMENTS H` quedaban los dos en `GOLDEN ACRE APARTMEN…` — y los dos existen en los datos de Jose. Se corta por el medio, se nombra la categoría cuando dos materiales se llaman igual y la unidad cuando no todas las barras miden lo mismo. La prueba pide **la propiedad, no la forma**: de ocho barras no pueden salir dos rótulos iguales. La línea vieja cumplía «mide menos de 22» a la perfección mientras producía dos nombres idénticos, así que un umbral habría pasado en verde sobre el fallo entero
- `test-un-material-a-cero-sigue-estando.js` — **MU-30 punto 6, que resultó ser mucho peor que un número inestable.** `SKUs Tracked` daba cifras distintas según por dónde arrancara la app; tirando del hilo, la causa era que las tres hojas calculadas **sólo tenían fila donde había cantidad**. Un material que llega a cero en todas partes —una corrección de conteo lo deja ahí— no escribía fila en ninguna, así que para el camino NORMAL de arranque dejaba de existir: fuera de la tabla de Stock (no se podía ver, ni ponerle un mínimo, ni encontrarlo para darle entrada) y fuera de «Zero Stock», que es la tarjeta cuyo único trabajo es enseñar los materiales a cero. La regla medida es **que los dos caminos de arranque conozcan los mismos materiales**, ejecutando los dos y comparando las listas. Y una sección que vigila al otro lector de esa hoja: si la fila a cero contara como uso de un estante, `locationUsage_` dejaría de poder borrar locaciones vacías
- `test-no-se-suman-unidades-distintas.js` — **MU-30 punto 5: «In Warehouse», «Dispatched» y «Total Wasted» sumaban las nueve unidades de medida.** 1.240 unidades más 32 cajas no son 1.272 de nada. Jose eligió el arreglo el 20/12: un total por unidad. **Lo que esta prueba vigila de verdad no es que sepa partir el número, es que con UNA SOLA unidad no cambie nada** — todo lo de OX está en `UNIT`, así que las tres tarjetas tienen que salir con el mismo número y el mismo texto que ayer; un arreglo de algo que hoy no le pasa a nadie no puede permitirse mover un número que sí se mira todos los días. Por eso compara contra la cuenta vieja escrita en la propia prueba, no contra una cifra a mano, y la última sección pinta `renderStats` entero y lee lo que sale. Incluye las esquinas donde una tarjeta se queda en blanco: sin stock, sin unidad escrita, `unit` y `UNIT ` siendo la misma, y un negativo que no puede restarle a otro material
- `test-la-lista-del-navegador-se-fue.js` — **MU-23: *«esa hay que eliminarla totalmente de toda la app ya que no sirve»*.** El atributo `list` hace que el NAVEGADOR dibuje su propio desplegable, y cuando ya escribiste el nombre casi entero le queda un solo elemento: el texto que ya está en el campo. Pulsarlo escribe lo mismo que había — *«no hace nada»* es literal. **Abre un navegador de verdad porque el arreglo del 22/10 ya pasó en verde una vez sobre este mismo fallo:** aquél quitaba el `list` mientras nuestra caja estaba puesta y se lo devolvía al esconderla, sólo en `#mName`; leer el archivo decía que sí, y Jose volvió a filmar la burbuja dos meses después. Lo que se mide es que al terminar de cargar **no quede ni un campo** con ese atributo, tampoco tras abrir ventanas que escriben campos nuevos, y que **volver a ponerlo a mano se deshaga solo** —cuatro sitios lo hacían, y un observador los vigila—. Más la mitad que importa: que cada campo siga sabiendo a qué lista pertenece y que nuestra caja la ofrezca, porque quitar la ayuda sin poner otra sería quitar algo que sirve. Y una sección para la regresión que casi se escapa: `_esCampoDeUbicacion` decidía si un campo es de estantes **leyendo ese mismo atributo**, así que quitarlo habría matado en silencio el aviso de «esa locación no existe» y el botón de crearla · **v17.20:** más tres secciones del vídeo del 22/12 — que el clic sobre una fila **llegue a la caja** (se medía con `elementFromPoint` y con un clic de ratón de verdad: la caja se pintaba perfectamente y el escudo de ventanas la tenía congelada con `pointer-events:none`, porque cuelga del `body` como cualquier ventana de atrás), que lleve su cabecera y se coloque **debajo** del campo y no al lado, y que **una obra no se ofrezca como estante**
- `test-el-anillo-de-los-veinte-segundos.js` — **MU-29: el aviso que ofrece deshacer una mudanza dura veinte segundos y nada lo decía.** Jose, 14/12: *«debe tener un anillo que se vaya llenando hasta que lleguen los 20 segundos y desaparezca»*. **Se llena en vez de vaciarse**, y el argumento no existía una semana antes: hasta la v17.11 esos veinte segundos eran la única oportunidad de deshacer, y un reloj corriendo encima habría sido una cuenta atrás de verdad; desde la v17.11 la mudanza también está en Ajustes, así que lo que se acaba es el atajo, no la oportunidad. Vive en `showToast` —quien conoce la duración— para que cualquier aviso con acción y con plazo lo herede sin que nadie se acuerde. La prueba **mide el trazo dibujado en dos momentos dentro de un navegador**: un CSS con la animación escrita pero sin efecto pasaría en verde todas las demás comprobaciones
- `test-el-candado-es-un-interruptor.js` — **MU-36: reservar eran tres cosas distintas en el mismo sitio para algo que sólo tiene dos estados** —una insignia, un botón «Release» y otro «🔒 Reserve»—, y las tres empujaban el nombre del material fuera de su línea. Jose, 22/12: *«solo debe aparecer el candado cuando esté activo… cuando está desactivado se le da clic para activarlo»*, y eligió además, de tres opciones, que **pulsarlo encendido suelte**. Eso pone una acción destructiva a un toque, así que no lleva confirmación pero sí **vuelta atrás**: el aviso con «Undo» devuelve la reserva con su razón, su estante y sus destinos. La prueba mide el interruptor entero en un navegador —los dos estados, que el color y el `aria-pressed` digan lo mismo, que soltar no pregunte, que el candado se apague antes de que conteste el servidor— más los dos casos que no se ven desde la pantalla de un admin: **quien no puede reservar lo ve igual y no lo puede pulsar**, y **en Básico sale apagado y el clic lleva al aviso de Pro**
- `test-la-categoria-no-viene-elegida.js` — **MU-38: un `<select>` sin opción vacía se abre con el primero de la lista puesto.** Así que un movimiento guardado sin tocar ese campo quedaba clasificado como lo que saliera primero por orden alfabético — y en la lista de Jose eso es `BONEYARD`, **que es justo la categoría de las sobras**. Sin error, sin aviso, y el dato mal escrito para siempre: el único fallo peor que el que avisa es el que no. El servidor ya lo rechazaba (`Category and Name are required.`); lo que fallaba era que nunca llegaba vacía. La prueba abre **las seis pantallas**, comprueba que el guardado no salga aunque se llame a mano —el botón apagado es la pantalla, esto es la puerta— y que **los filtros no cambien**, porque ahí la opción vacía significa «todas» y es una respuesta de verdad
- `test-el-catalogo-se-guarda-igual.js` — **MU-37: una locación escrita en minúsculas y creada con el «+ Create» se guardaba en minúsculas**, mientras que cualquier otra puerta la guardaba en mayúsculas. En la lista de Jose hay una `aca` entre setenta y dos. **El agujero estaba señalado desde hace versiones** en el comentario del `rename` del propio `updateConfig` —*«uppercased, like every other write to this list… `_cfgAdd` uppercases in the browser, the wizard uppercases»*—: la regla la cumplían los LLAMADORES y el servidor se fiaba, así que el día que llegó una puerta nueva nadie se acordó. Ahora la aplica el único sitio por el que pasan todas. La prueba ejecuta `updateConfig` sobre una hoja de mentira para las cuatro listas y para el alta, el renombrado y el choque de duplicados, y abre un navegador para comprobar que la pantalla enseñe **antes** el nombre que va a quedar guardado — en el aviso, en el botón, en la lista local y en el propio campo
- `test-el-rotulo-ocupa-sitio.js` — **MU-41: el rótulo «🔒 Acopio Pro» se pintaba encima de lo que hubiera en la esquina.** Jose, 24/12, con dos capturas: *"hay algunas partes donde 2 cosas se ponen una sobre la otra; no debemos dejar que eso pase. 'Acopio Pro' debe ir arriba de toda la franja para que se vea el botón"*. Era `position:absolute`, o sea **no ocupaba sitio**: no faltaba margen, nadie había reservado el hueco. En las tarjetas de Ajustes la esquina la alcanza el texto; en la franja de avisos, que mide una línea de alto, la esquina ES el botón del monitor. La falta de siempre escrita en CSS: dónde se pinta el rótulo y hasta dónde llega el contenido tenían que coincidir sin que nada lo obligara. **Lo que mide no es «¿se solapan?» sino «¿crece la caja?»**, y hay un motivo: `elementFromPoint` sobre una zona apagada devuelve siempre el contenedor —`.pro-off *{pointer-events:none}` deja a los hijos fuera del reparto— así que mediría el apagado, no el solape. Un rótulo que ocupa sitio añade su altura y empuja; el absoluto añadía **cero**. Se comprueba sobre las tres formas de caja que la app apaga hoy (columna flex, caja normal, fila con `flex-wrap`) porque una sola regla tiene que valer para las tres, y la franja lleva la comprobación de la captura 1: el botón del monitor **baja de línea** y sigue dentro. 14 comprobaciones en rojo contra el CSS viejo
- `test-dos-cosas-a-la-vez.js` — **MU-42: el segundo botón le borraba la rueda al primero.** Jose, 24/12, con vídeo: *"si aplasto 2 botones a la vez, el primero se detiene —por lo menos la animación— justo al terminar el segundo"*. **Ninguna llamada cancelaba a la otra**: el rápido termina, recarga, y recargar repinta — `_renderSystemTab` reconstruye la pestaña entera y el botón que seguía girando deja de existir. El trabajo del servidor sigue; lo que se pierde es la señal. Estar ocupado vivía en el nodo, y el nodo es lo que una pintada tira. Abre un navegador porque lo que falla es la COMBINACIÓN de dos cosas que leídas por separado están bien, y porque el stub tiene que dejar que las dos llamadas se solapen de verdad: **con el `ok` compartido que usan otras pruebas de esta carpeta, la segunda llamada se quedaría con el manejador de la primera y la prueba estaría midiendo el stub**. Dos trampas más, las dos cazadas por la propia prueba dando verde sobre el fallo: el sello del almacén tiene que CAMBIAR entre cargas o Ajustes no se repinta (MU-02) y no hay nada que medir; y la lista de hallazgos **no** se perdía —se devuelve desde el 9/9— pero sí se perdía el barrido limpio, porque la guarda miraba si había hallazgos en vez de si había barrido. 6 comprobaciones en rojo contra el código viejo
- `test-la-pantalla-no-parpadea.js` — **tres quejas de tres vídeos, la misma forma por debajo:** la pantalla tira lo que ya tenía y lo vuelve a pedir, y en el hueco se ve el andamio. Las cajas de Ajustes volviendo a «Checking…» cada veinte segundos (no se preguntaba de más: se **reconstruía la pestaña entera**), el botón de Reserve dando un salto al cambiar su etiqueta (`min-width` impide encoger, no crecer), y la mudanza recién deshecha siguiéndose ofreciendo para deshacer. Son **MU-26 con tres caras**: pintar la diferencia, no volver a dibujarlo todo. La prueba vigila además que no se conserve el propio «Checking…» — guardar el hueco en vez de la respuesta dejaría el parpadeo Y dejaría la caja sin enterarse de la respuesta de verdad
- `test-vaciar-la-papelera.js` — **vaciar la papelera tiene que terminar, y hasta hoy no terminaba.** Tres veces, con vídeo, Jose intentó vaciarla y no pudo. El 10/12 la causa era el tiempo de Apps Script y la v17.8 la troceó. El 14/12 falló otra vez con otra causa debajo: *“Sorry, it is not possible to delete all non-frozen rows”*. La papelera tiene la cabecera **congelada**, así que borrar todas las filas de datos dejaría la hoja sin una sola fila no congelada. El troceado arregló la papelera GRANDE y dejó rota la PEQUEÑA: cualquiera que cupiera en una tanda fallaba **siempre**. **Por qué ninguna de las 235 pruebas lo vio:** la hoja de mentira del andamio borraba lo que le pidieran. Imitaba las dos cosas de Sheets que ya habían roto datos y no ésta, que es la tercera; ahora la imita, y `getLastRow()` devuelve la última fila **con contenido**, que es de lo que depende que una fila vaciada deje de contar. La última sección comprueba que la hoja falsa **se niega igual que Sheets**: sin eso, las otras pasarían en verde midiendo una hoja más permisiva que la de verdad, que es exactamente lo que pasó
- `test-deshacer-pasados-los-20-segundos.js` — **la lista de mudanzas en Ajustes.** Jose, 10/12: *“¿hay forma de deshacer después de los 20 segundos? Así como lo hacemos con los import”*. El motor ya estaba — `undoMoveBatch` acepta cualquier tanda desde la v17.7 —; faltaba **dónde verlas**. La prueba corre el agrupador de verdad recortándolo de su rama `op === …` (no se puede levantar como función suelta, y una copia sólo demostraría que la copia coincide consigo misma) y mide tres cosas que pueden mentir: que agrupe por tanda y no por fila, que con **varios destinos lo diga** en vez de elegir uno —media verdad que hace deshacer lo que no era— y que las filas sin tanda no salgan, para que esta lista no se convierta en un segundo historial. Y exige que el botón llame a `_vacDeshacer`, el mismo del aviso de veinte segundos: una segunda forma de deshacer sería una segunda respuesta a la misma pregunta. Lleva también **MU-22**, la línea del `viewport` que hace que el teclado encoja lo que se mide y no sólo lo que se ve — no demuestra que el desfase táctil esté arreglado (eso sólo lo dice el teléfono de Jose), impide que la línea desaparezca en un barrido futuro
- `test-gemelos-que-se-leen-igual.js` — **la O y el cero se leen igual, y así nacen los gemelos.** Jose, 14/12, con dos capturas: con el campo en `SUNRIDGE.5050.C` la app ofrece `SUNRIDGE.5050.CO2` (letra O); al teclear el carácter siguiente —un cero— la oferta desaparece. Lo que molesta es no encontrar el material; **lo que hace daño** es que entonces se guarda igual y nace un `...C02` al lado del `...CO2`, con existencias cada uno y nadie que los sume. Jose decidió la mitad que entra: *“solo el aviso”*. La sección que **no puede caer** es la tercera: comprueba que `normalizeString`, `_normKey` y `getMaterialId` **no** pliegan nada — plegarlos al guardar fundiría dos materiales distintos en el acto y sin vuelta atrás, que no es un fallo de pantalla sino pérdida de datos — y que `_plegarConfundibles` se usa en pocos sitios y todos son el aviso. **Cogió un fallo mío en la primera corrida:** la comparación plegaba el nombre crudo de un lado y el normalizado del otro, así que los puntos estaban en una mitad y no en la otra y no casaba nunca
- `test-sin-autorrelleno.js` — **la sugerencia del navegador que no es nuestra.** Jose, 14/12: *“la app o el navegador me ofrecen una opción al nombre que escribo… no hace nada, solo aparece; esa hay que eliminarla totalmente de toda la app”*. Tenía razón en de quién es. No era el `datalist` — eso se arregló el 22/10 y sigue arreglado — sino el **autorrelleno** de Chrome, que es otro interruptor: `autocomplete`, no `list`. Y “no hace nada” porque rellena el campo con el mismo texto que ya estaba. Eran **103 campos**; esta prueba no los lista — esa es la lista a mano que `andamio.js` demuestra que no se mantiene — sino que exige que **ninguno** quede fuera y nombra al que nazca sin él. Deja fuera a propósito `email` y `password`, donde el autorrelleno es una ayuda de verdad todas las mañanas, y lo comprueba, para que un barrido futuro no lo “arregle”. Y comprueba que el arreglo del datalist sigue en pie: perder un interruptor mientras se arregla el otro es exactamente cómo vuelve un fallo viejo
- `test-una-mala-no-tumba-las-demas.js` — **la mudanza aparta lo que no puede mover en vez de caerse entera.** Jose, 11/12, vídeo 2: 34 materiales de C3B a A5C, uno no pasó la comprobación de existencias y **no se movió ninguno**. En una mudanza de verdad eso es el día perdido. Validar todo antes de escribir nada sigue siendo lo correcto para una entrada o un ajuste —no se pueden escribir a medias—, así que lo que se añadió es un permiso, `saltarFilasMalas`, que **sólo la mudanza pide y sólo vale para traslados**: un traslado es el único tipo que no toca nada fuera de la foto, y apartar una fila exige poder deshacer lo que ya tocó. La prueba corre el motor de verdad con tres filas —dos buenas y una imposible— y mide las tres cosas que pueden salir mal: que se escriban **sólo** las buenas, que la mala **vuelva con su motivo**, y que **la foto no se quede a medio mover** (las filas siguientes se validan contra ella, así que un apunte a medias ahí decide mal sobre material bueno). Más el camino viejo intacto sin el permiso, y que una SALIDA imposible siga lanzando aunque el permiso esté puesto. **Encontró de paso un fallo en sí misma:** la hoja falsa devolvía el mismo archivo para cualquier nombre, así que `movementValues_` contaba cada entrada dos veces — 10 unidades leídas como 20
- `test-envolturas-reenvian.js` — **lo que el motor calcula tiene que llegar al navegador, y esto lo persigue solo.** `addMovementsBatch_` calcula `stockAfter` desde la v12.24; en la v12.49 se descubrió que las tres envolturas de entrada, salida y traslado **no lo pasaban**, así que el navegador recibía `undefined` — *“un arreglo escrito, probado y muerto en el camino de vuelta”*. **Volvió a pasar:** `moveLocationContents` nació después de aquel arreglo y nació sin ellas, y Jose lo grabó el 9/12: *“aparece el toast verde de done, pero los materiales aún no se mueven de su locación original”*. Mismo síntoma, misma causa, una envoltura más joven. Por eso esta prueba **no lista nombres a mano** —una lista a mano es exactamente lo que falló— sino que **encuentra sola** toda función que llama al motor y devuelve un objeto, y exige que reenvíe las tres cosas. La próxima envoltura nace vigilada sin que nadie se acuerde. **Encontró una sexta** que nadie había mirado, `commitImport`, y ahí la respuesta correcta era no reenviarlas: una importación trae materiales que la pantalla todavía no tiene —y que `_aplicarStockDelServidor` se salta a propósito— y acaba en su informe y una recarga completa. Queda como excepción **nombrada y argumentada**, con su propia comprobación de que no se quede huérfana
- `test-estantes-fantasma.js` — **la locación que aparecía sola y se iba sola.** Jose, 10/12, con un vídeo de dos movimientos de ida y vuelta: *“se crean nuevas locaciones por un momento… se creó una locación ‘joe l bay’ que ya existía, o por un momento hay 2 locaciones con el mismo nombre pero el material dentro se dividió entre ellas… y luego se crea una nueva locación llamada MIRRORS_SHOWERS… Y LUEGO DESAPARECE”*. **El guion bajo lo delata:** `normalizeString('MIRRORS/SHOWERS WAREHOUSE')` da `MIRRORS_SHOWERS WAREHOUSE`, y `normalizeString('JOE L. BAY')` da `JOE L BAY`. La foto del almacén usa claves normalizadas **a propósito** —es lo que hace que «B1A» y « b1a » sean el mismo estante al validar, el fallo que el archivo marca como CRITICAL— pero esas claves son para **comparar, no para leer**, y `stockAfter` las mandaba tal cual al navegador, que las pinta. Salía una tarjeta de almacén con un nombre que nadie escribió, con parte del material dentro, hasta que la recarga silenciosa la borraba sola. **No lo trajo la v17.5:** estaba desde la v12.24 en entrada, salida y traslado; la v17.5 conectó la mudanza a la misma tubería y noventa y tres materiales cambiando de estante a la vez es donde un fantasma se ve. La prueba **ejecuta**, porque lo que falló fue una cuenta con la clave equivocada y un `grep` habría pasado en verde: guarda movimientos con esos dos nombres de verdad y mira qué llega. Comprueba las dos mitades —que comparar siga siendo normalizado y que lo que sale lleve el nombre de verdad—, que un estante vaciado no viaje en cero, que uno sin rótulo conocido se mande igual con su clave, y que los estantes **que nacen en la propia tanda** también se apunten. La última sección sí lee el código: si alguien vuelve a escribir `warehouseLocs: snapshot[m2].locs`, lo demás seguiría verde y el fantasma volvería a la pantalla
- `test-deshacer-mudanza.js` — **deshacer es borrar, no mover**, y **Ajustes deja de comerse la cola**. Jose, 7/12, decidiendo la forma antes de que existiera: *“deshacer no es lo mismo que mover, es quitar lo que se hizo y no debe quedar un registro, es borrar”*. Un traslado inverso diría que el material viajó dos veces y no viajó ninguna, así que `undoMoveBatch` **saca** las filas y la prueba vigila que no escriba ni una. Lee por `AC.BATCH_ID`, la columna que la v17.2 escribió *“para que las mitades se sepan hermanas”* y que hasta hoy no leía nadie. Comprueba el filtro —esa tanda sí, otra no, y **una fila sin tanda tampoco**, porque un traslado hecho a mano entre medias no es parte de la mudanza—, que cero no se cuente como «deshecho», y que sin tanda no se borre nada. **La segunda mitad es MU-16:** Jose, 10/12, tras borrar los 93 transfers, *“no ha dejado de recalcular… y tampoco me permite borrar toda la papelera”*. La v16.5 repinta Ajustes en cada `renderAll`, repintar Sistema dispara TRES llamadas, y su caché cuelga de `_dataStamp`, que cambia con cada movimiento: ~280 ejecuciones encoladas **delante** de lo que la persona quería hacer. La app ya tenía la puerta —`refreshOrDefer_` y `_reloadWhenIdle`— y esta pestaña no se había enterado. La prueba fija la cadena entera: que se salga si hay cola, que se salga **antes** de pedir nada, que mire las DOS colas, y que al vaciarse el cierre de tanda pida la recarga y la recarga vuelva a pasar por ahí — el refresco no se pierde, se junta
- `medir-tope-tanda.js` — **no es una prueba, es una medición**, y por eso no está en el bloque de arriba: no tiene nada que pueda ponerse rojo. Existe porque Jose preguntó *“¿por qué sólo me deja enviar 60?”* y la respuesta honesta era que ese 60 lo escribí yo **razonando y no midiendo**. Cronometra sobre un archivo de 4.000 movimientos las dos cosas que corren en JavaScript: la foto del almacén (coste FIJO, una por tanda) y el bucle de validación (lo único que crece con N). Resultado: 60 filas 0,23 ms y 500 filas 0,33 ms, contra los **seis minutos** de Apps Script — o sea que el tope no se podía justificar por el número de filas. Dice también lo que NO mide, que son los viajes a Google, porque aquí no hay hoja; ésos son coste fijo y son la razón de que partir en dos cueste casi el doble que no partir. De ahí `MOVE_CONTENTS_MAX = 300`, que además no es un número nuevo: es el que la app ya usa para cuánto trabajo cabe en un viaje
- `test-vuelta-del-login.js` — que la dirección de vuelta del inicio de sesión apunte a ESTA app y no a otra, y que si no, se diga antes de abrir una ventana que va a morir
- `test-cinco-sin-riesgo.js` — los cinco arreglos sin riesgo de la auditoría de columnas, y sobre todo el lado por el que cada uno falla: el total sólo se recalcula cuando se puede saber cuál debe ser, las tres hojas calculadas pierden cinco columnas sin que su único lector pierda un número, el aviso de CONFIG vigila exactamente las columnas que `loadConfig` lee de la fila 2, la nota de RESERVATIONS es la suya y la pestaña no se borra, y el renombrado de `AUDIT_LOG` no toca una cabecera que el cliente escribió
- `test-escala.js` — la escala de letra y la forma de los botones no se deshacen solas: los trece escalones de la opción A existen y están ordenados, los tres tamaños más usados no se movieron, ningún botón lleva un tamaño ni una altura a pelo, y lo que BORRA algo se MIDE en un navegador táctil —no se busca en el CSS— porque buscarlo en el CSS pasaba en verde con un botón de 34 px en pantalla
- `test-espaciado.js` — la escala de espaciado, la píldora y la sublínea. Los diez peldaños existen, van en orden y NINGUNO está a menos de 1,6 px del siguiente, que es la enfermedad que esta tanda curaba: diez valores con 30 usos cada uno separados 0,8 px. Y las dieciocho reglas que dibujan una píldora se MIDEN en un navegador —aplicando cada regla a un div dentro del documento, donde el :root alcanza— para comprobar que resuelven al mismo relleno y al mismo radio, con las tres contadoras cuadradas a propósito como excepción escrita; igual las doce sublíneas y su margen. Se mide en vez de buscar en el CSS porque un `var()` mal escrito deja la propiedad en su valor inicial y el grep pasa en verde
- `test-topes.js` — las seis puertas que comprobaban QUIÉN eres y no CUÁNTO llamas (`getIncoming`, `addIncoming`, `updateIncoming`, `deleteIncoming`, `getMonitoredMaterials`, `getSetupState`). No permitían hacer nada indebido: permitían agotar la cuota diaria de Apps Script y dejar la app muerta para todos hasta el día siguiente. La prueba LLAMA a cada una hasta que el tope salta, en vez de buscar el `requireQuota_` en el archivo — porque un grep no ve si el tope está puesto DESPUÉS del trabajo caro (no protege de nada) ni si cada función tiene su propio cubo (alternarlas lo esquiva). Comprueba también que la identidad sigue mandando sobre el tope, que el contador es por persona, y qué devuelve `getSetupState` sin identidad
- `test-proyecto-nuevo.js` — el «+ Add it» de un proyecto o proveedor nuevo se iba para siempre si pinchabas dos veces en el casillero: `focusin` lo borraba y sólo `change` podía reponerlo, y `change` no dispara si el texto no cambió. Abre un navegador y repite la secuencia que Jose grabó, porque el fallo no estaba en ninguna función —las tres eran correctas— sino en qué eventos las llaman. Vigila también que el `focusout` nuevo no invente carteles en un campo vacío, y que la tarjeta del mazo y el cartel del formulario digan lo mismo
- `test-ubicacion-avisa.js` — la ubicación que no existe, avisada al escribir y nunca como un fallo. Dos mitades: por un lado LEE EL ARCHIVO para comprobar que los tres caminos de guardado llaman a la MISMA `_errorConocido` —lo que falló no fue el comportamiento de un camino, fue que había tres listas que tenían que coincidir sin que nada lo obligara, y el usuario acabó leyendo `UNKNOWN_LOCATION|P|B` en pantalla—; por otro abre un navegador y comprueba que escribir `A1p` avisa ANTES de guardar, propone `A1A`, ofrece crearla, y NO opina cuando la lista de ubicaciones todavía no ha llegado, porque decir «no existe» antes de tener la lista sería mentir con cara de ayuda. Cubre también las filas de varios materiales, que se crean sobre la marcha
- `test-novedades.js` — la ventana de novedades, y casi todas sus comprobaciones son sobre CUÁNDO NO SALE, porque ahí está la frontera entre información y anuncio: no sale en la primera visita (contarle «lo que cambió» a quien entra por primera vez es contarle el final de una película que no ha visto), no sale dos veces por la misma versión, y no se apila sobre otra ventana. Comprueba además que se marca como vista AL ABRIR y no al pulsar el botón —quien la lea y la cierre con la ✕ no debe volver a verla mañana—, que el enlace apunta al ancla de ESA versión y que el ancla existe de verdad en los dos changelogs, que la lista de dentro del archivo empieza por la versión actual y no pasa de cuatro, y que con el producto renombrado no salen ni el enlace ni el correo
- `test-qr.js` — el QR de la etiqueta, y lo DECODIFICA con `jsQR`, que es un lector independiente, en vez de comparar la matriz contra una guardada. Un QR mal hecho se dibuja exactamente igual de bonito que uno bueno —cuadros negros, tres esquinas, aspecto perfecto— y el teléfono no lo lee; comparar con una matriz de ayer sólo diría «sale lo mismo que ayer», que si ayer ya estaba mal es verde con el fallo dentro. Prueba diez casos sacados de datos reales de Jose (nombres largos, dos puntos dentro del nombre, ubicaciones raras) y además al tamaño al que se imprime de verdad: 30 mm a 203 ppp. Y compara carácter a carácter la copia del codificador que vive en la app con `tools/qr-fuente.js`, porque dos copias que tienen que coincidir necesitan algo que lo obligue
- `test-etiqueta-ubicacion.js` — la etiqueta que se pega al ESTANTE, que es la otra mitad de poder escanear. Además de decodificar el código con un lector independiente, mide tres cosas que no se ven: que a 34 mm —lo que dejan tres por hoja— el código siga por encima del suelo de 0,40 mm por módulo; que la hoja ESCALE, renderizando a 4×6 y a A4 y comprobando que el código acaba del mismo tamaño FÍSICO por los dos caminos (es lo que hace que funcione en una impresora que sólo ofrece A4 y luego encoge la página); y que la etiqueta NO lleve nada que caduque —ni cantidad, ni fecha, ni PO—, porque una etiqueta de rack vive años y mentiría al día siguiente
- `test-franja-conexion.js` — el aviso de sin conexión flota y ya no empuja la app, pero lo que de verdad vigila esta prueba es que NO VUELVA EL FALLO VIEJO: una versión anterior ya flotaba y en un teléfono tapaba la barra de navegación, dejando los botones debajo sin poder pulsarse. Mide a 375 px que la barra no se mueve ni un píxel al aparecer el aviso, que `elementFromPoint` en el centro del botón de la cuenta devuelve el BOTÓN y no el aviso, y que pulsarlo de verdad abre el menú con el aviso en pantalla. Comprueba además que el aviso de VERSIONES sigue ocupando sitio —ése vive meses y no puede taparse— y que el de conexión aguanta varios segundos en vez de parpadear
- `test-escanear.js` — leer los códigos con la cámara, PROBADO SIN CÁMARA. Ni `getUserMedia` ni `BarcodeDetector` existen en el navegador de la suite, así que todo lo que decide algo recibe TEXTO y no fotogramas: la cámara sólo convierte una cosa en la otra. Los textos de prueba se generan con el MISMO codificador que imprime las etiquetas, de modo que si el formato cambia en un lado y no en el otro, esto se entera. Comprueba que repetir la misma lectura —la cámara dispara cuatro veces por segundo— no cuenta como suceso, que la combinación de lo escaneado decide el movimiento, que escanear RELLENA el formulario y NO llama a guardar, que el destino no se inventa cuando no se escaneó un estante, y que sin lector se avisa ANTES de encender la cámara
- `entregar.js` — **tampoco es una prueba: es la que arma la carpeta que se le manda a Jose.** Existe por un fallo mío del 31/12 que él vio antes que yo: `build-paste.js` escribe en `pegar/` lo que hay que pegar, pero el paso de copiar a la carpeta de entrega lo hacía yo a mano, y desde que empecé a separar Básica y Pro estuve copiando los archivos del REPOSITORIO —con un megabyte de prosa dentro— por el camino más frágil que tiene el proyecto. Una nota en el ritual que dijera «acuérdate de usar pegar/» sería otra lista que alguien sostiene en la cabeza, que es el fallo organizador del proyecto con otra cara; aquí el único camino a la carpeta de entrega pasa por `pegar/`. Regenera `pegar/` —no se fía de lo que hubiera— y antes de copiar nada comprueba que los tres lleven el mismo sello, que el Index sea idéntico en las dos ediciones (lo que cada LEEME promete), que los dos `.gs` compilen ya sin comentarios y que no quede ni un comentario dentro. **Esto último se cuenta con un parser, no con una expresión regular**, porque la primera versión cantó 14 comentarios en un archivo que tenía cero: lo que había encontrado era el `/*` de `accept="image/*"`. En el HTML mira los tres sitios donde cabe prosa —comentarios de HTML, los de CSS dentro de `<style>` que es el agujero de MU-57, y el JavaScript de cada `<script>`—. Si algo falla no copia nada. El LEEME se sigue escribiendo a mano: dice qué probar, y eso no se deduce
- `build-paste.js` — **no es una prueba: es la herramienta que genera el archivo que se pega en Apps Script.** Quita SÓLO los comentarios —con `acorn`, un parser de verdad, porque `'http://x'` lleva un `//` dentro y una expresión regular puede llevar un `/*`— y deja el producto intacto: no renombra nada, no junta líneas, no toca una cadena. 2,18 MB → 1,18 MB. No minifica a propósito: el día que algo falle, lo único que llega desde la bodega es un número de línea de la consola, y con los nombres cambiados ese número no lleva a ninguna parte. Vuelve a parsear el resultado y comprueba que la versión y el sello no se movieron; si algo no cuadra no escribe nada, porque dar un archivo roto es exactamente el problema que esto intenta resolver
- `test-equis-campos.js` — la ✕ que vacía un campo, **medida en el navegador y no leída**. Jose, 20/10: *"es molesto tener que borrar letra por letra... debemos ponerlo en todos los lugares donde se escribe, excepto lo que no dejan escribir cualquier cosa y dan la lista para escoger"*. Abre un navegador porque lo que hay que comprobar no se puede leer: la ✕ se pone **envolviendo** cada campo, y envolver un elemento le cambia el padre y el hermano. Había dos avisos —«proveedor nuevo» y «ubicación desconocida»— que buscaban lo suyo con `input.nextElementSibling`, y envolver los campos los habría roto **en silencio**: el aviso se habría seguido creando y nadie lo habría encontrado para quitarlo. Comprueba que la llevan todos los campos de escritura y **ningún** `<select>` ni fecha, que sólo aparece cuando hay algo que borrar, que al pulsarla el campo queda vacío, y que **avisa con `input` y con `change`** — vaciar la búsqueda sin avisar dejaría la tabla filtrada por un texto que ya no está escrito en ninguna parte, que es peor que no tener la ✕
- `test-limite-6min.js` — **no avisa de que hay un riesgo, avisa de cuánto falta.** Jose, 20/10: *"escribir la prueba no resuelve el problema, hay que pensar cómo hacemos que esa prueba nos dé el dato que necesitamos para manejar la situación"*. Tenía razón: un rojo que dice «hay una escritura dentro de un bucle» se mira una vez, se decide que «va bien por ahora», y se aprende a ignorarlo. Así que lo que saca no es un sí/no sino una FORMA: `llamadas = constante + (por_vuelta × vueltas)`. Lo que consume los seis minutos de Apps Script no es la cuenta, son las LLAMADAS a la hoja — leer 20.000 filas de golpe es UNA; escribirlas de una en una son 20.000. Con `por_vuelta = 0` no hay techo y no hay nada que vigilar. Hoy sólo una operación lo tiene, `refreshDerivedSheets_`, y la lista de excepciones **obliga a decir sobre qué itera**: su bucle recorre las filas ROTAS, no las del archivo, y llamarlas «filas» daría un techo que asusta y que no es verdad. El tope impide que aparezca una segunda sin que alguien lo decida. Y dice en voz alta que **está sin calibrar**: pasar de llamadas a minutos necesita un número que no se puede medir desde un portátil contra un archivo de texto, así que la cabecera explica cómo medirlo una sola vez en la instalación de verdad en lugar de inventárselo
- `test-la-puerta-al-principio.js` — **MU-11: en Básico el «no» llega ANTES del trabajo, no después.** Jose, 2/12, con dos capturas: pulsaba el `+` de la foto de un estante, elegía el archivo del disco, esperaba la subida, y *entonces* salía «Rack photos is not part of Acopio Basic». Todo su trabajo a la basura, y dos avisos para un solo hecho. **Lo que importa de este fallo es por qué ningún repaso lo encontró:** las tres listas que apagan cosas en Básico van por `id`, y ese botón no tiene `id` —se pinta uno por estante, de nuevo en cada repintada—, así que el agujero no estaba en ninguna lista que recorrer. De ahí la cuarta puerta, `BASIC_PRO_ACCIONES`, que va por `data-action` y la lee el reparto de clics antes de repartir nada: por ahí pasa cada botón pintado de la app, los de hoy y los de mañana. **Y por eso esta prueba no lee ninguna de las cuatro listas** —sería la misma falta otra vez—: saca las puertas del SERVIDOR, toda función que empieza por `basicNiega_('…')`, que es la frontera de verdad, y mide dos cosas. En un navegador: en Básico el botón lleva candado sin pulsarlo, la ayuda lo dice sin pulsarlo, el clic enseña la oferta de fotos, **el explorador de archivos no se abre** —la mitad de la queja de Jose, que no se ve mirando sólo las llamadas al servidor, porque elegir el archivo pasa antes de llamar a nadie— y el servidor no recibe nada; y en Pro lo contrario, porque un candado que se quedara puesto en la edición que se paga sería peor que el fallo. Y en el archivo, sin pintar nada, que es donde está la app entera: se recorren todos los `data-action`, se sigue a dónde manda cada uno, y el que llegue a una puerta tiene que estar en la lista, ni uno menos ni uno de más. Verificada en rojo contra el código de antes: 9 fallos, incluido el de la captura

- `test-basica-sin-menu.js` — **la gratis no tiene menú, y nada puede mandar a buscarlo**. Jose, 21/10, con una captura: *"sale que debo ir al menú Acopio pero el menú Acopio no aparece"*. Y no es que no aparezca: **no puede aparecer** — un menú en la hoja necesita `script.container.ui`, un permiso SENSIBLE que la gratis no pide a propósito, porque pedirlo trae justo la pantalla de aviso de Google que esa edición existe para evitar. `onOpen` ya se callaba por eso; lo que se quedó sin cambiar fue el TEXTO que la hoja escribe al aceptar los términos. Dos sitios que tenían que decir lo mismo sin que nada lo obligara, esta vez entre un permiso y una frase. Comprueba que el manifiesto no pida el permiso, que `onOpen` se calle, que **ninguna frase sobre el menú quede antes de la guardia de edición** —lo que está antes lo lee todo el mundo— y que la rama de la gratis diga las tres cosas que hacen falta: que aquí NO hay menú, que el paso siguiente es desplegar la app, y dónde se pone el nombre de la empresa, porque en esa edición **no hay asistente que lo pregunte**. Y que el recordatorio de «setup has not been done yet» se calle ahí: `setupComplete` nunca llega a ser cierto en la gratis, así que saldría para siempre pidiendo algo que no se puede hacer — y un aviso que no se puede satisfacer enseña a ignorar los avisos
- `test-mes-del-changelog.js` — **el mes de arriba tiene que ser el mes de ahora**. Jose, 24/10, con una captura de la página que está publicada en internet, la misma a la que lleva el aviso de novedades dentro de la app: *"¿por qué dice septiembre arriba? ¿Y por qué todo ese párrafo habla de las cosas que se hicieron en el pasado?"*. Las **veintiocho versiones de octubre** estaban bajo un encabezado que decía «September 2026», con un párrafo que resumía el trabajo de septiembre — así que quien abría la app, pulsaba «novedades» y llegaba ahí leía primero un resumen de hacía dos meses. La causa es la de siempre: el mes es un `<h2>` escrito a mano, cada versión se inserta arriba del todo —o sea, dentro de la sección que esté primera— y nadie vuelve a mirar qué dice su encabezado. **Se compara contra `landing/.publicado` y no contra el reloj**, y eso es la mitad del diseño: contra el reloj fallaría el día 1 de cada mes aunque todo estuviera bien —el primero de noviembre el changelog diría «Octubre», correctamente, porque nada se habría publicado aún en noviembre— y un guardia que se pone rojo por el calendario es un guardia que se aprende a ignorar. Comprueba además que la entrada más nueva esté **debajo** de ese encabezado y no colada en la sección de abajo (el mismo fallo con los papeles cambiados), que no haya dos resúmenes idénticos (la señal de que la sección se partió y el texto no), y en las dos páginas, inglesa y española
- `test-ajustes-no-se-quedan-grises.js` — **Ajustes no puede quedarse muerto, y una pestaña tiene un solo dueño**. Jose, 25/10, con un vídeo de su copia Básica: *"cuando en Settings la pantalla se queda en gris y no deja tocar nada, todas las ventanas aparecen con un Acopio Pro en la esquina"*, y en el mismo mensaje la consecuencia: *"no se puede probar importar/borrar, fusionar, papelera"*. **Cuatro cosas de su lista de verificación bloqueadas por esto** — no era un detalle visual, era el motivo de que no pudiera avanzar. Son **dos fallos** en el mismo vídeo. (1) `settingsTabContent` es UN elemento que se repinta en cada pestaña; abrir «System» —que sí es de Pro— le ponía `pro-off`, y al cambiar de pestaña `_basicApagarAjuste` salía por su `return` **sin quitarlo**. La causa de fondo no es el `return`: **había una función para APAGAR una zona y ninguna para ENCENDERLA**, y una pareja a la que le falta una mitad se acaba usando a medias; además el oyente del clic llevaba la clave dentro de un `function` anónimo, así que no se podía quitar ni queriendo — ahora lo que se enciende y se apaga es el atributo y el oyente lo lee al pulsar. (2) En esa misma copia Básica se veían **Permissions, Directory e Import**, que `BASIC_FUERA.ajustes` dice que no van: la lista no estaba mal, la pisaban después. `_basicPintar` las escondía al arrancar y `_filterSettingsSidebar` recorría TODOS los botones poniendo `display=''` a los que el ROL permite — y para un administrador eso es todos. **Dos reglas escribiendo el mismo `style.display`**, con el agravante de que no tenían que coincidir sino COMBINARSE, y nadie las combinaba; `_settingsTabVisible` es ahora el único sitio donde se juntan — **es lo que yo llamaba «un solo dueño de la visibilidad de pestañas» y que Jose pidió que le explicara**. Se prueba en un navegador porque las dos son estado que se ACUMULA al usar la pantalla, y leer el código no distingue «lo pone» de «lo quita cuando toca». Comprueba las cuatro pestañas que él no pudo abrir una por una, que volver a System vuelve a apagarla (encender no puede ser un camino de ida, o el respaldo quedaría abierto en la gratis), que el oyente no se duplica, que la regla del rol **no se perdió** al juntar las dos, y que una pestaña guardada que la edición no lleva cae en el catálogo en vez de dejar un panel en blanco. Las dos mitades comprobadas en rojo por separado
- `test-errorlog-fila-nueva.js` — **una fila nueva entra arriba, y el resto de la tabla no se toca**. Jose, 22/10: *"los errores deben actualizarse de inmediato sin repintar toda la pantalla o ventana, sólo la fila que falta"*. La v12.93 lo construyó y `test-fusionar-y-ver-errores` comprobaba que estuviera **escrito** así —que se marque con `row-enter`, que una sola función dibuje una fila, que la animación respete `prefers-reduced-motion`—, leyendo el archivo. Eso no es lo mismo. **«Sin repintar» no es una propiedad del texto del programa, es una propiedad de lo que le pasa al DOM**: un `innerHTML` que volviera a escribir la misma tabla pasaría cualquier lectura del código —las filas quedarían idénticas— y rompería justo lo que él pidió. La forma de medirlo es marcar los nodos antes y comprobar que después **son los mismos objetos**, y eso sólo se puede hacer en un navegador. Ejecuta `_refrescarErrorLog` con un servidor fingido al que se le añade una fila entre dos refrescos —provocar un error **sin cerrar Ajustes**, que es el caso de Jose— y exige: cero redibujados, la fila nueva arriba del todo y marcada, **sólo ella** animada (si se animaran todas, cada error haría parpadear la pantalla entera), las tres viejas los mismos nodos, el texto del buscador intacto, una fila que no casa con el buscador **no se cuela** pero **sí se cuenta** en el aviso de «N new since you opened this», y que vaciar el registro **sí** redibuje, porque «una fila más» y «la lista es otra» son dos cosas y dejar filas fantasma sería una tabla que miente. Comprobado en rojo haciendo que la fila nueva redibuje: ocho fallos. **Y una cosa que no se puede afirmar**: escribí primero «la fila que estabas leyendo no se mueve ni un píxel» y salió roja con el producto sano — la fila vieja pasó de y=31 a y=65 mientras `scrollTop` iba de 20 a 30, porque el anclaje de scroll de Chrome compensa en parte y no del todo, y eso no lo decide la app. Lo que sí distingue las dos formas de actualizar es que **redibujar te devuelve arriba del todo** y perder el sitio; eso es lo que se comprueba
- `test-ediciones-coinciden.js` — **lo que la página promete y lo que la app abre tienen que ser lo mismo**. Jose, 24/10: *"me puse a ver que en la landing y en todos los documentos sólo se habla de Acopio, no hay Acopio Básico ni Pro, así que hay que buscar, analizar, añadir o cambiar todo lo que habla de Acopio"*. Tenía razón, y lo que había era peor que una omisión: la landing llevaba **una** lista de quince funciones bajo «Built by someone who runs a warehouse», y **cuatro de ellas están cerradas en la versión gratis** —las fotos, el equipo con sus permisos, las etiquetas impresas y el respaldo de cada noche—. Quien leyera la página, instalara la gratis y fuera a buscar las fotos no encontraba una función que faltaba: encontraba una promesa que no se cumplía. Y la nota de «What Pro adds» que escribí ese mismo día la escribí de memoria y **se me dejó tres de las once ofertas fuera** (escanear, apartar material y avisar por correo al guardar) — otra vez dos cosas que tienen que coincidir sin que nada lo obligue, el mapa de candados de la app (`BASIC_PRO`, `BASIC_FUERA`) y la lista de la página, en dos archivos distintos y sin nada que los junte. Ahora cada línea de la sección de Pro lleva `data-pro` con la clave del candado que la cierra, y la prueba exige **las dos direcciones**: que toda clave que la página nombre exista de verdad en la app, y que **toda oferta de `BASIC_PRO` aparezca en la página** — son la superficie de venta de la gratis, y la que no se nombra no se puede comprar. Lo que `BASIC_FUERA` esconde **no** se exige al revés, y a propósito: es «fontanería que no vende nada» (palabras del comentario de la propia app), el botón de soporte y el reconstructor de existencias, y que no estén en la página es correcto. Comprueba además que la lista esté **partida en dos** con su encabezado por edición, que ninguna función de Pro se haya colado entre las gratis ni al revés, y que las dos ediciones se **nombren** en inglés y en español con el $0 a la vista — sin eso se podría quitar toda la partición y el resto seguiría verde. Y dos reglas más que salieron de dos errores míos del mismo día: **ninguna oferta puede sostener dos líneas** (una línea sí puede nombrar dos candados —el lector de correos y el de facturas son dos ofertas y una sola frase—, pero dos líneas con el mismo candado significan que al pulsar una la app contesta de la otra, que es literalmente el fallo del 21/10 que Jose encontró con el low stock y los incomings); y **nada de lo prometido en Básico puede necesitar un permiso que su manifiesto no pide** — metí en esa lista «un reporte cada tarde, que llega solo por correo» leyendo el mapa de candados y no `appsscript.basic.json`, que pide UN permiso: sin `script.send_mail` no hay ningún correo y sin `script.scriptapp` no hay disparadores, así que era imposible dos veces. **El candado es la mitad de la verdad; el permiso es la otra**, porque una función puede faltar en la gratis por estar cerrada con una oferta detrás o porque el permiso no se pide, y yo sólo había mirado la primera. Con una regla final que se pone roja si ese manifiesto deja de tener un solo permiso, porque entonces las tres anteriores hay que volver a mirarlas
- `test-tres-tarjetas-de-precio.js` — **tres tarjetas, una decisión cada una, y las dos cifras de Pro en la misma tarjeta.** Jose, 28/12: *"vamos a mejorar toda esta sección haciendo 3 tarjetas para los precios y poniendo el básico como primero… y pondremos lo del precio mensual dentro de las tarjetas… y lo de contact us al abajo como una opción final"*. Lo que había eran **cuatro** cajas de tres formas distintas, y las dos del medio eran el MISMO producto partido en dos facturas —«instalación, una vez» en una y «soporte y actualizaciones» en otra—, así que para saber qué cuesta Pro había que leer dos cajas y sumarlas de cabeza. La prueba mide que son tres, en su orden, que la del medio es la señalada y la única señalada, y que **una sola tarjeta cobra**: si alguien vuelve a partir Pro en dos, se pone roja. Mide también que cada tarjeta tiene **una** acción que lleva a algún sitio de verdad (la plantilla de Drive, o el formulario) y que se puede pulsar con el pulgar, y que el «contact us» final está **debajo** de la rejilla y no dentro —una cuarta tarjeta es justo lo que acabamos de quitar—. Y la regla que nació de un error mío: **las dos tarjetas de fuera tienen que cuadrar fila por fila, y eso se mide en los dos idiomas**. Yo medí en español, donde los tres títulos caben en una línea, y daba cuadrado; en inglés «More than one warehouse» ocupa dos líneas y el precio de esa tarjeta caía 27px por debajo del de su vecina. Un idioma que cuadra no dice nada del otro. La comparación de alturas sólo corre cuando las tarjetas están **en fila**: en una columna «a la misma altura» no quiere decir nada, y sin esa condición la prueba se ponía roja en el teléfono por un defecto que no existe —la misma familia que medir si algo se ve con su pantalla cerrada—. Cierra con las tres cifras ($500, $49, $490) comprobadas en los **tres** sitios que las dicen —la landing, la página de detalle y `docs/SOPORTE-Y-PAGOS.md`— y ninguna de las viejas viva en ninguno: la página publicada estuvo semanas en «$400 + $39/mes» porque se actualizó un archivo y no el otro

- `test-dentro-y-fuera.js` — **dentro de la bodega y fuera son dos cosas distintas**, y es el hallazgo de concepto más importante que ha hecho Jose. 23/10, con una captura del formulario de devolución: el campo de «de dónde vuelve» llevaba una OBRA y debajo salía *«📍 GHH SCENIC MOUNTAIN 4PLEX PHASE2 is not a location in your warehouse yet · [+ Create…]»* — pulsarlo le añade al mapa de su almacén **un estante que no existe**. La causa: `#mSrc` es «Source Rack» en una entrada, una salida y un traslado —un sitio de DENTRO— y pasa a ser «de qué obra vuelve» en una devolución —un sitio de FUERA—, y lo único que cambiaba al cambiar de pestaña era la etiqueta; su `list` seguía siendo la de estantes, así que todo lo que pregunta «¿es esto un campo de ubicación?» contestaba que sí. **Un elemento con dos significados.** La prueba ejecuta `_esCampoDeUbicacion` contra el mismo elemento con y sin la marca, y contra el estante de destino, que **sí** debe seguir avisando. La segunda mitad es la que Jose pidió dos veces: *"¿por qué hay un FROM y un CAME BACK FROM? Esas son la misma pregunta que espera dos datos diferentes"* — y su captura lo prueba, los dos campos con el mismo texto escrito y cada uno ofreciendo una cosa distinta («crea esto como estantería» / «añade esta obra a tu lista»). Ahora se pregunta una vez y la obra **se deduce**, porque esa columna es la que sostiene el boneyard del 15/10: si lo contestado es una obra conocida se guarda con el nombre **tal como está en la lista** (escribir la versión tecleada sembraría los duplicados que la v12.93 limpió), y si es una dirección suelta la columna queda vacía, que es la verdad. Ejecuta además el constructor de la lista de sitios de fuera contra movimientos de mentira: un estante que aparece como destino de una salida **no entra**, porque si está en Settings → Locations es de dentro pase lo que pase en los movimientos. Y cubre algo que salió del propio Error Log de Jose: seis `SYSTEM_BUSY` seguidos registrados como ERROR en un minuto — esperar turno no es una avería, y desde que ERROR avisa por correo era un correo al admin cada vez que dos personas guardaban a la vez
- `test-seguro-que-si.js` — **decir «sí» en un aviso tiene que guardar, no reventar**. Jose, 23/10: devolvió 60 de un material del que sólo habían salido 49, el aviso salió bien, pulsó **Save anyway** y la app reventó con `Cannot set properties of undefined (setting 'forceSubmit')`. No se podía guardar. **Y no era una, eran cinco**: las cinco preguntas de «¿seguro?» de `submitMovement` —existencias en una entrada por ubicaciones, filas de un traslado, devolución sin estante, devolución de más de lo que salió, merma sin existencias— llamaban a `_doSubmit` **antes de que `payload` existiera**. `_doSubmit` es una declaración de función, así que está disponible desde el principio del cuerpo; `payload` es un `var`, así que ahí vale `undefined`. Cinco diálogos en los que decir «sí» reventaba, y sólo se descubrió el día que alguien dijo «sí» en uno. La prueba **no mira los cinco casos, mira la forma**: parte la función por donde nace el `payload` y exige **cero** llamadas a `_doSubmit` y cero ventanas de confirmación antes de ese punto — así la pregunta número seis que alguien escriba mañana cae aquí igual. Y defiende la estructura que lo arregla: un chequeo **apunta** la pregunta (`_preguntarAntes`, gana la primera, como antes), y hay **un solo sitio** que decide entre preguntar y guardar, después del `payload`. De paso corrige algo que nadie había notado: antes un aviso blando cortaba el camino con `return` y las validaciones duras de más abajo no llegaban a correr; ahora un error de verdad gana a un «¿seguro?», que es el orden correcto
- `test-fusionar-y-ver-errores.js` — **unir nombres no puede negarse en el caso más común, y el registro de errores tiene que ser una ventana**. Dos cosas de la misma sesión de Jose (22/10), juntas porque la segunda es la herramienta con la que se diagnostica la primera. **La fusión**: en su pantalla había 20 grupos de proyectos duplicados y 8 de proveedores, y **fallaban los 28** — «ASPEN HOLLOW LOT 14» catorce veces. Dos líneas se contradecían sin saberlo: el navegador proponía como duplicados dos nombres que tras normalizar son el mismo, y el servidor quitaba de `from` todo lo que en mayúsculas coincidía con `into`, se quedaba sin nada y se negaba — **justo en el error de escritura más frecuente que hay**. La prueba ejecuta el detector de parecidos para confirmar que sigue agrupando grafías (es correcto que lo haga; lo que estaba mal era negarse después) y que sigue sin agrupar dos obras distintas. **La causa de fondo**, que es el segundo arreglo: nada en el camino de escritura de CONFIG comprobaba duplicados — el único sitio que sí era el botón «añadir» de Ajustes, la puerta de delante cerrada con llave y las tres de atrás abiertas. Ejecuta el escritor con las catorce copias de Jose más dos grafías de otro nombre y comprueba que salen tres, conservando la primera grafía y **diciendo lo que quitó**. Defiende también una decisión difícil: `loadConfig` **no** esconde los duplicados al leer, porque `updateConfig` escribe celda a celda y la hoja no se reescribe con el uso normal — esconderlos dejaría las catorce filas ahí para siempre sin que nadie pudiera verlas ni arreglarlas, que es quitar el síntoma y dejar el problema sin dueño. **El Error Log**: se traía una vez al abrir Ajustes y entrar en la pestaña no volvía a preguntar, y `var _errorLogData = []` nace lista vacía —verdadera en JavaScript— así que el `if` que debía pedirla era inalcanzable. Ahora pregunta al entrar y, como pidió Jose, **mete sólo las filas que faltan arriba** en vez de repintar: el scroll no se mueve, el buscador conserva lo escrito, y no te saca del grupo que acabas de intentar fusionar. Qué fila es nueva se sabe por su `requestId` y no por la fecha, que fallaría con dos errores en el mismo segundo — justo lo que pasa en una ráfaga
- `test-borrar-en-tanda.js` — **borrar 490 no pueden ser 490 peticiones, y tiene que poderse parar**. Jose, 22/10, con dos vídeos —el principio y el final, porque grabar la media hora entera no cabía—: marcó 490 movimientos, pulsó Delete, **tardó casi treinta minutos**, acabó en *«450 moved to the trash · 40 could not be deleted»* con dos avisos idénticos apilados, y *"no hay forma de pararlos ni borrar lo que la app ya está haciendo"*. No la había: nada en toda la app vaciaba `_delQueue`. Las cuatro faltas salían de lo mismo —una petición por fila—: la media hora (490 viajes, cada uno reconstruyendo el almacén), el *«Too many requests»* (el servidor permite 240 llamadas/minuto y **la ráfaga de la app lo atravesó**, y luego el mensaje le pedía a Jose que esperara), los 40 avisos apilados, y que 490 peticiones sueltas no tienen un punto donde cortar que se pueda contar. La prueba **ejecuta el motor** contra una hoja de 493 filas: comprueba que un trozo se lleva como mucho el tope y **dice que quedan más**, que devuelve **los ids que se llevó y no sólo cuántos** (la primera versión devolvía el número y el navegador quitaba «los primeros N que pedí», dando por hecho que el servidor recorre la hoja en el orden en que se marcaron las filas — no tiene por qué), que lo que no se pidió sigue donde estaba, que la cuenta cuadra, y sobre todo que **toda la tanda cuesta una lectura y dos escrituras**, que es la diferencia entre media hora y unos segundos. Más el botón de parar (sólo en los trabajos que de verdad se pueden parar; un botón que no para nada enseña a no pulsar el que sí), que el final diga **cuántas se borraron y cuántas quedaron intactas**, que «Too many requests» cuente como turno y no como fallo, que los avisos idénticos se agrupen con un contador en vez de apilarse, y que deshacer una importación grande **siga pidiendo hasta terminar** en vez de quedarse a medias diciendo que ya está. Conserva a propósito el camino de UNA fila: ahí sigue siendo mejor — quita la fila al pulsar, la devuelve a su sitio si el servidor dice que no, y trae las cifras del almacén
- `test-importar-sin-perder.js` — **importar no puede perder filas, ni duplicar un almacén en silencio**. Jose, 22/10, con una captura de su pantalla: se leían cuatro números a la vez y ninguno era el mismo — *1053 líneas · 1052 row(s) found · 1052 ready to import · Showing the first 100 of **500** rows · ✓ Import **1052** Valid Row(s)*. El que mandaba era el que no se veía: el servidor devolvía `parsed.slice(0, 500)` como MUESTRA, el navegador la guardaba y se la devolvía al confirmar, y **552 filas se quedaban fuera sin que nada lo dijera**. El servidor creyó que mandaba una muestra; el navegador creyó que recibía los datos — vigésimo caso de dos cosas que tenían que coincidir sin que nada lo obligara, y el único que destruye información. La prueba **ejecuta** el lector contra un CSV de 1.200 filas de verdad, porque leer el código diría que parsea el fichero y sólo correrlo dice si da 1.200 o 500. Además cubre la pregunta que hizo Jose antes de dejarme empezar —*"¿y si alguien sube el mismo archivo dos veces?"*—: la **huella** reconoce el mismo inventario aunque venga en otro orden, distingue uno al que le añadieron una fila, y distingue dos cantidades intercambiadas **aunque la suma sea idéntica** (el caso que una suma sola no ve); y el **deshacer** manda las filas a la papelera, escribe allí ANTES de quitarlas de la hoja, reescribe la hoja de una vez en lugar de mil `deleteRow` que se comerían los seis minutos, y mira también el archivo histórico. Y la prueba del ácido de la nota de Jose sobre migraciones: se cuentan filas **y** unidades antes y después, se comparan las dos, un descuadre se registra como ERROR, y el resultado se enseña **cuadre o no** — un número que sólo sale cuando algo va mal no se mira nunca
- `build-basica.js` — **no es una prueba: genera la versión gratis.** Desde el 27/12 el enlace `/copy` de la plantilla está en acopio.net, así que quien la copia se lleva el proyecto de Apps Script entero y puede leerlo, copiarlo y venderlo. `docs/PROTEGER-EL-CODIGO.md` estudia tres formas de *esconder* el código y concluye que ninguna sirve; ésta es la cuarta y la única gratis: **no esconderlo — no mandarlo.** Lo importante es que **el corte no hay que decidirlo**: ya está decidido en `appsscript.basic.json`, donde la gratis pide UN permiso, `spreadsheets.currentonly`. Toda función que toque `DriveApp`, `MailApp`, `GmailApp`, `UrlFetchApp`, `DocumentApp`, un disparador o el menú de la hoja **no puede ejecutarse ahí pase lo que pase** — no es una opinión sobre qué es de Pro, es lo que Google no le deja hacer. Así que lee el manifiesto, VACÍA esas funciones (el nombre y los argumentos se quedan, el cuerpo pasa a ser `basicNiega_('…')`, que ya existía desde el 15/10 y dice en inglés que eso es de Pro), BORRA las que después de eso ya no llama nadie, y PODA lo que viene detrás de un `if (basicApagado_()) return …` que el propio archivo ya declaraba muerto. Vaciar y no borrar es lo que lo hace un cascarón y no una app rota: el `google.script.run` del navegador sigue encontrando la puerta, y lo que encuentra dentro es el aviso. A Jose le dije que no a la rama mantenida a mano —«que se parezca pero no funcione», llevada al día a mano, es la falta de siempre: dos cosas que tienen que coincidir sin que nada lo obligue— y esto lo genera, así que «se parecen» pasa de promesa a consecuencia. 57 funciones vaciadas, 38 borradas, 2 podadas; el `.gs` que se pega baja de 452 KB a 338 KB, y lo que sale es Gemini, OAuth, Drive, el respaldo nocturno, el informe diario, el archivado y el lector de correos. Lo que NO arregla: el HTML no se puede proteger de ninguna manera, se le entrega entero al navegador de cualquiera, en Pro también

- `test-el-mapa-vacio-lleva-a-crear.js` — **MU-56: donde la app dice que falta algo, tiene que llevarte a hacerlo.** Jose, 28/12: *"POR QUE NO PONEMOS UN BOTON QUE DIGA 'ADD LOCATION' DEBAJO DEL TEXTO... Y EL BOTÓN ABRE LA VENTANA DE SETTINGS EN LA PARTE DE LOCATIONS"*. Antes decía *«Add them in ⚙️ Settings → Locations»*: una instrucción, no un camino — hay que leerla, acordarse y buscarlo. Mide **dos cosas que no son obvias**. Primera: **que el botón lleve a Locations, no a Ajustes** — abrir la ventana por su primera pestaña es dejar al usuario en la puerta, así que no basta con que la ventana se abra, hay que mirar qué pestaña queda marcada. Segunda, la mitad que se olvida: **que no salga cuando no se puede usar** — Ajustes es de ADMIN o de WAREHOUSE con permiso de catálogo, y un operario que pulsa un botón y no ve pasar nada es exactamente lo que Jose lleva tres capturas señalando; a él se le sigue diciendo qué falta, para que sepa a quién pedírselo, pero sin botón, y llamar `abrirAjustesEn` a mano tampoco abre. Y una tercera de higiene: **nunca los dos botones a la vez**, el del centro cuando está vacío y el `+ Add` del título cuando ya hay locaciones. Abre la pestaña de verdad antes de medir: mi primera versión pintaba el mapa sin abrirla y preguntaba por `offsetParent`, así que decía «no hay botón» sobre botones que sí estaban. Verificada en rojo contra el código de antes: 17 fallos

- `test-el-aviso-se-puede-tocar.js` — **MU-55 y MU-54, las dos de la misma captura de Jose (28/12).** *"TODOS LOS TOAST SE QUEDAN SI SE HACE HOVER EN EL PERO ESTOS SOBRE LA VENTANA DE MOVIMIENTOS NO, Y TAMPOCO SE LES PUEDE HACER CLIC PARA IR A PRO."* **No era z-index**: el aviso se pintaba encima (9999 contra 550) y se veía perfecto. Estaba **inerte**, que no es lo mismo — un elemento inerte se sigue pintando pero no recibe ratón, ni teclado, ni foco; se ve y no se puede tocar, la ✕ incluida, que es peor que no verse. Se lo ponía `_syncModalShield`, que congela todo hijo del `body` que no sea la ventana de delante, porque `proToastContainer` no estaba en `_SHIELD_SKIP`. **Y esa lista ya se había roto así dos veces** (`sugBox` el 22/12, tras otro vídeo suyo), así que esta prueba **NO la lee** — leerla sería la misma falta por tercera vez. Abre una ventana de verdad, dispara un aviso de verdad y le pregunta al navegador qué hay en ese punto de la pantalla, que es lo que el ratón de Jose iba a encontrar; y barre todo lo que queda congelado pintando por encima de la ventana, que es como salieron `topToasts` y `progWrap` sin que nadie los hubiera mirado. Mide también **el contraste**, porque soltar de más rompe el escudo al revés y es más difícil de ver: la app de detrás y las ventanas de atrás siguen congeladas, y el ratón sobre la barra de arriba no la alcanza. De MU-54 mide lo que se ve y no cómo está escrito: a 380 px de ancho, que es donde se parte, el nombre tiene que ocupar **una** línea (`getClientRects().length`), y un barrido de todo el texto pintado exige que ningún «Acopio Pro» pueda partirse. Verificada en rojo contra el código de antes: 13 fallos

- `test-la-copia-nueva-se-arregla-sola.js` — **MU-44: una copia recién hecha tiene que poder guardar.** Jose, 28/12, con la primera instalación de verdad de Acopio Básico: *"INGRESE MIS DATOS OTRA VEZ Y RECARGUE OTRA VEZ Y LA APP NO ESTA GUARDANDO LOS DATOS"*. Y su captura de la hoja: dos pestañas, `START HERE` y `ERROR_LOG`. Sin `MASTER_ARCHIVE_V3`, `processMovementInner_` —por donde pasa TODA acción del cliente— muere en su segunda línea, siempre. **No era que fallara a veces: en la gratis no podía funcionar nunca**, porque esa hoja la crea una sola función, `ensureCoreSheets_`, y sólo se llegaba a ella desde el asistente de instalación y desde el menú de la hoja, los dos cerrados en Básico. **Y lo que de verdad falló no es el código: es que ninguna de las 253 pruebas arrancaba la app desde cero.** Todas le daban una hoja ya hecha, o sea el accesorio que el cliente no tiene. Por eso ésta empieza con un archivo SIN UNA SOLA PESTAÑA, corre `getInitialData` de verdad —en modo gratis, con `Session.getActiveUser()` reventando como revienta allí— y exige que al volver existan `MASTER_ARCHIVE_V3` y `CONFIG`; y la comprobación que cierra el caso no es «existe la hoja» sino **que la condición exacta por la que el servidor se negaba a guardar ya no se cumple**. Mide además las tres cosas que podrían convertir el arreglo en el problema siguiente: que en una copia sana no se escriba NADA (esto corre en cada apertura de cada cliente), que la guarda del servidor siga en pie —arreglarlo quitándola sería el arreglo equivocado—, y que `ensureCoreSheets_` siga viva Y llamada **en la versión gratis generada**, porque si el generador se la llevara, los clientes nuevos volverían al mismo sitio con la fuente intacta. Verificada en rojo contra el código de antes: 10 fallos

- `test-basica.js` — **lo que demuestra que la gratis no lleva el código de Pro.** La comprobación que da sentido a todo lo demás es binaria y no admite interpretación: **cero referencias, en código, a los doce servicios que la gratis no tiene permiso para usar** — y se mide sobre el archivo sin comentarios, porque un `DriveApp` dentro de un comentario no se ejecuta ni se roba, y prohibirlo habría obligado a borrar las explicaciones, que es el peor intercambio posible. La segunda que importa es la contraria: **que no falte nada que el navegador llame**. Y ahí está el fallo que esto cazó: contar `google.script.run.loQueSea(` encuentra sólo CUATRO puertas, porque la app no llama a cincuenta funciones sino a una, `processMovement('acción', …)`, y el servidor reparte dentro. Esa comprobación sola habría seguido en verde con cuarenta ramas del repartidor arrancadas. Así que se cuentan **las 55 acciones que el HTML pide** y se exige que cada una conserve su rama. También: que volver a generarlo dé el mismo archivo byte a byte (si alguien «arregla» algo dentro de `basica/`, el arreglo se pierde en la siguiente generación sin que nadie se entere); que sea la MISMA versión y el mismo sello que Pro, no una rama congelada; que ninguna función apagada perdiera sus argumentos, que rompería la llamada con un error de Google en vez de con nuestro mensaje; y que el asistente de instalación y el motor sigan enteros, nombrados uno a uno — porque la primera versión del generador, por mirar sólo `Index_v3_fixed.html` y no `SetupWizard.html`, daba por huérfano el asistente entero, que es lo único que la gratis necesita sí o sí

- `test-pegar.js` — **el archivo recortado es el mismo producto, y sus líneas son las mismas**. Jose, 22/10, aprobando que la app se sirva sin la prosa: la página baja de 1.590 KB a 897 KB, y **por la red de 527 KB a 225 KB**, que es lo que de verdad espera alguien en la bodega mirando una barra. El problema es que a partir de ahí lo que él pega **no es el archivo que yo leo**: dos cosas que tienen que coincidir sin que nada lo obligue, que es la falta de siempre. Comprueba cuatro: que es el mismo producto (misma versión y mismo sello, y que un `//` dentro de una URL o un texto que ve el usuario sobrevivieron enteros); que la prosa **sí** se fue (si no mordiera, el verde sería compatible con una herramienta que no quita nada); y sobre todo **que las líneas no se mueven** — mismo número de líneas y **cada una de las 1.181 `function nombre(` en la MISMA línea que en el repositorio**. Esto último es lo que hace que la consola de Jose siga sirviendo: él manda la captura, yo leo «línea 19174» y voy ahí. Con las líneas movidas ese número llevaría a OTRA línea, que es peor que no llevar a ninguna, porque se lee código que no tiene nada que ver y se saca una conclusión falsa con total confianza. Contar líneas solo no bastaría —se quita una aquí y se añade otra allá y el total cuadra—, por eso se miran las funciones una a una. Que el archivo recortado **arranque** se mira aparte, en un navegador de verdad: `node tools/test-vigilante-arranque.js pegar/Index_v3_fixed.html`, los mismos 36 verdes que el del repositorio
- `test-ventana-limpia.js` — **la ventana de movimiento, limpia**. Jose, 21/10, marcando cuatro cosas en tres capturas: *"quiero que todas las cosas que no se usen no molesten en la pantalla o ventana"*. Eran DIECISÉIS controles para registrar «llegaron 20 ventanas, están en A1A». Mide las tres soluciones, que son distintas a propósito: **Documentos** se pliega a una línea (es algo que se hace a veces y después, no un dato del movimiento), la casilla **🏷 Label** se va de la línea de cada material y la pregunta se mueve al aviso de guardado —donde se puede contestar con los bultos delante—, y los **campos que esta bodega nunca llena** se pliegan solos, sin checkbox, porque la app ya tiene todos los movimientos guardados y no hay nada que preguntar. Lo que de verdad defiende no es el plegado sino **que no se pierda nada**: con poca historia no se esconde NADA (una instalación nueva no puede decidir por una bodega que aún no ha dicho qué usa), nunca se esconde un campo CON VALOR, la línea «+ N campos más» está siempre y dice cuántos esconde, Documentos **se niega a plegarse** si hay algo dentro, y la cuenta sólo habla de lo que estaba a la vista — decir «+ 4» en WASTE, donde el tipo ya había escondido cuatro, sería mentir con un número. Comprueba además que el botón del aviso corre lo suyo **o** lo de «si no se pulsa», nunca las dos — dos ventanas apiladas es el error que costó la v11.29 — y que el campo de **camión** aparece sólo si la bodega tiene camiones registrados
- `test-candados-hablan-de-lo-mismo.js` — **cada candado tiene que contestar de lo que se pulsó**. Jose, 21/10: *"al dar clic en la ventana de low stock aparece un mensaje que dice algo sobre los incomings... analiza TODOS los candados y el mensaje que muestra, deben hablar de lo mismo"*. Existe porque el repaso a mano ya se hizo —lo hice yo al escribir el mapa— y aun así salían tres mal: el mapa es `id del botón → clave de la oferta`, **dos listas que tienen que decir lo mismo sin que nada lo obligue**, la misma falta de siempre en forma de texto. Compara las palabras de la etiqueta visible del botón (y su `title`, que a menudo es el que de verdad lo explica) con el título y el texto de su oferta; las que no coinciden y aun así son correctas —«Manage Users» contra «Your team»— se escriben con su motivo, como en `test-limite-6min.js`. Comprueba además que ningún candado apunte a una oferta que no existe (sería un candado mudo), que **ninguna oferta se quede sin usar** —y para eso cuenta las TRES puertas, incluida la llamada directa `_proPitch('reservas')` de `openLockModal`, que no está en ningún mapa: contar sólo los mapas habría dicho que esa oferta es trabajo muerto— y que el **⚙ Monitor NO lleve candado en la gratis**, porque la franja de «⚠ Below Minimum (5)» sí se ve ahí y enseñar un problema escondiendo el control que lo define es peor que no enseñar ninguna de las dos cosas
- `test-avisos-que-se-apilan.js` — **dos avisos que se apilaban, medidos en el navegador**, los dos salidos de vídeos de Jose del 21/10 y los dos la misma falta con dos caras: algo que se AÑADE cada vez en vez de haber UNO. (1) El aviso de Pro: pulsa el candado de «Incoming» cuatro veces y se apilan cuatro avisos idénticos tapando la barra de pestañas. No es un fallo de dibujo — lo que una persona hace cuando pulsa algo y no pasa lo que esperaba es **volver a pulsar**, así que las cuatro copias no son el caso raro sino el normal: el aviso se multiplicaba justo con quien no lo entendió a la primera, y encima le tapaba la navegación con la que se habría ido. (2) El mazo: doce clics en la ✕ y seguían entrando tarjetas de respaldos y archivados de cada noche. La línea que lo vacía es *una tarjeta es para «la app cambió algo que tú no pediste»; un registro es para «la app hizo su trabajo»*. Comprueba que cuatro pulsaciones dan UN aviso, que pulsar otro candado lo reusa en vez de apilar, que lleva el golpecito de «ya te oí» —sin él insistir no produce nada visible, que es lo que lleva a seguir pulsando— y que el enlace a Pro sobrevive al reuso. Y defiende **la mitad que importa**: que las rutinas desaparezcan del MAZO y no del producto. Siguen enteras en la lista que lee Settings → System, porque una prueba que sólo comprobara que ya no salen estaría igual de contenta si alguien las borrara del todo — una pérdida de datos con cara de arreglo
- `test-return-fuera.js` — **lo que está fuera de bodega, agrupado por material Y por lugar.** Jose, 20/10: *"para RETURN debe ser POR MATERIAL, porque no importa si se hicieron 4 EXITs de un material a un mismo lugar, importa cuánto material hay en ESE LUGAR para devolver la cantidad que necesitamos de ese lugar a la bodega"*. Ejecuta `getOutstandingBySite` de verdad —sacada del archivo con `andamio.levantar()`, así que mañana hereda sola las funciones que se le añadan— sobre una historia completa: cuatro salidas del mismo material a la misma obra tienen que dar UNA línea con la suma, y dos obras distintas DOS líneas, porque una lista por movimiento obliga a sumar de cabeza y una lista por material a secas da un número que no se puede devolver a ninguna parte. Comprueba también que una devolución RESTA del saldo de su sitio, que un saldo que llega a cero o a negativo **desaparece de la lista** —ofrecer devolver algo que ya volvió es el agujero que esto viene a cerrar—, que el sitio se lee de `DEST_LOC` en una salida y de `SRC_LOC` en una devolución (la misma columna al revés), que una fila sin sitio no se ofrece, y que los datos que se autorrellenan salen de la **última** salida y no de la primera, sin que un campo vacío reciente borre lo que dijo la anterior
- `test-return-lista.js` — la otra mitad de lo mismo, **medida en el navegador**. Jose: *"debería dar la lista de todos los materiales parecidos y SOLO COMO LISTA FLOTANTE, no como tarjetas abajo del nombre... debería tomar los datos de ese material y autorrellenar los campos... incluso debe sugerir la cantidad como se lo hace en un EXIT"*. Abre un navegador porque lo que importa aquí no se puede leer: que la lista salga **al entrar en el campo** y no tras teclear dos letras —al devolver no se sabe el nombre, que es justo el motivo por el que Jose la pidió—, que elegir una fila deje puestos nombre, sitio, cantidad sugerida, unidad, obra, PM y categoría, y que la caja se cierre **después** del `input` del nombre, porque ese `input` vuelve a entrar en la misma función que la abre. Defiende dos decisiones a propósito: que «Returned By» se quede VACÍO (esa columna cambia de significado con la dirección del movimiento — en la salida es quien lo entregó, en la devolución quien lo trae) y que una unidad que no está entre las opciones del desplegable **no se escriba**, porque asignarla lo dejaría en blanco y un blanco ahí es el dato perdido en silencio. Y que haya **UN** cuadro y no dos: las dos listas que cuelgan del nombre son contrarias —en bodega / fuera de bodega— y con dos cuadros, cada uno con su mostrar y su esconder, el día que uno se abra sin que el otro se cierre se ven las dos a la vez. La prueba encontró dos cosas: que cambiar de pestaña dejaba la caja flotando encima del formulario nuevo, y que `mPM` estaba escondido en RETURN mientras `_doSubmit` lo lee SIEMPRE, así que un PM escrito en una entrada viajaba a la devolución sin que nadie lo viera
- `test-gratis-escribe-igual.js` — que la versión gratis escriba en la hoja exactamente lo mismo que la de pago. Jose, 18/10: *"aun si el usuario decide usar acopio basico, la app debe guardar en el sheet toda la informacion como la guarda actualmente... sino, pasaremos mucho tiempo arreglando todo"*. Si la gratis escribiera un formato reducido, pasar a Pro dejaría de ser cambiar el código y pasaría a ser una MIGRACIÓN que además habría que acordarse de ampliar cada vez que Pro ganara una columna — o sea, otra vez dos cosas que tienen que coincidir sin que nada lo obligue. La prueba no lo pide por escrito: comprueba que `ACOPIO_BASIC` **no aparezca** en `addMovementsBatch_`, `parseArchiveRow`, `padRow_`, `ensureArchiveWidth_`, `processMovementInner_` ni `calculateStock`, así que no existe código capaz de escribir distinto. Mira el código sin comentarios (el de la constante nombra `AC` y `appendRow` para explicar lo que tiene prohibido, y buscar el texto crudo haría que la prohibición contara como el delito). Vigila además que la constante esté declarada UNA vez y en `false` en el archivo que se publica, que viaje al navegador por los tres caminos de `getInitialData` en vez de que `Index` declare su propia copia, que `AC` y `AC_WIDTH` no tengan condiciones, y los dos manifiestos: el de la gratis con UN permiso no sensible y `access: MYSELF` —sin usuarios dentro, el portero es el despliegue— y el de pago intacto
- `test-boneyard.js` — qué sobró de qué obra y dónde se usó. Corre el MOTOR DE STOCK DE VERDAD, sacado del archivo con `vm`, sobre la historia completa del caso de Jose: se compran 60, salen 60 a BLACK HOUSE 2, vuelven 40, y 12 de ésas se van a LAKESHORE. Comprueba el número que sale, no que el código esté escrito. Defiende las dos decisiones de diseño: que boneyard sea un ESTADO y no una categoría —como categoría, cada categoría nueva necesitaría su gemela y nada obligaría a crearla—, y que el origen viva en su propia columna y no en `PROJECT`, porque el motor hace `s.project = m.project` y una devolución dejaría el material etiquetado con la obra de la que volvió. Cubre además lo que NO debe entrar: una entrada de proveedor con origen, y una devolución vieja sin él
- `test-escanear-boton.js` — el botón «Scan label» en la fila de Entry y Exit, y las DOS maneras de estropearlo. Un botón que está a la vista todo el día tiene que poder hacer algo: sin cámara (un escritorio normal) enseñaría el producto como roto, y con rol de solo lectura sería un atajo a un formulario que esa persona no puede enviar. Las dos condiciones viven juntas en `_escPintarBoton` para que no se puedan contradecir, y la prueba vigila justo eso — que la lista de roles de `applyRoleUI` NO lo nombre, porque meterlo ahí le daría visibilidad por rol saltándose la cámara. Comprueba además que siga en la MISMA fila que Entry (el sitio es el punto entero) y que el del menú de la cuenta no se haya movido: se sumó, no se mudó
- `test-vigilante-arranque.js` — que cuando la app no arranque, algo quede vivo para contarlo. La app tenía TRES protecciones para el caso «el script no corre» y las tres vivían dentro del mismo `<script>` de veintidós mil líneas al que protegían; un bloque que no compila no ejecuta ni una línea, así que el día que no compiló se cayeron juntas y la pantalla de carga se quedó puesta diciendo «conectando» cuando quería decir «me morí antes de empezar». La comprobación que lo dice de verdad ROMPE el bloque grande a propósito y mira si sale el aviso. Vigila además que el vigilante siga en SU bloque y sin llamar a nada del otro —moverlo «para tenerlo todo junto» lo deja leyéndose igual de bien y sirviendo para nada—, que distinga «falta nuestro archivo» de «falta la librería de Google» porque las soluciones no se parecen, y que sin Google Charts la app siga pintando cifras en vez de morirse por dos gráficas
- `test-telefono.js` — las cuatro cosas que Jose encontró grabando la app en su teléfono, todas MEDIDAS en un navegador: que el nombre del material quepa en el cajón del estante (salía como "P…" en la pantalla desde la que se pulsa Exit), que la entrada al mazo sea UNA y valga abierto y cerrado, que la salida aceptada se mueva y la descartada no, que la ventana use `dvh` para que el teclado no tape el botón de guardar, y que la cabecera se encoja al bajar en el teléfono y NO en el escritorio
- `test-verdad-y-huerfanos.js` — tres cosas que daban una respuesta FALSA con cara de respuesta buena: que la app no acuse a un compañero inexistente de soltar una reserva (lo dedujo del efecto; el dato real estaba en la columna UnlockedBy sin leer), que el cartel obedezca el estado que manda el servidor en vez de adivinarlo, que buscar DIGA cuándo no miró el archivo en vez de contestar "no hay nada", y que fusionar dos ubicaciones mueva también los candados y las fotos — lo que no se ve se quedaba apuntando a un estante muerto
- `test-fotos-y-mayusculas.js` — que la foto se enderece antes de subirla (y que eso NO toque los PDFs, que pasan por la misma puerta y dejarían de ser PDFs si cruzaran un canvas), que la vista previa deje de recortar el documento por arriba, y que PO, GC, proveedor y recibido-por se guarden con una sola grafía. El giro se MIDE ejecutando `getBase64` con un JPEG construido a mano que lleva marca de orientación 6
  instead of the Apps Script editor. The feature is small; the failure modes
  are not, so both are held shut here: the key must never come back to the
  BROWSER (getAiStatus returns configured + the last four characters and
  nothing else) and must never reach a SHEET (the audit log records that a key
  was set, never the key — that tab is openable by anyone with the file).
  Also asserts the reason the save is deliberately slow: it spends one real
  call verifying the key BEFORE storing it, a rejected key is not stored, and
  a rejected REPLACEMENT leaves the working one alone. And that a missing key
  is treated as an unconfigured setting rather than a failure — NO_AI_KEY is a
  marker the browser turns into an explanation with a button, not a red
  error.
- `test-brand-corner.js` — the logo / company name / "Acopio" badge lockup,
  and the test a screenshot cannot be: it MEASURES the badge's bottom edge
  against the navy strip's bottom edge and fails on overlap, rather than on
  looking wrong to somebody. Runs three real logo shapes (wide, square, tall)
  because the bug was shape-dependent — the merged topbar takes the brand
  block out of flow so the tabs centre on the page, which is right and was
  measured, but an out-of-flow block cannot tell its container how tall it is,
  and min-height:74px held only while the logo was a fixed 26px. Also asserts
  no shape collapses under 18px in either axis (a tall logo at a fixed height
  is an unreadable sliver), that --brand-h is measured rather than hardcoded,
  and that the company name uses a different face from the rest of the app
  without waiting on a font server to render.
- `test-terms-checkbox.js` — the consent checkbox on the "👉 START HERE"
  sheet, run in a Node vm against a fake sheet that remembers what was
  CLEARED rather than merely overwritten. It exists because Jose found the one
  surface whose only job is recording agreement recording the opposite:
  un-ticking the box left "Accepted 8/24/2026, 2:30:03 PM" and the next-step
  line sitting there, a page claiming a consent that had just been visibly
  withdrawn. onEdit returned early on anything that was not TRUE, so the
  un-tick was never handled — easy to write and easy to miss, because the
  happy path looks perfect. Also covers what a SIMPLE trigger must never do:
  react to another cell, react to B14 on a different tab (B14 exists on every
  sheet), or throw on a malformed event and put a red error marker on the
  customer's file.
- `test-entry-autofill.js` — picking a material that already exists out of
  "📦 Already In Stock" on the ENTRY form. Two halves of one bug, both of
  which looked like nothing happening rather than like an error: the pick
  filled only the NAME, and everything that did autofill wrote into the SHARED
  fields at the bottom of the form — which only exist while "All materials
  share the same Supplier / GC / Project / PM…" is ticked. Untick it and each
  line grows its own set with different ids, so the autofill was writing into
  five boxes that were hidden at the time. The happy path worked perfectly,
  which is why it survived. Covers both checkbox states, that it fills the
  RIGHT line out of several, that anything already typed is never overwritten,
  that a material with no history fills nothing rather than guessing, that the
  GENERIC placeholder project is not offered as though it were real, and that
  the most recent movement wins.
- `test-packs.js` — the packs data layer (MATERIAL_PACKS), the half of the
  units feature that ships before any of it is visible. Runs `packMath_`,
  `packKey_`, `roundQty_`, `readPacks_`, `saveMaterialPack` and
  `deleteMaterialPack` in a Node vm against a fake spreadsheet. The arithmetic
  cases are worked out BY HAND, not copied from the output — a test that
  asserts whatever the code happens to print is not a test, and this one
  caught my own error first (I had written 0.4083 for 45/110.23, which is
  0.4082). Covers the floating-point trap that makes inventory drift
  (0.1 + 0.2 stored as 0.30000000000000004 and never reconciling), a factor or
  price of zero or a negative returning null instead of an Infinity that would
  reach a sheet, and a material carrying several packs at once (a pallet of
  360 tubes AND a box of 12). It also pins the refusals, which are the rows
  that would look like they changed something while changing nothing: a pack
  of exactly 1, a pack size that is not a number, a hand-edited sheet row with
  a blank size — skipped rather than defaulted to 1, because a silent 1 makes
  "12 boxes" quietly mean 12 units. Just as hard, it asserts what the
  packs layer must NOT touch: `calculateStock`, `refreshDerivedSheets_` and
  `addMovementsBatch_` still contain no reference to packs, so stock is still
  replayed exactly as before and this release cannot move a number.
- `test-start-here.js` — the very first screen a customer ever sees, actually
  RUN. `createStartHereSheet_` draws the welcome panel, the consent checkbox
  and (v11.12) the two tabs holding the Terms and the Privacy Policy plus the
  links into them; it executes once, on first open, before anything else in
  the product exists. That makes it the worst possible place for an untested
  throw — a half-drawn sheet, no app, no wizard, and nothing saying why. It
  was also the least-covered code in the file: `test-terms-checkbox.js` covers
  what happens when the box is TICKED, and nothing covered the drawing, so
  `node --check` was the only thing that had ever looked at it. Runs the real
  functions in a Node vm against a fake spreadsheet: both documents get a tab
  with their text and their "last updated" date, running twice replaces the
  tab instead of stacking a second one, and the consent sentence stays one
  sentence with exactly two links — each pointing at the gid of the right tab,
  which is the silent failure here, because a link to the wrong tab still
  looks like a working link.
- `sync-legal.js` — not a test, a generator, but `--check` runs with the
  suite. There are now THREE copies of the legal text: `legal/*.md` (source of
  truth), `LEGAL_DOCS` in the app, and the two spreadsheet tabs the customer
  reads before ticking the consent box. The third is generated rather than
  hand-maintained, because the drift this guards against has already happened
  once (see `test-legal-sync.js`) and a third hand-kept copy would have made
  it likelier, not less.
- `test-form-symmetry.js` — a browser test for the rule that a checkbox may
  MOVE fields but must not rewrite the form around them. ENTRY's "All
  materials share the same…" and EXIT's "All materials go to the same
  destination" each swap a shared block for a per-material one, and both had
  drifted: ENTRY's per-material block asked "PM" where the shared block asks
  "PM (Project Manager)" and put it before Received By instead of after;
  EXIT's per-material Destination sat ABOVE the rack list, so ticking the box
  shoved every rack row up or down. Neither is an error — each screen looks
  fine alone, and only somebody toggling the checkbox and watching the form
  rearrange itself would ever see it, which is why both survived. The EXIT
  half is measured, not read: it snapshots positions relative to the top of
  the material box (so scrolling between snapshots cannot fake a result) and
  asserts the rack list starts at the same offset either way. Also guards the
  "×" rule — the delete button is hidden on the last material and the last
  location, because all four remove functions refuse to delete it and it was
  a red button that did nothing when pressed. It asserts the column widths
  are unchanged when that button hides, which is the reason the location
  buttons use `visibility` and the material ones use `display`. Writing it
  caught a third bug nobody had reported: `.btn-remove-loc` carries
  `transition:.15s` with no property named — meaning `all`, visibility
  included — so adding a second rack row left the first row's × invisible for
  ~150ms at exactly the moment you look to see whether anything happened.
- `test-config-snapshot.js` — the configuration snapshot written into every
  backup copy (`writeConfigSnapshot_`), lifted verbatim into a Node vm with
  SpreadsheetApp and PropertiesService stubbed. A backup copies the
  SPREADSHEET, but Script Properties belong to the Apps Script project, so a
  restored copy used to come back with every movement and no configuration —
  worst of all FOLDER_PREFIX, without which every attachment silently stops
  opening. Checks the properties that must be carried AND, just as hard, the
  four that must never be: OAUTH_CLIENT_SECRET above all, since it is ours
  rather than the customer's and identical across every installation. Also
  that all four are still NAMED so whoever restores knows what is missing,
  that a fresh install says so instead of writing an empty grid, and that the
  snapshot opens the copy by id and never touches the live spreadsheet.
- `test-legal-sync.js` — keeps `legal/*.md` and the copies embedded in the app
  (LEGAL_DOCS) from drifting apart. The drift already happened once and it
  mattered: v9.77 shipped the setup check-in, which emails us the company
  name and the admin's address, while both copies of the privacy policy still
  said we receive nothing at all. Nothing in the toolchain could see it — a
  stale sentence is valid HTML and valid Markdown. Checks matching
  "last updated" dates and numbered section headings in both, that specific
  disclosures a customer relies on appear in BOTH copies, and that the one
  claim that was actually false ("a subpoena produces nothing, because we
  hold nothing") cannot come back.
- `test-morning-arrived.js` — the "Mark arrived →" shortcut on the morning
  popup's cards (v9.94), showMorningPopup lifted verbatim into a Node vm and
  its markup read back. Checks the RULES rather than the styling: an ADMIN
  gets it, WAREHOUSE and VIEWER never do (same gate as the Incoming table's
  own edit pencil), it is not offered on a delivery already marked Arrived,
  it IS offered on later-this-week rows since deliveries turn up early, and
  an item id containing a quote cannot break out of the attribute. Also
  asserts what the handler must NOT do: it re-checks the role instead of
  trusting that the button was hidden, and it never calls the server — it
  opens the item's own edit window with Arrived pre-selected and the person
  still presses Save, because a delivery marked received by one stray tap is
  worse than one extra click.
- `test-morning-arrivals.js` — that the morning popup stops saying "Nothing
  arriving today" on a morning when three deliveries already arrived (v11.71),
  the real `_todayArrivals`, `_incEntryWhere`, `_incItemHtml`,
  `showMorningPopup`, `openWeekSchedule` and `_refreshMorningPopup` lifted into
  a Node vm with only the DOM faked. The cause was one line:
  `_thisWeeksDeliveries` filters on `_incStillPending`, so a delivery marked
  Arrived does not sort lower — it vanishes, and the sentence was computed over
  a list the three arrivals had already been removed from. Half the assertions
  here are not about finding the entry but about **staying quiet when it cannot
  be sure**: nothing links a delivery to a movement, so the rack is found by
  matching, and matching is guessing. Showing the wrong rack silences the alarm
  that material arrived unregistered; showing none when it was registered only
  nags. So it checks that an entry from another day with no PO does not count,
  that a matching PO does count across days but never before the delivery's own
  date, that a different category disqualifies while a missing one does not,
  that an EXIT is never mistaken for an ENTRY, and that a split entry names
  every rack. Then Jose narrowed the rule — "when I said nothing shows, I meant
  the LOCATION; every material this week expects or receives has to be visible
  in the window" — which exposed two more holes with one cause: both lists only
  looked forward from today, so a delivery that arrived Monday and still had no
  entry was gone by Tuesday, and so was one that was due Monday and nobody
  marked. Now `_weekArrivals` and `_overdueThisWeek` cover the whole week, and
  this checks that they show up, that today sorts first, that the late block
  sits at the top, that a delivery's rack is matched against **its own day**
  rather than today (or everything before today would print blank), that last
  week's arrivals stay out, and — the part that matters — that neither list
  counts toward closing the window, since one stale Pending row nobody cleans
  would otherwise hold it open forever. Plus the button opening on arrivals or
  late rows alone, and the bigger Arrived badge hung off `#morningPopupBody` so
  it cannot reach the Incoming tab, which Jose said explicitly is fine as it is.
- `test-user-column.js` — that the Movements "User" column shows a person and
  not an address (v11.73), `userDirectory_` lifted out of `Code_v3_fixed.gs`
  into a Node vm against a fake sheet, the cell builders out of the HTML, and
  the hover card measured in a real browser. The missing piece was on the
  server: the name lives in USERS_V3 and does not travel with movements, and
  `getUsers()` is ADMIN-only, so for a warehouse user the column would have
  stayed an address no matter what shape it was given. Two decisions are what
  this file actually protects. **The name is not written into the movement** —
  it is resolved when the row is drawn, so fixing a spelling in Manage Users
  corrects every row that person ever saved instead of leaving the old name
  frozen in thousands of them. And **no name is ever guessed from an address**:
  splitting on the dot would turn `info@` and `jc@` into people who do not
  exist, and an invented name on the record of who moved stock is worse than an
  address. It also pins what leaves the sheet — the fake sheet records the range
  it was asked for, so a future "just send the whole row and let the browser
  filter" would fail here rather than quietly shipping everyone's role to
  everyone — and that `userNames` sits OUTSIDE the `if (auth.role === 'ADMIN')`
  block, a mistake only Jose would never see, because Jose is an admin. The
  browser half measures the one thing reading the file cannot: that the card
  stays open while the mouse crosses the gap from the name to its buttons, which
  is the whole reason it is not a tooltip.
- `test-derived-refresh.js` — `refreshDerivedSheets_` executed for real against
  fake sheets that RECORD what was asked of them (v11.74). Nine files in this
  directory name that function; none of them ran it — most read it as text and
  pattern-match inside, and `test-text-stays-text.js` replaces it with an empty
  stub. So until this file existed, the arithmetic that produces every stock
  total in the app could be changed and the suite stayed green. It got found
  while measuring why the app pauses before each toast. The change it guards is
  small — don't read ARCHIVE_HISTORY when it is empty — but the bug it could
  introduce is silent and expensive: skip it when it has rows and those
  movements stop counting, so the warehouse reports less material than it holds
  and nothing warns. Both halves are checked, and the recording is the point:
  asserting "the total came out right" would pass on a version that reads the
  empty sheet anyway and throws the answer away. It also covers the arithmetic
  nobody was executing — ENTRY/EXIT/TRANSFER/RETURN/WASTE netting in one rack,
  ADJUST moving stock in both directions without inventing waste or site stock,
  a zero rack not taking up a row — and the line the source itself marks
  CRITICAL: `"B1A"` and `" b1a "` are one rack, or a +21 parks under one key
  while its −21 lands under another and the material never leaves the warehouse.
  **The measurement that started it, from Jose's file:** reading ARCHIVE_HISTORY
  with ZERO rows cost 1043/426/422 ms; reading MASTER_ARCHIVE_V3 with 1061 rows
  × 23 columns cost 964/983/643 ms. What Sheets charges for is the round trip,
  not the data — so any optimization that starts with "read fewer cells" is
  looking at the wrong number.
- `test-row-leave.js` — the one way a row leaves, and the row leaving on the
  CLICK rather than on the server's answer (v11.75), measured in a real browser.
  Jose asked for the motion everywhere something disappears — "debe ser estándar
  en la app" — so this is not "animate deleting movements", it is `_rowLeave`,
  one function whose `done` callback is what lets eight different places share
  one shape instead of eight similar ones. The assertion that matters measures
  the row's real HEIGHT mid-animation, not the presence of a class: **the trap
  this file exists to catch is the v11.66 lesson** — a caller that redraws its
  whole list wipes out the element being animated in the same frame, the row
  never shrinks, the list just flickers, and a class-based check would pass
  anyway. It also pins that a table row shrinks the TABLE with it (so the rows
  below genuinely rise), that a card both shrinks and slides (a `<td>` cannot
  take a transform, which is why there are two classes), that `done` always
  fires exactly once — no element, detached element, reduced motion — and that
  `prefers-reduced-motion` gets the callback immediately instead of 240 ms
  later. The source half checks ORDER, not mentions: `_rowLeave` before
  `_delEnqueue`, the redraw INSIDE the callback, and the rollback putting a
  refused row back at its own index rather than at the end — the end would tell
  someone their movement is the newest when it is a month old.
- `test-bell-count.js` — that the bell's number and the bell's list are the same
  thing (v11.77), the real `_syncCfgBell` run against a fake DOM that remembers
  what was put into it. Jose photographed a bell reading 3 that opened onto 2:
  the count summed all three kinds of card, the panel was built from two of
  them, and the comment directly above the line promised "The panel lists ALL
  of them" — the third comment in two days claiming what its code does not do.
  The assertion is the INVARIANT, not that one fix: badge number equals row
  count. A counter that disagrees with its own list teaches people not to trust
  the bell, which the counter's own comment already said the last time this
  happened with a different card kind. The fake `querySelectorAll` really
  searches the HTML it was handed rather than returning an empty list — without
  that, the second bug here would have shipped: the deck's button handlers are
  bound with `deck.querySelectorAll(...)`, so putting the same attribute in the
  panel and assuming the behaviour comes with it leaves two buttons that do
  nothing. Also pins that the panel lists ALL of them while the pile rations to
  five, and that the orange ones sort first.
- `test-also-arrived.js` — the offer to mark the OTHER expected deliveries that
  a multi-material entry just covered (v11.78), the real matcher and dialog
  logic lifted into a Node vm with a DOM that remembers what it was given. Jose
  received a truckload, entered all four materials at once because he had the
  paperwork in hand, and only the delivery he came in through stopped being
  "expected" — his screenshot has `ENTRY · IGU-KUNA-JA · +1` in the table behind
  a popup still calling `IGU-KUNA-JA` Pending. **What this file protects is not
  that it finds things, it is that it does not invent them.** Nothing links a
  delivery to a movement, so the match is a guess, and the two possible errors
  cost very different amounts: missing one means marking it by hand as before,
  while marking one that is still on the road means you stop waiting for
  material that never came and nobody notices until it is missing. So half the
  assertions require that NOTHING appears — a delivery from another day, one
  already arrived or cancelled, one whose category disagrees, a PO match dated
  in the future, and the delivery the form itself came from (already saved as
  Arrived, though the browser's copy has not caught up yet). It also pins that
  the offer writes nothing, that only ticked boxes are saved, that the whole
  17-column row goes back rather than the status alone, and that the matching
  rule exists exactly ONCE — `_incEntryWhere` and this share
  `_incMatchesMove`, because two similar copies means the day one is tuned the
  app says "it is in A-3" about a delivery it is simultaneously offering to
  mark as arrived.
- `andamio.js` — NOT a test: the shared scaffolding the vm-based tests are
  built on. It exists because the suite went red six times in one week for the
  same reason: a test lifts function X out of the source, somebody adds a call
  to Y inside X, the sandbox has no Y, and the test dies on "Y is not defined" —
  measuring the scaffolding instead of the product. Each time the fix was to add
  the missing name BY HAND to that one sandbox, i.e. to maintain by hand a
  dependency list the source already knows. `levantar()` resolves them
  transitively instead. Two things it got wrong first, both kept in the comments
  because they are the interesting part: it matched `name(` and so missed
  `textCell_`, which `textSafeRow_` passes to map as a bare REFERENCE (the same
  shape that slipped past me twice hunting the double-quote), and without stubs
  it drags 147 KB of the 553 KB file because `getUserRole` pulls a quarter of it
  — so `dobles` is not only where you fake things, it is where the search stops.
  `montar()` is the recommended entry point: a `function X(){}` declared inside
  the box SHADOWS the X a test put in the context, so a test could believe it
  was measuring its own double while actually running the product. It refuses
  loudly instead of letting that pass. Also ships the Sheets-parsing fake sheet
  (it parses dates, eats the leading apostrophe, and its deleteRow really
  shifts) and the scorekeeper.
- `test-refresco-tanda.js` — ten deletes in a row cost TWO rebuilds of the
  derived sheets, not ten (v11.89). Jose after testing two accounts: "everything
  updates, NOT at the speed I would like" — and there was a number behind it.
  `refreshDerivedSheets_` rebuilds LIVE_STOCK/SITE_STOCK/WASTED_STOCK, about
  nine round trips to Google, measured on HIS sheet at 3.7 s. Every operation
  paid it alone, so deleting ten rows cost ~40 s of work that needed one. The
  browser already batched its own reload; the SERVER's work was not batched.
  The question that had to be answered before writing any of it — can this be
  deferred without letting somebody take out material that is no longer there? —
  is answered in the code: the derived sheets are for DISPLAY, while validating
  a movement reads the ARCHIVE through `buildStockSnapshot_`. Deferring can make
  numbers lag; it cannot pass an impossible exit. TWO and not one, stated that
  way on purpose: the FIRST cannot defer because nothing is behind it yet (the
  other nine queue up while it travels) and the LAST refreshes itself because
  nothing follows — rounding that to "one" would be rounding in my favour. Both
  halves are pinned: that the batching happens, and that the refresh ACTUALLY
  OCCURS, including the safety net where a burst cut short leaves a mark that
  the next `getInitialData` clears BEFORE reading the derived sheets. Two test
  mistakes are kept in the comments because they are the interesting part: a
  synchronous fake server made all ten look un-deferred (with an instant reply
  each job finishes before the next is queued, so the queue never has depth),
  and `_refrescoAplazado` is a VARIABLE, not a function, so the harness does not
  lift it — module state is asked for by name.
- `test-tanda-borrado.js` — deleting several movements at once, and the two
  things Jose filmed on 2026-09-15 (v11.90). The rows left the screen on click,
  as they should, and then CAME BACK a few seconds later to leave one by one —
  some of them not even greyed out, selectable, and failing with `GONE|` on the
  second try. His own error log closed it: deleted at 3:08 PM, refused at
  3:09:50 PM, SAME ACCOUNT, same movement. That is not two people colliding,
  it is one screen showing the same row twice. Cause, one for both symptoms:
  every delete moves the data stamp, this window's own heartbeat sees it
  changed and asks for a silent reload, and that reload carries a picture taken
  before the run finished. The v11.53 sequence guard does not cover it and that
  is worth stating, because it looks like it should: that rule drops responses
  that arrive OUT OF ORDER, and this one arrives in turn — it is the newest
  there is. What is stale is not the response, it is the moment the picture was
  taken. So the rule added is not about order, it is about timing: while a
  delete is in the air, no reload paints. The test does not read the file for
  phrases — it EXTRACTS the real guard out of `loadDataFromGoogle` and executes
  it, and runs the real delete queue against a fake server that answers on
  demand, which is the only way the queue ever has depth (the same mistake
  `test-refresco-tanda` made first). It also pins the old rule alone letting the
  mid-run picture through, so the bug is demonstrated and not just asserted.
  Second half: thirteen deletes used to raise thirteen toasts stacked over the
  table; now one line counts them off and ends in a green check, and a FAILED
  delete still gets its own toast because that one has to be read. The counter
  counts what was actually QUEUED, not what was selected — a row already being
  deleted does not queue a second time, and counting it would leave the line
  stuck at "12 of 13" waiting for an answer that never comes. Writing the test
  is what caught `_doDeleteMovementRow` returning nothing at all on the happy
  path, so every caller read it as "did not queue".
- `test-usuarios-barra.js` — Manage Users, the orange wall and the drawer title
  (v11.98). Jose asked for the movements-table pattern in Manage Users: name
  over email, role over date, the Add User form behind a button, and Edit /
  Deactivate switching on only when somebody is ticked. Three decisions on top
  of that are mine and each is pinned by execution, because none is visible by
  looking: your own row cannot be ticked (the server already refuses
  self-removal — the disabled checkbox is that rule said before you press);
  Edit needs exactly one while deactivating takes several; and the button reads
  Deactivate or Reactivate depending on what is ticked, switching OFF on a mixed
  selection rather than picking a half for you. Reactivating is new to the app —
  `updateUser` has always accepted `active`, nobody was asking it, and the
  window's footer sent people to edit the spreadsheet by hand. The bar is what
  runs here: it holds the decision about what may be done to a selection, and it
  is what breaks silently. Writing it caught two mistakes of mine worth keeping:
  the harness never called `_updateUsrActionBar()` on construction, so the
  "nothing ticked" state it measured was really "nobody has painted anything",
  which is not a state the product has; and counting `<th` matched `<thead` too,
  reporting six columns where there are five — a check that counts tags has to
  count tags, not prefixes.
- `test-sello-antes.js` — the stamp is read BEFORE the data, never after
  (v11.97). Jose, after deleting thirteen movements with two accounts open: "the
  last one never updates in the other account, NEVER" — confirmed over eight
  minutes of recording plus the time to compress it, download it and write the
  message. Not slow: permanent, and the cause was the order of two reads.
  `getInitialData` read the whole archive and then, in the returned object,
  read the data stamp. A delete committing between those two reads left the
  browser holding the movement list from BEFORE together with the stamp from
  AFTER — and the heartbeat compares stamps, so from then on its own and the
  server's matched, it concluded nothing had changed, and it never asked again.
  The row stayed on screen forever. It hit the LAST of a batch specifically
  because the first twelve are corrected by the reload that the next delete's
  bump triggers, and the thirteenth has nothing behind it; since v11.96 it is
  also the slowest, being the only one that rebuilds, so its window is the
  widest. v11.96 did not create this — it removed the noise that was hiding it.
  The order is not symmetric, which is the whole point: stamp-after-data gives a
  new stamp with old data, a lie that never corrects itself; stamp-before-data
  gives an old stamp with new data, which costs one wasted fetch. The test runs
  the race in both orders against the real `_pulseOk`, proves fifty heartbeats
  never recover from the old order, and pins that the product uses the new one —
  including that `dataStamp_()` is called exactly ONCE inside `getInitialData`,
  because a second call would reintroduce the bug without touching the fixed
  line. Writing it caught my own wrong expectation: with the stamp read first
  the data can come back already fresh, so the guarantee is not "the screen is
  stale" but "the stored stamp is never newer than the stored data", and both
  interleavings are tested.
- `test-seleccion-viva.js` — what is ticked is what is on screen (v11.95). Jose:
  "while ticking more movements, all the ticks cleared, that is strange". Not
  strange — reproducible, and it had two halves. `_TAB_RENDERS.movements` did
  `_movPage = 1` before painting, and that map is called by `renderAll`, which
  runs on EVERY silent reload — with two accounts working, every twenty seconds.
  The table folded back to page one and anything ticked beyond it stopped being
  drawn. The half that did not show is the one that mattered: the selection
  survived, because `_selectedMovements` walks the whole list rather than what is
  painted, so Delete stayed armed on rows nobody could see. Ticking eight, seeing
  none, and having Delete take eight is worse than losing the selection, because
  losing it is at least visible. Two rules now, tested separately: fresh data
  does not change your page (that belongs to switching screens and changing
  filters, which already do it), and a row that is not painted is not selected —
  which also covers the other account deleting a row you had ticked. The test
  EXECUTES the real pagination block, lifted out of `renderMovements` by markers
  rather than regex, against a fake table; asserting the `_movPage = 1` line is
  gone would test the fix instead of the bug. Also pins the hover card: it was
  `width:max-content`, so it measured whatever the email measured, and a wider
  card shifts further to stay inside the window — one cause for both of Jose's
  complaints, the size and the moving. Writing that check taught its own lesson:
  the first version searched the whole CSS block for `width:max-content` and
  failed, because the comment explaining the fix NAMES what was removed. A test
  that reads prose measures prose; it strips comments first now.
- `test-salidas-animadas.js` — every place a row disappears, it is seen to
  disappear (v11.94). The animation existed since v11.66 for deleting a movement
  and putting one back, and the CSS above it said, word for word, "the eight
  places where something disappears use it through _rowLeave". There were TWO.
  That comment was written with the intention and never revisited — which is
  exactly what a comment cannot hold, because it does not fall over when it
  stops being true. A counted number does, and that is what this file is.
  It pins the ORDER at each of the ten sites by running it, not by finding the
  call: repaint-then-animate shows nothing, because the repaint takes away the
  element being animated (the v11.66 trap, which has now cost two versions), so
  the repaint has to live inside the callback. Also pinned: several rows animate
  together and the repaint waits for the LAST one; nothing painted still does
  the work, immediately; reduced-motion gets no animation and no delay; a row
  already detached does not block the delete; and the callback cannot fire
  twice. The lookup is a separate guard with its own reason — values are typed
  by a person into a spreadsheet, and "JOSE'S HOUSE" inside a querySelector does
  not return null, it THROWS, which would take the whole delete down for the
  sake of animating it. So the helper compares attributes in JavaScript instead
  of building a selector, and the test carries an apostrophe and a double quote.
  Merging materials looks at name AND category, because the MatID is made of
  both and animating by name alone would show the wrong one leaving.
- `test-andamio.js` — the only test whose subject is the scaffolding. It pins
  ALL SIX of the real breakages by name, checking the dependency that was
  missing each time is now resolved on its own, plus that the resolver knows how
  to fail: a renamed function must blow up rather than return nothing, a shadowed
  double must be refused, and what comes out must actually compile.
- `test-carrera-incoming.js` — two people at once cannot make one person's edit
  land on somebody else's delivery (v11.85). `deleteIncoming` removed the row by
  NUMBER — `deleteRow(i + 1)`, and everything below shifts up — while
  `updateIncoming` wrote by its own, and neither took the lock: A opens delivery
  #5 (found at row 6), B deletes #2, A saves into row 6, which is now a
  different delivery. Both actions are ADMIN and Jose works with two accounts
  open. It is the same lesson he confirmed live on 2026-09-07 about movements —
  "a row number is what made this dangerous" — applied there and never wired in
  here. The test runs the REAL functions against a fake sheet whose `deleteRow`
  actually shifts, and INTERLEAVES the delete at the exact moment the edit has
  read and not yet written. The first version of this test was wrong and the
  mistake is worth keeping: it called `deleteRow` straight on the sheet from
  inside the write, which bypasses the lock entirely — forcing a failure
  underneath the fix proves the test is broken, not that the fix is missing. It
  now models what really happens, two separate Apps Script executions, by having
  the fake lock refuse re-entry the way `tryLock` does. It also guards the other
  half: the script lock is ONE for the whole script, so an incoming edit can now
  wait behind a movement save, and without the browser retry this would have
  traded a silent race for a visible error — which is not a fix. Including the
  trap that nearly shipped: the delete's retry must re-SEND, not re-enter
  `_doDeleteIncomingItem`, because `_busyRetry` deliberately leaves the button
  busy and the re-entry would have turned around at `if (btn && btn.disabled)
  return` and lost the delete in silence. Verified by removing the lock and
  watching four assertions go red.
- `test-entry-todo-corre.js` — the orange "it arrived, its entry is missing"
  card is cleared because we WATCHED IT HAPPEN, not because the call appears in
  the source. Until v11.70 saving an ENTRY never cleared it, so the card kept
  its "Make the entry" button, which reopened the form pre-filled with the same
  thing: saving again created the same movement again, without limit — Jose
  caught a duplicated M-KUNA D-JA +44 PO 2444540. What makes this worth its own
  file is not the bug but that A GREEN TEST SAT ON TOP OF IT: it checked that
  `_entryTodoResolve` APPEARED inside `submitMovement`, and it did — in code no
  ENTRY ever walks, because `submitMovement` leaves for `submitMultiEntry` on
  its third line. Trying to catch that with a detector does not work: scanning
  for "code after an unconditional return" as text raises 66 warnings on this
  healthy file, nearly all false (a multi-line return throws off the brace
  count), and doing it properly needs a real JavaScript parser, which this repo
  has no dependency for. Executing is simpler and needs no detector — a call in
  dead code does not happen. So the REAL `submitMultiEntry` runs against
  fourteen fake form boxes and a `google.script.run` that answers the way Apps
  Script does, and the assertions are about what occurred: the card is settled,
  it is settled AFTER the server accepted the movement (settling it for a save
  that could still fail would clear it on a lie), the failure path settles
  nothing, and the labels come before "did these arrive too?" rather than both
  at once. Verified by breaking the app on purpose in both directions: delete
  the line and both tests go red; leave the line written but put a `return`
  in front of it and the text test stays GREEN while this one fails.
- `test-no-caduca.js` — the only test in the repo whose subject is the other
  tests. On Monday 2026-09-14 the suite went red with nothing changed:
  `test-morning-arrivals` pinned its deliveries to Thursday the 10th and ran
  `openWeekSchedule()`, which does not RECEIVE the date — it reads `new Date()`.
  It passed while the real day fell in the same Sunday-to-Saturday week and went
  permanently red once it did not. A test that turns red on its own is worse
  than no test: it teaches people to glance at the suite and think "that one
  again", and the day a real red arrives it gets the same glance. So the rule is
  enforced rather than remembered: a test that hardcodes a date AND executes
  product code that reads the clock must neutralise the clock (three ways are
  accepted, all three already in use). Counting it by hand is what does not
  work — looking for it manually, three more files seemed to share the shape and
  all three were already fine. It carries a reviewed-and-cleared list with a
  written reason per entry, and that list fails if an entry stops being flagged,
  the same treatment `test-cost-privacy` gives its INTERNAL list: an exception
  nobody revisits stops being an exception and becomes a hole.
- `test-inc-supplier.js` — the delivery card reads *material - supplier* on ONE
  line (v11.82), measured in a real browser with the whole stylesheet rather
  than read off the CSS. What decides "did it drop to a second line?" is the
  height the browser gives the row, not the word `nowrap` appearing somewhere.
  It measures all four combinations, and the measurement is what caught the
  first design being wrong: with `flex-shrink` on both halves, flex divides the
  shrinking in PROPORTION to size, so a very long material name next to "AMSCO"
  clipped AMSCO too — "AMSC…" with room to spare. The rule that does what was
  asked is that the supplier does not shrink and is capped at 55% of the line,
  so whichever half is genuinely too long is the one that gives way. Both halves
  carry a `title`: shortening on screen must never mean losing what the person
  typed.
- `test-lock-visible.js` — a locked material has to say so on the screen the
  person is actually looking at, and it has to say so to EVERYONE (v11.80).
  Jose locked MH 145 at B2A from one account and the other account showed
  nothing, before or after a reload. Two separate holes, in two files, and this
  file guards both together on purpose: `lockMaterial`/`unlockMaterial` were
  outside `DATA_STAMP_ACTIONS` (so no other session ever heard), AND
  `renderStock` did not mention locks on any line (so there was nowhere to
  hear it). Fixing either one alone leaves the report exactly as invisible as
  it was. The screen half is not checked by grepping for the word "lock" —
  that trap already shipped two green bugs this week — it lifts the real
  `_stockLocks` / `_lockLines` and the Location cell EXTRACTED from
  `renderStock`, and reads the string that comes out. So it pins that the
  padlock goes BEFORE the text (the cell is `text-overflow:ellipsis`, and
  anything at the end vanishes first on exactly the rows with most racks),
  that a lock on a rack the material has since left is NOT marked (marking
  locks that no longer stop anything teaches people to distrust the padlock —
  the same damage as the bell that said 3), that the hover still carries the
  rack summary it always carried, and that a reason typed with a quote in it
  does not blow the attribute open. Plus the wording matches what the backend
  really enforces: EXIT and WASTE always blocked, an empty destination list
  meaning "move it anywhere in the warehouse, just don't take it out" rather
  than "nowhere".
- `test-labels.js` — the 4"×6" labels printed as an entry is saved (v11.79),
  measured in a real browser against the real `_labelHtml` in the real print
  sheet. A label is not a screen: the paper is the size it is, so checking that
  the CSS "says 101.6mm" proves nothing — what matters is the rectangle the
  browser draws and whether the content fits INSIDE it. The case that breaks
  this if it breaks is a very long material name: push the quantity off the
  paper and the printer produces a label with no count on it, stuck to a bundle,
  and nobody finds out until there are fifty of them. So it prints a name long
  enough to overflow and asserts the label does not grow, the content still
  fits, and the quantity block is still on the paper. Half the file measures the
  PRINT rule, which has no second chance: with `page.emulateMedia('print')` it
  checks that NO sibling of `<body>` is still visible — otherwise six pages of
  dashboard come out ahead of the first label, on stock that is bought in rolls
  — that each label breaks to its own page while the LAST one does not (or every
  batch ends by spitting a blank page), and that the reserved code area prints
  with no border and no text, because a printed empty box reads as a half-made
  label. Plus one label per RACK rather than per material — "44 · C2A, B4A"
  would be lying in both places at once — copies defaulting to 1, and the
  chaining that makes the "did these arrive too?" question fire exactly once
  after the label dialog closes, including when there was nothing to label at
  all and no dialog appeared.
- `test-sysactivity-dismiss.js` — that dismissing a system notice does NOT
  erase it from the maintenance record (`getSystemActivity` + both its
  consumers), backend lifted verbatim into a Node vm with the Sheets API
  stubbed. Settings → System said "Nothing automatic has run yet" directly
  above a "Last backup: today at 2:13 AM" line that was perfectly true —
  both read one list, but the corner deck is a NOTICE you press ✕ on and
  Settings → System is a RECORD that has to keep saying the backup ran, and
  dismissed rows were being dropped at the source. Checks that all six
  nightly backups come back with four of them dismissed, that they are
  flagged rather than missing, that each keeps its Drive link either way,
  that the deck's limit is still spent on live cards instead of being
  starved by old dismissals, and that the two consumers genuinely disagree
  — deck filters on `dismissed`, Settings does not.
- `test-cache-arranque.js` — **la caché de datos sobrevive al cierre, y no se la queda otro.** Jose, 02/01: *"al abrir la app cada vez, en especial la app instalada como ingreso directo en el teléfono, se actualiza o se hace refresh, siempre, no hay una sola vez que no lo haga"*. No era un refresco —no hay un solo `location.reload` automático en la app—: la caché vivía en `sessionStorage`, que muere con la pestaña, y un acceso directo abre una sesión nueva cada vez, así que estaba siempre vacía y la app hacía la carga fría entera. En una computadora con la pestaña abierta funcionaba, que es por qué ahí no se notaba. Mudarla a `localStorage` arregla eso y abre un agujero que `sessionStorage` tapaba gratis: **lo que sobrevive al cierre sobrevive también al cambio de cuenta**, y en un teléfono compartido el siguiente en entrar vería un instante el inventario del anterior. Por eso la mitad de la prueba no es «la caché funciona» sino «la caché NO se usa cuando no es tuya»: se escribe una caché, se cambia el dueño y se vuelve a leer. Comprueba además que una caché sin dueño —las que escribió la versión anterior— tampoco se usa, que cerrar sesión la borra de los dos sitios, y que sigue caducando a los 45 minutos. Se mide el comportamiento, no si el código llama a `removeItem` en algún sitio: acordarse de borrar es justo lo que falla, y lo que protege es la comprobación al LEER. Carga el archivo con `goto` y no con `setContent`, porque una página sin origen no tiene `localStorage`. Verificada al revés: sin la comprobación de dueño da 3 rojas
- `test-telefono-home.js` — **la pantalla Home del teléfono y la barra de abajo, medidas en un navegador del tamaño de un teléfono.** Jose, 31/12: *"quiero que la app se vea así en el teléfono… arriba el nombre del usuario, avatar y rol, al otro lado la campana, una sola tarjeta que diga qué llega hoy y que se puede hacer scroll, una barra de búsqueda grande, luego los materiales con la cantidad y locación a la vista, luego los movimientos, luego el mapa. Y abajo la barra del menú"*; y el 02/01, eligiendo entre los cinco mockups, **B1** con el (+) en el centro de la barra. El orden que pidió es una lista de posiciones, así que se comprueba comparando posiciones reales entre sí y no leyendo el HTML: el orden del HTML y el orden en pantalla dejan de ser lo mismo en cuanto alguien toca un `order` o un `flex-direction`. Comprueba además que cada bloque adelanta sólo lo suyo —lo que llega HOY y no otros días, tres materiales y ninguno a cero, el estante que MÁS tiene y no uno cualquiera, tres movimientos y no el cuarto—, que la tarjeta de hoy se desliza de verdad (se mide que no cabe, no que tenga un `overflow-x`), y que la barra de abajo se enciende sola al llegar por otro camino. **La otra mitad de la prueba es lo que NO debe pasar**: por encima de 768 px no se ve ni Home ni la barra ni el hueco que la barra reserva, pedir Home lleva a Stock en vez de a una pantalla en blanco (la pestaña activa sobrevive en `sessionStorage`, así que dejar la app en Home en el teléfono y abrirla en la computadora la pedía de verdad), y ensanchar la ventana estando en Home sale de Home sola, que es lo que pasa al girar una tablet y no lo ve el cortafuegos de `showTab`. También ata los tres sitios donde está escrito el corte de 768 px. Verificada al revés: sin el cortafuegos da 3 rojas, y con la barra de arriba puesta en Home da 1
- `test-menu-lateral.js` — **mide píxeles en un navegador a cinco anchos, y no lee el CSS.** Jose, 31/12: *"menú lateral izquierdo con el nombre de la bodega arriba y al final el nombre del usuario, exactamente así, que se pueda desplegar y volver a guardar"*. Existe porque los tres fallos que tuve escribiéndolo no estaban en ninguna línea que se pudiera leer: el `display:none` de las piezas nuevas puesto DETRÁS del bloque `@media` (una `@media` no suma especificidad, así que ganaba la de detrás y el menú salía sin botón de plegar ni nombre de usuario); un `overflow:hidden` que recortaba la ventana del menú de cuenta, de 320 px de ancho dentro de una columna de 212; y la regla base de `.acct-menu`, que vive 1.400 líneas más abajo y le ganaba a mi `bottom:`, dejando `top:` y `bottom:` puestos a la vez y el menú en DOS píxeles de alto, fuera de la pantalla. Comprueba la columna, el orden marca→navegación→usuario, que el contenido no se solape, que el menú de cuenta abra hacia arriba y quepa entero, que se pliegue y se desplegue y que la decisión se recuerde — y, lo que más importa, **que por debajo de 1024 px la app siga exactamente como estaba**, que es lo que un cambio así rompe de verdad: el primer intento dejaba los iconos nuevos visibles en la barra horizontal, las pestañas se iban a una segunda línea y la última acababa encima del avatar. También ata los tres sitios donde está escrito el ancho de corte (esta prueba, el `@media` y `SIDE_MIN`), que el navegador no puede atar solo. Verificada al revés: con el menú sin `position:fixed` da 4 rojas
- `test-header-merge.js` — the topbar header compaction (v9.89, from Jose's
  annotated screenshot): on a wide screen the brand block (logo/company name/
  Acopio badge) sits beside the tabs instead of in its own mostly-empty row
  above them; below 769px nothing changes, row1 still jumps above row2 same
  as before. v9.91: Jose then caught the tabs landing off-centre once
  merged, since row2 was centring its nav against "whatever space brand
  left over," not the middle of the page. Fixed by taking brand out of flow
  (position:absolute) so row2 goes back to spanning the full width — with
  column 1 given the same measured width as brand actually needs
  (`--brand-w` / `_syncBrandWidth`) so it can float over it without
  overlapping the first tab — and by deciding whether to merge at all in JS
  (force it on, check if a tab wrapped, revert if so) rather than a fixed
  breakpoint that only happens to work for one company name's length. Real
  Playwright geometry at seven widths: the last tab never overlaps the
  avatar or the bell, brand never overlaps the tabs, and — the actual v9.91
  bug — the tabs' centre matches the real page centre exactly when merged,
  not just centred in the leftover space next to brand.

- `test-incoming.js` — the two halves of an expected delivery that disagreed
  with each other (v11.21, both from one screenshot Jose sent). `addIncoming`
  hard-coded `'Pending'` in its `appendRow` and never read `data.status`,
  while `updateIncoming` honoured it — so a delivery entered as already
  Arrived, or cancelled on the spot, saved as Pending and needed a second
  edit to stick. Both now go through one `incomingStatus_`, which is what
  stops them drifting apart again, and the test also compares the three
  states it accepts against the three options the dropdown actually offers.
  The rest of the file pins the delete guard's shape, including that an
  error which is a bare string still reads properly.
- `test-incoming-delete.js` — the same guard, running. Jose pressed Delete
  twice because the first press changed nothing on screen (the window stays
  open until the server answers), and the second press hit a row already
  removed: `Incoming item not found`, in red, for a delete that had worked.
  A written check can see the guard exists; only a running page can be asked
  whether the sequence still produces an error. Holds the server's answer
  open to inspect the in-flight window, then checks that the second press
  never reaches the server, that "already gone" ends green, that a real
  failure still ends red with the window left open to retry, and that the
  button is never latched shut afterwards.

- `test-adjust.js` — the ADJUST movement type (v11.22), the count that
  disagreed with the record. WASTE is material that existed and was lost —
  it has a cost and belongs to a job. ADJUST says the RECORD is wrong: no
  cost, no project, a required reason, and it can go UP as easily as down.
  Keeping them apart is not tidiness — a miscount filed as waste turns the
  company's waste figure into "waste plus bookkeeping errors". Most of this
  file is about the real risk in the change, which was not the feature but
  AGREEMENT: four separate functions turn movements into stock, and if one
  of them has never heard of ADJUST its numbers drift from the other three
  and the symptom is a rack quietly reading wrong weeks later. It checks all
  four know the type AND handle both directions, runs the real snapshot
  builder over an archive containing adjustments, and pins what the writer
  refuses (no direction, no reason, a downward adjust bigger than the rack
  holds — reported as "the count went stale", never as "insufficient stock",
  which would be nonsense on a correction whose premise is that the stock
  figure is wrong).
- `test-adjust-ve-el-rojo.js` — **MU-61 · la pantalla que corrige cuentas tenía que poder ver la que está mal.** Jose, 29/12, sobre un material suyo en −24: *«hay que buscar la forma de saber qué es lo que pasa»*. La herramienta para arreglarlo ya existía —⚖ Adjust— y no servía: medido en el navegador ese día, con el −24 delante, el panel decía **«The app says 0»** y **«✓ The count matches. There is nothing to correct»**. Dos tapaderas en fila, las dos correctas por separado: `saldarEstantes_` pone a cero el estante en rojo y después se borra del mapa (un negativo suelto contamina todas las sumas de la app — por eso `totalEnEstantes_` suma *antes* de saldar), y lo que llega a la pantalla ni siquiera pasa por ahí, porque el camino rápido de `getInitialData` lee `LIVE_STOCK` con un `if (qty > 0)`. La deuda existía, estaba bien calculada y **no viajaba**: vivía sólo dentro de la cadena `'NEG@C2B=-24'`, un número guardado en una frase. La prueba mide **dos reglas**: que un estante en rojo deje su deuda **como número** donde se la tapa —leyendo **las dos hojas** como todo el stock desde el 8/12—, y que taparla **no cambie nada de lo que ya veía el resto de la app**. Esa segunda mitad es la que protege el inventario entero: el dato nuevo va colgado del mapa de estantes, que este archivo recorre en veintitantos sitios con `for (var k in locs)`, así que la prueba comprueba el recorrido, `Object.keys`, `JSON.stringify` —que es como el stock viaja a la pantalla— y la suma, todos idénticos a antes. Y comprueba lo contrario del fallo: un estante que se queda corto a mitad de la historia y se repone después **no** es una deuda, porque si lo fuera ⚖ Adjust empezaría a ofrecer correcciones sobre inventarios que están bien
- `test-la-deuda-llega-a-la-pantalla.js` — **MU-61 · la otra mitad: que la deuda sobreviva el viaje, no sólo que exista.** La de arriba mide que se **calcule**; ésta mide que **llegue**, que es donde de verdad se perdía. Son cuatro tramos y basta con que falte uno: `refreshDerivedSheets_` escribe `LIVE_STOCK` —tenía un `if (q > 0)` y **ahí moría la fila del estante en rojo**—, `buildStockFromDerivedSheets_` la lee —y es el camino **normal** de arranque, no el de respaldo—, `applyReservationsAndFinalize_` termina la ficha para **los dos** caminos, y `_readAdjust` la usa en la pantalla. La prueba no monta ningún estado: monta un **historial** —la salida de 24 de Jose— y deja que el código recorra el camino él solo, que es justo lo que no hice la primera vez —medí un `warehouseQty: -24` puesto a mano, un estado que **el servidor no produce nunca**, y así una medición demuestra lo que uno supuso y no lo que hace la app. Lo que cazó al correrla: `applyReservationsAndFinalize_` **recalcula** el total desde `warehouseLocs`, así que la deuda del camino derivado se perdía y un material con +10 y −24 daba **10 por un lado y 0 por el otro** — dos lectores del mismo historial con dos números distintos. Por eso la deuda se devuelve al mapa de estantes **antes** de sumar: de ahí abajo hay una sola historia. Mide además que el material en deuda conserve su fila de «existo y no tengo nada» (la decisión del 19/12, que sostiene «Zero Stock» y `SKUs Tracked`), que el panel deje de decir **«✓ The count matches»** y ofrezca **+24**, que deje de mandar a **revisar el estante** cuando el estante está bien —gastar ahí el único aviso de esa pantalla es peor que no avisar—, y que **un estante normal no cambie en nada**, que es el 99 % de los casos. Y deja escrito el simulacro que casi me hace perseguir un fallo inexistente: `textSafeRow_` antepone un apóstrofo a cada celda para que Sheets no reinterprete «07-6329» como fecha, y en Sheets ese apóstrofo **no es parte del valor**; una hoja de mentira que lo guarde tal cual da `{"'C2B": -24}` y nueve comprobaciones en rojo que parecen del producto y son del simulacro
- `test-de-un-sitio-al-mismo-sitio.js` — **MU-60 y MU-62 · las dos salidas que no pueden ser ciertas.** Jose, 29/12, sobre su registro de todo el año: *«también un exit de B6A a B6A»*, y *«eso no es exit, es transfer, y fue hecho antes de que creemos ese tipo de movimiento»*. Misma forma —una salida que no sale— y dos arreglos de distinta clase, que es lo que el archivo deja escrito. **MU-60 es una regla de guardado**: las dos puntas en el mismo sitio no significan nada y aun así **restaban una unidad** (es una de las tres salidas que dejan `ACC STUDENT HOUSING` en −2), y la regla que lo impidiera **no existía** — se podía volver a guardar el mismo día. La prueba mide que compare las **claves normalizadas** y no el texto (`B-6-A` es el mismo estante y colarla con un guion era lo fácil), que rechace **antes** de mutar la foto del stock, que el mensaje diga **cuál** es el sitio y **las dos salidas** —otro estante, o a dónde va—, que se lea bien **sin la etiqueta** porque la pantalla se la quita, y que **no esté atada a una lista de tipos**: esa lista ya creció una vez, cuando nació TRANSFER, que es justo el origen de MU-62. **MU-62 es un hallazgo del revisor**: ya está escrito y nadie puede afirmar qué se quería poner. La firma es *«una salida cuyo destino es una locación tuya»*, y la prueba mide de dónde sale ese «tuya»: el catálogo, más **las dos puntas de los traslados** —que son estantes por construcción, y sin eso una ubicación retirada del catálogo volvería invisible el lío más viejo—, y mide también lo que **no** se usa como fuente: el origen de un RETORNO es una **obra**, así que tomarlo por locación propia metería nombres de clientes en la lista y señalaría cada salida normal. Mide además que señale **una** de las dos salidas de Jose y no las dos, que el `EXIT B6A → B6A` **no se cuente dos veces** (encaja en las dos firmas y es de MU-60: aquél no es un traslado mal escrito, es una fila que no dice nada), y que **no se ofrezca arreglarlo solo** — como la familia 4 y por la misma razón: la app sabe qué pasó y no puede afirmar qué se quería escribir hace ocho meses. Lo que sí lleva es el **`movId`**, que desde MU-61 alcanza las dos hojas: el hallazgo señala una fila que de verdad se puede ir a corregir

- `test-la-misma-cosa-con-tres-nombres.js` — **MU-59 · la misma cosa con más de un nombre, y los tres ayudantes que se callaron.** Jose, 29/12, con «Check my data» delante: *«son las mismas 24 screens, dime cuál es el problema aquí»*. El informe decía que `RIVER MEADOWS 3060 S` estaba en −24 y que la causa era *el orden de los movimientos, o un movimiento que no se hizo, o que la app está borrando movimientos*: **ninguna de las tres**. Entraron 5 + 13 bajo `SCREENS - RIVER MEADOWS 3060 S` y 6 bajo `SREENS - RIVER MEADOWS 3060 S` (BONEYARD, la segunda con un dedazo), y los 24 salieron bajo `RIVER MEADOWS 3060 S` en **SCREEN**. La aritmética cuadra perfecta; lo que no cuadra es que entraron con dos nombres y salieron con un tercero. **Lo que midió el arreglo antes de escribirlo:** el aviso al teclear **ya existía**, y por triplicado —la caja de las líneas de EXIT, la del campo único y la tarjeta de «Similar material exists»—; los tres se callaron **por la misma línea copiada tres veces**, el filtro por la categoría que hay puesta. El filtro no está mal en general —un material ES categoría + nombre—, pero **la categoría era justo el dato equivocado**, así que filtrar por ella garantizaba el silencio exactamente cuando hacía falta hablar. La prueba mide la regla nueva: **la suya primero y, sólo si ahí no hay nada, las demás diciendo cuál** (con algo en su propia categoría no se cruza nada, porque el ruido es cómo un ayudante deja de leerse), que los resultados cruzados vengan **marcados** —sin la marca, una fila de BONEYARD en una pantalla de SCREEN parece un fallo y no la pista que es—, y que cada pantalla siga mirando **la cantidad que le toca**: una entrada mira la bodega, una salida mira lo disponible, que es lo único que de verdad era distinto entre las tres copias. Mide también **las dos direcciones**, porque `indexOf` sólo encontraba el nombre que contiene lo tecleado y el caso de vuelta pasa igual de a menudo. Y mide los **0,033** por los que fallaba la tarjeta, con los nombres reales y no supuestos: `RIVER MEADOWS 3060 S` contra `SCREENS - RIVER MEADOWS 3060 S` puntuaba **0.667** y `ACC STUDENT` contra `ACC STUDENT HOUSING` también, con el umbral en 0.70 — el guion contaba como palabra, y la fórmula divide por el nombre **más largo**, así que castigaba al subconjunto (el comentario decía «both directions checked to handle subsets»: la intención estaba escrita, la fórmula no la cumplía). Con su guardarraíl medido —dos palabras y seis caracteres—, sin el cual `SCREEN` estaría dentro de medio almacén y la tarjeta saldría siempre. Mide que el botón «Use this name» ponga **también la categoría**, porque poner sólo el nombre dejaría el formulario apuntando a un material que sigue sin existir y el guardado volvería a fallar por lo mismo, después de que la app dijera que lo arreglaba. Y del lado del revisor, sobre **el historial de Jose** y no sobre un estado a mano: que siga habiendo un solo material en rojo, que diga **quién tiene las unidades que faltan** con sus cifras, que **cruce categorías** —media causa vive ahí—, que diga en voz alta que **faltan 24 y sobran exactamente 24**, que no invente parecidos donde no los hay, y que la tarjeta cuente esta causa **antes** de mandar a mirar la papelera, que sigue estando para cuando no hay nada mejor que decir- `test-adjust-form.js` — the same screen's live arithmetic in a real

- `test-fusionar-materiales.js` — **MU-59 (tercera) · la fusión que decía «success» sin fusionar nada.** La única de las tres propuestas que arregla **las filas ya escritas**; Jose la eligió el 30/12. **Fusionar materiales ya existía** (`manageMaterial`, `op:'merge'`, con su pantalla en Settings → Materials); lo que no existía era la fusión que su lío pide, la que **cruza categorías**. El comentario del servidor lo decía en voz alta —*«Rename all rows of sourceName → targetName (same category)»*— y escribía sólo la columna del nombre. **Medido antes de tocar nada**, fusionando `RIVER MEADOWS 3060 S` (SCREEN) en `SCREENS - RIVER MEADOWS 3060 S` (BONEYARD): tres materiales antes y **tres después**, con el −24 intacto bajo `SCREEN ||| SCREENS - RIVER MEADOWS 3060 S`, un nombre que nadie había tecleado nunca — y la respuesta era `{status:'success', merged:1}`. **Una herramienta que informa de un trabajo que no hizo es peor que no tenerla**: se habría dado por arreglada. `moverDependencias_` se llevaba el mismo error, con `catNuevo: SCREEN`, así que movía envases, coste medio y mínimos a un material inexistente. Por eso esta prueba mide **qué materiales quedan** y no cuántas filas se tocaron: la cuenta de filas daba 1 tanto cuando funcionaba como cuando no. Mide que de tres queden **dos**, que no sobreviva el nombre viejo ni nada en la categoría de origen, que alcance **las dos hojas** (una de las entradas está archivada a propósito, que es lo que MU-61 dejó alcanzable) y que la fila del histórico que **no** era suya salga intacta — una reescritura por columna escribe la columna entera, y ése es el riesgo que paga la ida y vuelta única. Mide que **el dedazo no se toque**: es otro material y nadie ha dicho que sea el mismo, así que fusionarlo de regalo sería decidir por Jose. Mide que la fila que sí cambia lleve **las dos columnas** escritas y el resto igual (cantidad, tipo y origen), que la auditoría nombre la categoría de destino y no sólo el nombre, y que **la fusión dentro de la misma categoría siga comportándose igual que siempre** —era correcta, lo que no podía era ser la única que hay—, incluida una pantalla vieja que no mande `targetCategory`. Mide dos negativas: sin destino, y **fusionar un material consigo mismo**, que antes contestaba `success` después de reescribir la columna entera para nada. Y del lado de la pantalla, que mande la categoría, que **avise de que las filas cambian de categoría** —eso es más que un renombrado: mueve el material de sitio en toda la app—, que `_matCatDe` prefiera **el material marcado** (dos materiales pueden compartir nombre en categorías distintas, que es el lío de MU-59, y entonces mandaba las filas de uno a la categoría del otro), y que la pintada local cambie también la categoría y sume las unidades **al destino de verdad y no al homónimo**  browser: type a count, and on every keystroke it has to say which way the

- `test-lista-materiales-visible.js` — **mide píxeles, no lee el CSS, y por eso sirve.** Jose, 31/12, con dos capturas de la misma pantalla en dos cuentas: *"en la de ox no se ve nada, pero en la cuenta demo sí se ve, la única diferencia es que en ox tengo más en la lista de units per box"*. Eran dos fallos. Uno: `.packs-panel` no tenía tope, y como el tamaño mínimo automático de una pieza flexible es el de su contenido, con 17 packs su mínimo eran 753 px, no cedía un píxel y `.mat-list{flex:1;min-height:0}` se quedaba en CERO — la lista se pintaba entera, invisible, sin ni siquiera una barra de scroll que diera la pista. Dos: el tope de 80 filas, que medido no compraba nada (66 ms pintar 2.000) y sí costaba algo que no se ve, porque la barra lee las casillas EN PANTALLA y «Select all» con 120 resultados marcaba, decía y movía 80. **No lee el CSS a propósito**: el fallo no estaba en ninguna línea que se pudiera leer —las dos reglas eran correctas por separado, lo que fallaba era lo que pasaba entre ellas cuando crecía el vecino—, así que una prueba que comprobara que «dice max-height» pasaría en verde el día que alguien ponga otra pieza sin tope encima. Abre la pantalla con los packs de Jose dentro y mide los píxeles de lista que quedan. Comprueba también que el panel mide LO MISMO con 17 packs que con 60, que es la diferencia entre tener un tope y tener una casualidad. Verificada al revés: con el código de antes da 6 rojas
- `test-filtro-materiales.js` — **El filtro de materiales y el cambio de categoría en lote.** Jose, 30/12, con el caso delante: necesita crear DOOR SCREENS y pasar a esa categoría sólo las screens de P1C…P4C — *«ya existe el cambio de categoría pero tendría que ir y cambiar uno por uno; lo bueno y rápido sería seleccionar y cambiar, pero la ventana de edit no me deja hacer eso»*. **No hay ninguna regla que escribir, y ésa es la clave**: el estante es donde él ha venido guardando una información que la app no guarda — que el mismo nombre es cuatro cosas físicas distintas (ventana, door screen, window screen, herraje) y que no pueden compartir estante porque las ventanas pesan y dañarían las screens. Él sabe cuál es cuál; lo que faltaba era poder elegirlas. La prueba mide que la lista traiga lo necesario para filtrar (estantes con existencias, cantidad, tipos de movimiento, primera entrada, última salida) y, sobre todo, **que mire el histórico**: `listMaterials` leía sólo `MASTER_ARCHIVE_V3`, así que un material cuyas filas ya se archivaron **desaparecía de Settings → Materials** y no se podía renombrar, ni mover, ni fusionar — nadie lo había visto porque hace falta que el archivado nocturno se lleve TODAS las filas de un material, pero con el cambio en lote un material ausente se saltaría **en silencio**, y un resultado parcial con cara de completo es peor que un error. Del lote mide la promesa que Jose pidió por escrito —*«que sólo cambiará la categoría y nada más»*— comparando el archivo **celda por celda** antes y después: lo único distinto puede ser la categoría, y exactamente en las filas que debía. Mide que una sola pasada atienda a todos (una lectura y una escritura por hoja, no una por material) y que las existencias se reconstruyan **una** vez y no veinte, que era lo que lo hacía lento. Mide la prueba del algodón del caso real: **la ventana que se llama igual que una de las movidas se queda donde estaba**, porque el lote trabaja por material (categoría + nombre) y no por nombre. Y mide lo que se **niega entero antes de tocar nada**: mandar a la misma categoría dos materiales del mismo nombre los convertiría en uno solo —una fusión que nadie pidió y que no se deshace—, así que se refusa nombrando cuál choca y sus dos categorías, porque un «no se puede» sin el nombre deja probando de uno en uno. Del lado del navegador vigila el fallo que **cazó la sonda y no las pruebas**: la acción construía su lista con `_matCatDe(nombre)`, que busca la casilla por nombre, y con ACC STUDENT marcado en SCREEN y en WINDOW devolvía la misma categoría para los dos — el aviso decía «is in both SCREEN and SCREEN», pero el daño real era que el lote habría mandado SCREEN dos veces y **la ventana no se habría movido nunca, sin decir nada**. Un material es categoría + nombre, y la casilla ya trae las dos. Se comprueba **sólo ese trozo** a propósito, porque `fusionar` sigue deduciendo por el nombre y tiene el mismo problema latente (MU-65): meterlos en una comprobación haría que arreglar uno tapara el otro. Vigila por último el tope de 80 filas pintadas, que con el lote importa mucho más: la barra sólo ve lo que está en pantalla, así que el aviso tiene que decir cuántas quedan fuera y qué hacer.
- `test-robot.js` — **¿Sirve el robot? · la prueba que vigila al que vigila.** Un robot que dice «todo cuadra» puede estar diciendo dos cosas muy distintas: que la app está bien, o que **él no hizo nada**, y desde fuera se ven exactamente igual. La primera tanda de `robot.js` fue la segunda: 40 operaciones, **0 filas guardadas**, verde — la app contestaba `UNKNOWN_CATEGORY` a todo porque el catálogo del mundo falso venía vacío, y un archivo vacío cumple las ocho invariantes sin esfuerzo. Por eso esto no mide «el robot corre»: mide que **cada rama suya mueva algo**. Cazó tres ramas muertas más, todas con aspecto de trabajar: el **ajuste sin motivo**, que la app rechaza entero (*«ADJUST movements require a reason»*); el **signo del ajuste**, que `adjustDirection_` lee de qué punta lleva el estante y no de la cantidad, así que un «ADJUST −20» sobre un estante con 5 dejaba **25** y todos los ajustes del robot iban hacia arriba; y la falta de **borrar**, que es la que impedía llegar al fallo: medido aquí, **la app de hoy no deja dejar un estante en negativo por ninguna vía normal** —la salida sin existencias se rechaza, el ajuste hacia abajo también—, así que una deuda sólo nace de **reescribir el pasado**, borrando la entrada que puso 10 y dejando viva la salida que sacó 10, que es exactamente como nació la de Jose. Mide además las dos piezas que contestan a su pregunta del 30/12 —*«¿quién hace la segunda evaluación?»*—: que **la reducción reduce** (30 pasos a 1, y el que queda es el que rompe), que **sabe parar** con el presupuesto agotado y lo **dice**, porque una reducción a medias presentada como completa hace creer que los pasos que quedan hacen falta; y que el **primer corte por la pista** funciona, el que lee el material y el estante del propio hallazgo y tira de golpe lo que no los toca (150 pasos a 15 en 22 repeticiones, contra 99 en dos minutos y medio a ciegas), salvando siempre `DELETE` y `REFRESH`, que van por posición y a los que juzgar por el nombre los tiraría todos. Y vigila que `--sabotaje` **no se haya podrido**: comprueba que la línea que vuelve a meter el fallo del 29/12 sigue existiendo en el código, porque si se mueve, el sabotaje deja de sabotear en silencio y el comprobador pasa a decir verde siempre — la peor avería posible en un comprobador. Deja escrito, por último, lo que el sabotaje **no puede demostrar hoy**: el desacuerdo 0/−10 que encontró el robot (MU-64) hace saltar `stock-paths` con **cualquier** deuda, con el código bueno y con el saboteado, así que hasta que eso se decida no hay señal limpia desde fuera — y decirlo vale más que un verde que no significa nada. Sin semillas al azar: una prueba que a veces falla es peor que ninguna, porque enseña a no mirarla.
- `test-invariantes.js` — **Las invariantes · lo que tiene que ser verdad pase lo que pase.** Idea de Jose (28/09 y 27/10): *«alguien que supervise que los datos sean coherentes y que no cambien porque sí»*; elegida el 30/12 cuando quedó claro que un agente no puede trabajar mientras él duerme y un disparador a las 4 sí — **sin ninguna IA y sin credenciales de nadie**. Se diferencia de «Check my data» en qué mira: aquel mira **el registro** y busca cosas que una persona apuntó mal; esto mira **la app** y comprueba lo que debe ser cierto hiciera lo que hiciera cualquiera, así que lo que encuentra no son errores de nadie, son fallos del programa. La prueba mide cada invariante **dos veces** —con los datos sanos no debe decir nada, con el fallo metido a propósito tiene que cazarlo y nombrarlo—, porque la trampa propia de probar un inspector es comprobar que **se ejecuta** en vez de que **encuentra**. Las ocho: las dos formas de contar existencias coinciden (recorrido completo contra hojas derivadas, total, estante por estante **y lo que está fuera**, en las dos direcciones de «falta» y «sobra»); todo movimiento tiene `MOV_ID`; ese id es único entre las dos hojas; lo escrito como texto sigue siendo texto (el `07-6329` vuelto fecha de septiembre, que hacía desaparecer el material del stock); la cantidad es un número; ninguna fila está en el archivo **y** en el histórico (un archivado nocturno parado a la mitad la cuenta dos veces — la clase de fallo del 26/09); nada de la papelera sigue vivo; y todo tipo de movimiento es uno que la app entiende. **El caso de la primera no es inventado:** es el fallo del 29/12, la deuda de estante que valía −24 por un camino y 0 por el otro — y medirlo destapó que mi primera versión **comparaba sólo la bodega**, donde las dos cuentas ya dan 0 porque `saldarEstantes_` tapa el negativo; diferían en **la obra** (24 contra 0), así que el inspector habría dado por bueno justo el caso que existe para cazar. Lo encontró la prueba, no yo. Mide también las tres reglas que no se negocian: **no arregla nada** (ni una celda, comprobado comparando el archivo entero antes y después — una reparación silenciosa es indistinguible de que el fallo no existiera, y vuelve el mes siguiente sin que nadie sepa que se fue), **no construye un lector de existencias más** (pone a discutir a los dos que ya hay, en vez de añadir la quinta instancia del fallo organizador del proyecto mientras se cierra otra) y **no crea ninguna hoja** al mirar — la pestaña del registro la escribe el disparador, que está separado justo por eso. Y mide lo que **no** es un fallo: unas hojas derivadas nunca refrescadas son una app recién puesta, no un desacuerdo, porque una alarma que suena el primer día es una alarma que se apaga el segundo; que una noche buena **no mande correo** (un correo diario de «todo bien» es un correo que no se abre, y entonces el que importa tampoco) aunque sí deje constancia, porque «llevaba 40 noches bien» es la mitad de la información cuando por fin falla una; y que el disparador vaya **a las 4**, después del respaldo (2) y del archivado (3), porque comprobar a media mudanza daría falsos hallazgos cada noche. Del lado de la pantalla: dos botones y **ninguno que arregle**, que no es un olvido — el remedio de lo que esto encuentra es cambiar el código, no la celda  correction goes, how big it is, and what it is NOT. The delta line has
  words in it because somebody reaching for Adjust when they mean Waste has
  exactly one chance to notice before the row is written. Also the two
  distinctions a static check cannot make: a count of ZERO is an answer
  ("the shelf is empty") while an empty box is not, and a rack the app has
  never seen the material in reads 0 the same as an empty one — far more
  often a typo than a discovery, so the screen says so out loud instead of
  quietly inventing stock.

- `test-data-quality.js` — the sweep that finally looks at what is already
  saved (v11.23). Jose asked why the app had stopped finding things to
  correct; it never started, because the only checker that existed ran while
  somebody TYPED a name. Most of this file is about what the sweep REFUSES to
  say, because its output invites a destructive action: merging two materials
  moves stock. The pair that decides whether the whole feature is trustworthy
  is `BS10` vs `BS 10` (the same window — must be found) against `JJF 109` vs
  `JJF 110` (two products — must never be offered as a merge, not even as a
  "have a look"). It runs the real scan over a fake archive, and also pins the
  refusals: two suppliers on record means no proposal at all, an EXIT with no
  job is left alone, GC/PO/PM are never bulk-filled, GENERIC is never a
  project to merge into, and the whole apply path goes through the merge
  functions the Settings screens already use.
- `test-landing-i18n.js` — the landing page, now one file in two languages
  (v11.24). What it guards is not the toggle: it is that the two languages
  cannot drift. `landing/index.html` and `landing/es.html` were the same 582
  lines twice, and that is not a hypothetical cost — the published "Acopio en
  Detalle" sat at last quarter's price for weeks because one file was updated
  and another was not. So: every marked element has a Spanish string, every
  Spanish string is still attached to something, switching there and back
  returns the English page byte-identical, and **the prices read the same in
  both**, because a number is not a translation. Also the two things a static
  check cannot see — the language button is visible and thumb-sized at 375px
  (the nav it would naturally live in is hidden there), and the page still
  opens, in English, when `localStorage` throws. Y desde el 24/10, **una
  clave, un texto**: las claves son `t` + un número puesto a mano y el
  diccionario es un objeto literal, así que reusar un número que ya existía
  no da ningún error — el `data-i18n` duplicado se queda en el HTML y la
  entrada repetida la gana la última. Pasó añadiendo las dos ediciones al
  precio: usé t82–t85, que ya eran «Palabras del fundador» y sus tres
  párrafos, y en español la tarjeta de Acopio Básico mostraba el texto del
  fundador. Las comprobaciones de arriba no lo veían (la clave existía y
  estaba en uso: ni faltaba ni era huérfana). La nueva se cuenta **en el
  HTML del archivo, no en el DOM**, y ése es el detalle que la hace
  funcionar: `acopioApplyLang` memoriza el inglés en `ACOPIO_EN[k]`, una
  entrada por CLAVE y no por elemento, así que el primer elemento guarda su
  inglés y acto seguido se lo escribe encima al segundo — para cuando el DOM
  se puede leer los dos dicen lo mismo y la diferencia ha desaparecido.
  (De paso: eso significa que una clave reusada rompe también la página
  inglesa, no sólo la española.)
- `test-endpoint-auth.js` — **Priority 1 of the v11.26 audit, and it is not a
  bug fix.** `appsscript.json` deploys the app as `executeAs: USER_DEPLOYING` +
  `access: ANYONE`, which means Apps Script exposes every top-level function
  whose name does not end in `_` as an internet-reachable endpoint running with
  the owner's permissions — not the ones the frontend calls, all of them. The
  per-function defence was well built and, function by function, correct. What
  did not exist was anything checking it was COMPLETE. Nothing counted the
  doors, which is how `getSystemActivity` shipped: a public function reading
  the audit sheet — who saved what, and when — with no token and no role check.
  This enumerates all 93 public globals and fails unless each is either guarded
  by one of five recognised primitives or named in an allow-list *with a
  written reason*. The allow-list is checked for rot too: an entry for a
  function that no longer exists, or that has since grown a real guard, fails.
  It reads source, so it proves no guard is MISSING — not that any guard is
  correct.
- `test-local-dates.js` — finding 1. `_isoDate` was
  `dt.toISOString().substring(0,10)`, which converts to UTC first; Utah is
  UTC−6/−7, so from about 6pm local every date the app produced was TOMORROW.
  The evening shift filed its receipts a day late, every day, with no error and
  nothing that looked wrong. The worst of the fourteen sites was the movement
  form's default date. `process.env.TZ` is pinned to `America/Denver` at the
  top of the file, above the first `Date` — deliberately, because a test that
  only passes in the timezone it was written in is exactly how this went
  unnoticed for months. Both halves of the year are covered, since the offset
  differs, and January's case crosses a month boundary.
- `test-fractional-qty.js` — finding 3. Every quantity box in the entry forms
  was read with `parseInt`, which truncates: 2.5 became 2, 0.75 became 0. The
  app disagreed with itself and never noticed — the edit modal used
  `parseFloat`, the backend `Number()`, and only the form where a number FIRST
  enters the building threw the fraction away, while the units menu has offered
  SQ FT, LN FT, SHEET and ROLL since day one. Guards both halves of the fix,
  because either alone does nothing: `_qty` reading with `parseFloat`, and
  `step="any"` on the inputs — an `<input type="number">` with no step defaults
  to step=1, so the browser rejects 2.5 before any script sees it. Also checks
  the fix was not over-applied: row indexes and z-indexes still use `parseInt`,
  which is right for them.
- `test-cost-privacy.js` — finding 2, and the one with a signature on it: the
  published feature page promises a customer that the warehouse role does not
  see costs unless an admin turns it on. Costs were computed for everyone and
  put on the wire for everyone; `_canSeeCosts()` then hid them IN THE BROWSER,
  which hides them from the screen and not from the person. A permission
  enforced by the code that draws the pixels is a preference. Guards three
  things: that the server strips at BOTH doors (`getInitialData` and
  `loadOlderHistory` — stripping only the first would have moved the leak
  rather than closed it); that `canSeeCosts_()` on the server and
  `_canSeeCosts()` in the browser give the same answer for every role and both
  toggle states, since drift there fails silently in the worse direction; and
  that no third door opens later — every caller of `parseArchiveRow` that can
  return its objects to a browser must strip or be named as internal. Also
  covers the roster found alongside: `loadConfig()` returns CONFIG whole, so
  every colleague's email with their role, plus `adminEmail`, went to every
  role on every load, read by nothing.
- `test-html-escaping.js` — findings 6, 10 and 11, which are one bug wearing
  three numbers: text a person typed, dropped into innerHTML unescaped. The
  reason to treat them as one: `catBadge` is a single function behind SEVEN
  screens (the audit said eight — it had counted the definition), so it is one
  fix, not seven bug reports. Runs the escaper and `catBadge` for real rather
  than only grepping, and records the deliberate non-fix: `_addRejectedFileChip`
  sets `.title` as a PROPERTY, which the browser never parses, so escaping
  there would show `&amp;` to a reader. A later sweep would otherwise "fix" it.
- `test-window-stack.js` — which window is in front. Jose hit this on the
  deployed v11.25: from the morning popup, **Mark arrived** opened the edit
  modal BEHIND it, and the modal was not merely behind — it was DEAD. That
  second part is not a second bug. The window shield deliberately makes every
  window but the front one inert, picks the front one by z-index, and was
  reading the stack correctly; the stack was wrong. `.morning-overlay` was
  2000, tied with the setup wizard and 1450 above every modal (`.overlay` is
  550). The popup only ever OPENS modals — the relationship runs one way — so
  it belongs underneath: 540, above the page and top bar, below all four window
  layers. A whole file for one number because the number was invented once by
  someone reasoning "a popup should be on top", which is true of a popup and
  false of a popup that opens other windows. It also fails on a TIE, since the
  shield breaks ties by document order and that is how this one happened.
- `test-use-before-var.js` — the one-underscore bug. `getInitialData` built
  its payload with `getSystemActivity_(30, _auth.email)`; the variable in that
  scope is `auth`. A `_auth` DID exist — declared at the bottom of the same
  function, inside the error handler — and `var` hoists, so it was there
  holding `undefined`. `_auth.email` threw a TypeError on every call and an
  inline `catch` returned `[]`. **systemActivity was empty on every load, for
  every user, since the line was written**, which darkened the corner deck and
  Settings → System together — both read that one list. The backups were never
  broken; their rows just never left the server. Nothing could catch it:
  `node --check` is happy, and `test-sysactivity-dismiss.js` passes because it
  calls the function directly in a vm and never exercises the call site. So
  this file checks the general rule instead — no function may READ a `var`
  above the line declaring it, which can only ever yield `undefined`. Worth
  reading for the detector's own four blind spots, all found by running it and
  all fixed rather than assumed away: callback parameters, module-level vars
  between functions, prose inside string literals, and regex flags (`/…/i.test`
  read as a variable `i`). The first run reported five offenders and all five
  were correct code.
- `test-sysact-followthrough.js` — the two dead ends behind the cards v11.30
  finally made visible. Jose pressed both links on the first card he saw and
  both went nowhere, which is what you would expect of a feature nobody could
  reach for months: its links had never been followed. **"Show the movements"**
  answered with "use Load Older History to see them" — true, and guaranteed
  rather than exceptional, since a re-link card names rows old enough to be
  past the archive cutoff by definition. It now fetches the archive itself and
  retries once. **"Details →"** opened Settings and marked nothing: the
  spotlight ran on a `setTimeout(…, 350)` while `openSettingsModal` was still
  waiting on a `google.script.run` round trip, so it looked for an element that
  did not exist yet and hit `if (!el) return` — silent. A bigger timeout only
  makes the race longer; the fix is to stop racing, so the id is remembered and
  `_renderSystemTab` applies it after it paints. The spotlight half is executed
  against a stub DOM rather than only grepped.
- `build-site.js` + `test-site-privacy.js` — the door between Jose's papers and
  the internet. The build is **default deny**: a file is published only if it is
  named, with a written reason, so a document added to `docs/` tomorrow is
  private by construction and nobody has to remember anything. The guard is two
  locks that do not share a source of truth — its allow-list is typed out again
  by hand rather than imported, so one wrong list cannot satisfy both — and the
  second lock greps the BUILT OUTPUT, which is the only thing that can catch a
  public document growing a private paragraph. **It earned itself on its first
  run**, refusing three real leaks: `RESTAURAR-UN-BACKUP.md`, which names
  `SESSION_SECRET` and `OAUTH_CLIENT_SECRET` and explains that the OAuth secret
  is shared across every customer; the product page telling readers that "the
  margin on an additional customer is practically the whole price"; and the
  personal Gmail standing as the public contact on three pages. The third is
  still failing on purpose — it is Jose's decision, not a defect, and nothing
  publishes until he makes it.
- `mapa.js` — not a test; the generator of `docs/MAPA-INDICE.md`, the callejero
  of all 1.306 functions (who calls whom, both files). `--check` fails the
  release when that file no longer matches the code, which is the whole point:
  an index of 1.306 entries kept by hand is wrong within a week — the six
  broken-suite mornings at the top of `andamio.js` are the measurement. The
  half that thinks lives in `docs/MAPA-DE-LA-APP.md`, written by hand: the
  calculations, what has to add up with what, and what breaks if you touch
  each thing. `node tools/mapa.js --quien <función>` answers "who calls this
  and what does it call" before you change it.
- `check-changelog.js` — not a test; a guard against rot. Both public
  changelog pages sat at v10.6 while the app shipped v11.22 — fifteen versions
  of silence on a page whose whole promise is "every change that reaches your
  installation" — and nothing warned, because nothing was watching. It was
  found when Jose happened to open it. This fails the release when the newest
  entry is more than five versions behind `APP_VERSION`, or when the two
  languages are not level with each other. Deliberately NOT one entry per
  version: most releases do not deserve one, and a changelog padded with
  internal work is worse than a short one. The rule is only that the gap stays
  small.

All of these lift the real code out of `Index_v3_fixed.html` (or
`Code_v3_fixed.gs`) rather than keeping a copy, so they cannot quietly drift
away from what ships.
