# El mapa de la app — qué calcula cada cosa y con qué tiene que cuadrar

> Jose, 13/12: *"Corre un análisis de todas las funciones y los cálculos que
> hace la app, y también busca errores entre los cálculos conectados unos con
> otros… quiero que no solo me digas hay algo mal sino que anotes cada cosa que
> hace cada función y cálculo y cada cosa que va conectada a eso, para que al
> hacer cambio la revises y los cambios no se dañen entre ellos."*

---

## 0 · Cómo usar este mapa

Son **dos documentos**, separados a propósito:

| | qué es | quién lo escribe |
|---|---|---|
| **este archivo** | las cuentas, qué tiene que cuadrar con qué, y qué se rompe si tocas cada cosa | a mano |
| [`MAPA-INDICE.md`](MAPA-INDICE.md) | las 1.306 funciones con quién llama a quién | `node tools/mapa.js` |

Están separados porque el índice **no se puede mantener a mano**. Eso ya está
medido en este proyecto: la nota que abre `tools/andamio.js` cuenta seis veces
en una semana en que la suite amaneció roja por una lista de dependencias
escrita a mano que se quedó vieja. Un índice de 1.306 entradas estaría mal a la
semana. Así que el índice se saca del código con un comando y la suite comprueba
que coincide:

```
node tools/mapa.js              # lo reescribe
node tools/mapa.js --check      # falla si no coincide con el código
node tools/mapa.js --quien buildStockSnapshot_   # quién la llama y a quién llama
```

**Antes de cambiar una función**: `--quien`, y luego busca esa función en la
tabla del punto 6 de aquí abajo.

---

## 1 · La regla de la que cuelga todo

**El stock no se guarda en ningún sitio. El stock es la suma de los
movimientos.** No hay una celda que diga "hay 72". Hay una entrada de 72 y
ninguna salida, y alguien los suma.

De ahí sale el fallo que este proyecto lleva un año encontrándose con caras
distintas: **dos cosas que tienen que coincidir sin que nada lo obligue.** Cada
vez que dos trozos de código suman los mismos movimientos por separado, hay una
pareja nueva que puede separarse. Y se separa.

Hasta la v17.9 había **cuatro** trozos de código que sumaban los mismos
movimientos, cada uno con su propia aritmética. Hoy hay cuatro **lectores** y
**una sola** aritmética: `aplicarAEstantes_`.

---

## 2 · Los cuatro lectores del stock

| | función | de dónde lee | quién usa el resultado |
|---|---|---|---|
| **A** | `refreshDerivedSheets_` (`Code:9248`) | las dos hojas de movimientos | **escribe LIVE_STOCK / SITE_STOCK / WASTED_STOCK** |
| **B** | `buildStockFromDerivedSheets_` (`Code:4059`) | LIVE_STOCK + SITE + WASTED | **el `stockData` del navegador: todo lo que se ve en pantalla** |
| **C** | `calculateStock` (`Code:3769`) | los movimientos ya parseados | respaldo de B cuando las derivadas están vacías |
| **D** | `buildStockSnapshot_` (`Code:5947`) | las dos hojas de movimientos | **decide si un guardado se permite o se rechaza** |

El camino normal de un número en pantalla es **A → LIVE_STOCK → B → navegador**.
El camino de una validación es **D**, y nada más.

Así que **lo que ves en pantalla (B) y lo que decide si puedes guardar (D) son
dos cuentas distintas sobre los mismos datos.** Tienen que dar lo mismo. Nada lo
obliga.

### 2.1 · En qué no estaban de acuerdo (medido en la v17.8, cerrado en la v17.9)

| | A — LIVE_STOCK (la pantalla) | D — el validador |
|---|---|---|
| **salida sin estante de origen** | la restaba del cajón `UNASSIGNED` | la restaba del **primer estante con material** |
| **total de la bodega** | la suma de los estantes positivos | un contador propio `wh`, con suelo en cero **en cada fila** |
| **cómo se escribe el estante** | `toUpperCase().trim()` — conservaba puntos y barras | `normalizeString` — `JOE L. BAY` → `JOE L BAY` |
| **estantes en negativo** | se tiraban al escribir la hoja | se arrastraban y se limpiaban al final |

Y había una cuarta variante más, `getCurrentStockForItem`, que **se me pasó al
unificar las otras tres** y la encontró `test-adjust`: esa prueba lleva desde la
v16.1 exigiendo que los cuatro lectores pregunten al mismo predicado, y se puso
roja señalando justo a la que faltaba.

**Desde la v17.9**: los cuatro llaman a `aplicarAEstantes_` y ninguno reparte por
su cuenta; el total **se deriva** de los estantes (`totalEnEstantes_`) en vez de
llevarse aparte; el negativo se tapa en **un** sitio (`saldarEstantes_`) y se
apunta con el nombre del estante antes de taparlo; y la clave del estante es
`normalizeString` en todos, con `LIVE_STOCK` guardando el **rótulo** —lo que se
lee— en vez de la clave.

Lo que sigue siendo distinto, y está bien que lo sea: sólo **A** reparte lo que
está en obra por proyecto (`siteProjs`), porque es el único que escribe
`SITE_STOCK`.

### 2.2 · El error de los dos vídeos del 11/12, explicado

Los dos vídeos enseñan la misma frase:

> ⚠️ *Nothing left. Someone else took the last of **2PER SAGE@COMPASS** while
> this window was open — nothing was saved.*

…de un material que la misma pantalla acababa de enseñar como
**`✓ Available: 72 units | B2B (72)`**. Nadie se llevó nada. La frase es el
navegador traduciendo un rechazo del servidor que dice `Available: 0`.

Reproducido con el código de la v17.8, con **dos filas**: una entrada de 72 a
B2B y una salida de 12 **sin estante de origen**
(`node tools/mide-divergencia-stock.js`):

```
v17.8                                      v17.9
LIVE_STOCK:  [… "B2B", 72 …]               LIVE_STOCK:  [… "B2B", 60 …]
PANTALLA  (B):  warehouseQty = 72          PANTALLA  (B):  warehouseQty = 60
VALIDADOR (D):  wh           = 60          VALIDADOR (D):  wh           = 60
                        NO CUADRAN                                 CUADRAN
```

Las 12 unidades que salieron **se restaron de dos sitios distintos**: en la
pantalla de un cajón `UNASSIGNED` que no existe (la fila sale negativa y se tira
al escribir la hoja), y en el validador de B2B. Con todas las salidas de un
material así, la pantalla se queda con **todo lo que entró alguna vez** y el
validador baja a **cero**. Eso es exactamente "72 en pantalla, 0 al guardar".

**Hay un segundo camino al mismo sitio, y no necesita ninguna fila rara**: un
estante con punto o barra en el nombre. Si una entrada se guardó en
`JOE L. BAY` y un traslado posterior salió de `JOE L BAY`, para la pantalla son
**dos estantes** (uno con +72, otro con −72 que se tira) y para el validador son
**uno** que suma cero. En el almacén de OX existen los dos nombres.

**Reconstruir el stock no lo arregla**, y conviene saberlo antes de intentarlo:
la reconstrucción (`runReconciliation_` → `refreshDerivedSheets_`) usa el lector
**A**, que es justo el que no cuadra con el validador.

**Dónde se ve y dónde no:**

- Bloqueaba el guardado entero. En el vídeo 2, **un** material malo de 34 tumbó
  la mudanza completa. Validar todas las filas antes de escribir ninguna se
  queda —una entrada con su coste no se puede escribir a medias—, pero desde la
  v17.9 **la mudanza puede pedir que las malas se aparten**
  (`saltarFilasMalas`), y vuelven con su motivo para que la ventana lo diga por
  fila. Sólo para traslados: apartar una fila obliga a dejar el mundo como
  estaba, y un traslado es el único tipo que no toca nada fuera de la foto.
- El texto del aviso **miente dos veces**: nadie se llevó nada, y el nombre que
  enseña es el **normalizado** (`name = normalizeString(d.name)` en
  `Code:5094`), así que buscarlo en Movimientos o en Stock no encuentra nada.
  Eso es lo que pasó en el vídeo 2 con `LGILOT1001 2W`: el nombre de verdad
  lleva un punto o una coma que `normalizeString` se come.
- Y **el mismo `wh` roto mueve dinero**: el coste medio se calcula
  `(whAntes × mediaAnterior + qty × costeUnitario) / (whAntes + qty)`
  (`Code:5402`). Un `wh` que vale 0 cuando debería valer 72 hace que la entrada
  siguiente **tire la media al coste de esa compra**.

---

## 3 · Las cuentas, una por una

### 3.1 · Por material

| cifra | fórmula | dónde |
|---|---|---|
| `warehouseQty` / `wh` | entradas + devoluciones + ajustes↑ − salidas − desperdicio − ajustes↓, **con suelo en cero en cada fila** | `calculateStock`, `applyMovementToSnapshot_` |
| `warehouseLocs` / `locs` | lo mismo pero por estante; el traslado es la única que resta en un sitio y suma en otro | igual |
| `siteQty` | salidas − devoluciones, suelo en cero | igual |
| `wastedQty` | suma de los WASTE | igual |
| `reservedQty` | `reservedQtyFromRacks_` — la suma de los estantes **que están apartados**. No hay cifra guardada: se deriva, y por eso no puede desincronizarse | `Code:3961` |
| `availableQty` | `max(0, warehouseQty − reservedQty)` | `applyReservationsAndFinalize_` |
| `totalQty` | `warehouseQty + siteQty` | igual |
| `boneyard` | por obra de origen: `RETURN` suma, `EXIT` con `originProject` resta | `calculateStock` |

**El suelo en cero es el que esconde las averías.** `wh = Math.max(0, wh − qty)`
se traga una salida de más sin dejar rastro. En `calculateStock` sí queda rastro
(`_errors` → `NEG@…` → `__imposibles` → `avisarDeStockImposible_`); en
`applyMovementToSnapshot_` **no**, y ése es el que valida.

### 3.2 · Al guardar (`addMovementsBatch_`, `Code:~5000-5700`)

Es **el único motor de escritura**: 1 candado, 1 lectura del archivo, 1 foto, N
validaciones, 1 `setValues`, 1 verificación, 1 refresco de derivadas. Todo lo
que escribe movimientos pasa por aquí. Devuelve `stockAfter`, `availableByMat` y
`movimientos`, **y toda envoltura tiene que reenviar los tres** — si no, la
pantalla se queda con números viejos (lo arregló la v17.6 para
`moveLocationContents`; lo vigila `test-envolturas-reenvian.js`).

Orden de las comprobaciones, que importa:

1. tipo válido · cantidad > 0 · categoría y nombre
2. categoría conocida — **sólo en ENTRY** (un EXIT sobre material mal
   clasificado se quedaría encerrado)
3. la ubicación por la que **llega** tiene que existir
4. duplicado en los últimos 3 minutos / 40 filas
5. **reserva** (`enforceMaterialLock_`): bloquea EXIT, WASTE, ADJUST, REASSIGN;
   **deja pasar TRANSFER** a propósito
6. **stock**: `avail = wh − reservado` salvo en TRANSFER, donde es `wh` a secas
   (un traslado no saca nada de la bodega, así que no se le resta lo apartado)
7. `locAvail = locs[origen]`

### 3.3 · Dinero

| cifra | fórmula | ojo |
|---|---|---|
| coste medio (`config.avgCost`) | `(whAntes × media + qty × coste) / (whAntes + qty)` | usa `wh` **antes** de aplicar la fila; depende del validador |
| `Total Cost` (columna V) | `qty × unitCost`, siempre | `refreshDerivedSheets_` lo repara solo si no cuadra |
| valor del inventario | `warehouseQty × media` | hereda cualquier error de `wh` |

### 3.4 · Las cifras del tablero

| tarjeta | de dónde sale | ojo |
|---|---|---|
| `SKUs Tracked` | `items.length` | cuenta **todo**, incluido lo que está a cero — que sólo está en la lista porque LIVE_STOCK le guarda una fila vacía (v17.17) |
| «N with stock» | `warehouseQty > 0` | es lo que HAY. No `availableQty` — lo reservado sigue estando en el estante (v17.16) |
| `In Warehouse` / `Dispatched` / `Total Wasted` | `_porUnidadDeMedida` → `_cifraPorUnidad` | **una cifra por unidad de medida** (v17.18). Con una sola unidad sale idéntica a la suma de antes, y eso es lo que no se puede mover |
| `Zero Stock` | `warehouseQty <= 0` sobre `items` | depende de la misma fila vacía: sin ella, el material a cero no está en `items` y la tarjeta no puede verlo |
| `Reserved` | `_reservasResumen()` | la tarjeta sólo aparece si hay alguna |
| `Active Projects` | **el servidor**: `WMS_DASH_TOTALS.proyectos` | sobre las dos hojas, sin `GENERIC`, normalizado. Respaldo local si llega `null` |
| `Waste Cost` + «N of M» | **el servidor**: `WMS_DASH_TOTALS.waste*` | igual. `wasteCost` llega en `null` a quien no puede ver costes |
| `Total Wasted` | `stock[].wasted` | sale de las hojas derivadas, no de `movements` |

**Los cuatro del servidor se cuentan en `refreshDerivedSheets_`**, que ya recorre
las dos hojas, y se guardan en una propiedad del script. No hay hoja nueva y no
hay viaje extra a Sheets al entrar. Si la propiedad no está —instalación recién
actualizada, antes del primer guardado— el navegador cuenta sobre `movements` y
se queda corto, que es lo que hacía antes.

---

## 4 · Dónde viven los movimientos

**Dos hojas, un orden de reloj:**

- `MASTER_ARCHIVE_V3` — lo reciente
- `ARCHIVE_HISTORY` — lo anterior al corte, **movido** (no copiado) por
  `archiveOldMovements`

`movementValues_(ss, archiveValues)` = histórico **delante** + archivo. Todo
lector tiene que usarla. El 8/12 `buildStockSnapshot_` leía sólo el archivo
reciente y eso bloqueó la mudanza entera: lo arregló la v17.3, y la suite lo
vigila con `test-stock-mira-las-dos-hojas.js`.

**Si escribes un lector nuevo de movimientos, empieza por `movementValues_`.**

---

## 5 · Lo que tiene que cuadrar siempre

| # | invariante | estado |
|---|---|---|
| I-1 | el total de bodega = la suma de sus estantes | ✅ desde la v17.9 — **se deriva**, no se lleva aparte |
| I-2 | lo que enseña la pantalla (B) = lo que valida el guardado (D) | ✅ desde la v17.9 (`aplicarAEstantes_`) |
| I-3 | los cuatro lectores reparten una salida sin estante al mismo cajón | ✅ desde la v17.9 |
| I-4 | los cuatro lectores escriben la clave del estante igual | ✅ desde la v17.9 (`normalizeString` en los cuatro) |
| I-5 | el nombre de un error es el nombre que la persona puede buscar | ❌ **roto** — el rechazo enseña el nombre normalizado |
| I-6 | todo lector de movimientos lee las **dos** hojas | ✅ desde la v17.3 |
| I-7 | lo apartado viaja con el material al trasladarlo | ✅ desde la v17.4 (`moverReservasDeTraslados_`) |
| I-8 | deshacer una mudanza devuelve también las reservas | ✅ desde la v17.8 (`undoMoveBatch`) |
| I-9 | `stockAfter` sale con los nombres de los estantes, no con sus claves | ✅ desde la v17.6 (`locsParaPantalla_`) |
| I-10 | toda envoltura de `addMovementsBatch_` reenvía los tres campos | ✅ vigilado |
| I-11 | `Total Cost` = `Qty × Unit Cost` | ✅ se repara solo |
| I-12 | `reservedQty` se deriva, nunca se guarda | ✅ por diseño |

---

## 6 · Si tocas esto, revisa aquello

| si cambias… | tienes que mirar | porque |
|---|---|---|
| **`aplicarAEstantes_`** | los cuatro lectores a la vez | es la única copia de la cuenta: un cambio aquí los mueve a todos, que es justamente el punto |
| `totalEnEstantes_` / `saldarEstantes_` | el coste medio y el disponible | el total de bodega sale de aquí y alimenta el dinero |
| `refreshDerivedSheets_` | `buildStockFromDerivedSheets_` | es el único que lee lo que ésta escribe |
| `normalizeString` | **todo**: MatID, claves de estante, candados, duplicados | cambia la identidad de los materiales |
| `getMaterialId` | el archivo entero: la columna `Mat ID` se auto-repara contra ella | partiría unas existencias en dos |
| `addMovementsBatch_` | sus envolturas (`moveLocationContents`, importación, lector de correo) | tienen que reenviar `stockAfter`/`availableByMat`/`movimientos` |
| `enforceMaterialLock_` | la comprobación de stock del punto 3.2 | son dos reglas sobre lo apartado y ya se contradijeron una vez (v17.4) |
| el formato del rechazo de stock | `shortStockTag_` ↔ `_shortStockFix` | la etiqueta es un contrato entre servidor y navegador |
| las columnas `AC.*` | `AC_WIDTH`, y toda fila que se escriba | una columna nueva al final mueve el ancho |
| `movementValues_` | los cuatro lectores | todos dependen del orden histórico-delante |
| **qué filas escribe `refreshDerivedSheets_`** | `buildStockFromDerivedSheets_` y `locationUsage_` | son los dos únicos lectores de LIVE_STOCK, y uno decide qué materiales EXISTEN mientras el otro decide qué locaciones se pueden borrar |
| **a qué lista apunta un campo** (`data-sug`) | `_sugListaDe`, y todo lo que decida por la lista de un campo | `_esCampoDeUbicacion` reconoce los campos de estante por ahí; leerlo del atributo `list` deja de funcionar desde la v17.19 y se lleva por delante el aviso de locación desconocida sin que nada chille |
| **cualquier cosa que cuelgue del `body` y tenga que poder tocarse** | `_SHIELD_SKIP` | el escudo de ventanas congela todo hijo del `body` que no sea la ventana de delante: lo que no esté en esa lista se pinta y no responde (v17.20) |
| **qué entra en `rackList` / `fueraSitioList` / `rackListDest`** | las tres a la vez, y `normMT` | son la misma regla —dentro de la bodega y fuera— repartida en tres listas; el destino de una SALIDA es una obra, y una fila vieja dice `DISPATCHED` |
| **el texto de un error de Gemini** | `geminiErrorText_`, en los tres caminos | el lector de correos tenía el suyo a mano y mandaba a revisar la clave por un 503, que es de Google |
| lo que cuenta `refreshDerivedSheets_` para el tablero | `getInitialData` **y** `renderStats` | son tres sitios: quien cuenta, quien lo manda y quien lo pinta; el navegador tiene además su propio respaldo y los dos tienen que decir lo mismo |

---

## 7 · Lo que este mapa todavía no cubre

Escrito aquí para que no parezca cubierto:

- **El navegador** (945 funciones). El índice las tiene todas; las cuentas de
  pantalla —filtros, agrupaciones del tablero, las gráficas— no están
  analizadas aquí.
- **Permisos y sesión** (`requireAuth_`, `rolePerms_`, el login). Tienen sus
  propios documentos.
- **Importación y lector de correo**, que son los dos caminos por los que
  entran filas que ninguna pantalla produjo — y por tanto los dos sospechosos
  de las filas sin estante de origen del punto 2.2.
- **Incoming** y su enlace con las entradas: está en
  [`LO-QUE-TIENE-QUE-CUADRAR.md`](LO-QUE-TIENE-QUE-CUADRAR.md).
