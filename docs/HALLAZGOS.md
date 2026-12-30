# Hallazgos — registro único, con gravedad y motivo

Pedido por Jose el 26/10: *"pon todo lo que encuentres en la lista, ponle nivel
de importancia, anota exactamente por qué debe ser cambiado/arreglado y
continúa con lo siguiente."*

**Cómo leer esto.** Una fila por hallazgo. La gravedad no es una opinión sobre
lo feo que es: es **qué pasa si no se arregla**, que es lo único que sirve para
decidir el orden. Nada de lo que hay aquí está arreglado todavía — esto es la
lista, no el parte de trabajo.

| | Significa |
|---|---|
| 🔴 **ALTA** | Alguien pierde datos, o no puede recuperarlos, o la app dice algo falso sobre su dinero o sus datos |
| 🟠 **MEDIA** | Se puede explotar o confundir en condiciones concretas; o la app promete algo que no cumple |
| 🟡 **BAJA** | Hoy no hace daño, pero depende de que nadie toque la línea de al lado |
| ⚪ **HIGIENE** | No hay daño posible; se arregla porque es gratis y quita la pregunta |

---

## 📍 DÓNDE VA CADA UNO — al 2/11

Esta tabla existe porque el registro empezaba a mentir por omisión: arreglé
nueve cosas y la lista seguía describiéndolas todas como pendientes. **Una lista
de pendientes que incluye lo ya hecho deja de usarse en una semana.**

### ✅ Arreglado y entregado (v13.0 → v13.4)

| | Qué | Dónde |
|---|---|---|
| H-04 | El escape a mano en el nombre de un documento | v13.0 |
| H-05 | El texto sin escapar en la pantalla de inicio de sesión | v13.0 |
| H-23 | El lector de documentos, apagado por un modelo retirado | v13.1 |
| H-22 | Editar el comentario sacaba una fila de su importación | v13.2 |
| E-01 | Las dos `APP_VERSION` podían separarse | v13.3 |
| E-03 | Dos funciones podían llamarse igual sin que nadie lo notara | v13.3 |
| — | **La papelera, desatada del ancho del archivo** | v13.3 |
| — | **Borrar, roto por la columna nueva** (el fallo del 26/9 otra vez) | v13.3 |
| — | Deshacer una importación ya no llena la papelera | v13.2 |
| — | La barra de progreso que no se cerraba | v13.4 |
| — | Un movimiento restaurado vuelve a su sitio, y vuelve ya | v13.4 |
| — | Las dos frases que decían que lo deshecho va a la papelera | v13.2/13.4 |
| — | **Básico: «Check my data» de vuelta y los recuadros escondidos** — *verificado por Jose el 3/11* | v13.5 |
| — | **La papelera no salta al restaurar** — *verificado por Jose el 3/11* | v13.5 |
| — | **El tope de 200 al borrar, dicho antes de borrar** — *verificado el 3/11* | v13.5 |
| — | Las cabeceras de Dashboard, Movements e Incoming explican qué son | v13.5 |
| N-01 | **El recuadro con candado enseña lo que ofrece, en vez de girar para siempre** | v13.8 |
| N-02 | **La casilla aguanta el repintado doble** — se mide el plegado, no el tamaño | v13.8 |
| N-04 | **«Undo this import» desaparece cuando ya se usó** — y el fichero se puede volver a subir | v13.6 |
| — | **Ponerle precio a lo que ya está en la estantería** (Ajustes → Prices) — desbloquea el encargo de OX | v13.6 |

### 🔵 Decidido por Jose, **sin construir todavía**

| | Qué |
|---|---|
| H-13 | Que 🩺 Check this installation cuente los ficheros públicos y traiga el botón |
| H-17 | 2 años de auditoría · 90 días de errores, y escribirlo en los Términos |
| — | Limpieza de la papelera a los 30 días, con avisos |
| — | Tope de 200 al borrar · agrupar la papelera · paginar (H-01) |
| — | Restaurar en orden: la entrada antes que la salida |
| — | Devolver `btnDataCheck` a Básico, y esconder el recuadro con su botón |
| — | Que una sección con candado no llame al servidor |

### ⏸ Aparcado con los pasos escritos

| | Qué |
|---|---|
| — | El lector de correos que tarda 4 minutos (3 pasos anotados el 27/10) |
| — | El robot de pruebas y las invariantes |
| — | Trabajar sin conexión · conteos rotatorios · tocar el estante |

### 🔴 Abierto y me toca a mí

H-02, H-09, H-10, H-12, H-14, H-15, H-16, H-18, H-19, E-02, E-04.

**Y lo del 3/11, que es lo primero de la cola** (sección `LO DEL 3/11`):

| | Qué | Estado |
|---|---|---|
| ~~🔴 N-04~~ | ~~«Undo this import» no se va nunca~~ | ✅ **v13.6** |
| 🔴 **N-08** | **El guardia de cuota bloquea la app y la pantalla no lo dice** | Encontrado y medido el 3/11. **Jose: no tocar todavía** |
| ~~🔴 N-01~~ | ~~La sección con candado se queda con el reloj girando~~ | ✅ **v13.8** |
| ~~🔴 N-02~~ | ~~La casilla se desmarca sola~~ | ✅ **v13.8** |
| 🟠 N-09 | Restaurar pliega la lista a la primera página, y por eso no se ve volver el movimiento | Anotado el 3/11 |
| 🟠 N-03 | Project View no tiene cabeceras explicadas — no hay mecanismo, no falta texto | Pequeño y cerrado |
| 🟠 N-14 | Transfer: la estantería sugerida añade fila en vez de llenar la vacía | Anotado el 3/11. Dos líneas |
| 🟠 N-15 | El teléfono: las casillas miden **13 px** donde el dedo pide 44 | Medido el 3/11 |
| 🟠 N-10 | Un movimiento archivado no se puede marcar y nada dice por qué | Anotado el 3/11 |
| 🟠 N-11 | El Dashboard ve materiales que Movements no, y hay que acordarse | Anotado el 3/11 |
| 🟡 N-13 | «64 of 65»: la explicación está en un *hover*, y en el móvil no hay | Anotado el 3/11 |
| 🟡 N-12 | La columna de fecha mezcla dos datos con dos formatos | Anotado el 3/11 |
| — | La versión y el código de compilación en Ajustes | Aprobado, sin construir |
| — | **Las ramas no son las del plan** — ver `DOS-RAMAS.md` §3/11 | 🙋 Necesita tus manos |
| — | La ventana de Ajustes que se cierra sola al deshacer una importación | Del 29/10, sigue abierta |

### 🙋 Abierto y **necesita tus manos**

| | Qué tienes que hacer |
|---|---|
| H-06 | Medir `ALLOWALL` en una copia de pruebas |
| H-11 | Decidir si cada instalación lleva su propio cliente OAuth |
| H-20 | Mirar en el registro de ejecuciones cuánto gastan los cuatro disparadores |
| H-03 | Decidir cuándo quitar el permiso `userinfo.profile` (obliga a reautorizar) |

---

## 📋 LO DEL 3/11 — lo que Jose verificó de la v13.5, y lo nuevo

Jose probó los siete arreglos de la v13.5 uno por uno. **Cuatro pasaron, tres
no.** Y los tres que no pasaron tienen algo en común que conviene decir en voz
alta: **los tres los dejé a medias**, no equivocados. Hice la mitad del arreglo
y la di por hecha sin verla funcionando.

| Lo que probó | Resultado |
|---|---|
| 1 · Básico: «Check my data» de vuelta y los recuadros escondidos | ✅ *"todo listo, y todo funcionando"* |
| 2 · Las secciones con candado no llaman al servidor | 🔴 *"las partes de Acopio Pro sigue cargando y no paran"* |
| 3 · El tope de 200 al borrar | ✅ + una pregunta (abajo) |
| 4 · La papelera no salta al restaurar | ✅ *"sí, funciona"* |
| 5 · La casilla no se desmarca sola | 🔴 *"se desmarca cada vez que aparecen más de 4-5 movimientos"* |
| 6 · Las cabeceras explican qué son | 🟠 todas menos **Project View**, donde **ninguna** |

---

### 🔴 N-01 · La sección con candado se queda dando vueltas para siempre

**Qué hice y qué falta.** `_sysCargarSiAbierta` hace exactamente lo que dice:
si la sección está con candado, **no llama al servidor**. Eso está bien y es la
mitad que importa — tres ejecuciones menos de la cuota compartida cada vez que
alguien abre Ajustes (H-18).

Lo que no miré: **quién borra el `⏳ Checking…`**. Lo escribe el HTML del
recuadro al pintarse (líneas 15799, 15807 y 15819 del Index), y lo borraba
siempre la respuesta del servidor. Al no preguntar nada, nadie lo sustituye.
Así que el recuadro se queda con el reloj girando, en gris, para siempre.

**Por qué es peor que lo que había.** Antes el recuadro contestaba algo. Ahora
parece que la app está colgada, que es la peor cosa que puede parecer. Y pasa en
la copia **que ven los clientes nuevos**.

**El arreglo.** Una sección con candado no tiene que *cargar* ni *esperar*:
tiene que **pintar lo que ofrece**. Donde hoy hay `⏳ Checking…` va la frase de
la oferta, sin reloj y sin pregunta. Es una línea por recuadro y una prueba que
diga que **ningún recuadro con candado contiene la palabra `Checking`**.

---

### 🔴 N-02 · La casilla se sigue desmarcando, y mi arreglo tiene un agujero medible

El arreglo de la v13.5 ensancha la ventana pintada para que nada marcado se
caiga, **pero sólo cuando la lista ha crecido** (`total > _movTotalAnterior`).
Ese discriminante es correcto en la idea y **se consume solo en la práctica**:

```
guardas movimientos → _pintarGuardado() → renderMovements()   ← la lista crece, la ventana se ensancha, se guarda `total`
                    → loadDataFromGoogle(true, true)
                    → renderAll()       → renderMovements()   ← `total` YA es igual al guardado: no ensancha, y la poda se lo lleva
```

**La lista crece una vez y se repinta dos.** El primer repintado gasta el
«ha crecido» y el segundo llega con las manos vacías. Por eso Jose ve que pasa
«cuando llegan varios de golpe» y no cuando llega uno con calma: con uno solo
es más probable que la fila marcada siga cabiendo en las 75 de la página.

**Y la otra mitad, que explica el número 4-5:** la página son 75 filas, así que
esto sólo se nota cuando hay más de 75 movimientos en la lista — que es
exactamente lo que pasa desde que importó 600.

**El arreglo que propongo.** Dejar de preguntar «¿ha crecido la lista?», que es
una medida indirecta, y preguntar lo que de verdad distingue los dos casos:
**¿se ha plegado la tabla a mano?** Eso es `_movPage`, y cambia sólo cuando una
persona cambia de filtro, de pestaña o de página. Mientras `_movPage` no se
toque, lo marcado sujeta la ventana, se repinte una vez o diez. Plegar sigue
desmarcando, que es la regla de septiembre y no se toca.

**La prueba que faltaba:** llamar a `renderMovements` **dos veces seguidas** con
los mismos datos y comprobar que la selección sobrevive a la segunda. La prueba
del 2/11 lo llamaba una sola vez, y por eso salió verde con esto dentro.

---

### 🟠 N-03 · Project View no tiene cabeceras que expliquen nada — y no es que falte el texto

Medido: `COL_TABLES` contiene **`stock` y `mov`, nada más**. Las cabeceras de
Project View son seis `<th>` escritos a mano en el HTML (línea 4689):

```html
<th>Category</th><th>Name / Description</th>
<th>In Warehouse</th><th>Sent to Site</th><th>Net</th><th>Status</th>
```

Sin `class="tip"` y sin `data-tip`. **No es que les falte el texto: es que no
hay mecanismo.** Por eso ahí no funciona *ninguna* y en las otras funcionan
todas.

**El arreglo es pequeño** —añadir `class="tip" data-tip="…"` a las seis— y hay
dos que lo merecen más que las otras cuatro, porque son las que nadie adivina:
**Net** (lo que queda a nombre de la obra: entregado menos devuelto) y **Status**.

---

### 🔴 N-04 · «Undo this import» no se va nunca, y el fichero sigue contando como ya importado

Jose, 3/11: *"aún sigue el botón de undo this import, incluso después de que ya
lo hice antes, y al intentar subir el mismo archivo me dice que el archivo ya
existe, pero en realidad ya está borrado. Y no se puede eliminar ese botón."*

**Encontrado, y es un solo fallo con dos caras.** El registro de importaciones
**es el registro de auditoría**: `importacionesRecientes_` lee las filas hacia
atrás y se queda con las de acción `BULK_IMPORT`. Y deshacer una importación
**no quita** esa fila —el registro de auditoría es de sólo añadir, a propósito—
sino que escribe una fila nueva, `IMPORT_UNDONE`, con el mismo `importId` en la
columna 5.

Nadie lee esa fila. Así que:

- `listImports` sigue devolviendo la importación → **el botón de deshacer se
  queda ahí**, y al pulsarlo dice *«Nothing left from that import»*.
- `importacionConHuella_` sigue encontrando la huella → **«este fichero ya se
  importó»** sobre un fichero cuyas filas ya no están.

**El dato que falta ya está escrito en la hoja.** El arreglo son unas ocho
líneas: recoger en `importacionesRecientes_` los `importId` que aparezcan en
filas `IMPORT_UNDONE` y saltarse los `BULK_IMPORT` que estén en esa lista. No
hay que borrar nada ni añadir ninguna columna.

**Y la cara que no se arregla con eso:** una importación deshecha **a medias**
(`more: true`, porque pasó de `MAX_BORRADO_POR_TANDA`) sí tiene filas vivas y
sí debe seguir en la lista. Así que la marca de «deshecha» tiene que ponerla el
último trozo, no el primero.

---

### 🔴 N-08 · **ENCONTRADO: no es lentitud, es nuestro propio guardia de cuota**

Jose mandó el registro de ejecuciones del momento exacto en que el fichero de
600 no cargaba, y ahí estaba, sin teoría de por medio:

```
12:31:40  processMovement  4.585 s  Completed
12:31:45  processMovement  1.112 s  Failed   ← y ocho más iguales
    Error: Too many requests — please wait a moment and try again.
        at requireQuota_(Code:2314:11)
        at processMovement(Code:3904:3)
```

**El mensaje es nuestro.** Lo lanza `requireQuota_('pm', auth.email, 240, 60)`:
240 llamadas por minuto y por usuario, para **todo** `processMovement`.

Y Jose aclaró lo que mata mi primera teoría: **todos sus ficheros son CSV**, y
el de 800 carga rápido mientras el de 600 no. Así que no es la conversión de
Excel ni el tamaño. Es que **llegó al tope**, y el tope no se mide como parece:

```js
if (n >= limit) return false;
cache.put(key, String(n + 1), windowSec);   // ← la cuenta vuelve a durar 60 s ENTERA
```

**Cada llamada que pasa renueva el plazo completo.** No es una ventana que se
desliza: es *«60 segundos de silencio y se borra»*. Mientras alguien siga
usando la app, **la cuenta nunca se reinicia** — se acumula. A cien llamadas
por minuto sostenidas, a los dos minutos y medio estás bloqueado sin haber
pasado de 240 en ningún minuto.

Y encima la pantalla **no dice nada**: se queda girando. Por eso Jose esperó
sin ver un error.

**Lo que NO hice, y es a propósito:** Jose dijo *"la 5 no hagas nada aún, hay
que verificar bien todo"*. Queda escrito y medido, sin tocar.

**Lo que yo propondría cuando toque, en este orden:**

1. **Que la ventana se deslice de verdad** (no renovar el plazo en cada
   llamada). Es el arreglo real y son dos líneas.
2. **Que la pantalla diga que está esperando por la cuota**, en vez de girar.
   Un tope que no se explica es indistinguible de una app colgada.
3. **Revisar si 240/minuto es el número correcto** ahora que hay operaciones
   masivas: importar, deshacer y restaurar hacen muchas llamadas seguidas por
   diseño, y el tope se escribió pensando en alguien tecleando movimientos.

---

### 🟠 N-09 · Al borrar y restaurar, la lista vuelve a la primera página

Jose: *"estoy restaurando movimientos para ver si regresan al orden justo de
donde se los borró pero no logro verlo, porque al borrar un movimiento la lista
se actualiza y se regresa a la pantalla más arriba, no completamente arriba
pero al final de la lista inicial."*

**Medido sobre su vídeo, fotograma a fotograma:** antes de la operación la
tabla decía **«300 of 1347 records»**; después, **«150 of 1347»**. O sea que
perdió las veces que había pulsado «Load 75 more».

La única línea que puede hacer eso es `_movPage = 1` dentro de
`_showMovementRows`, que es lo que corre **al restaurar desde la papelera**:
lleva a Movements, pliega la lista a la primera página y busca ahí la fila
devuelta. Es el mismo fallo que ya se arregló el 4/10 para el botón de histórico
—*"un botón que trae cosas no puede esconder las que ya estaban"*— y que a esta
función no se le aplicó.

**Y tiene una consecuencia peor que el salto**, que es justo lo que impide la
prueba que Jose quería hacer: si el movimiento restaurado cae **más allá de las
75 primeras**, `_spotMovementRows` no lo encuentra y la app dice *«those rows
are no longer in the history»* sobre una fila que sí está. **Por eso no logra
verlo.**

**El arreglo:** en vez de plegar a la página 1, **ensanchar hasta que la fila
buscada esté pintada**. Y envolverlo en `_repintarSinSaltar`, que ya existe y
es exactamente para esto.

---

## 📋 LO DEL 25/11 (tarde) — EL FALLO QUE LLEGÓ A SUS MANOS · v16.4

### 🔴 N-08 · La fila gris nunca apareció, y la prueba decía que sí

Jose, probando la v16.3: *"Pues no aparece. Al guardar el entry la ventana se
cierra, aparece el toast de guardando… y luego de varios segundos aparece la
fila de movimiento junto con el toast de los label en el mismo lugar que el
toast de guardando. **Nunca aparece la fila gris de carga.**"*

**La causa es de una línea.** `_filaFantasma` pedía
`document.getElementById('movBody')`, y **ese elemento no existe ni existió
nunca**: la tabla de movimientos se pinta dentro de `#tableContainer` y su
`<tbody>` no tiene id. Así que devolvía `null` en cada guardado, se salía por la
primera línea, y lo único que quedaba era el aviso de la esquina. Exactamente lo
que él describe, y durante **tres versiones** (v15.8, v16.0 → v16.3).

### 🔴 Y lo que de verdad hay que aprender, que no es el id

`test-cerrar-y-seguir` ejercita este mismo camino y **pasó en verde las tres
versiones**. Su DOM de mentira contesta a `getElementById` con un elemento para
**cualquier** id que se le pida. El doble contestaba lo que la prueba quería oír
mientras el producto no encontraba nada.

> **Es la cuarta vez este mes que un doble tapa un fallo del lado que no se
> ejecuta** —y la primera que llega a sus manos. Las otras tres las cacé yo
> (`originProject` que el escritor tiraba, la hoja `RESERVATIONS` muerta, el
> `movBody` de hoy). Esta no.
>
> **El arreglo de verdad no es la línea: es `tools/test-fila-fantasma.js`**, que
> **abre un navegador, guarda, y mira si la fila está en la pantalla** — con su
> alto, su ancho y su animación resuelta. Un DOM de mentira no puede decir si
> una fila apareció; sólo si se llamó a una función. Y eso es lo que llevaba
> midiendo.
>
> Su primera comprobación es, a propósito, que **`movBody` NO exista**: si
> alguien lo crea mañana, esta prueba lo dice en vez de dejar dos caminos
> posibles.

### ✅ Y el anillo de carga, que lo pidió en el mismo mensaje

*"El toast de guardando se vería mejor con un anillo de carga mientras se está
creando el entry."* Tiene razón, y el motivo ya estaba escrito en este archivo
cuando se cambió el ⏳ de los botones: **un icono quieto se lee como una
etiqueta, no como movimiento**, y moverse es lo único que un estado de «estoy
trabajando» tiene que hacer.

Es `.btn-spin`, **el mismo anillo de los botones**, no uno nuevo: se dibuja del
color del texto que tenga al lado. Dos anillos distintos en la misma app serían
dos cosas que tienen que parecerse sin que nada lo obligue.

### 🔧 Y tres rojas del BARRIDO que no eran del producto — el contenedor cambió

El contenedor de trabajo se reconstruyó a mitad de la sesión y se llevó por
delante tres cosas. Vale la pena dejarlo escrito porque **las tres parecían
fallos del producto y ninguna lo era**, y distinguirlo es la mitad del trabajo
de un barrido:

1. **Faltaban dos dependencias** (`acorn` y `jsqr`) y la carpeta `_site/`, que
   es un artefacto de compilación y no va en el repositorio. Cinco pruebas en
   rojo por eso. Reinstaladas y reconstruida; nada que arreglar en el código.
2. **El Chromium nuevo escribe el mismo valor con otro nombre.**
   `test-responsive-polish` exigía `alignItems === 'flex-start'` y la versión
   nueva serializa eso como **`flow-start`** — la escritura de la especificación
   moderna. La CSS no cambió, la alineación no cambió, cambió cómo la escribe
   el navegador.

   > Y el arreglo **no** fue un `!== 'center'`, que era el atajo fácil y el
   > equivocado: dejaría pasar un `stretch` o un `baseline`, que tampoco son lo
   > que Jose pidió. Se aceptan las dos escrituras de **ese** valor y nada más.

3. **Y una comprobación mía que se quedó huérfana en la v16.2.**
   `test-atar-la-entrega` buscaba el texto del AVISO de la v16.0 —*«this
   delivery already has its entry…»*— y la v16.2 sustituyó ese aviso por el
   cuadro que pregunta. O sea: llevaba dos versiones buscando una frase que la
   app ya no dice. Lo que defiende sigue igual —que la app DIGA algo en vez de
   dejarlo en silencio— sólo que ahora lo dice preguntando, y eso es lo que mide.

### 📋 Y la mudanza: `docs/LA-MUDANZA.md`

*"¿La app actualmente puede manejar el movimiento masivo de materiales entre
locaciones?"* **No** — hoy es un traslado por material y por estante, y la
cantidad se escribe a mano. Lo que falta es una cosa concreta, «vaciar un
estante en otro», y es mediana. **La buena noticia va primera en ese documento:
la app no le va a dejar romper nada**, porque borrar o renombrar un estante con
material dentro está bloqueado **en el servidor**.

Con el orden que yo seguiría para la mudanza de verdad, y las dos cosas que hay
que decidir dentro (qué pasa con las reservas y con las fotos de los estantes).

---

## 📋 LO DEL 25/11 — lo que Jose decidió, y lo que hay que hablar

### ✅ 1 · «Siempre vuelven a la bodega, haz el atajo pequeño» — v16.3

Su pregunta era si hay forma de reasignar sin hacer el return primero, *"como lo
que te dije que me parece mal tener que hacer un receiving y luego un entry si
es el mismo proceso pero en 2 estados"*. Contesté que para lo que **recibe** no
hace falta ningún return —el material está en un estante— y que el return sólo
hace falta si ya salió a una obra, porque la app lleva el «fuera» como **un
solo saco por material**, no por obra. Y ofrecí dos caminos. Eligió el pequeño.

**Hecho:** la ventana de reasignar pregunta **dónde están ahora**, y si vienen
de una obra escribe **tres filas en una escritura** — la devolución al estante
que se elija, y la pareja de la reasignación.

**Y la devolución se escribe DE VERDAD, no se salta.** Esas ventanas volvieron:
es un hecho del almacén, y es lo que hace que cuenten en los informes de sobras
que ya existen (`ORIGIN_PROJECT`). Lo que se quita es el **segundo viaje a la
pantalla**, no el dato.

**La devolución va primera, y el orden no es estético:** las filas de una tanda
se validan contra el stock en orden y cada una ve el efecto de la anterior. Si
la reasignación fuera primero, el almacén todavía no tendría esas unidades y la
propia app la rechazaría por falta de existencias — con razón.

### 🔴 2 · Y un fallo mío de la v16.1 que el barrido no vio

`reassignMaterial` pasaba `originProject` en sus dos filas —de qué obra venían
las unidades— y **el escritor de filas lo tiraba**: su lista decía sólo `RETURN`
y `EXIT`. La columna salía vacía.

**Lo tapó un doble mío.** `test-reasignar` comprobaba `sube.originProject` sobre
el **objeto que se le pasa** a `addMovementsBatch_`, no sobre la fila que acaba
en la hoja. El doble contestaba lo que la prueba quería oír mientras el producto
tiraba el dato.

> Es la tercera vez este mes que un doble tapa un fallo del lado que no se
> ejecuta. **El arreglo de la prueba importa más que el de la línea:** ahora
> levanta el escritor de verdad y mira la fila. `test-boneyard` también se
> actualizó, y de paso gana una comprobación nueva: que esa lista tenga
> **exactamente tres** tipos, para que no entre un cuarto por descuido.

El rastro legible nunca se perdió —el motivo de cada fila nombra a la otra y la
obra— pero la columna es la que sirve para agrupar, y estaba vacía.

### 📋 3 · M-04, la tercera rama: **no se va a hacer**

Jose, 25/11: *"esto lo dejamos como pendiente pero no creo que lo haremos."*
Queda escrito aquí y se sale de la lista de lo siguiente. Corregir un solo campo
desde el propio aviso era un atajo sobre algo que ya funciona: el aviso trae
**Fix**, la ventana vuelve con todo dentro, y eso ya resuelve el caso.

### 🔴 4 · PENDIENTE DE HABLAR · El incoming y su entrada como UNA sola cosa

Jose, 25/11: *"también anota que debemos hablar del incoming con entry como
parte de una sola cosa."*

**Es la misma queja que la del reassign y el return, y no es casualidad.** Lo
dijo así el 23/11: *"como lo que te dije que me parece mal tener que hacer un
receiving y luego un entry si es el mismo proceso pero en 2 estados."*

**Lo que hay hoy**, después de la v16.0 y la v16.2:

- El movimiento guarda **de qué entrega vino** y el enlace se ve en las dos
  direcciones.
- Corregir la entrega **ofrece** corregir la entrada, nombrando qué cambió.
- La revisión de datos lista las entregas que llegaron **sin** su entrada.

**O sea: ya no se pierden, ya no se desalinean en silencio, y ya se pueden
corregir las dos.** Lo que sigue siendo **dos pasos** es el momento de recibir.

**Lo que hay que hablar, y son preguntas de almacén, no de código:**

1. **¿Marcar una entrega como llegada debería CREAR la entrada directamente**,
   sin abrir el formulario? Hoy lo abre relleno y hay que guardarlo.
2. **Si sí: ¿qué pasa con lo que la entrega no sabe?** Una entrada necesita **en
   qué estante se puso** y **cuánto llegó de verdad**, y una entrega esperada no
   tiene ninguno de los dos. Si la app los inventa, inventa inventario.
3. **¿O al revés — una entrega esperada no debería existir como cosa aparte**,
   y ser un **estado** del material («pedido», «llegado», «en stock»)? Eso es un
   cambio grande y es la respuesta de fondo a lo que él está diciendo.

> **Mi lectura, para empezar la conversación:** lo que le molesta no son los dos
> pasos, es tener que **escribir lo mismo dos veces**. Y eso ya casi no pasa —el
> formulario viene relleno de la entrega. Lo que queda de verdad es el estante y
> la cantidad real, que son justo los dos datos que **sólo se saben delante del
> camión**. Si eso es así, el arreglo no es juntar las dos cosas: es que **el
> formulario pregunte sólo esos dos** y nada más, y se guarde de una. Pero esto
> lo decide él, y por eso está escrito como pendiente de hablar y no como plan.

---

## 📋 LO DEL 23/11 — tres cosas de Jose · v16.2

### ✅ 1 · «La app debe OFRECER corregir la entrada» — la decisión que faltaba

Jose, 23/11: *"quiero que cada vez que se corrija un incoming que ya tiene entry,
la app le dé al usuario la opción que diga ¿quieres corregir también la
entrada/entrada realizada de este material xxxx (se cambió x dato)? y el usuario
debe decir sí o no."*

**La v16.0 ató las dos cosas y se limitó a decirlo.** Mi razonamiento era que
propagar en cascada es la clase de cosa que parece obvia y luego sorprende, y
eso sigue siendo verdad — pero la conclusión que saqué era la mitad: no
propagar **sola**. Jose puso la otra mitad: **preguntar**. Decirlo y no ofrecer
nada deja el trabajo a medias en la pantalla de quien lo tiene que hacer dos
veces.

Hecho tal como lo pidió: el cuadro nombra el material y **qué cambió, de qué a
qué**, y tiene dos respuestas de verdad. Y **dos cosas que no se ofrecen**, que
es donde está el cuidado:

1. **Un dato que el movimiento YA tenía distinto.** Es su propio ejemplo: la
   entrega decía 24, la entrada guardó 22 porque llegaron dos rotas, y la
   entrega pasa a 25. El movimiento sigue diciendo 22 y **tiene razón**:
   ofrecer «ponlo a 25» sería ofrecer romper el único número correcto de los
   tres. Se dice que no se ofrece y por qué, que es distinto de callarse.
2. **La cantidad de una entrega repartida en varios movimientos.** Veinticuatro
   en tres estantes son tres filas y «pon 25» no tiene respuesta única.
   Repartirlo a ojo movería stock a un estante que nadie contó.

Y la escritura pasa por `modifyMovement`, la misma puerta que el formulario de
editar: ahí viven la comprobación de que la fila no se haya movido, el
recálculo del `MatID` y la línea de auditoría — con un motivo que **nombra la
entrega**.

> **Y una prueba mía que pasaba sin medir nada.** `test-atar-la-entrega`
> afirmaba *"en todo el camino de guardar una entrega no puede aparecer una
> llamada que modifique un movimiento"*, y siguió en verde después de que la app
> empezara a propagar — porque la llamada se fue a otra función. **Una prueba
> que mide dónde está escrito el código y no lo que el código hace**, que es el
> fallo que llevo meses cazando, esta vez en mí. Reescrita: ahora exige que
> `_propagarALaEntrada` se nombre **una sola vez** en la oferta y **detrás de
> `onConfirm`**, para que no pueda existir un camino que propague sin un sí.

### ✅ 2 · M-01, el resto: el Stock Dashboard en tarjetas

Con la refactorización que el plan pedía por escrito: **las reglas comunes a una
clase compartida**, no copiadas. Y lo que se ve con la tarjeta cerrada se dice
**al revés**: antes era una lista de once clases que esconder —una lista que
tenía que coincidir con el pintador, así que **una columna nueva habría
aparecido en una tarjeta cerrada**— y ahora cada pantalla declara qué manda en
`COL_TABLES`, el mismo registro del que salen sus columnas.

El riesgo estaba apuntado antes de escribir una línea: la barra de existencias
se dibuja con anchos en píxeles. `tools/test-tarjetas-de-stock.js` (36) abre
**tres teléfonos de verdad** y mide que no se desborde.

**Quedan Incoming y la papelera**, que son las pequeñas.

> **Y una prueba que medía a 760 px.** `test-stock-cat-column` comprueba que
> esconder la columna de categoría haga que la tabla **necesite** menos ancho
> —o sea, menos arrastre lateral— y abría el navegador a 760. Por debajo de 768
> el Dashboard es ahora tarjetas: la tabla pasa a `display:block` y **deja de
> haber columnas que repartan ancho**, así que `scrollWidth` dejó de medir lo
> que esa prueba promete. Se la movió a 1100, que es donde vive lo que mide. No
> se bajó el punto de corte para que la prueba cupiera.

### 📋 3 · Las cuatro ventanas de la captura — preparado, no hecho

Jose: *"hazlo"*. **Yo no puedo pulsar el botón en su hoja**, y decir «hecho»
habría sido mentir sobre lo único que importa: si su inventario quedó cuadrado.
Lo que hay es `docs/LAS-CUATRO-VENTANAS.md`: los números de la captura, qué
escribir en cada campo, el motivo redactado, y **qué tiene que salir después
para que lo compruebe él**.

### ❓ Y su pregunta sobre el reassign — contestada, sin tocar código

*"¿Debo hacer primero el return a una locación y luego el reassign?"* La
respuesta corta es **no, si el material está en la bodega** — que es el caso de
lo que recibe. La larga, y la propuesta, van en la respuesta del chat: no se
construye nada hasta que él decida.

---

## 📋 LO DEL 22/11 — «haz lo tuyo, todo» · v15.9 y v16.0

Jose, 22/11: *"Haz lo tuyo, todo, en el orden que quieras."* Lo mío era la lista
C del repaso del 19/11: H-09, la columna que ata la entrega con su entrada,
M-05, el resto de M-01, la tercera rama de M-04, y H-15 con H-11.

### ✅ v15.9 · H-09 — quitar un documento quita el fichero

Ficha entera en **H-09**, más abajo. En una línea: la ✕ mandaba el enlace a la
basura y dejaba el fichero en el Drive del cliente para siempre; ahora va a la
papelera de Drive, se avisa antes y se dice cuántos fueron. Y las fotos de
estante, que no se podían quitar y cuyo reemplazo dejaba la vieja suelta.

### ✅ v16.1 · M-05 — reasignar: estas unidades pasan a ser aquellas

Ficha entera en **M-05**, más abajo. En una línea: `TRANSFER` contesta «¿dónde
está?» y hacía falta algo que contestara «¿de quién es?». Dos filas atadas, el
coste viajando con las unidades, la reserva soltándose con nombre y motivo, y la
etiqueta ofrecida al terminar.

### Y cuatro pruebas que el tipo nuevo puso en rojo, las cuatro con razón

Ninguna era un fallo del producto, y vale la pena distinguirlas porque son dos
clases distintas:

**Dos medían la LETRA y ahora miden la intención.** `test-adjust` exigía
`=== 'ADJUST'` en los cuatro lectores de stock, y `test-project-cost` montaba
`renderProjectView` sin el ayudante nuevo. Lo que las dos defendían sigue en
pie —y más fuerte: ahora `test-adjust` exige que los cuatro lectores **pasen por
el predicado**, así que un quinto que volviera a escribir el tipo a mano se ve
aquí aunque acertara hoy.

**Y dos eran CUENTAS que tenían que subir.** `test-se-ve-al-guardar` cuenta las
pantallas que pintan lo guardado (tres → cuatro) y
`test-borrar-y-editar-se-ven` las operaciones que aplican las cifras del
servidor (cinco → seis). Las dos subidas van **con la razón escrita**, que es
toda la diferencia entre crecer y desbordarse: dejarlas como estaban
prohibiría que la app tuviera una operación más, y ponerlas en `>=` dejaría de
avisar el día que una se olvide.

### ✅ v16.0 · La entrega y su entrada, atadas — niveles 2 y 3

Es la propuesta de `docs/LO-QUE-TIENE-QUE-CUADRAR.md`, ejecutada en el orden que
decía: **atar primero, notar después, propagar nunca por ahora.**

**Lo que se ató.** Un movimiento guarda de qué entrega vino, en una columna al
final de la hoja (`FROM_INCOMING`, «From Delivery»), por el mismo patrón y el
mismo motivo que `IMPORT_ID`: cada índice de `AC` es una posición en la que
alguna hoja ya tiene datos, así que una columna nueva se añade al final o le
corre los datos a todos los clientes.

**Y va en TODAS las filas de la tanda, no sólo en la primera.** Una entrega de 24
ventanas repartida en tres estantes son tres movimientos, y los tres vienen de
ella. Los documentos y el aviso por correo sí van sólo en la primera —son cosas
que pasan una vez—; la procedencia no es un suceso, es un hecho de cada fila.
Ponerla sólo en la primera habría hecho que «¿tiene esta entrega su entrada?»
dependiera de cuál de las tres se mire.

**Lo que se nota.** `runDataQualityScan` tiene dos familias nuevas: entregas
llegadas sin entrada detrás, y reservas que apartan un material sin un solo
movimiento. Y van **delante** de las de ortografía en la lista: una es stock sin
contar, la otra un informe algo más feo.

**Lo que NO se propaga, y es la mitad del trabajo.** Corregir una entrega no
toca su movimiento. `FROM_INCOMING` tampoco está en la lista blanca de campos de
`modifyMovement`, que es la garantía que enseñó a pedir H-22. Al guardar una
entrega que ya tiene entrada, la app lo dice y ofrece enseñarla.

> **Si la entrega decía 24 y el movimiento guardó 22 porque llegaron dos rotas,
> cambiar la entrega a 25 no debe poner 25 en el movimiento: el almacén tiene
> 22.** Y esa cantidad ya movió el inventario. Decide quien sabe si llegaron 22
> o 25.

### 🔴 Y una decisión que el análisis no tenía: el silencio

La revisión **no dice una palabra de entregas** mientras ningún movimiento lleve
la columna.

Una entrega marcada como llegada antes de la v16.0 no tiene a nadie
apuntándola, y eso **no** es «le falta la entrada»: es «no se puede saber desde
aquí». Sin ese silencio, el primer barrido de Jose le habría listado cien
entregas viejas como pendientes — y **una revisión que miente cien veces la
primera vez no se vuelve a abrir.** Es la comprobación más importante de
`test-atar-la-entrega.js`, y es un silencio.

Cuando ya hay algo atado, una entrega sin dueño se busca además por parecido
—mismo material y misma cantidad, **y sólo entre las entradas que no son ya de
otra entrega**— para poder decir «probablemente se entró a mano, míralo» en vez
de empujar a nadie a meter una segunda entrada de lo mismo.

### 🔴 Y un fallo mío que cazó una prueba de hace semanas

La familia nueva de reservas huérfanas leía la hoja **`RESERVATIONS`**. Está
muerta desde la v10 —las reservas de verdad viven en `MATERIAL_LOCKS`— y sólo se
sigue creando por si algún cliente escribió filas a mano. O sea: habría listado
huérfanas de una hoja que nadie usa y **no habría mirado una sola reserva
real**, dando la impresión tranquilizadora de que no hay ninguna.

Lo cazó `test-reservas`, que cuenta **cuántos sitios del servidor nombran esa
hoja**, con esta razón escrita encima: *"nadie vuelve a LEER esa hoja para
calcular nada; es lo que impide que dentro de un año haya otra vez dos fuentes
para el mismo número"*. La cuenta subió de uno a dos y la prueba se puso en
rojo. Es exactamente el trabajo que esa comprobación existe para hacer.

### 🔧 Y un fallo del andamio que llevaba ahí desde siempre

`A.constantes` pedía que la declaración **terminara** en `;`. Media docena de
constantes de este proyecto llevan un comentario al lado:

```
var DQ_MAX_FINDINGS = 150;    // un primer barrido daría miles
```

Esa línea no termina en `;`, así que la búsqueda perezosa seguía hasta la
siguiente que sí, **dentro de otra función 200 líneas más abajo**. Devolvía un
trozo de código cortado por la mitad y lo que reventaba era el
`vm.runInContext` de la prueba, con un «Unexpected end of input» que no señalaba
a nada. Arreglado, y ahora **comprueba que lo extraído sea código entero** antes
de devolverlo: una extracción a medias es la peor clase de fallo de un andamio,
porque no miente sobre el producto, miente sobre sí misma.

---

## 📋 LO DEL 18/11 · N-08…N-13 ✅ **v15.8** *(N-13 cerrada el 25/11; N-12 sigue esperando)*

### 🔴 N-08 · Siete segundos de silencio después de guardar — y la idea del arreglo es de Jose

Jose: *"al guardar un entry la ventana se cierra, lo que yo quería, pero por
casi 6 o 7 segundos no hay feedback… no se sabe si se guardó o simplemente se
perdió el movimiento."*

**Es la mitad que le faltaba a M-04.** Cerrar la ventana devolvió la pantalla y
se llevó la única señal que había: la rueda del botón, que vivía dentro de la
ventana. **Siete segundos de silencio no se leen como «está trabajando», se
leen como «no pasó nada»** — y lo que hace una persona entonces es guardar otra
vez.

**Y la solución la propuso él:** *"¿es posible crear una sombra o un loading de
un movimiento en la lista hasta que el movimiento real aparezca?"* Sí, y es
mejor que un aviso: **pone la espera donde la persona está mirando**. Un aviso
en una esquina dice «algo pasa»; una fila gris en el sitio exacto donde va a
aparecer la de verdad dice **qué** pasa y **dónde** va a terminar.

Van las dos cosas, porque contestan preguntas distintas: la fila dice «tu
movimiento está en camino», el aviso dice «la app está ocupada». Y si el
guardado se lanzó desde Incoming, la lista ni se ve — ahí el aviso es lo único.

### 🟡 N-09 · La ventana de entrada arrastraba a otra pestaña

*"La ventana de entry debería aparecer sobre la pestaña de Incoming y luego
sólo cerrarse para continuar."* Y no hacía falta cambiar de pestaña para nada:
**el formulario es una ventana flotante**, no vive dentro de Movements.

### 🟡 N-10 · El diálogo ofrecía una salida y el aviso ofrecía dos

*"Si la ubicación que se ingresa no está creada (y me da la opción para crearla
antes de guardar), ¿por qué no puede darme la opción de crearla al intentar
guardar?"* **Incoherencia nuestra:** el aviso de mientras se escribe ofrece
«Use A» y «+ Create M»; el diálogo del guardado ofrecía sólo la primera. Que
haya un estante parecido no significa que sea el que se quería.

Y crear **se extrajo a `_crearUbicacionYSeguir`**: ahora lo ofrecen dos
diálogos, y copiarlo serían dos sitios que tienen que crear igual sin que nada
lo obligue — uno se olvidaría de actualizar la lista local, que es el detalle
que evita chocar otra vez con lo mismo.

### 🟠 N-11 · Básico enseñaba el panel de stock bajo entero

Con captura: en **Acopio Básico** la ventana de stock bajo listaba los 99
materiales en cero.

**Y hay una razón por la que esconderlo no basta, que Jose mismo señaló:** su
copia de Básico salió de la hoja del almacén, así que **trae los mínimos ya
guardados**. Esconder el panel dejaría los datos dentro, invisibles, y
reaparecerían el día que alguien pase a Pro. **Apagado y a la vista es lo
honesto:** se ve que existe, se ve que no es suyo todavía, y se dice qué es.

Con la maquinaria que ya existía (`_basicApagarZona`).

**Y aquí me equivoqué, y lo cazaron dos pruebas el mismo día.** Le escribí una
oferta nueva, `stockbajo`, con el título **palabra por palabra** igual que el de
`minimos`, que existía desde hacía versiones y es la misma función: elegir qué
materiales vigilar y con qué mínimo. **Dos ofertas para una cosa es el fallo de
siempre de este repositorio** — dos sitios que tienen que decir lo mismo sin que
nada lo obligue. `test-candados-hablan-de-lo-mismo` avisó de que la oferta nueva
no la enseñaba ningún candado y `test-ediciones-coinciden` de que no estaba en
la landing. Las dos tenían razón por el mismo motivo: no había que añadirla.

El arreglo deja **una sola lista**: el panel entró en `BASIC_PRO_ZONAS`
(`stockDetailPanel: 'minimos'`) y la franja de aviso toma la clave **de ese
mapa**, no escrita otra vez. La franja no está en el mapa a propósito: su texto
se escribe al pintar, así que en el archivo su `<div>` está vacío y la prueba
que comprueba que cada zona «hable de lo mismo» que su oferta no tendría nada
que leer.

### 🟡 N-12 · Borrar un material no refresca la ventana de Materiales — PENDIENTE

*"Al eliminar un material que está solo en una locación, la ventana de
Materiales en Settings no se actualiza en tiempo real, lo que no permite
eliminar la locación inmediatamente."*

**No lo he arreglado porque no sé por qué camino lo borró**, y el 25/11 dijo que
**ya no se acuerda**. Así que lo reformulo para que se pueda contestar sin
recordar aquel día — o se cierra.

**Por qué hace falta saber el camino.** En la pestaña de Materiales **no hay
ninguna acción de borrar un material entero**. Lo que hay es:

| Camino | Qué hace |
|---|---|
| **Materiales → borrar sus movimientos** | Los manda a la papelera. El material deja de tener stock pero **sigue en la lista** |
| **Movements → 🗑 en una fila** | Lo mismo, de uno en uno |
| **Ajustes → Locations → borrar la locación** | **Bloqueado** si todavía tiene material |

Y la queja era que **la ventana de Materiales no se refresca**, lo que no deja
borrar la locación a continuación. Eso encaja con el primer camino: borras los
movimientos, el stock baja a cero, y la lista de Materiales sigue enseñando el
material con su estante — así que al ir a borrar la locación, la app dice que
todavía tiene material.

**Si fue eso, es el patrón D de `docs/LO-QUE-TIENE-QUE-CUADRAR.md`:** dos
pantallas que leen lo mismo y sólo una se repinta. Y el arreglo es pequeño.

**Lo que hace falta para arreglarlo con seguridad:** que vuelva a pasar una vez
y me diga qué botón pulsó. **Si no vuelve a pasar en la mudanza —donde va a
borrar estantes de verdad— se cierra**, porque arreglar a ciegas una pantalla
que se repinta es la forma de romper la que sí funcionaba.

### ✅ N-13 · «El icono y botón de las notificaciones desapareció» — **CERRADA**

> **Jose, 25/11: *"con una entrega llegada sin entry sí aparece, entonces creo
> que está bien."*** Era lo que dije: la campana se esconde sola cuando no hay
> nada que contar, y aparece en cuanto lo hay. Nada que arreglar.

Jose, 19/11: *"algo para anotar, el icono y botón de las notificaciones
desapareció, ¿qué pasó?"*

**Lo miré en el historial: esa campana no ha cambiado desde la v9.22**, y las
dos reglas que la esconden son de entonces y son a propósito:

1. **Sólo existe en pantallas de 900 px o menos** — teléfono y tableta. En el
   ordenador lo mismo se enseña como **el montón de tarjetas de la esquina de
   abajo a la derecha**, que se abre al pasar el ratón. La campana nació porque
   el montón necesita ratón y el dedo no lo tiene.
2. **Y aun en el teléfono, se esconde sola cuando no hay nada que contar**
   (`_syncCfgBell` → `visibility:hidden` si el total es 0). La cuenta son tres
   cosas sumadas: proveedores u obras que no están en tus listas, avisos del
   sistema, y entradas pendientes de una entrega que ya llegó.

**Así que lo más probable es que no haya desaparecido, sino que no haya nada
dentro** — y eso es correcto: una campana con un 0 enseña a no mirarla.

**Pero hay una tercera posibilidad que no puedo descartar yo**, y es la que
convierte esto en un fallo: si lo que falta es el cuadro de *«Send notification
email»* **dentro de la ventana de entrada**, eso es otra cosa — ese cuadro sólo
sale en las entradas, y en Básico se ve apagado a propósito. Preguntado cuál de
las dos es.

**Lo que NO es:** nada de la v15.5 a la v15.8 toca la campana ni el montón.

### 📋 Y el análisis que pidió: `docs/LO-QUE-TIENE-QUE-CUADRAR.md`

*"¿Cómo podemos manejar la edición entre cosas que están interconectadas? Busca
qué otras cosas así hay en la app."* Siete parejas, ordenadas por lo que duele.
La respuesta corta: **atarlas primero (una columna que diga de dónde vino), que
la app lo note después, y propagar sólo entonces** — propagar ahora obligaría a
adivinar qué movimiento corresponde a qué entrega, y adivinar mal ahí es editar
el movimiento equivocado.

### Y tres pruebas afirmaban el comportamiento anterior

`test-arrived-to-entry` y `test-lo-del-16-11` exigían que abrir la entrada
**cambiara** a Movements — justo lo que Jose pidió quitar. Y
`test-ubicacion-que-no-existe` exigía que crear la ubicación estuviera escrito
**dentro** de `_ubicacionDesconocida`, que es exigir un sitio y no un
comportamiento. Las tres actualizadas con el motivo escrito.

### 🔴 Y cuatro pruebas llevaban rojas sin que nadie lo supiera — y una era un dato mal

Antes de cerrar la v15.8 corrí **las 211**, no las de la tanda. Salieron cuatro
rojas, y ninguna la había roto esta versión:

**1 · `test-novedades` — la ventana de novedades anunciaba la v14.9.** Nueve
versiones atrás. Esa lista **viaja dentro del archivo** para que funcione sin
internet, y eso mismo es lo que la deja atrás: sólo cambia cuando alguien
escribe la entrada nueva. La prueba que comprueba que la primera entrada sea la
versión que el cliente tiene puesta **llevaba roja desde la v15.0**. No es un
detalle: es lo que la app le cuenta al cliente de sí misma al abrirla. Reescrita
la ventana con las cuatro últimas de verdad (15.8, 15.7, 15.6, 15.5).

**2 · `test-seleccion-viva` — reventaba, no fallaba.** La caja de pruebas monta
un trozo de `renderMovements` y le pasa un DOM de mentira; la v15.3 y la v15.4
le añadieron dos llamadas que necesitan un navegador
(`_sincronizarTarjetasMov`, `_sincronizarBotonFiltros`) y la caja no las tenía.
Arreglado como ya hacía el propio archivo con `_fijarMinTabla`: se quitan del
trozo **exigiendo que estén**, para que el día que cambien de nombre la prueba
lo diga en vez de morir por otra cosa.

**3 y 4 · `test-escala` y `test-espaciado` — los dos contadores de deriva.**
Éstos no los he tocado, y te lo cuento aparte porque **es una decisión tuya**:
cuentan cuántos tamaños de letra y cuántas distancias quedan escritos a pelo en
vez de por token, con un tope que es *el número real del día que se ordenó*.
Hoy: **41 tamaños con tope 40**, y **48 distancias con tope 46**. Se pasaron
solos, un valor cada pocas versiones, que es exactamente el fallo que esas dos
pruebas existen para impedir — sólo que nadie las estaba corriendo.

> **Lo que de verdad enseña esto, y es lo peor del día:** tener 211 pruebas no
> sirve de nada si lo que se corre son las de la tanda. Las cuatro llevaban
> rotas entre una y nueve versiones. **Desde esta versión el barrido completo va
> antes de cada commit de versión**, no las de la tanda.

---

## 📋 LO DEL 18/11 · N-07 ✅ **v15.7**

### 🟠 N-07 · El estante malo: preguntado tarde, y la respuesta tirada

Jose, probando la v15.6: *"debemos mejor hacer que no se cierre la ventana si
no hay una locación real; la ventana se cierra y por varios segundos no pasa
nada hasta que aparece un popup. Y al seleccionar la otra locación, sólo vuelve
a abrir la ventana y me dice a mí que cambie la locación, lo que no tiene
sentido si ya me hizo elegir otra."*

**Dos fallos distintos en la misma frase, y los dos míos.**

**(a) Se preguntaba tarde.** El único que sabía que el estante no existía era el
servidor, así que el camino era: cerrar → viajar → volver → preguntar. Varios
segundos por algo que **esta pantalla ya sabía**: la lista de ubicaciones está
en memoria desde que la app abre. Ahora se comprueba antes de mandar.

> **Y entra por `_errorConocido`, no por `_ubicacionDesconocida` a pelo.**
> `test-ubicacion-avisa` lo prohíbe expresamente —*«la copia de la lista es lo
> que falló y no debe volver»*— y su motivo sigue siendo válido. Que la
> comprobación sea local no la autoriza a saltarse la única puerta; al
> contrario. Lo que sí hubo que relajar es el `=== 3` de esa prueba: era un
> sustituto de lo que de verdad importa —que **cada** camino de guardado pase
> por la cadena, que se comprueba aparte— y clavado a tres castigaba justo lo
> que esa prueba quiere.

**(b) Elegir no contaba como contestar.** `_ponerUbicacion` conocía **cuatro
campos por su id**: los de la ventana simple y los de editar. El formulario de
entrada con varios materiales no usa ninguno — sus estantes son `.loc-rack`
dentro de `#mat-locs-N`. Así que para la pantalla donde más se usa no encontraba
nada y caía a su última línea: *«Type A5A in the location box and save again»*.
**Eso es literalmente lo que Jose leyó.** Ahora busca el campo que de verdad
tiene el valor rechazado, y al ponerlo, guarda.

**Una lista de ids es una lista que hay que acordarse de ampliar.** Es el mismo
patrón que `_equisMedir` el 17/11 y que `.toolbar` el 16/11: tres versiones
seguidas, tres listas que había que mantener a mano.

### 🔴 Y una prueba llevaba roja desde la v15.2 sin que yo lo supiera

`test-entry-todo-corre` monta `submitMultiEntry` en su propio contexto. M-04 le
añadió dependencias —`_cerrarYSeguir`, `_enVuelo`, `_fallóDespuésDeCerrar`— y
**no la corrí al publicar aquella versión**. Ha estado en rojo cinco versiones.

**Lo que esto dice de mi forma de trabajar, y queda escrito:** corro los
vecinos que se me ocurren, y los que se me ocurren son los que tocan la misma
pantalla. Ésta toca la misma *función*, que es un vecindario distinto y más
difícil de ver. Para las versiones que cambian un camino de guardado, el barrido
tiene que ser por nombre de función, no por pantalla.

### 📋 Y una corrección a lo que le dije a Jose

Le dije que las 55 unidades de `LGI-DE-TOWNHOME2` había que meterlas a mano. Él
avisó: *"el inventario ya cuenta los 55"*. **El consejo estaba mal.** En Acopio
el stock es la suma de los movimientos, así que si los cuenta, la entrada
existe. Hacer otra habría sumado 55 que no llegaron.

Los pasos correctos, en `docs/LAS-55-UNIDADES.md`. Y la regla: una cuenta que no
cuadra se corrige con **ADJUST**, nunca con una entrada nueva — una entrada dice
«llegó material», y eso sería mentira sobre lo que pasó.

---

## 📋 LO DEL 17/11 · N-05 y N-06 ✅ **v15.6**

### 🔴 N-05 · Un error del formulario sin formulario — y una entrada perdida

Jose, probando la v15.5: *"salió un mensaje que decía que la locación no existe
y que la cambie, pero no apareció la ventana para hacerlo."*

**Es un fallo que metí yo en la v15.2 con M-04**, y es el riesgo exacto que
había escrito al proponerlo. Desde entonces la ventana se cierra al mandar —
pero `_errorConocido` y el aviso de posible duplicado **fueron escritos
suponiendo que sigue abierta**: corrigen campos, bajan cantidades y ofrecen
reintentar sobre un formulario que ya no se ve.

**Y no quedó en un estorbo.** En sus capturas, `LGI-DE-TOWNHOME2` figura en
Incoming como llegada el 21/10 con 55 unidades, y **no existe ni en Movements
—ni en el archivo, que también se buscó— ni en el stock**. El material está en
el almacén y el sistema no lo sabe. Eso es lo que cuesta cerrar una ventana
antes de saber si hay algo que corregir en ella.

**La regla que faltaba, y ahora está escrita en un solo sitio:**

| | |
|---|---|
| Error **de los datos** | La ventana **vuelve sin preguntar**, con todo dentro |
| Error **del entorno** | Se queda cerrada, con **Retry** en el aviso |

**Y se quita la rama de «Fix»** que M-04 había puesto en el aviso: lo que
ofrecía ahora ocurre solo. Código muerto que ofrece algo ya hecho es peor que
no tener nada.

> **La prueba también estaba mal, y lo estuvo un rato:** mi primera versión
> repetía la regla nueva a mano dentro del navegador, así que habría dicho «ok»
> con el producto roto — comprobaba mi copia de la regla, no la regla. Ahora
> rellena el formulario, lo manda y el servidor contesta `UNKNOWN_LOCATION`,
> que es lo que le contestó a Jose.

### 🟡 N-06 · El motivo de la edición medía 203 px de los 689 que había

**Y es el mismo patrón que M-06, dos versiones atrás.** `_ponerEquis` envuelve
cada campo en un `span.tiene-x` para ponerle su ✕, y `_equisAncho` decide si
ese envoltorio ocupa todo el ancho **midiéndolo**. Un campo escondido no se
puede medir, así que queda apuntado como pendiente y el envoltorio se queda
encogido — y `.edit-reason-box textarea{width:100%}` sí se aplicaba: el 100 %
era de un envoltorio de 203 px.

El re-medido ya existía y se llamaba en **dos sitios**: al cambiar de pestaña y
al abrir la ventana de movimientos. **La de editar no estaba en la lista**, ni
ninguna otra, y cada ventana nueva habría heredado el olvido.

Ahora cuelga del observador que ya vigila cuándo se abre una ventana — **ahí no
hay lista que mantener**: abrirse es abrirse.

---

## 📋 LO DEL 16/11 — LAS CUATRO DEL VÍDEO · N-01…N-04 ✅ **v15.5**

### 🔴 N-01 · Una entrega que ya llegó volvía a pedir su entrada — y se podía duplicar

Jose, con vídeo: *"al editar un incoming que ya llegó, aparece otra vez la
opción de hacer el entry, y se puede volver a hacer un entry que ya se hizo."*

**La causa cabe en una línea:** `saveIncomingItem` preguntaba
`payload.status === 'Arrived'` cuando lo que hay que preguntar es **si acaba de
pasar a Arrived**. Son cosas distintas y sólo una justifica crear la tarjeta de
«llegó y falta su entrada».

Con la pregunta mal hecha, **cada guardado de una entrega ya llegada —aunque
sólo se corrigiera una nota— creaba otra tarjeta**, y desde ella un movimiento
duplicado. Medido contra el código anterior: `{antes: 0, despues: 1}` y el
formulario de entrada abriéndose solo.

**Esto no es un fallo de pantalla: son unidades que el almacén cree tener y no
tiene.** Es el único de los cuatro que puede costar dinero.

**Arreglado en dos sitios, y los dos hacen falta:** el estado de antes se lee de
la lista en memoria y la tarjeta sólo nace en la transición; y el ofrecimiento
se esconde al abrir, porque *decirlo antes vale más que impedirlo después*.

> **Y la primera versión del arreglo rompió `test-arrived-to-entry`**, que
> levanta estas funciones sueltas para ejecutarlas: usé una variable global y
> allí no existe. El dato vive ahora **en la propia fila** (`data-ya-llego`).
> Una función que depende de una variable suelta sólo funciona dentro del
> archivo entero.

### 🟡 N-02 · Hacer la entrada desde Incoming devolvía a Movements

El formulario de entrada vive en Movements, así que abrirlo desde Incoming
cambia de pestaña — y al guardar, la app se quedaba donde estaba el formulario
y no donde estaba la persona. Descargar un camión son varias entregas seguidas.

`_entryFromIncId` ya existía y dice exactamente lo que hacía falta saber: este
formulario venía de una entrega.

### 🟡 N-03 · El comentario al editar medía 47 píxeles

Línea y media, y lleva así mucho tiempo. Es donde se escribe *«dos cristales
venían rayados, el transportista lo firmó»*, y escribir eso por una rendija
hace que no se escriba. Ahora 108 px y estirable.

### 🟡 N-04 · La cabecera crecía a mitad de sesión

Jose: *"al guardar el edit cambia el fondo de la app, el header, ¿por qué?"*.

**Y guardar no lo causó; sólo coincidió.** El logo de la empresa se pide con
`_fetchPrivateFile`, **la misma cola estrangulada por la que pasan las
miniaturas de documentos**. En una pantalla con adjuntos, el logo —que es la
cabecera— espera su turno detrás de ellas. Al guardar, la recarga silenciosa lo
vuelve a pedir y esa vez la cola está vacía: llega, y la cabecera da el salto.

**El arreglo usa algo que ya existía y no se estaba usando:** el logo ya se
guardaba en `localStorage` para la pantalla de bienvenida. Ahora se pinta ése de
entrada y la petición de verdad lo sustituye en silencio.

**Lo que NO arregla, y queda dicho:** la primera vez en un navegador nuevo no
hay nada recordado, así que ahí el logo sigue llegando cuando llega. Para eso
hace falta reservarle el sitio o sacarlo de esa cola.

### 📋 Y desde hoy, `docs/QUE-REVISAR.md`

Jose: *"de aquí en adelante dame lo que tengo que revisar cada vez que hagas un
cambio o arreglo."* Un documento por versión con qué hacer, qué tiene que pasar
y qué sería el fallo — **y sólo lo que no puedo comprobar yo**.

---

## 📋 LO DEL 13/11

### ✅ M-05 · Material que se usa en otra obra — **HECHO en la v16.1**

Jose, 13/11, con una captura de tres movimientos (`PAT.SEI902` y `MH 145`):

> *"Fueron transferidas desde un material reservado a una locación donde estaba
> otro material. Eso lo hice yo porque el material reservado se debía usar en
> otro proyecto y está bien, pero el problema es que en el sistema esas
> ventanas transferidas aún aparecen con el otro nombre y no son parte completa
> del otro proyecto nuevo que se les asignó. Al momento de transferir un
> material y usar un material en otro proyecto deben pasar a ser parte de ese
> proyecto, pero debemos poder tener trazabilidad para saber de dónde vinieron
> esas ventanas, así se disminuyen de un lado y se suman en otro lado, y
> también cambian de nombre."*

**Lo que pasó de verdad, en el almacén:** unas ventanas pedidas y reservadas
para una obra se montaron en otra. En el mundo físico eso es normal y pasa
todas las semanas.

**Lo que la app registró:** un `TRANSFER` de 4 unidades de `B2A` a `A3A`. Y eso
es **todo lo que sabe**. Para el sistema esas ventanas siguen llamándose
`PAT.SEI902` y siguen siendo de su obra; lo único que cambió es el estante.

#### La distinción que lo explica, y es la que hay que hacer antes de construir

**`TRANSFER` contesta «¿dónde está?». Esto contesta «¿de quién es?».** Son dos
preguntas distintas y hoy sólo hay un botón, así que la segunda se está
respondiendo con la herramienta de la primera. Por eso el resultado es correcto
en el estante y falso en la obra.

> Es el mismo patrón de siempre: **dos cosas que tienen que coincidir —lo que
> hay en el pallet y lo que dice el sistema— y nada lo obliga.**

#### Lo que yo construiría

**No un `TRANSFER` mejorado: un movimiento nuevo**, porque lo que ocurre son
dos cosas a la vez y una sola fila no puede contarlas.

| | |
|---|---|
| **Nombre** | `REASSIGN` — «estas unidades pasan a ser aquellas» |
| **Qué escribe** | **Dos filas atadas**: una que resta en el material de origen y otra que suma en el de destino, con el mismo `REASSIGN_ID` |
| **Qué pregunta** | De qué material salen · a qué material entran · cuántas · a qué obra · por qué |
| **Trazabilidad** | La fila de destino dice **«came from PAT.SEI902 · <obra vieja>»** y la de origen **«went to MH 145 · <obra nueva>»**. Las dos se leen solas, sin ir a buscar la otra |

**Y cuatro cosas que no se pueden olvidar, cada una por un motivo concreto:**

1. **El coste viaja con las unidades.** El coste va estampado por fila
   (C-01), así que las unidades que se mueven tienen que llevar **su** coste al
   material nuevo, no el coste medio del nuevo. Si no, mover material barato a
   un material caro **inventa dinero**, y al revés lo destruye.
2. **La reserva de origen tiene que soltarse.** Si esas 4 unidades estaban
   reservadas para la obra vieja, seguir reservándolas después de montarlas en
   otra casa es una mentira que va a hacer que alguien no pueda sacar material
   que sí tiene.
3. **La etiqueta del pallet sigue diciendo el nombre viejo.** Es W-05 otra vez
   y es físico: hay que ofrecer **reimprimir la etiqueta** al terminar, o
   alguien va a buscar `PAT.SEI902` donde ahora pone otra cosa.
4. **No se borra nada, nunca.** Las tres filas de la captura de Jose se quedan
   donde están. `REASSIGN` añade, no reescribe — igual que todo lo demás en
   esta app.

#### Lo que hay que decidir antes, y es una pregunta de almacén, no de código

**¿Qué pasa con las que ya se movieron?** Las de la captura ya están en `A3A`
con el nombre viejo. Hay dos caminos y no es mío elegir:

- **Dejarlas.** El histórico queda como ocurrió y `REASSIGN` sólo rige de aquí
  en adelante.
- **Reasignarlas a mano**, una vez, con el movimiento nuevo — lo cual deja
  constancia de la corrección y cuadra el inventario de las dos obras.

Yo haría el segundo **sólo para estas tres**, y con Jose delante.

**Tamaño:** es de los grandes. Toca el servidor (movimiento nuevo, costes,
reservas), la pantalla (un formulario que pregunta por dos materiales), las
etiquetas y las pruebas.

---

### ✅ CÓMO QUEDÓ, v16.1

Se construyó tal como está escrito arriba: `REASSIGN`, dos filas atadas, el
coste viajando, la reserva soltándose y la etiqueta ofrecida. Y tres decisiones
que no estaban en el plan y merecen quedar:

**1 · Su aritmética de stock es la del AJUSTE, y vive en un solo sitio.** Hay
cuatro lectores de stock en el archivo, y uno lo dice por escrito: *"los cuatro
tienen que coincidir o LIVE_STOCK se separa de lo que dice el barrido completo,
y la diferencia sólo aparece como un cajón de estante que lee mal y en
silencio."* Así que el tipo nuevo no se añadió cuatro veces: se añadió en
`cuentaComoAjuste_`, y los cuatro preguntan ahí. Un `mt === 'ADJUST' || mt ===
'REASSIGN'` repetido cuatro veces es literalmente el fallo de siempre de este
repositorio.

**¿Y por qué la del ajuste?** Porque en una reasignación **nada salió
físicamente del almacén**: las ventanas siguen en el mismo estante. Con la
aritmética de `EXIT` aparecerían montadas en una obra; con la de `WASTE`,
tiradas. Las dos serían mentira, y las dos las vigila la prueba.

**2 · Pero en la pantalla es un tipo PROPIO**, con su insignia ámbar y su
opción en el filtro. Lo que el tipo de movimiento cuenta es **qué pasó**, y
registrar «estas unidades pasaron a ser de otra obra» como «se corrigió una
cuenta» sería la app mintiendo sobre lo que pasó — y la auditoría es justo lo
que Jose pidió.

**3 · La trazabilidad no depende de ningún puntero.** Cada fila **nombra a la
otra en su motivo** (*«Reassigned to MH 145 · LAKESHORE»* / *«Reassigned from
PAT.SEI902 · TOWNHOME 2»*), así que las dos se leen solas. El puntero
(`FROM_MOV`) se escribe además, para la máquina, **después** de la escritura
—porque los nombres de movimiento se reparten dentro del guardado— y si eso
falla no se pierde nada importante: las dos filas están, el stock está bien y el
rastro legible sigue ahí. **El orden del fallo va en la dirección segura.**

Y la reserva se suelta **antes** de escribir nada, por lo mismo al revés: si se
escribiera primero y soltar fallara, quedaría material reasignado con una
reserva encima apuntando a una obra que ya no lo tiene.

**Sigue abierto, y es pregunta de almacén:** qué hacer con las tres filas de la
captura, que ya están hechas. Preguntado en `docs/QUE-REVISAR.md`.

`tools/test-reasignar.js` (67) **corre el motor de stock de verdad** con los
números de la captura: 10 → 6, 6 → 10, las dos en el mismo estante, 16 en la
bodega antes y 16 después, nada en obra y nada desperdiciado.

---

## 📋 LO DEL 12/11

### 🟡 W-08 · Una entrega con rango de fechas se repite en cada día del rango

**Encontrado montando las capturas, no buscándolo** — que es como se encuentran
las cosas de verdad.

Una entrega de Incoming puede tener `dateMode: 'window'`: *«entre el 16 y el
20»*, que es lo que contesta un proveedor cuando no se compromete. La tira de
**This Week's Expected Arrivals** la pinta **en los cinco días**, con su
cantidad entera cada vez y sin nada que diga que es la misma.

Medido con una sola entrega de 12 espejos del 16 al 20: la semana enseñaba
**MON 12 UNIT · TUE 12 UNIT · WED 12 UNIT**, y los otros dos días caían fuera
de la pantalla. Quien lo mire cuenta 36 espejos que no existen.

**Y la intención es buena**, que es lo que lo hace una decisión y no un
descuido: no se sabe qué día llega, así que aparece en todos los posibles. El
fallo es que **no lo dice**. Una ficha idéntica repetida cinco veces no se lee
como «uno de estos días», se lee como cinco entregas.

**Lo que yo haría:** la misma ficha, pero marcada — `12 UNIT · one of Nov 16–20`
en la ficha, y el color de fondo más flojo que el de una fecha firme. Es un
cambio pequeño y no toca los datos.

**Dónde:** la tira de la semana en Incoming; `dateMode` y `estDateEnd` vienen
de `parseIncomingRow` (`Code_v3_fixed.gs` ~16338).

### ✅ Las capturas fijas de la landing ya las dibuja un comando

`tools/build-capturas.js`. Ocho capturas de la app de verdad contra un almacén
**inventado por el propio comando** — 127 artículos, 420 movimientos, seis
entregas. Detalle en `docs/CAPTURAS-PARA-LA-LANDING.md`.

**Quita el bloqueo del 22/09:** la copia de demo ya sólo hace falta para los
vídeos. Y la regla de no publicar datos de OX se cumple **por construcción**,
no por cuidado: no hay hoja de la que se pueda escapar un nombre.

Cinco cosas se arreglaron por el camino, y las cinco son del mismo tipo —
**datos de mentira que no coincidían con lo que la app espera, y nada que lo
obligara**: `serverVersion` inventado sacaba la franja naranja de «Version
mismatch» en las cinco capturas; `config.minStock` va por nombre y no por
matId, así que el panel de avisos salía vacío; el campo es `estDate`, no
`expectedDate`, y la semana entera decía «Nothing scheduled»; las ubicaciones
del asistente son objetos `{name,type}` y las fichas salían en blanco; y los
movimientos se pintan al revés (`slice().reverse()`), así que generarlos del
más nuevo al más viejo enseñaba el extremo equivocado.

---

## 📋 LO DEL 11/11 — CUATRO PARA LA SIGUIENTE VERSIÓN · M-01…M-04

Jose, con un PDF adjunto que **es la prueba del tercero**: el Bill of Lading de
Windsor del 3/11 guardado por la app, con las páginas a media hoja y la primera
de lado. No hace falta reproducir nada — el fallo viene adjunto.

> **Nada de esto está construido.** Son cuatro decisiones con su medida al lado,
> para que Jose elija. M-03 (b) es un fallo; los otros tres son cambios de
> comportamiento, y uno de ellos tiene un riesgo que hay que decidir antes.

---

### ~~🟠 M-01 · En el teléfono, cada movimiento tiene que ser una tarjeta~~ ✅ **v15.3** *(Movements)*

> **Hecho el 16/11, con tres decisiones de Jose por delante:** Movements
> primero; lo esencial a la vista y el resto al tocar; y tocar la tarjeta abre
> sus opciones.
>
> **Las dos últimas chocaban** —el mismo gesto para dos cosas— y se resolvieron
> juntándolas: **tocar una tarjeta la abre entera, datos y botones**. Usar el
> toque para una y dejar la otra a un gesto inventado habría sido decidir por
> él.
>
> **Y no hay segundo pintador.** Es la misma `<tr>` con los mismos `<td>`; lo
> único que cambia es que dejan de comportarse como tabla. El nombre de cada
> dato sale de `_colLabel` —el mismo sitio que el encabezado de la columna,
> incluido el nombre que Jose le haya puesto a mano— inyectado como
> `data-label` y dibujado con `::before`. Escribir los nombres otra vez en una
> tarjeta serían dos sitios que tienen que coincidir sin que nada lo obligue.
>
> **Dos cosas que salieron por el camino y no eran de las tarjetas:**
>
> 1. **La barra de selección no cabía en 320 px.** Medido en un Galaxy S9+: la
>    página se iba a 364 y había que arrastrar **aunque la tarjeta cupiera**.
>    La culpa era de la barra de la v14.8, con huecos de ancho fijo y `nowrap`
>    para que no se moviera al pasar de 9 a 10 marcados. Eso sigue siendo
>    correcto en el ordenador —y su prueba lo mide ahí—; en un teléfono de 320
>    px **caber importa más que no moverse**.
> 2. **El ✏️ y el 🗑 de cada fila están escondidos a propósito** hasta entrar
>    en «modo editar» desde la barra. Tiene sentido en una tabla de veinte
>    filas; es exactamente lo que Jose pidió quitar en el teléfono. En una
>    tarjeta abierta a propósito no hay campo de minas, así que ahí se ven.
>
> Prueba: `tools/test-tarjetas-en-el-telefono.js` — **tres teléfonos de
> verdad**, midiendo el desbordamiento real, no leyendo el CSS. 28
> comprobaciones; falla 11 veces contra el código anterior.
>
> **Esto desbloquea la captura 3.4** de `CAPTURAS-PARA-LA-LANDING.md`, que
> estaba marcada «⛔ esperar a M-01». Ya la genera el comando.
>
> **Falta:** Stock, Incoming y la papelera. El pintador está escrito una vez,
> así que las tres son ahora un rato y no otro proyecto.

### ~~🟡 M-06 · En el teléfono, la barra de Movements se come la pantalla entera~~ ✅ **v15.4**

> **Hecho el 16/11.** Entry y Exit suben al primer renglón, uno al lado del
> otro; el buscador comparte el segundo con **⚙ Filters**; los dos filtros, CSV
> y el historial antiguo se pliegan detrás.
>
> **Y plegar sólo es aceptable con esta condición:** un filtro escondido que
> nadie recuerda haber puesto es **una lista que miente sin avisar** — tres
> movimientos de ciento ochenta parecen un almacén vacío. Así que con un filtro
> puesto el botón se enciende, lleva el número y el panel **se abre solo**.
>
> **En el ordenador no se movió un píxel**, y eso es la mitad del trabajo:
> agrupar controles para el teléfono es la forma más fácil de estropear el
> escritorio sin enterarse. La caja que los agrupa lleva `display:contents`, así
> que no existe para el reparto y sus hijos se colocan como si no estuviera.
>
> **Dos cosas que costaron una vuelta:**
>
> 1. **El buscador no es hijo directo de la barra.** `_ponerEquis` lo envuelve
>    en un `span.tiene-x` al arrancar, para ponerle la ✕ de borrar. El selector
>    apuntaba al `<input>`, no llegaba, y el buscador se quedaba arriba del todo
>    con `order:0` mientras Entry y Exit bajaban.
> 2. **La regla cuelga de `#movToolbar`, no de `.toolbar`.** Esa clase la
>    comparten Stock, Incoming y Projects: colgarla de la clase habría cambiado
>    las cuatro barras a la vez.
>
> Prueba: `tools/test-barra-que-cabe.js` — mide **la distancia desde arriba
> hasta el primer movimiento** en dos teléfonos, y que en el ordenador la barra
> siga en un solo renglón con el mismo orden. 20 comprobaciones; falla 5 veces
> contra el código anterior.
>
> **Y la prueba tuvo dos fallos propios, los dos de medir mal:** agrupaba los
> renglones por `top/10` redondeado, y tres controles de la **misma** fila
> —116, 115 y 114— caían en dos cubos por dos píxeles; y contaba los hijos de
> la barra, dejando fuera los cuatro que viven dentro de la caja con
> `display:contents`.
>
> **Lo que queda de esta pantalla:** la fila de `⚙ Columns` y
> `Edit · Delete · Labels` sigue entre la barra y las tarjetas, ocupando dos
> renglones. Edit y Delete sólo sirven con algo marcado — en el teléfono
> deberían aparecer **cuando se marca**, no antes. No es urgente.

<details><summary>El diagnóstico original, 16/11</summary>

### 🟡 M-06 · En el teléfono, la barra de Movements se come la pantalla entera

**Encontrado al hacer la captura de M-01, no buscándolo.**

Para ver el primer movimiento en un Pixel 5 hay que **bajar una pantalla
completa**: buscador, dos listas desplegables, CSV, «Load Older History» y los
dos botones grandes de Entry/Exit, cada uno a ancho completo y uno debajo de
otro, porque el bloque de teléfono los pone en columna.

**Y el arreglo de M-01 lo empeora en relativo:** ahora que las tarjetas se leen
bien, lo que estorba es llegar a ellas.

**Lo que yo haría:** dejar a la vista **Entry, Exit y el buscador**, que son lo
que se usa de pie en la bodega, y plegar el resto —filtros, CSV, historial
antiguo— detrás de un botón de «Filters». No es urgente; es el siguiente paso
natural del teléfono.

</details>

<details><summary>El diagnóstico original, 11/11</summary>

### 🟠 M-01 · En el teléfono, cada movimiento tiene que ser una tarjeta

Jose: *"en el teléfono, la app debe comportarse como una app; cada fila o
movimiento debe mostrar sus propias opciones, y debe ser del tamaño de una
tarjeta que entre en la pantalla con toda la información — nombre, cantidad,
ubicación, usuario que lo ingresó y demás, si es posible, sin mover nada."*

**Lo que hay hoy, medido.** Movements es una `<table>` con un ancho mínimo
declarado que calcula `_anchoDeclarado` sumando los `width:NNpx` de las columnas
más `MOV_SEL_COL_W`. El bloque de teléfono (`@media(max-width:768px)`, línea
~3921) **sólo achica el relleno de las celdas** (`th,td{padding:var(--pad-celda-sm)}`).
No hay nada que convierta una fila en tarjeta. En un teléfono de 360 px eso
significa arrastrar de lado para leer **una sola fila** — justo lo que él dice.

**Y no es sólo Movements.** Dijo *"cada fila o movimiento"*: la misma tabla con
el mismo problema está en Stock, en Incoming y en la papelera.

**La trampa, y es la de siempre.** Lo fácil es escribir un segundo pintador para
el teléfono. Eso son **dos sitios que tienen que decir lo mismo sin que nada lo
obligue** — el fallo que lleva todo el proyecto repitiéndose. La forma que no se
parte: **un solo pintador** que recibe la fila y devuelve `<tr>` o tarjeta según
el ancho, y las pruebas que ya miden columnas (`test-columnas.js`,
`test-nada-se-mueve.js`) con su gemela de tarjeta.

**Lo que hay que decidir, porque no es gratis:** una tarjeta con nombre,
cantidad, ubicación, usuario, fecha y sus botones ocupa unos 4 renglones. En una
pantalla de teléfono entran **tres o cuatro movimientos**, contra las diez filas
de hoy. Se gana «se lee sin mover nada» y se pierde «veo diez de un vistazo».

</details>

---

### ~~🟡 M-02 · La cámara: varias fotos seguidas, y reordenarlas arrastrando~~ ✅ **v15.1**

> **Hecho el 13/11.** La cámara **se vuelve a abrir sola** al volver una foto, y
> se para cuando se sale de ella — salir de la cámara ES el botón de «ya está».
> Ocho páginas pasan de dieciséis toques a ocho. Si un navegador bloquea el
> reabrir por no venir de un gesto, no se reabre y queda el botón de antes: por
> eso no hay ningún aviso prometiéndolo.
>
> **Arrastrar funciona con el dedo**, con eventos de puntero y no con el
> `dragstart` de HTML5, que al tocar no existe. Umbral de 8 px para que un
> temblor no reordene, la ✕ sigue siendo un botón, y `touch-action:none` sólo
> mientras se arrastra para que la tira se pueda seguir desplazando.
>
> Prueba: `tools/test-fotos-en-rafaga.js` — arrastra de verdad y mira **lo que
> se mandaría al servidor**, no cómo quedó la pantalla. Falla 2 veces contra el
> código anterior.
>
> **Y la prueba tenía dos fallos propios, los dos de pasar en vacío:** el thumb
> de mentira sólo llevaba la ✕, que cubre el centro, así que el `pointerdown`
> caía en un botón; y el contenedor acababa en y=1312, fuera de una pantalla de
> 700, de modo que el ratón no tocaba nada y `elementFromPoint` devolvía
> `null`. **Tres comprobaciones decían «ok» sin haber llegado a mirar.**

<details><summary>El diagnóstico original, 11/11</summary>

### 🟡 M-02 · La cámara: varias fotos seguidas, y reordenarlas arrastrando

Jose: *"la primera vez que el usuario toma la foto se le da la opción de tomar
más, así que solo toma la foto y se suma un número con la cantidad de fotos, sin
necesidad de revisar las fotos… también sería buena la opción de poder mover y
cambiar el orden de las fotos solo arrastrándolas entre ellas."*

**Lo que hay hoy.** `triggerCameraCapture(uid)` pulsa un
`<input type="file" capture="environment">`. Cada disparo dispara `change`, la
foto entra en la tira, **y la cámara se cierra**. Para la segunda hay que volver
a tocar 📸. El aviso `— 📸 tap again to add a page` sólo sale cuando hay
exactamente una foto.

**Lo que NO se puede hacer, y hay que decirlo antes de prometer nada.** La
pantalla de *«¿Usar foto? / Repetir»* **es de la cámara del teléfono, no
nuestra**. Un `input` con `capture=` le entrega el trabajo a la cámara nativa, y
una página web no puede saltarse esa confirmación. No hay forma. Lo que sí se
puede es **reabrir la cámara sola después de cada foto**, de modo que la
secuencia sea *disparar → Usar foto → cámara otra vez*, con el número subiendo,
y un botón **Done** para parar.

> **Y esto hay que medirlo en su teléfono antes de construirlo.** Volver a
> pulsar el `input` desde el manejador de `change` puede que algunos navegadores
> lo bloqueen por no venir de un gesto de la persona. Si se bloquea, el plan B
> es dejar el botón 📸 enorme y pegado a la tira, que son dos toques en vez de
> uno, y eso sí funciona siempre.

**Arrastrar para reordenar: esto es más barato de lo que parece.** El orden de
las fotos en la tira `#strip-<uid>` **ya es el orden de las páginas del PDF** —
`_collectDocGroups` las recorre con `querySelectorAll`, que devuelve el orden del
documento. Reordenar es mover un `<div>`, no tocar ningún dato. Un cuidado: los
eventos `dragstart/drop` de HTML5 **no existen al tocar con el dedo**; en el
teléfono hay que hacerlo con eventos de puntero, que es donde está el trabajo.

</details>

---

### ~~🔴 M-03 · El PDF de las fotos: a media hoja y de lado~~ ✅ **v15.0**

> **Arreglado el 12/11, las dos mitades.**
>
> **(a) La hoja se pone del lado de la foto.** No se podía arreglar con la hoja
> fija en vertical, porque era aritmética: una foto apaisada de 4:3 ocupa
> 612×459 pt de una hoja de 612×792 — el 58 %. Lo que gira ahora es **la
> hoja**, decidida una vez por documento según la mayoría de sus fotos. Medido:
> **del 58 % al 97 %** de la hoja, entera y centrada. Y era más delicado de lo
> que parece por el orden: para elegir la orientación hay que medir las fotos,
> y para medirlas hay que insertarlas — así que se insertan todas, se miden, se
> decide la hoja, y sólo entonces se escala cada una.
>
> **(b) Una sola puerta.** `_compressImage` ahora usa
> `createImageBitmap(file,{imageOrientation:'from-image'})`, que devuelve el
> mapa de bits ya enderezado, con el camino de antes como respaldo. Y **un
> camino o el otro, nunca los dos**: la primera versión dejaba corriendo
> también el `img.src`, así que cada foto se subía dos veces.
>
> Prueba: `tools/test-la-foto-llena-la-hoja.js`, 15 comprobaciones, que
> **ejecuta** el armado del documento con un Google Docs de mentira y mide el
> resultado. Falla 5 veces contra el código anterior — comprobado.

<details><summary>El diagnóstico original, 11/11</summary>

### 🔴 M-03 · El PDF de las fotos: a media hoja y de lado

Jose: *"al guardar el PDF con las fotos, se ven peor que nunca; las fotos solo
ocupan una parte de toda la hoja y también se guardan giradas."*

**Son dos causas distintas, y conviene no confundirlas otra vez** — el 12/10 se
arreglaron juntas, y por eso una se quedó a medias.

#### (a) La hoja es siempre vertical. Y esto es aritmética, no un fallo

`photosToDocPdf_` (`Code_v3_fixed.gs` ~9552) fija `PAGE_W = 612` y
`PAGE_H = 792` — Carta **vertical** — y escala con
`Math.min(PAGE_W/origW, PAGE_H/origH)`.

Una foto apaisada de 4:3 entra a lo ancho de la caja (612) y queda en **612 ×
459 puntos**: **el 58 % de la hoja**, y el resto en blanco. No hay manera de
llenar una hoja vertical con una foto apaisada sin deformarla. **Las páginas del
PDF que mandó son exactamente esto.**

Tres salidas, y la tercera es la que yo tomaría:

| | Qué | Qué cuesta |
|---|---|---|
| **i** | Poner la hoja en apaisado cuando las fotos lo son. En Google Docs el tamaño de página es **de todo el documento**, así que es una orientación por grupo de documento — lo cual está bien, porque las páginas de un mismo albarán se fotografían igual | barato; no resuelve un grupo mezclado |
| **ii** | Girar 90° las fotos apaisadas en el teléfono para que llenen la hoja vertical | llena la hoja, pero quien lo lea tiene que torcer la cabeza |
| **iii** | **Dejar de pasar por Google Docs.** Armar el PDF desde HTML (`Utilities.newBlob(html,'text/html').getAs('application/pdf')`): orientación por página, márgenes de verdad, la foto encajada como se quiera | el control entero **y de paso quita el Doc temporal y el permiso de Documentos — que es H-08**, un permiso que la versión gratis ni usa |

> **(iii) hay que probarlo antes de prometerlo:** convertir HTML a PDF con
> `getAs` funciona en Apps Script, pero Google no lo documenta como garantía.
> Una prueba de media hora lo resuelve, y si falla, (i) sigue estando ahí.

#### (b) Las fotos giradas: hay DOS puertas y sólo una endereza

Esto sí es un fallo nuestro, y tiene la forma de siempre.

```
getBase64()      línea 7620 → llamada desde UN solo sitio (línea 8554)
_compressImage() línea 22123 → llamada desde los grupos de documentos (22027)
```

`getBase64` lleva encima el bloque entero de comentarios del 12/10 explicando la
marca EXIF: compara el tamaño que da el navegador respetando la marca con el
crudo y **sólo reescribe si de verdad giró**. Es un arreglo cuidado.

**Y las fotos del PDF no pasan por ahí.** Pasan por `_compressImage`, que dibuja
en un canvas desde un `<img>` y **no comprueba la orientación en ningún
momento**. El arreglo del 12/10 arregló la puerta de un solo archivo y dejó
intacta **la puerta multifoto, que es justo la que construye el PDF**.

**Dos funciones que tienen que estar de acuerdo sobre la orientación y nada las
obliga.** El arreglo no es copiar el bloque EXIF a la segunda: es que haya **una
sola puerta**, y que `_compressImage` la use.

</details>

---

### ~~🟡 M-04 · Cerrar la ventana al guardar~~ ✅ **v15.2** *(dos de las tres ramas)*

> **Hecho el 14/11.** La ventana se cierra **en cuanto se manda**, no cuando
> contesta el servidor. El aviso pasa a **abajo a la izquierda**, con
> `column-reverse` para que un aviso nuevo no empuje al que se está leyendo.
>
> **Lo que hace que cerrar antes de tiempo no sea una pérdida:** `closeModal`
> **no vacía el formulario** — sólo le quita la clase `show`, y quien lo vacía
> es el que lo abre. Así que todo sigue detrás, intacto. Reabrir con todo
> dentro no hubo que construirlo: ya era así.
>
> | Cómo falla | Qué ofrece el aviso |
> |---|---|
> | Entorno (red, cuota, hoja ocupada) | **Retry** — reenvía lo mismo, no abre nada |
> | Datos | **Fix** — reabre con todo dentro, y sin `busy`, que si no vuelve apagada |
>
> **Lo que FALTA de lo decidido:** la tercera rama — corregir **un solo campo
> dentro del propio aviso**, sin reabrir. Hoy ese caso cae en «Fix». No está
> construido porque el aviso aún no sabe llevar un campo de texto dentro, y eso
> es trabajo aparte.
>
> **Y de momento sólo en la ventana de Entrada/Salida**, que es la larga y la
> que Jose señaló. Adjuntar y las demás siguen como estaban.
>
> Prueba: `tools/test-cerrar-y-seguir.js` — **para al servidor a mitad de
> respuesta** y mira la pantalla mientras la petición está en el aire. Falla 7
> veces contra el código anterior.
>
> **Tres fallos de la prueba, los tres de medir lo que no era:** rellenaba un
> `#mat-qty-1` que no existe —la cantidad vive en la fila de ubicación— así que
> el formulario quedaba inválido y nunca se mandaba nada; usaba `SYSTEM_BUSY`
> como fallo de entorno, que `_busyRetry` atrapa antes y reintenta solo, así
> que buscaba un aviso que el producto con razón no enseña; y pulsaba el
> **último** botón del aviso, que es la ✕ de cerrarlo, en vez del primero, que
> es la acción.

<details><summary>El diagnóstico original, 11/11</summary>

### 🟡 M-04 · Cerrar la ventana al guardar y dejar sólo el aviso abajo a la izquierda

Jose: *"implementemos el cerrar las ventanas o lo que el usuario guarda luego de
dar clic en guardar, para que el usuario pueda seguir haciendo lo que necesita
hacer, y solo dejamos el toast abajo a la izquierda."*

**Lo que hay hoy, y por qué está así.** La ventana se queda abierta **todo el
viaje al servidor**, y sólo cuando contesta llama a `_btnDone(btn, true, …)`,
que enseña el ✓ **700 ms** y después cierra. El comentario de esa función dice
por qué: *«un guardado que cierra su ventana al instante no se distingue de un
guardado que no hizo nada»*. La espera que molesta **no son esos 700 ms** — es
el viaje al servidor con la ventana congelada delante.

**El aviso.** La regla base lo pone **arriba y al centro** en el ordenador
(`#toastContainer`, línea 3629); en el teléfono ya baja y ocupa todo el ancho
(línea 3979). «Abajo a la izquierda» es un renglón en el ordenador y poco más en
el teléfono.

**El riesgo que hay que decidir, y es la razón de no construirlo sin preguntar:**
si la ventana se cierra antes de que el servidor conteste **y el guardado
falla**, lo que escribió se perdió. Y una entrada es el formulario más largo de
la app.

| | Qué | Qué pasa si falla |
|---|---|---|
| **1 · recomendada** | Cerrar al instante, guardando el payload. Si falla, **se vuelve a abrir la ventana con todo dentro** y el aviso dice por qué | no se pierde nada; es un susto, no una pérdida |
| 2 | Cerrar sólo cuando el servidor dice que sí, pero sin los 700 ms | ahorra menos de un segundo — no resuelve lo que pide |
| 3 | Cerrar al instante y poner un botón **Reopen** en el aviso del fallo | igual de seguro, un toque más |

</details>

**Mi recomendación: la 1, más el aviso abajo a la izquierda.** Y una condición
—que vale la pena escribirla porque se va a olvidar—: **el ✓ de 700 ms no
desaparece, se muda**. Pasa a ser lo que confirma el aviso de abajo, porque el
argumento del comentario del 12/09 sigue siendo cierto: algo tiene que decir que
ocurrió.

> ### ✅ DECIDIDO EL 12/11 — y la idea es de Jose
>
> Jose: *"¿qué tal si mostramos una advertencia y en el mismo lugar del toast
> de cargando aparece la opción de corregir lo que está mal en el movimiento?"*
>
> **Sí, y mejora la opción 1** — pero con una distinción que hay que hacer
> antes de construirla, porque cambia el diseño:
>
> | Qué falló | Hay algo que corregir | Qué ofrece el aviso |
> |---|---|---|
> | **Un campo**: un estante que no existe, una cantidad mayor que lo disponible, un PO repetido | Sí, y es uno | **Se corrige dentro del aviso** y se reintenta. Sin abrir nada |
> | **Varios campos** | Sí, pero no caben | **«Fix»** → reabre la ventana con todo dentro, el campo en rojo y enfocado |
> | **Red, cuota, bloqueo, tiempo agotado** | **No hay nada que corregir** | **«Retry»** → reenvía lo mismo. Abrir la ventana sería un paso de más |
>
> **Por qué no siempre dentro del aviso:** una entrada lleva hasta ocho
> materiales, y cada uno sus filas de ubicación. Eso no cabe en una franja
> abajo a la izquierda, y una franja que crece hasta media pantalla deja de ser
> un aviso y es otra ventana con peor sitio.
>
> **Y lo que no cambia en ninguno de los tres casos:** el payload se guarda al
> cerrar. Ésa es la parte que impide perder lo escrito; lo de arriba es sólo
> qué se hace con él. La idea de Jose no sustituye a guardarlo — dice qué
> ofrecer después, y es mejor que reabrir siempre.

---

## 📋 LO DEL 11/11

### ~~🔴 La casilla del teléfono~~ ✅ **v14.9**

Jose, con capturas de dos teléfonos: *"no sé por qué el checkbox es tan
grande."* Medido: **34 × 34 px dentro de una celda de 30**. Se salía cuatro
píxeles y tapaba la fecha.

**Y el error de fondo era mío, del arreglo de N-15.** Aquello pedía un **área de
toque** de 44 px; yo agrandé **la casilla**. No es lo mismo: una casilla nativa
estirada a 34 px no se lee como una casilla grande, se lee como un cuadro vacío.
Ahora 20 px a la vista dentro de un área de 44 donde se puede tocar en cualquier
punto — y 44 **sólo en el teléfono**, porque en el ordenador le robaba 14 px a
la columna del material.

### ~~🔴 W-05 · La etiqueta con un estante que no existe~~ ✅ **v14.9**
### ~~🟠 W-06 · Qty se comía el sitio de Available~~ ✅ **v14.9**

### 📈 CRECER — el plan, en `docs/CRECER.md`

Del vídeo que mandó Jose (*«What's Actually Becoming Valuable In The AI Era?»*):
560.000 apps nuevas en seis meses de 2026 contra 600.000 en todo 2025.
**Construir dejó de ser el cuello de botella.** Dos camiones de tacos, los
mismos tacos, uno con cola: *la cola es la parte valiosa*.

**Dónde está Acopio en ese argumento, medido:** por delante en lo que el vídeo
supone —un producto que funciona en producción, con quince versiones y 211
pruebas— y **en cero en lo que llama valioso**: sin lista, sin audiencia, sin un
sitio donde quien tiene el problema se tropiece con él. El hueco del vídeo de la
landing lleva meses diciendo *«Needs your recording»*.

**Y la reunión de la panadería es esa lección por las malas:** fue a enseñar la
app a quien no había dicho que tuviera el problema.

**La verdad incómoda, y queda escrita:** de la v13.5 a la v14.9 en dos semanas,
el producto mucho mejor y **el negocio igual que al empezar**. Ningún arreglo de
esta lista trae un segundo usuario.

---

## 📋 LO DEL 10/11 — REVISIÓN COMPLETA

> **Tres correcciones a mi propia revisión, hechas al ir a construirla:**
> **H-15 no existe** (el testigo es HMAC-SHA256 con dos UUID, no `Math.random()`
> — retirado de la cola antes de gastar tiempo); **C-03 ya estaba construido**
> (`runDataQualityScan` sí revisa aritmética, con la familia `negative`); y
> **O-03 eran 14 clases muertas, no 25** (once las construye el código al
> vuelo). Está explicado en `REVISION-10-11.md`.
>
> **Entregado en la v14.7:** ~~C-01~~, ~~C-02~~, ~~D-01~~ y las 14 reglas de CSS
> muertas. **Sigue abierto:** D-03, O-01, O-02 y la lista de seguridad.

Está entera en **`docs/REVISION-10-11.md`**, con los números medidos. Aquí sólo
lo que entra en la cola:

| | Qué | Medido |
|---|---|---|
| 🔴 **C-01** | La media de coste se redondea en cada paso y el error se acumula | **−$202,72** sobre 7.000 unidades tras 1.000 entradas |
| 🟠 **C-02** | Un stock imposible se tapa con un cero. La app **sí lo detecta** y manda la prueba a `Logger.log`, que nadie abre | 2 `Math.max(0,…)` sin registro + 4 `_errors` que sólo van al log |
| 🟡 **C-03** | `runDataQualityScan` revisa nombres, no aritmética | — |
| 🟠 **D-01** | La media de coste se pisa en cada entrada y no deja historia | — |
| 🟡 **D-03** | Una fila corregida al importar no queda marcada en el archivo | — |
| 🔴 **O-01** | Cada inicio de sesión lee el archivo **entero** | 1,3 M de celdas con 50.000 movimientos |
| 🟠 **O-02** | 750 KB de JS a cada navegador en cada carga | 238 KB comprimidos |
| 🟡 **O-03** | 25 clases de CSS que no usa nadie | de 794 |

**Y lo que NO está roto, que también se midió:** la inyección de fórmulas está
cubierta (`textCell_`, 71 usos), no hay XSS encontrado, las 65 acciones pasan
por una sola puerta que verifica sesión, y el borrado en tanda no repite
barridos.

---

## 📋 LO DEL 9/11 — TRES DE LA DEMO DE LA PANADERÍA

### 🔴 W-05 · La etiqueta sale con una ubicación QUE NO EXISTE

Jose, 9/11, con tres capturas: *"al hacer un entry y poner la locación en
minúscula sí me permite guardar y no se cambia a mayúscula hasta que se guarda,
lo cual no está mal, PERO AL GUARDAR Y DAR CLIC EN IMPRIMIR LA ETIQUETA, ÉSTA
SALE CON LA LOCACIÓN EN MINÚSCULA, LA CUAL NO EXISTE. Pero al salir y volver a
entrar sí se cambia a mayúscula, lo cual significa que el cambio se hace después
de crear el label."*

**Es el peor de los tres y no es cosmético.** Una etiqueta es un objeto físico:
sale de la impresora, se pega en un pallet y se queda ahí. Una que dice `d3b`
cuando el estante se llama `D3B` manda a alguien a buscar un sitio que no
existe, y el lector de códigos tampoco lo encontrará.

**La causa, medida.** Hay DOS constructores de etiquetas:

| | De dónde saca los datos |
|---|---|
| `_labelsFromMovements(movs)` | de los movimientos **ya guardados** — normalizados |
| `_labelsFromEntry(materiales, compartido)` | **del formulario**, `l.loc` tal como se tecleó |

El aviso de «Saved ✓ · 🏷 Print labels» usa el **segundo**. O sea que la
etiqueta se construye con lo que había en la pantalla, no con lo que se guardó
en la hoja — y el servidor normaliza al escribir. De ahí que al recargar sí
aparezca en mayúsculas: la recarga trae la fila de verdad.

**El arreglo que propongo, y no es poner un `toUpperCase()` ahí.** El servidor
ya devuelve las filas recién guardadas en `res.movimientos`, ya normalizadas —
se añadió para pintarlas sin recargar. La etiqueta debe salir **de ahí**, con
`_labelsFromMovements`, que ya existe. Eso además **borra el segundo
constructor**, que es el verdadero defecto: dos formas de fabricar la misma
etiqueta, una de ellas con datos sin pasar por el servidor.

(Si un servidor viejo no devolviera `res.movimientos`, se cae al camino de hoy.
Pero entonces conviene que la ubicación vaya en mayúsculas igualmente.)

### 🟠 W-06 · «Qty» y «Available» ocupan mal el sitio en la salida

Jose, con captura: *"¿por qué la parte de QTY y AVAILABLE están así de feas? No
estaban así en la versión anterior. QTY no debe ser tan grande, jamás tendremos
un número de más de 2 cifras, máximo 3. Entonces la cantidad no debe ocupar
mucho espacio y se debe ver bien el número verde, que es el número total en ese
lugar."*

Tiene razón en el reparto: la caja de la cantidad se lleva el ancho de un campo
de texto para tres dígitos, mientras que **lo que hay disponible** —el dato que
de verdad se consulta antes de teclear— queda apretado contra el borde, en dos
líneas (`14` / `avail`).

**Lo que haría:** la caja de cantidad al ancho de tres cifras más las flechas, y
el disponible en una sola línea con sitio para leerse. Es una redistribución de
anchos, no una pantalla nueva.

### 🟡 W-07 · El nombre de la empresa y el de la persona, en minúsculas

Jose: *"en el setup, nombre de la empresa y nombre del usuario deben hacerse las
primeras con mayúscula aunque el usuario las escriba con minúscula, o
simplemente todo con mayúsculas, pero no se vería bien. ¿Qué piensas?"*

**Mi opinión: la primera de cada palabra, no todo en mayúsculas.** Y el motivo
no es el gusto:

- `cupcake empire` es una **marca**, y una marca en la cabecera de la app, en la
  pestaña del navegador y en la firma de los correos se lee como la escribe su
  dueño. `CUPCAKE EMPIRE` grita, y en un correo a un cliente suyo parece un
  error nuestro.
- **El resto de la app está en mayúsculas por un motivo distinto**: categorías,
  ubicaciones y materiales son **claves** — se comparan entre sí, y `Flashing`
  y `FLASHING` tienen que ser la misma cosa. Un nombre propio no se compara con
  nada.

Así que `cupcake empire` → **Cupcake Empire**, `jhon` → **Jhon**. Y con una
excepción que hay que escribir: **no tocar lo que ya tenga mayúsculas dentro**
(`McDonald`, `OX Glass`, `3M`), porque «arreglarlos» los estropea.

---

## 📋 LO DEL 9/11 — EL ASISTENTE DE INSTALACIÓN

**Es la primera pantalla que ve un cliente nuevo**, y es la que va a ver la
panadería. Eso la pone por delante de casi todo lo demás de esta lista: un
fallo aquí pasa delante de alguien que todavía no ha decidido si la app le
sirve.

### 🟠 W-01 · La ventana obliga a hacer scroll para llegar a «Continue»

Jose, 9/11: *"la ventana de setup, al empezar el Acopio, debe siempre ser
suficientemente grande para que no se tenga que hacer scroll; si no se puede,
entonces hay que mover el botón de Continue más arriba."*

En la captura se ve la barra de desplazamiento a la derecha y «Continue» abajo
del todo. **El primer paso de la instalación no puede esconder el botón que la
continúa.** Y la salida que propone Jose es la correcta: si la ventana no puede
crecer —la altura la manda Google Sheets, no nosotros—, entonces el pie se
queda fijo abajo y sólo desplaza el contenido.

### 🟠 W-02 · Dos sitios para lo mismo: uno que enseña y otro donde se escribe

Jose: *"quiero aplicar las mismas reglas que tenemos en la app a este lugar:
un botón «+ Add» arriba a la derecha que añada una categoría, ubicación,
proveedor o proyecto **vacío**, y que el cursor aparezca dentro para poder
escribir. Si se añade algo y no se escribe nada, al pasar de página o salir
simplemente se borra… Así sólo tenemos un lugar donde se muestran todas las
cosas, en lugar de tener 2 lugares, uno que muestra y otro que escribe."*

Y tiene razón en el fondo, no sólo en la forma: hoy hay **una caja de texto
abajo y una lista de fichas arriba**, y lo que escribes salta de un sitio a
otro al pulsar Enter. Con el botón «+ Add» la ficha nace donde va a vivir y se
escribe ahí.

**Y es exactamente la dirección de P-02**, que acabamos de terminar en la app:
un solo sitio donde está la cosa, y se actúa sobre ella ahí. El asistente se
quedó fuera de aquella pasada porque vive en otro archivo
(`SetupWizard.html`), que es justo cómo se separan dos pantallas que deberían
parecerse.

### 🔴 W-03 · Un nombre repetido se borra en silencio

Jose: *"si escribo una ubicación que ya existe, la app debe hacérmelo saber, no
sólo no hacer nada. Actualmente doy Enter a una ubicación que ya existe y sólo
se borra y no pasa nada."*

**Medido, y es literal.** En `SetupWizard.html`, tanto `addChip` como `addLoc`
hacen lo mismo:

```js
if (!W.locations.some(function(x){return x.name===v;})) W.locations.push(...);
inp.value = '';          // ← esto se ejecuta SIEMPRE
```

La comprobación del duplicado protege el dato, y después se limpia la caja
pase lo que pase. Desde fuera eso no se distingue de «se tragó lo que escribí»,
que es la peor forma de acertar: el dato está bien y la persona cree que la app
está rota.

**Lo que pidió Jose, que es lo correcto:** no borrar lo escrito, un texto en
rojo —*«ya existe esta ubicación, intenta con otra»*— y **poner en rojo un
segundo o dos la ficha que ya existe**, para que además se vea *dónde* está la
que choca. Eso último es lo que convierte un error en una respuesta.

### ✅ W-04 · Las mayúsculas: verificado, y está bien

Jose: *"no sé cómo maneja el setup las mayúsculas y minúsculas; estoy
verificando eso."* **No hace falta: está medido.**

`addChip` y `addLoc` hacen los dos `.trim().toUpperCase()` antes de guardar, y
`expand()` —el generador de la rejilla de estantes— también. O sea que
categorías, ubicaciones, proveedores y proyectos entran **en mayúsculas y sin
espacios sobrantes**, igual que `_cfgAdd` en la app. Escribir `flashing` o
`Flashing` da `FLASHING` en los dos sitios.

Lo que **no** se toca, y es correcto: el nombre de la empresa y el de la
persona. `cupcake empire` se queda como se escribió, porque es un nombre
propio y va en la cabecera de la app y en los correos.

**La única pega real es que no se ve:** escribes `p` y aparece `P`, sin que
nada lo haya avisado. No es un fallo —es la regla de toda la app— pero merece
una línea de ayuda debajo de la caja. Anotado con W-02, que toca ese mismo
sitio.

---

## 📋 LO DEL 9/11

### ~~🔴 P-02 · La selección por fila, en una sola forma~~ ✅ **v14.4**

Jose, 9/11: *"empieza con P-02 y luego P-06 y P-05 y N-08 como dijiste."*

Entregado entero. Las cinco listas —Projects, Suppliers, Locations, Directory
y Materials— usan ya casilla + barra, con la regla de uno contra varios dentro.
El detalle está en `UNA-SOLA-FORMA.md`, que queda marcado como hecho en §2.1.

**Lo que hace que esto no vuelva** no es haber convertido cinco pantallas: es
que **la barra se escribe una sola vez** (`_barraMarcados`). Copiarla cinco
veces habría sido cometer otra vez el fallo que P-02 venía a quitar — cinco
barras que tienen que comportarse igual sin que nada lo obligue. La sexta
pantalla no podrá elegir mal porque no escribe la barra: la pide.

**Tres cosas aparecieron por el camino y conviene anotarlas:**

| | Qué | Estado |
|---|---|---|
| 🟠 | *"al cambiar un nombre en materiales toda la lista se queda desactivada"* (4/11). Era `_matSetBusy` apagando **todos** los botones de la pestaña, buscador incluido. El guardia de verdad siempre fue `if (_matBusy) return;` | ✅ **v14.4** — ahora sólo espera la barra |
| 🟡 | `UNA-SOLA-FORMA.md` §2.2 decía que Materials renombra con un `prompt()` del navegador. **No es verdad**: usa `_showPrompt`, el diálogo propio, desde antes. Corregido en el documento | ✅ corregido |
| 🟠 | Al pasar las ubicaciones a la barra me llevé por delante el «Select all» y escribí que un estante que se llena entre medias se archivara solo. Las dos las pilló la suite | ✅ repuesto y corregido |

### ~~🟠 P-06 · Importar: elegir qué entra, y arreglar lo que no~~ ✅ **v14.5**

Jose, 8/11: *"si el fichero carga y muestra todas las filas incluidas las que
tienen errores, pero no carga esas, debemos trabajar en la parte de la
corrección de los errores y los filtros en los registros antes de hacer el
import."*

**El defecto de fondo: la pantalla sabía y no dejaba actuar.** Conocía la fila,
la columna y el motivo, y lo único que ofrecía era ir a arreglarlo a otro
programa. Tres celdas malas en un fichero de seiscientas filas eran abrir el
Excel, buscarlas, corregir, exportar y volver a subir.

**Tres cosas, entregadas:**

| | Qué | Por qué así |
|---|---|---|
| **Filtros** | All · Ready · Needs fixing, cada uno con su número | Tres filas malas entre seiscientas son un clic, no un rato buscando |
| **Corrección en la fila** | la celda que falla es un recuadro; sólo Category, Name y Qty | Son los tres campos que pueden invalidar una fila. Abrir los nueve sería meter un editor de hojas de cálculo dentro de una vista previa |
| **Casillas** | cada fila lista lleva la suya, marcada | Es lo que Jose pidió el 4/11; el servidor acepta `skipRowNums` desde la v12.94 y **nunca se había usado** |

**Lo que hace que esto sea seguro** es dónde se aplica la corrección: en
`leerFilasDelFichero_`, **antes de validar**. Por ahí pasan los dos caminos —la
vista previa y el guardado— así que lo que ves arreglado es lo que se guarda, y
una fila corregida pasa por **la misma** comprobación que una que vino bien. No
existe un camino «ya la arreglé a mano, déjala pasar».

Y el fichero no se toca: su huella sigue siendo la suya, así que el aviso de
«esto ya lo subiste» sigue funcionando.

**El riesgo que esto introduce, y cómo queda atado.** La regla de «esta fila
vale» tiene que estar en los dos lados —el navegador la necesita para encender
la fila mientras tecleas— y un navegador no puede llamar a Apps Script. O sea
**dos copias de una regla**, que es el fallo que este proyecto repite. Así que
`test-importar-elegir-y-corregir.js` ejecuta **las dos** sobre la misma tabla de
diez casos y exige que contesten igual, letra por letra. Comprobado: cambiar
una sola palabra en una de las dos pone la suite roja ese día.

**Y una medida que corrige lo que creía:** el fichero de 600 no tiene dos filas
malas, tiene **seis** — vacía, una palabra, negativa, cero, sin nombre y sin
categoría. La prueba las corrige las seis y comprueba que entran las 600.

### ~~🔴 R-04 · «A cero» no significaba que el almacén estuviera vacío~~ ✅ **v14.4**

Salió de la captura del 8/11: la franja decía *«1 at zero»* con **dos**
tarjetas marcando `0 wh`. Lo expliqué como correcto —la regla pedía que la obra
también estuviera vacía— y Jose lo zanjó al revés, que es lo que había que
hacer:

> *"la verdad no me importa ver un cero, pero debemos entender que el cero
> significa que no queda nada en el warehouse; lo que está en el jobsite no me
> importa porque ya está fuera."*

**Tiene razón y es de negocio, no de pantalla.** El aviso existe para decidir
**si hay que pedir**, y lo que ya se llevaron a una obra no se puede volver a
sacar de la estantería. Contarlo como existencias retrasaba el pedido justo del
material que se acababa de agotar.

Y deja la regla entera en una sola unidad de medida: `availableQty` es
`warehouseQty − reservedQty`, o sea **ya era sólo almacén**. Era el cero el que
miraba otra cosa. Como efecto secundario los dos avisos ya no pueden solaparse
— si el almacén está a cero, `availableQty` es 0 y ese material no puede caer
además en «bajo el mínimo».

---

## 📋 LO DEL 8/11

### ~~🔴 R-01 · **Lo rompí yo**: los botones de Guardar dejaron de responder~~ ✅ **v14.3**

Jose, con vídeo: *"ahora los botones de 'save changes' no se desactivan ni
cambian, solo se quedan ahí. Hay que analizar el problema, buscar dónde nomás
se afecta de esa forma a los botones, y arreglarlo."*

**Es mío, de la v14.1, y conviene que quede escrito.** El arreglo de aquella
versión fue: *una ventana que se reabre está recién abierta*, así que si un
guardado se interrumpió y dejó el botón girando, reabrir la ventana lo devuelve
a su sitio. Un `MutationObserver` mira las clases de las ventanas.

**La cadena del fallo:**

1. se pulsa Guardar → `_btnBusy` pone la rueda y apaga el botón
2. `_setModalBusy` hace `ov.classList.toggle('busy', true)`
3. eso es un cambio de clase en la ventana → salta el observador
4. la ventana sigue teniendo `show`, así que da por hecho que acaba de abrirse
   y devuelve a su sitio **el botón que acaba de empezar a guardar**

Resultado: la rueda desaparecía al instante y el botón se quedaba quieto,
mientras el guardado seguía su curso por detrás.

**Dónde pegaba, medido:** las tres ventanas que usan `_setModalBusy` —
`moveOverlay`, `editMovOverlay` y `attachOverlay` — en **19 sitios**. O sea
mover material, editar un movimiento y adjuntar un documento: tres de las
operaciones más usadas del día.

**La causa de fondo es la de siempre con otra cara:** *una señal que vale para
dos cosas distintas.* «Tiene `show`» no distingue «se acaba de abrir» de «sigue
abierta y ha cambiado otra clase». Abrirse es **pasar de no tener `show` a
tenerlo**, y eso el navegador sí lo sabe decir: `attributeOldValue`.

**Y por qué no lo vio la prueba.** `test-guardar-y-la-franja.js` ya cubría el
observador — con ocho comprobaciones, todas de texto: que exista, que mire la
clase, que llame a `_btnReset`, que no reviente sin `MutationObserver`. **Las
ocho pasaban con el fallo dentro.** Una prueba que lee el código no puede
distinguir «mira la clase» de «mira la clase mal». La que hay ahora **ejecuta**
el observador con el registro que manda el navegador en cada caso. Verificado:
las tres comprobaciones nuevas fallan contra el código de la v14.1.

### ~~🟠 R-02 · La franja de stock bajo contaba, y dejaba la búsqueda al usuario~~ ✅ **v14.3**

Jose: *"haz que los mismos colores (rojo para los que están en cero y naranja
para los que están bajo el mínimo) sean los mismos colores con los que se
muestran los materiales, ya que puedo leer lo que dice la franja pero debo
buscar el material viendo el número que hay en el warehouse, y eso es dejar
trabajo para que el usuario lo haga."*

Tenía razón y el defecto era de diseño, no de pintura: la franja de la v14.2
dice *«3 at zero · 7 below minimum»* y ahí se acaba. **La pantalla sabía la
respuesta y devolvía una cuenta por hacer** — convertir ese 3 en tres nombres
era recorrer doscientas tarjetas leyendo el número de almacén.

**El arreglo:** las tarjetas que esa franja cuenta se marcan con **sus mismos
dos colores**, puestos por **la misma cuenta** (`_alertasDeStock`), no por una
segunda regla paralela. Rojo a cero, naranja bajo el mínimo, por variable CSS y
no por un hex copiado — un hex copiado sería otra vez «dos cosas que tienen que
coincidir sin que nada lo obligue».

Y como la cuenta es la misma, se mueve con lo que se toca: subir un mínimo por
encima del stock apaga el naranja mientras se escribe.

### ~~🟡 R-03 · El fichero de 600: lo que falta ahora es la corrección, no la carga~~ ✅ **v14.5** (ver P-06 arriba)

Jose: *"si el fichero carga y muestra todas las filas incluidas las que tienen
errores, pero no carga esas, debemos trabajar en la parte de la corrección de
los errores y los filtros en los registros antes de hacer el import."*

La v14.1 arregló que el fichero **cargue**. Lo que queda es lo siguiente:
poder **ver sólo las filas con error**, **arreglarlas en la propia pantalla** y
**elegir cuáles entran**. Es la continuación natural de **P-06** (casillas en
importar), que ya tiene media pieza hecha en el servidor: `skipRowNums` se
acepta desde hace versiones.

**Anotado, sin construir.**

---

## 📋 LO DEL 5/11

### 🟠 P-09 · Un documento, un material: subir la misma foto diez veces

Jose: *"como cada material se sube en un ingreso diferente, debo subir el mismo
documento para cada material, lo cual en el teléfono significa tomar varias
fotos por cada material. ¿Hay alguna forma de subir un solo documento y que se
vea en todos los materiales con ese mismo nombre?"*

**Sí, y es más barato de lo que parece.** Lo medido:

- Los documentos se guardan en la columna `DOC_LINKS` de cada movimiento, y lo
  que hay dentro **son enlaces a Drive**, no el fichero.
- O sea que **el fichero ya puede ser uno solo**. Compartirlo entre varios
  movimientos es escribir el mismo enlace en varias filas: no se vuelve a
  subir nada, no ocupa más espacio en el Drive del cliente, y el albarán es
  literalmente el mismo documento para todos — que es lo correcto, porque **lo
  es**.
- Y `openAttachModal` ya recibe el **PO** como segundo argumento, así que la
  app ya sabe agrupar por albarán. La pieza está medio puesta.

**Lo que propongo, y es lo más pequeño que resuelve su problema:**

> Al terminar una entrada de **varios materiales**, el documento que se suba se
> adjunta **a todos los movimientos de esa entrada**, con una casilla marcada
> por defecto: *«Attach to all 6 materials in this entry»*.

Una foto, un toque, seis filas con el albarán. Es el caso de Jose exactamente:
llega un pallet, un papel firmado, varios materiales.

**Y el segundo paso, para lo que ya está guardado:** en la ventana de adjuntar,
*«Use a document already attached to this PO»* — elegir de una lista en vez de
volver a fotografiar.

**Lo que NO haría, y conviene decirlo:** compartir **por nombre de material**,
que es como Jose lo planteó. Dos entradas del mismo material en meses distintos
vienen con albaranes distintos, y pegarle a una el papel de la otra es meter
una prueba falsa en el sitio donde se guardan las pruebas. **Lo que comparte
documento es una ENTREGA, no un material.**

---

### 🟡 P-10 · La etiqueta corta las letras por la mitad

Jose, con dos etiquetas impresas: `SYM.BR.MODELHOM` / `E`. *"La etiqueta debe
adaptarse para que los nombres no queden con letras cortadas, o sea no cortar
letras sino palabras."*

**La causa, medida:** `.lbl-name` lleva `overflow-wrap:anywhere`, que es
«parte donde sea». Se puso para que un nombre larguísimo no se saliera, y hace
justo lo que dice.

**Pero cortar por palabras no basta aquí**, y conviene verlo antes de
arreglarlo mal: `SYM.BR.MODELHOME` **no tiene espacios**. Es un solo trozo. Por
mucho que se respeten las palabras, sigue sin caber.

**Entonces el arreglo son dos cosas, no una:**

1. **Que el texto se encoja hasta caber.** El tamaño es fijo (8,5 mm) para
   cualquier nombre; con uno largo debería bajar a 7, a 6, a 5. Una etiqueta se
   lee desde un metro: 6 mm entero se lee mejor que 8,5 mm partido.
2. **Y que, si aun así hay que partir, parta por el punto.** `SYM.BR.` / 
   `MODELHOME` se entiende; `MODELHOM` / `E` no.

Hoy la regla es «máximo tres líneas y lo que sobre se esconde», lo que puede
**ocultar parte del nombre sin avisar** — peor que partirlo.

---

## 📋 LO DEL 4/11 — veintitrés cosas de Ajustes, que son CUATRO

Jose repasó Ajustes pantalla por pantalla y mandó veintitrés observaciones. La
tentación es hacer una lista de veintitrés arreglos. **Sería el error.** Al
ordenarlas por lo que las causa son **cuatro patrones y dos cosas sueltas**, y
esa diferencia cambia el trabajo entero: cuatro arreglos de raíz valen más que
veintitrés parches, y además impiden que vuelvan a aparecer en la próxima
pantalla que se escriba.

---

### 🔴 P-01 · Botones que siempre están encendidos — **seis pantallas, y una es peligrosa**

| Dónde | Qué dijo Jose |
|---|---|
| Name & Logo | *"siempre está activo el botón save changes, ¿por qué?"* |
| **Permissions** | *"siempre se puede eliminar el nombre del rol y también guardar… eso es peligroso"* |
| Prices | *"el botón save siempre está activo, aun luego de guardar se vuelve a poner activo"* |
| Daily movement report | *"los botones de save y send one now siempre están activos"* |
| Locations | *"los botones de rename/remove siempre están seleccionados"* |
| Projects | lo mismo al seleccionar |

**Por qué es UN hallazgo y no seis.** Un botón encendido es una promesa: *«hay
algo que hacer aquí»*. Si está encendido siempre, deja de decir nada — y
entonces la persona tiene que acordarse ella de si cambió algo, que es
exactamente el trabajo que la pantalla tenía que ahorrarle.

**Y en Permissions no es estética, es daño.** El nombre del rol se puede
vaciar y guardar. Un rol sin nombre es un rol que nadie puede nombrar después
—ni para dárselo a alguien ni para quitárselo— y el permiso sigue existiendo
por debajo. **Es lo único de esta tanda que puede dejar una instalación en un
estado del que no se sale desde la pantalla.**

**El arreglo de raíz, una sola vez:** un ayudante que compare *lo que hay en
pantalla* con *lo que se cargó*, y encienda Guardar sólo si son distintos. Lo
mismo que ya hace falta para el aviso de «tienes cambios sin guardar». Y una
regla aparte y no negociable: **Guardar no se enciende si el campo obligatorio
está vacío.**

---

### 🔴 P-02 · La selección por fila existe, y cada pantalla la hace a su manera

Jose: *"debemos implementar la forma de selección del checkbox con el botón de
edición igual que en los otros lugares aquí también"*, y lo repite para
Categories, Materials, Locations, Projects y Directory.

**Lo medido:** el mecanismo YA existe y YA está en las cuatro
(`_rowModeBarHtml('cfg' | 'loc' | 'pm' | 'mat')`). Así que esto no es «falta
implementarlo»: es que **se comporta distinto en cada una**, que es peor,
porque enseña una cosa y luego no la cumple.

El caso que lo deja claro es **Materials** (imagen 1): al renombrar, *"toda la
lista se queda desactivada hasta que el material se cambia de nombre"*, y el
nombre se escribe en una ventanita del navegador en vez de en la propia fila —
de ahí también *"se mezclan letras mayúsculas y minúsculas"*, porque ese camino
no pasa por la normalización que sí tiene el resto.

**Lo que Jose pide, y es lo correcto:** una sola forma en todas — casilla para
elegir, y los botones de acción que se encienden **con lo que haya elegido**.

Y su regla para Categories es la mejor parte, porque sale de pensar en lo que
significa cada acción:

> *"si selecciona una se activan rename/delete, si selecciona más de una, se
> desactiva rename y sólo queda delete"*

**Renombrar es de uno; borrar es de muchos.** Eso no es una preferencia: es la
diferencia real entre las dos operaciones, y una pantalla que la respeta no
necesita explicar nada.

**Y la disposición**, también de Jose: las categorías **agrupadas en el centro
como en «Low-Stock Monitor Settings»**, no en una lista vertical. Esa pantalla
ya resolvió el problema; copiarla es gratis y de paso hace que las dos se
parezcan.

---

### 🟠 P-03 · La lista salta cuando aparece la franja de acciones

Jose, en Projects: *"al seleccionar 2 o más proyectos con el checkbox, toda la
lista salta hacia abajo al mostrar la franja de merge/clear"*. Y en Locations:
*"no debería saltar toda la lista al aparecer la franja"*.

**Es la misma familia que la papelera que saltaba** (arreglado en la v13.5) y
el «Load more» que se iba al final (arreglado el 4/10): algo aparece **arriba**
de lo que estás mirando y empuja todo hacia abajo, así que la fila que ibas a
pulsar ya no está donde tu dedo iba.

**Y la solución ya está escrita dos veces en este proyecto:** la franja
**reserva su sitio** desde el principio (invisible, no ausente) en vez de
robarlo al aparecer. Es lo mismo que se hizo con el punto de conexión —*"el
arreglo es dejar de robar sitio y RESERVARLO"*— y con `_repintarSinSaltar`.

**Que haga falta una tercera vez es el hallazgo**: la regla existe, funciona, y
no hay nada que obligue a usarla en la siguiente pantalla.

---

### 🟠 P-04 · El menú de contacto existe en Movimientos y no en el resto

Jose lo pide tres veces: en **Suppliers**, en **Directory** y en los correos.

> *"quiero que la app muestre el mismo menú con una lista de los emails, y el
> botón de enviar correo, cuando pase el mouse por cada uno de los
> supplier/brands"*

Ya existe: es la tarjeta que sale al pasar por encima de la columna *User* en
Movimientos (nombre, correo, y los botones de Email / Meet / Schedule), y está
delegada en todo el documento, así que **llevarla a otra pantalla es ponerle la
clase y el `data-` a un `<span>`**, no escribir nada nuevo.

---

### 🔴 P-05 · **Proveedor y marca no son lo mismo** — y esto es de negocio, no de pantalla

Lo más importante de la tanda, y no es un fallo de la app: es un fallo del
modelo que la app aceptó sin preguntar.

> *"hoy me di cuenta de algo, supplier y brand no es lo mismo. Yo he estado
> usando la brand como el supplier en todas las apps, pero hoy recibí unos
> pallets de flashing tape de la marca **DUPONT**, pero el supplier se llama
> **ORPAC**, incluso el papel que firmé y subí al sistema tiene ese nombre."*

**Por qué importa de verdad, y no es ordenar nombres:**

- **El albarán firmado dice ORPAC.** Si el movimiento dice DUPONT, el papel y
  el registro **no se pueden casar** — y ese papel es la prueba de lo que
  entró. Es lo único que vale en una discusión.
- **A quién se le reclama** es al proveedor, no a la marca. Un material que
  llegó mal no se le reclama a DuPont.
- **El precio es del proveedor**, no de la marca: el mismo DUPONT cuesta
  distinto comprado a ORPAC o a otro. Y ahora que empieza el seguimiento de
  valor para OX, **mezclarlos mete ruido justo en la cuenta que acaban de
  pedir**.
- Y al revés: *«¿cuánto DUPONT tenemos?»* es una pregunta buena que hoy no se
  puede contestar si DUPONT está escrito en el hueco del proveedor de unas
  filas y no de otras.

**Lo que hay que decidir antes de tocar código** (y es de Jose):

1. ¿**Dos campos** (proveedor y marca) o **la marca dentro del material**?
   *Mi recomendación: dos campos.* La marca es del material y el proveedor es
   de la compra; meterlos en el mismo sitio es lo que ya pasó.
2. **Qué se hace con lo que ya está escrito.** Hoy hay filas donde el
   «proveedor» es en realidad una marca. **No se puede adivinar cuál es cuál**,
   y una migración automática sería inventarse datos. Lo honesto: campo nuevo
   vacío, y una pantalla que ayude a repartir los nombres existentes a mano,
   una vez.
3. ¿Entra en la plantilla de importación? (Yo: sí, como columna opcional.)

**Esto no es un arreglo rápido.** Toca el archivo, la importación, los
informes y la pantalla de entrada. Pero cuanto más tarde, más filas hay que
repartir después.

---

### 🟠 P-06 · Importar: elegir qué filas entran

Jose (imagen 5): casillas para elegir **una, varias o todas**, filtrar **por
categoría o por los datos de las cabeceras**, y que el botón **cuente sólo las
elegidas**.

**Media pieza ya existe y está esperando.** `commitImport` recibe
`skipRowNums` —*"viene vacío hoy. Está porque la pantalla de la v12.94 deja
destildar filas, y el sitio correcto para decidir qué entra es el servidor"*—
así que el servidor ya sabe saltarse filas; lo que falta es la pantalla.

**Y el botón es la parte que no se puede dejar para después.** Hoy dice
«Import 800 valid rows». Si se pueden destildar filas y el botón sigue
diciendo 800, es **exactamente el fallo del 22/10** —el botón decía 1.052 e
importaba 500— con otra ropa. El número del botón y lo que entra tienen que
salir del mismo sitio.

*(Y lo pequeño: «Download CSV Template» pasa a ser **un enlace al final del
párrafo**, no un botón. Tiene razón: no es una acción principal y compite con
«Choose File», que sí lo es.)*

---

### 🟡 P-07 · Materials: dos cosas sueltas

- **«Units per box/pallet» no se entera de los renombrados.** Jose corrigió
  `FLASHING TAPE 6"` y el recuadro de arriba siguió con el nombre viejo hasta
  salir y volver. Son dos listas de la misma pantalla que se pintan por su
  cuenta: `_renderPacksPanel()` no se vuelve a llamar cuando cambia un
  material. **Dos cosas que tienen que coincidir, en la misma pantalla.**
- **«Showing first 80. Type to filter.»** sale con la lista corta. El código
  lo condiciona a `filtered.length > 80`, así que **tal como está escrito no
  debería salir** — hay que mirar en qué pantalla exactamente lo vio (el
  recorte no lo deja ver) antes de tocar nada.

---

### 🟡 P-08 · Error Log y System: caben en la mitad de sitio

Error Log, propuesta de Jose: juntar **hora + usuario**, **gravedad + dónde**,
y el **id delante del mensaje**. Altura de fila estándar. **Clic en cualquier
parte de la fila** para leer el texto entero, y **mantener pulsado** para que
salga un botón de copiar el mensaje completo.

Las tres son buenas y la última es la que más vale: un mensaje de error que no
se puede copiar entero es un mensaje que hay que transcribir a mano para
pedirle ayuda a alguien.

System: *"recoger todos esos mensajes y dejarlos dentro de un abanico que se
abre sólo al dar clic en «ver», así como «All backups in Drive (xx)»"*. De
acuerdo, y el motivo es el mismo que ya se aplicó a los respaldos: lo que casi
siempre está bien no debe ocupar sitio permanente.

---

### 📌 El orden que propongo, y por qué

| | Qué | Por qué ahí |
|---|---|---|
| **1** | **P-01 en Permissions** (sólo ahí) | Es lo único que puede dejar una instalación rota desde la pantalla. El resto de P-01 es incomodidad |
| **2** | ~~N-01 y N-02~~ | Los dos que Jose lleva viendo desde la v13.5 |
| **3** | P-01 completo + P-03 | Son los dos que se arreglan de raíz una vez y no vuelven |
| **4** | P-02 (empezando por Categories, que es el diseño que Jose ya definió) | Es el más grande de los de pantalla |
| **5** | P-06 (importar) | Tiene media pieza hecha en el servidor |
| **6** | **P-05, proveedor y marca** | El más valioso y el que más decisión necesita. **Cuanto más tarde, más filas hay que repartir a mano** |
| — | P-04, P-07, P-08 | Pequeños, cuando toque |

---

### 🔴 N-17 · La app le dice a cada cliente que tiene la mitad del espacio que tiene

Salió de una pregunta de Jose del 3/11 sobre si varios Sheets dan memoria
infinita. Buscando la respuesta apareció esto:

> **Google dobló el tope de celdas de un Sheet: de 10 a 20 millones.**
> Disponible para todos desde el **10/09/2026**, y aplica a los archivos
> nuevos, **a los que ya existen** y a los importados.
> *(workspaceupdates.googleblog.com, 10/09/2026)*

Y la app lleva esto escrito:

```js
var SHEET_CELL_LIMIT = 10000000;
```

**Consecuencia:** Ajustes → Sistema le dice a cada cliente que ha gastado el
doble de lo que ha gastado, y los «años que te quedan» que calcula
`spaceEstimate_` son **la mitad de los de verdad**.

No es un número de adorno: es la cuenta que decide cuándo hay que construir el
cierre de período (el disparador acordado el 27/10 es el **60 %**). Con el tope
a la mitad, ese disparador salta **años antes de tiempo** — o sea, trabajo
grande adelantado por un dato viejo.

**Es la falta de siempre, y esta vez contra algo que no controlamos:** una
constante escrita a mano que tiene que coincidir con un límite que pone Google
y que Google cambia sin avisarnos.

**Mi recomendación, y la decides tú:**

1. Subir la constante a `20000000`. Es una línea.
2. Y lo que de verdad importa: **que el número lleve fecha y fuente al lado**,
   porque ya cambió dos veces (5M → 10M en 2022, 10M → 20M en 2026). Una
   constante sin fecha no se vuelve a mirar nunca.
3. Rehacer la tabla de `CUANDO-SE-LLENE-EL-SHEET.md`, que además usa
   **22 columnas** cuando `AC_WIDTH` ya es **26**. Los dos errores van en
   direcciones contrarias y no se cancelan.

Con 20M celdas y 26 columnas, el techo real por archivo pasa de ~250.000–300.000
movimientos a **~500.000**. Ningún cliente está cerca.

---

### 🟠 N-10 · Movimientos que no se pueden marcar, y nada dice por qué

Jose, 3/11, con dos capturas del teléfono: *"¿por qué hay movimientos que no
puedo seleccionar? Son los más viejos que hay, creo."*

**Acertó.** Son los **archivados** (`ARCHIVE_HISTORY`), y la regla está escrita a
propósito en `renderMovements`:

```js
var selCell = isAdmin
  ? '<td class="mov-sel-cell">' + (m.archived ? '' : '<input …>') + '</td>'
```

Un movimiento archivado **no se puede editar ni borrar**, así que ofrecer la
casilla sería ofrecer un callejón sin salida. La decisión es correcta.

**Lo que está mal es el silencio.** Una fila con la casilla simplemente ausente,
sin una palabra, no se lee como «esto no se puede tocar»: se lee como que la app
se rompió. Y la prueba es que Jose lo mandó como fallo.

Y fíjate en el contraste, porque la app ya sabe hacerlo bien dos líneas más
abajo: un movimiento **sin id** sí lleva casilla, **desactivada y con su
explicación** (*"This movement has no ID yet"*). El archivado no lleva nada.

**El arreglo:** la misma casilla desactivada, con su motivo — *"Archived
movements are read-only — they can be viewed and exported, not edited."* Es una
línea, y convierte un fallo aparente en una respuesta.

---

### 🟠 N-11 · El Dashboard enseña materiales que Movements no, y hay que acordarse

Jose: *"tuve que cargar el historial viejo, todo, para poder ver los nombres que
veía en dashboard pero no en movements, y lo hice porque recordé algo sobre eso,
**no porque la app me lo dijo o sugirió**."*

Esa última frase es el hallazgo entero.

**Por qué pasa, y es correcto que pase:** el Dashboard suma TODO el histórico
—por eso el material aparece con su stock— mientras que Movements sólo trae lo
reciente, para que la app no tenga que descargar doce meses en cada entrada. Las
dos cosas están bien por separado.

**Lo que falta es la frase que las une.** Cuando el filtro o la búsqueda de
Movements da menos resultados de los que el Dashboard conoce para ese material,
la app lo sabe —tiene los dos números— y no lo dice. Debería: *"3 movements
here. This material also has older ones in the archive — load them."*, con el
botón al lado.

Hoy la app depende de que el usuario **recuerde** una característica. Eso no es
una característica: es una trampa con un truco.

---

### 🟡 N-12 · La columna de fecha enseña dos cosas distintas con dos formatos

Se ve en las mismas capturas, y Jose no lo mandó — lo vi midiendo lo anterior:

```
2026-07-20            ← unas filas
03/31/2026 08:11      ← otras
```

No es «archivadas contra activas». Es esto, de `renderMovements`:

```js
_he(m.dateRec || m.timestamp || '—')
```

**La fecha de recepción si la hay; si no, la de captura.** Dos datos con
significados distintos —cuándo llegó el material contra cuándo alguien lo
tecleó— en la misma columna, sin etiqueta que los distinga, y encima con dos
formatos distintos porque vienen de sitios distintos.

Una fecha en un almacén se usa para discutir con un proveedor. Que a veces sea
una cosa y a veces otra, sin decirlo, hace la columna inservible para eso.

**Lo mínimo:** un formato único para las dos. **Lo correcto:** que la ayuda al
pasar por encima diga cuál de las dos es.

---

### 🟡 N-13 · «64 of 65» — la explicación existe y en el teléfono no se puede leer

Jose: *"¿qué significa 64 of 65? ¿Qué debo intuir o entender por eso?"*

**Significa: 64 disponibles de 65 contabilizados.** El de abajo es la suma de
todo lo que la app sabe de ese material —en bodega, en obra, reservado,
desperdiciado— y el grande es lo que se puede sacar hoy. La diferencia de 1 está
en alguno de los otros estados.

**Y la app ya lo explica**: la barra de colores lleva una ayuda con el desglose
completo, línea por línea, incluidos los ceros.

**El problema es que esa ayuda sale al pasar el ratón por encima, y en un
teléfono no hay ratón.** Jose lo está mirando en el móvil, que es donde se usa
esto en una bodega. Así que la respuesta está escrita y es inalcanzable
justamente en el aparato donde más falta hace.

**El arreglo:** que en pantalla táctil el bloque se abra al tocarlo. Y como el
número de arriba es el que se lee, ponerle debajo la palabra que falta
—`available`— para que no haya que buscar nada en el caso normal.

---

### 🟠 N-14 · Transfer: la estantería sugerida añade una fila en vez de llenar la vacía

Jose, con dos capturas: *"al hacer transfer aparece la parte donde se pone
source rack, qty, destination, etc., pero al dar clic en la locación sugerida,
se agrega otro campo más a lo que ya hay, dejando los demás campos vacíos y que
deben ser borrados antes de guardar porque si no sale un error."*

**Encontrado, y son dos líneas de código que no se conocen entre sí.**

`_initMultiTransferSection` siembra **una fila vacía** al abrir, a propósito,
para que la pantalla no se vea como una cabecera suelta:

```js
addTransferRow('', '', '', true /* silent */);
```

Y pulsar la estantería sugerida hace esto:

```js
function addTransferRowFromChip(chip){
  …
  addTransferRow(rack, qty, '');   // ← AÑADE. Siempre.
}
```

Así que quedan dos: la sembrada, vacía, y la buena. Y la vacía no deja guardar.

**La forma del fallo es la de siempre**: cada una de las dos hace exactamente lo
que su nombre dice, y nadie decidió qué pasa cuando se juntan.

**El arreglo:** que al pulsar la estantería se **rellene la primera fila vacía**
si la hay, y sólo se añada una nueva cuando todas estén en uso. Es lo que
cualquiera espera y quita el paso de borrar a mano.

---

### 🟠 N-15 · El teléfono, MEDIDO — y el problema no es el que parece

Jose: *"creo que sí está en el backlog pero debemos trabajar en la vista de las
ventanas en teléfono, la mayoría no está optimizada."*

Había una cinta métrica escrita para esto (`tools/audit-responsive.js`) que
abre la app de verdad en seis tamaños y mide. **Llevaba sin poder arrancar**
—ver N-16— así que lo primero fue arreglarla. Esto es lo que dice:

| Tamaño | Pestaña | La página se va de lado | Demasiado pequeño para el dedo |
|---|---|---|---|
| phone-360 | movements | **4 px** | 3 |
| phone-360 | dashboard | 0 | 2 |
| phone-390/430 | todas | **0** | 2–3 |
| tablet | todas | 0 | 2–6 |

**Y la conclusión no es la esperada: el reparto está bien.** Las tablas que
«se salen» lo hacen **dentro de su propia caja**, que es correcto y a propósito
—una tabla de 23 columnas se desplaza, no se encoge—. La página sólo se va de
lado en un sitio y por 4 píxeles.

**Lo que sí está mal, y es grande, son los sitios donde hay que poner el dedo:**

```
mov-select-cb   13 × 13 px      ← la casilla de marcar un movimiento
movSelAll       13 × 13 px      ← la de marcar todos
stock-select-cb 13 × 13 px
```

**Trece píxeles.** Apple pide 44, Android 48. Y no es una casilla cualquiera:
**es la que va justo antes del botón de borrar**, en una bodega, a veces con
guantes. Que Jose esté marcando movimientos en el móvil con una diana de 13 px
explica más de un dedazo.

**Entonces el trabajo de teléfono no es rehacer pantallas: es agrandar lo que se
toca.** Mucho más barato y arregla lo que de verdad duele.

---

### ⚪ N-16 · La cinta métrica del teléfono llevaba rota sin que nada lo dijera

`tools/audit-responsive.js` tenía la ruta del navegador escrita a mano:

```js
executablePath:'/opt/pw-browsers/chromium-1194/chrome-linux/chrome'
```

La máquina trae la **1243**. O sea que **la única herramienta que mide la app en
un teléfono llevaba quién sabe cuánto sin poder arrancar**, y nada lo dijo —no
está en la suite, así que nadie la ejecutaba.

Otra vez dos cosas que tienen que coincidir sin que nada lo obligue: la ruta
escrita y el navegador instalado.

**Arreglado el 3/11:** ahora manda `CHROME_PATH`, como el resto de la suite, y
sin él deja que Playwright busque el suyo.

---

### 🟠 N-05 · El fichero de 600 filas no termina de leerse

Jose: *"el archivo de 20 filas sí lo carga pero el de 600 no… sigo esperando y
no carga."*

**Lo que ya medí, para no perder el tiempo buscando donde no está:**

| Paso | Coste medido |
|---|---|
| Partir el CSV y validar 600 filas | **10 ms** |
| El fichero en sí | ~45 KB · ~60 KB en base64 |
| `loQueCrearia_` | una lectura de CONFIG, en memoria |
| `importacionConHuella_` | 400 filas de auditoría, una lectura |

**Nada de eso tarda minutos.** Así que el tiempo se va en otro sitio, y hay dos
candidatos reales que **no se pueden distinguir leyendo el código**:

1. **La conversión del .xlsx.** `excelToSheets_` sube el fichero a Drive, pide
   la exportación en zip, lo descomprime y borra la copia: **tres viajes de red**
   antes de leer una sola fila. Un .csv no pasa por aquí. *Pregunta que lo
   resuelve en un minuto: ¿el de 600 es .xlsx y el de 20 .csv?* Si es así, el
   culpable es la conversión y no el tamaño.
2. **La cuota compartida** (H-18): la app corre con la cuenta del administrador,
   así que las ejecuciones del almacén entero se suman. Una lectura que espera
   detrás de otra cosa parece una lectura lenta.

**Cómo salir de la duda, en este orden:**

1. **Mirar el registro de ejecuciones** del script (Apps Script → Executions).
   Dice si `parseImportFile` llegó, cuánto tardó y si murió a los 6 minutos. Es
   la diferencia entre «el servidor está trabajando» y «la respuesta se perdió»,
   y ninguna otra cosa la distingue.
2. **Probar el mismo fichero guardado como .csv.** Si va, el culpable es la
   conversión de Excel y hay sitio donde arreglarlo.
3. **Devolver los tiempos por paso** en la respuesta de `parseImportFile`
   (subida · conversión · lectura · huella). Es lo que convierte esto en un
   número en vez de una teoría — y lo que falta para poder decir «arreglado».

> **CERRADO el 3/11 por N-08.** Jose mandó el registro de ejecuciones y
> confirmó que **todos sus ficheros son CSV**. No era la conversión de Excel ni
> el tamaño: era nuestro propio guardia de cuota. Los dos candidatos de arriba
> quedan descartados por medición, no por opinión. Lo que queda está en N-08.

---

### 🔵 N-06 · La pregunta del tope de 200 — contestada

Jose: *"¿y qué pasa si ya hay movimientos en la papelera? ¿igual me deja marcar
y eliminar 200?"*

**Sí, y es a propósito.** El tope cuenta **lo que marcas en esta operación**, no
lo que ya hay guardado. 200 hoy y 200 mañana son 400 en la papelera.

**Y eso sigue siendo un problema de verdad**, el único que sobrevive de H-01: la
papelera **enseña** 200. Con 400 dentro, 200 no se ven. El tope por operación
evita el borrado de media hora que mediste el 22/10, pero no evita que la
papelera acabe guardando más de lo que puede mostrar. Lo que lo cierra es
**paginar o agrupar la papelera**, que es lo último de tu orden y sigue pendiente.

---

### 🔵 N-07 · Apuntado para hacer luego, sin construir todavía

| | Qué | Mi opinión |
|---|---|---|
| **a** | La pantalla de precios en el orden correcto: **categoría → buscar el material → unidad → precio** (imagen 2) | De acuerdo, y además es **lo que desbloquea el encargo de OX** — ver `VALOR-DEL-INVENTARIO.md` §3.1. Yo la pondría antes que nada de esta lista |
| **b** | ~~En Básico no debería dejar poner precios~~ | **Resuelto el 3/11: se queda.** Jose: *"tienes razón, sería un buen feature para algo básico"*. La pantalla de precios de la v13.6 está abierta en Básico |
| **c** | Un anillo de carga que se llena mientras la app ya va leyendo el fichero | **No al anillo**, y el motivo es el de siempre en este archivo: un anillo que se llena sin saber cuánto queda **finge un progreso que no existe**. Lo que sí: **empezar a leer el fichero en cuanto se elige**, no al pulsar. Eso es gratis porque el fichero ya está en el navegador. Pero primero N-05: si tarda cuatro minutos, adelantarlo no lo arregla |
| **d** | Poner la versión y el código de la compilación en Ajustes, además del menú de usuario | **Sí, y es gratis.** Va en Ajustes → System, al lado del espacio usado. El motivo no es el adorno: cuando algo no cuadra, lo primero que hay que saber es **qué versión tiene delante el cliente**, y hoy para eso hay que pedirle que abra el menú de su foto |

---

## 🟠 H-01 · La papelera sólo enseña 200, y Jose ya borró 490

> **Bajada de 🔴 a 🟠 el 27/10, y la corrección es de Jose.** Yo dije que esto
> «bloquea» su idea de agrupar. No la bloquea. Yo estaba usando **la cuenta
> actual, ya descuadrada, como punto de partida**, y su propuesta parte de un
> inventario cuadrado. Y con **deshacer una importación fuera de la papelera**,
> el caso que llenó la papelera de 490 filas **deja de existir**: esas 490 no
> fueron 490 borrados, fue una importación deshecha.
>
> **Orden que queda, y es el suyo:** deshacer una importación desde Import →
> tope de 200 al borrar → agrupar → paginar la papelera, al final.
>
> **Lo único que sobrevive del hallazgo**, y es un requisito *dentro* de
> agrupar, no antes: el tope de 200 es **por operación, no acumulado**. 200 hoy
> y 200 mañana son 400 en la papelera, y la lectura seguiría enseñando las 200
> últimas. Así que **el número que enseñe la vista agrupada no puede salir de
> una lectura truncada**: o lo cuenta el servidor sobre toda la hoja TRASH, o la
> pantalla dice «las 200 más recientes de 400». Un número inventado por el
> recorte es peor que no agrupar. Con la limpieza a los 30 días el techo pasa a
> ser «lo borrado en 30 días», que en un almacén normal no llega a 200.

**Dónde:** `Code_v3_fixed.gs` ~15264, en `listTrash`.

```js
var span = Math.min(200, tLast - 1);   // the tail: recent deletions
```

**Qué pasa.** La lista de la papelera lee **sólo las últimas 200 filas**. El
23/10 Jose borró **490 movimientos de una vez**. De ésos, **290 no aparecen en
la papelera y no se pueden devolver desde la app.**

**Por qué hay que arreglarlo, exactamente.** No es una pantalla incompleta: es
**la vía de recuperación**. Toda la promesa de «borrar se puede deshacer»
descansa en esta lista, y se rompe justo en el caso en que más falta hace — un
borrado masivo hecho por error. Y falla **en silencio**: no dice «hay 290 más»,
simplemente no están, así que alguien concluye que se perdieron.

Las filas **no están perdidas** —siguen en la hoja TRASH— pero sólo se llega a
ellas abriendo el Sheet a mano, y la regla de este producto es *el cliente no
debe ir al sheet nunca*.

**Lo que yo haría:** paginar o filtrar del lado del servidor (traer por
material, por fecha o por lote de borrado), no subir el 200 a 2000 — eso sólo
mueve el muro y además trae a la pantalla miles de filas que nadie va a leer.
Encaja con la idea de agrupar que propuso Jose el 26/10.

---

## 🟠 H-02 · Decimos que la papelera guarda 30 días. No guarda 30 días: guarda siempre

**Dónde:** la hoja TRASH está clasificada como *registro* (`~1008`), el grupo
cuyas filas «sólo se añaden». **No hay ninguna limpieza automática.** Lo único
que vacía la papelera es el botón «🗑 Empty the trash».

**Qué decimos, en cambio.** En la landing, `t47`: *«la papelera que guarda 30
días un movimiento borrado para que lo puedas devolver»*. Y la app repite la
idea.

**Por qué hay que arreglarlo.** Por dos motivos, y el segundo es el caro:

1. **El texto es falso**, y en un sentido que confunde al cliente justo cuando
   más nervioso está: alguien que borró algo hace cinco semanas lee «30 días» y
   concluye que ya no se puede recuperar, cuando sí se puede.
2. **La hoja crece sin tope.** Es la misma clase de problema que resolvió el
   archivado de movimientos viejos, sin resolver aquí. Un cliente con años de
   uso acumula una papelera que nadie vacía nunca.

**Decisión de Jose, y es de producto:** o se construye la limpieza a los 30
días —y entonces el texto es verdad— o se cambia el texto a lo que la app hace.
**Yo haría lo segundo primero** (es una frase, hoy) y lo primero después,
porque borrar automáticamente lo que alguien podría querer devolver no es un
cambio que se deba hacer con prisa.

---

## 🟠 H-03 · Pedimos un permiso sensible de Google que no usamos **nunca**

**Dónde:** `appsscript.json`, `https://www.googleapis.com/auth/userinfo.profile`.

**Medido.** Comparé los once permisos declarados contra las llamadas reales del
código:

| Permiso | Usos en el código |
|---|---|
| `userinfo.email` | 21 |
| **`userinfo.profile`** | **0** |
| `spreadsheets.currentonly` | 113 |
| `drive` | 30 |
| `documents` | 2 |
| `script.external_request` | 11 |
| `script.send_mail` | 16 |
| `script.scriptapp` | 18 |
| `script.deployments` | 9 |
| `script.projects` | 1 |
| `script.container.ui` | 18 |

Y comprobé que tampoco se usa indirectamente: no hay una sola llamada a
`getUsername()` ni a nada que lea el nombre o la foto del perfil.

**Por qué hay que quitarlo, exactamente.** `userinfo.profile` es un permiso
**sensible**. Cada permiso sensible es una línea más en la pantalla que el
cliente tiene que aceptar al instalar, y esa pantalla **es la objeción número
uno de este producto** — es la razón de que exista una edición Básica con un
solo permiso. Estamos pagando ese precio por algo que no usamos ni una vez.

**Tamaño:** una línea. **Riesgo de quitarlo:** hay que comprobar que ninguna
instalación viva dependa del consentimiento ya dado; quitar un permiso del
manifiesto obliga a volver a autorizar. Hay que mirarlo antes, no después.

---

## 🟡 H-04 · Un escape de comillas a mano, a una llamada de ser explotable

**Dónde:** `Index_v3_fixed.html` ~19973, en `addDocGroup`.

```js
value="' + name.replace(/"/g,'&quot;') + '"
```

Escapa `"` y **no escapa `&`**. Un nombre que contenga el texto `&quot;` lo
decodifica el navegador a una comilla de verdad, se sale del atributo, y lo que
venga detrás se ejecuta.

**Hoy NO es explotable, y lo comprobé:** los tres sitios que llaman a esa
función pasan `null` o la cadena literal `'Document'`.

**Por qué hay que arreglarlo igual.** Porque la seguridad de esa línea no está
en la línea: está en que **los tres que la llaman sigan pasando literales**. Es
*dos cosas que tienen que coincidir sin que nada lo obligue*, otra vez. Y el
contexto acaba de cambiar: con el importador de CSV abierto en la edición
gratis, el nombre de un material **lo escribe otra persona, en un fichero**.

**Tamaño:** una línea — usar `_he()`, que ya existe.

---

## 🟡 H-05 · La pantalla de «Signed in» imprime sin escapar un texto de terceros

**Dónde:** `Code_v3_fixed.gs` ~2192, en `handleOAuthCallback_`.

```js
'<p style="color:#555">' + msg + '</p>'
```

`msg` sale de la respuesta del servidor de tokens de Google o de `err.message`.

**Gravedad baja, y conviene decir por qué** en vez de pintarlo peor: quien
ataca **no controla ese texto**. Controla el `code` de la URL, y ese code va a
Google, que contesta con sus propios mensajes.

**Por qué arreglarlo igual:** estamos metiendo en nuestra página, sin escapar,
una cadena que decide un tercero. Es una línea y quita la pregunta para
siempre.

---

## 🟠 H-06 · La pantalla de inicio de sesión se puede incrustar en cualquier web

**Dónde:** `Code_v3_fixed.gs` ~2194.

```js
.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
```

Cualquier sitio puede meter esta página en un marco invisible dentro del suyo.
En una página cualquiera daría igual; en la de **iniciar sesión**, es el montaje
clásico para que alguien pulse donde no cree estar.

**Y aquí hay que parar: no sé si ese `ALLOWALL` hace falta.** La app corre
dentro de un marco de Google y es posible que el flujo de sesión no funcione sin
él. **Cambiarlo a ciegas podría dejar a un cliente sin poder entrar, que es
peor que el riesgo que quita.**

**Lo que haría:** medirlo en una copia de pruebas con el modo por defecto. Si
entra, cambiarlo. Si no, dejarlo y **escribir aquí por qué**, para que dentro de
un año nadie lo lea como un descuido. **Decisión de Jose.**

---

## 🟡 H-07 · El mensaje de la papelera propone una causa falsa

**Dónde:** `Code_v3_fixed.gs` ~15225.

Lo encontró Jose el 26/10. Al devolver una salida cuya entrada también está en
la papelera, el guardia la rechaza —**y hace bien**— pero el mensaje dice *«el
almacén cambió mientras estaba en la papelera»*, que en su caso **era falso**, y
la pista que da manda a mirar donde no está.

**Por qué hay que arreglarlo.** Porque convierte un problema de orden con
solución de un clic en lo que parece un fallo de la app. Un cliente que ve eso
**desconfía de la papelera entera**, que es justo la función que existe para
dar confianza.

El detalle de cómo, y la decisión que hace falta antes, está en
`docs/BACKLOG.md`.

---

## ⚪ H-08 · `documents` se pide por una función que la gratis ni tiene

**Dónde:** `appsscript.json`; `DocumentApp` se usa **2 veces**, las dos para
crear un Google Doc temporal al subir un documento (`~9155`).

No es un fallo: el permiso se usa. Lo anoto porque **es un permiso sensible
sostenido por una sola función**, y si algún día esa función cambia de forma
—por ejemplo, si el lector de facturas deja de pasar por un Doc temporal— el
permiso debería irse con ella. Hoy no hay nada que lo vigile.

---

## ✅ H-09 · Quitar un documento sólo quitaba el ENLACE — **ARREGLADO en la v15.9**

**Dónde:** `Code_v3_fixed.gs` `updateDocument_` (~8729). Lo encontró Jose el
26/10: *"podemos cambiar esos documentos y fotos pero nunca eliminarlos por
completo, no hay opción."*

**Comprobado.** La ✕ de un documento adjunto marca la fila como quitada, y el
servidor escribe la lista que queda en la celda `DOC_LINKS` del movimiento.
**Y nada más.** No hay una sola llamada a Drive en ese camino: el fichero sigue
en la carpeta del administrador, entero, para siempre.

Lo mismo con **las fotos de rack**: no existe ninguna función para borrar una.
Se pueden reemplazar; quitarlas, no.

**Por qué es ALTA, y no es por el espacio.** Es por lo que el cliente cree que
hizo:

1. **Pulsa ✕, el documento desaparece de la pantalla, y concluye que lo
   borró.** No lo borró. Si ese PDF llevaba el precio de un proveedor, o una
   foto de algo que no debía fotografiarse, sigue ahí — y la app le dijo que
   no.
2. **Es nuestro problema además del suyo.** Un cliente que borra algo
   «definitivamente» y luego descubre que seguía guardado tiene una queja
   razonable, y en algunos sitios una obligación legal detrás.
3. El espacio es lo de menos, pero también: esos ficheros cuentan contra el
   Drive del administrador y **nadie los va a encontrar nunca**, porque ya no
   hay ningún enlace que lleve a ellos.

**Lo que yo haría, y hay una decisión dentro:** mandar el fichero **a la
papelera de Drive del cliente** (`setTrashed(true)`), no destruirlo. Así se
puede recuperar 30 días desde el propio Drive, que es el comportamiento que
cualquiera espera. Destruirlo del todo sería irreversible y no hace falta.

**Decisión de Jose:** si al pulsar ✕ se avisa («esto también lo quita de tu
Drive») o se hace callando. Yo avisaría, porque hoy la gente cree que ya lo
hace.

---

### ✅ CÓMO QUEDÓ, v15.9

**Se avisa.** Jose dijo *"haz lo tuyo, todo, en el orden que quieras"*, así que
la decisión la tomé por la razón que ya estaba escrita arriba: hasta ahora no
hacía falta avisar porque **no pasaba nada**; ahora sí pasa. El aviso dice qué
pasa —a la papelera de Drive, 30 días para recuperarlo— y después se dice
**cuántos** ficheros fueron, que es una promesa que la app puede cumplir.

**Y las tres decisiones de fondo:**

1. **`setTrashed(true)`, no destruir.** Un borrado que no se puede deshacer no
   es un borrado mejor.
2. **La misma frontera que para LEER un fichero** (`isFileWithinAppFolder_`). Un
   `DOC_LINKS` es una celda, y una celda la puede escribir una persona: sin la
   comprobación, «quitar un documento» sería una forma de mandar a la papelera
   cualquier fichero del Drive del dueño. Lo que queda fuera no se toca y queda
   **en el registro de errores**, no en silencio.
3. **No se tira un fichero al que apunta otra fila** — y la que importa es la de
   `MOVEMENT_TRASH`: restaurar un movimiento borrado tiene que devolver sus
   documentos. Se miran las tres hojas que guardan movimientos.

**La celda se escribe PRIMERO y el fichero después.** La hoja es la fuente de
verdad: si Drive falla, lo peor que pasa es que ese fichero se queda donde
estaba y queda escrito. Al revés, un fallo al escribir la celda dejaría un
enlace apuntando a algo que ya está en la papelera.

**Las fotos de estante, las dos mitades.** No existía ninguna forma de quitar
una —se podía reemplazar y nada más— y **reemplazar dejaba la vieja suelta para
siempre**. Ahora hay una ✕ en la tarjeta, al otro lado del botón de reemplazar
a propósito, y reemplazar tira la anterior.

**Y una puerta que ya existía y no comprobaba nada.** `trashFileQuietly_` tira
un fichero sin mirar en qué carpeta está; vale para el logo de la empresa, cuyo
id guarda la app en sus Script Properties y que además vive en la carpeta
maestra. Pero `forgetRackPhotos_` la usaba con un id **sacado de una celda**. Ésa
pasó a la puerta comprobada. Las dos tienen ahora escrito arriba cuál es cuál y
por qué hay dos.

`tools/test-borrar-de-verdad.js` (37) lo ejecuta sobre un Drive de mentira que
apunta quién fue a la papelera — no comprueba que el archivo «contenga
setTrashed», que pasaría igual con la llamada detrás de un `if` que nunca se
cumple.

---

## Lo que falta por mirar

Parte 2 sigue abierta: el camino de los documentos adjuntos y quién puede
abrirlos (ya hay un hallazgo del 26/10 en `BACKLOG.md`), el alcance de `drive`
frente a `drive.file`, y el camino de los respaldos. Después, Parte 3 —el
perímetro: OAuth, el token de sesión, qué pasa al quitarle el acceso a alguien
con la pestaña abierta— y Parte 4, lo que Google puede cambiar debajo.

Y el análisis estructural, que es la otra mitad del encargo.

---

## 🟠 H-10 · El respaldo copia **todas** las Script Properties menos cuatro nombres

**Dónde:** `Code_v3_fixed.gs` ~6828 (`SNAPSHOT_EXCLUDE`) y ~6917.

Antes de cada copia, la app vuelca las Script Properties en una pestaña para que
la copia las herede. **Por defecto se copia todo**: sólo se salvan cuatro
nombres exactos (`OAUTH_CLIENT_SECRET`, `GEMINI_API_KEY`, `SESSION_SECRET`,
`WMS_SESSIONS`). Hoy está bien y el motivo de cada uno está escrito.

**Por qué hay que arreglarlo.** El día que se añada una propiedad con un secreto
—Stripe, un webhook, una contraseña de correo— **se copia sola**, a la hoja y a
cada respaldo, sin que nadie haga nada mal. Y el fallo es retroactivo: cuando se
descubra, el secreto ya está en treinta copias repartidas por el Drive del
cliente, y quitarlo de la lista **no limpia las que ya existen**.

**Lo que yo haría:** añadir un patrón sobre el nombre
(`/SECRET|KEY|TOKEN|PASSWORD|PRIVATE/i`) que excluya por defecto. Así el
descuido falla hacia el lado seguro.

---

## 🟠 H-11 · Nuestro secreto de OAuth es el mismo en todas las instalaciones y vive en el Drive de cada cliente

**Dónde:** `OAUTH_CLIENT_SECRET`, en las Script Properties de cada copia.

No es una fuga: **es el diseño**, y el código ya lo dice. El administrador de
cualquier cliente puede leerlo porque el proyecto es suyo.

**Por qué importa igual:** con el identificador y el secreto se puede montar una
pantalla de consentimiento que **diga «Acopio»** y pedirle permisos a quien sea
—no da acceso a datos de otro cliente, pero sí permite engañar en nuestro
nombre—; y **rotarlo los rompe a todos a la vez**, porque no hay forma de
cambiarlo para uno solo.

**Lo que yo haría, a partir de cierto número de clientes:** un cliente OAuth por
instalación, que además es lo coherente con *"tus datos en tu cuenta"*. El coste
es un paso más, feo, en la instalación. **Decisión de Jose.**

---

## 🟠 H-12 · La frontera de la carpeta de documentos acepta por NOMBRE

**Dónde:** `isFileWithinAppFolder_` (~1782), segunda línea del bucle.

El identificador se comprueba primero y está bien. Pero también se acepta la
carpeta **por nombre**, y la lista de nombres lleva uno **fijo en el código**
(`OX_WMS_v3_Docs`). Cualquier carpeta del Drive del administrador que se llame
así —incluida **una que le hayan compartido**— vuelve servible todo lo que tiene
debajo, hasta ocho niveles.

**Por qué importa ahora y no antes:** con una instalación no podía chocar con
nada. **El plan es tener muchos clientes**, y quien tendrá carpetas con ese
nombre es justo el que administra más de una copia.

**Por qué no se puede quitar sin más:** las instalaciones anteriores al
asistente no tienen identificador guardado y se quedarían sin abrir ni un
documento.

**Lo que yo haría:** aceptar el nombre **sólo cuando no hay identificador
guardado** para esa carpeta.

---

## 🟠 H-13 · La limpieza de los ficheros públicos existe, pero hay que ir al Sheet a pulsarla

**Dónde:** `menuRevokePublicSharing` (~12418).

Hasta la v8.10 cada foto y documento se subía marcado **«cualquiera con el
enlace puede ver»**. La línea se quitó, pero eso sólo afecta a lo que se sube
desde entonces. Para lo ya subido hay una función que lo arregla, y está bien
hecha.

**El problema es cómo se llega a ella:** vive en el menú del Sheet —y la regla
es *el cliente no debe ir al sheet nunca*—, y **nada le dice que existe**. No
hay aviso ni cuenta en ninguna pantalla.

**Por qué es MEDIA y no baja:** son facturas de proveedores con precios y
albaranes con nombres de clientes, públicas con enlace, en instalaciones que
nadie ha revisado.

**Lo que yo haría:** que **🩺 Check this installation** los cuente, lo diga, y
tenga el botón ahí dentro. La función ya está escrita.

> ### ✅ DECIDIDO EL 27/10 — SE HACE
>
> Jose: *"anótalo como decisión tomada, no hagas nada aún."*
>
> **Qué se construye:** 🩺 Check this installation cuenta los ficheros de la
> carpeta que siguen compartidos con enlace público, lo dice con el número
> (*"412 files are shared with a public link"*), y lleva el botón de arreglarlo
> **dentro de la app** — no en el menú del Sheet.
>
> **Lo que NO cambia:** `menuRevokePublicSharing` se queda donde está. Ya
> funciona, respeta el límite de seis minutos y se puede correr varias veces.
> Lo único que se añade es la forma de enterarse y de pulsarlo sin salir de
> la app.
>
> **Tamaño:** media tarde. **Pendiente de construir.**

---

## 🟡 H-14 · Un documento lo abre cualquiera con sesión, sea cual sea su rol

**Dónde:** `resolveOwnFile_` (~1694).

Comprueba sesión, cuota y que el fichero esté dentro de la carpeta de la app.
**No comprueba el rol ni de quién es el movimiento:** la frontera es la carpeta,
no la persona.

**Baja hoy, y por qué:** los identificadores de Drive no se adivinan y todos los
usuarios ven los mismos movimientos, así que quien puede pedirlo ya veía el
enlace.

**Por qué se anota igual:** esa frase es **una propiedad de hoy, no una
garantía**. El día que haya permisos por proyecto o por bodega —que está en la
lista— el documento se seguirá abriendo para todos y nadie se acordará de esta
función.

---

## 🟠 H-15 · El inicio de sesión entero descansa en una cadena hecha con `Math.random()`

**Dónde:** `Index_v3_fixed.html` ~27422 y `Code_v3_fixed.gs` ~2245 (`pollLogin`).

```js
var state = 'st_' + Math.random().toString(36).slice(2) + '_' + Date.now();
```

**El camino completo:** la ventanita de Google devuelve el correo verificado y
el servidor lo guarda en la caché bajo `login_<state>` durante 300 segundos.
`pollLogin(state)` **no tiene autenticación** —no puede tenerla, corre antes de
que exista ninguna identidad— así que **quien presente el `state` correcto en
esos cinco minutos se lleva un token de sesión válido para ese correo.**

**Por fuerza bruta no es explotable hoy** (del orden de 2⁵² posibilidades) y
conviene decirlo. Pero `Math.random()` no es un generador criptográfico, el
`Date.now()` que lleva pegado es **lo único que el atacante ya sabe**, y el
arreglo es una línea con `crypto.getRandomValues`.

**Y hay una segunda parte, que es peor:** el comentario del código dice que el
limitador *"blunts guessing at other people's login states"*. **No lo hace.**
El limitador está contado **por `state`**, así que quien prueba mil cadenas
distintas estrena un contador en cada una y nunca llega al límite. Un comentario
equivocado en un sitio de seguridad es peor que ningún comentario, porque
alguien —nosotros, dentro de un año— va a dar por protegido algo que no lo está.

**Tercera, menor:** `handleOAuthCallback_` no comprueba el `state` contra nada;
es una llave de encuentro, no una protección contra falsificación de petición.
Cerrarla es gratis cuando se toque esto.

---

## 🟡 H-16 · El token de sesión dura 30 días y no hay forma de anular uno solo

**Dónde:** `Code_v3_fixed.gs` ~2131, `makeSessionToken_`.

El token es `base64(correo|caducidad).HMAC` — **imposible de falsificar sin el
secreto**, y eso está bien. Pero es **sin estado**: no hay lista de tokens
vivos, así que no se puede matar uno.

**Baja, y por qué:** a quien se le quita el acceso, el token le sigue valiendo
**pero no le sirve**, porque el rol se busca en cada llamada y sale `DENIED`. El
agujero real es estrecho: **un token robado de alguien que sigue en la empresa**
vale hasta 30 días, y lo único que lo mata es cambiar `SESSION_SECRET`, que echa
a todo el mundo.

**Lo que yo haría:** 7 días con renovación silenciosa mientras se usa la app.
Quien entra a diario no nota nada; un portátil robado deja de servir el lunes en
vez de dentro de un mes.

---

## 🟠 H-17 · Los registros guardan el correo de cada persona **para siempre**

**Dónde:** `AUDIT_LOG` (`Timestamp | Action | User | Details ×3`, ~845) y
`ERROR_LOG`. **Busqué una limpieza de registros en todo el archivo y no existe
ninguna.**

**Qué significa:** un bodeguero que se fue hace tres años sigue nombrado, con su
correo, en miles de filas. Si pide que le borren, la única respuesta que la app
puede dar hoy es **«borra la hoja entera»** — que es literalmente lo que dice el
texto de privacidad.

**Por qué es MEDIA:** no es un agujero por el que entre nadie. Es que estamos
**guardando datos personales sin plazo**, y eso no duele nunca hasta el día que
duele mucho. Y es el mismo problema de H-02 con otra ropa: una hoja que sólo
crece porque nadie decidió hasta cuándo.

**Lo que yo haría, y NO es borrar la auditoría** —existe para poder mirar
atrás—: **decir el plazo y cumplirlo.** Dos años de auditoría en la hoja viva y
lo anterior exportado al Drive del cliente; el registro de errores, 90 días. Y
escribirlo en los Términos, que hoy no dicen nada.

> ### ✅ DECIDIDO EL 27/10 — EL PLAZO QUEDA FIJADO
>
> Jose: *"anota la decisión y sigue."*
>
> | Registro | Cuánto se guarda | Qué pasa después |
> |---|---|---|
> | **AUDIT_LOG** | **2 años** en la hoja viva | Se **exporta** a un fichero en el Drive del cliente y sale de la hoja. **No se borra** |
> | **ERROR_LOG** | **90 días** | Se borra. A nadie le sirve un error de hace un año |
>
> **Por qué la auditoría se exporta y no se borra:** un registro de auditoría
> existe justamente para poder mirar atrás. Sacarlo de la hoja resuelve el
> crecimiento sin renunciar a lo único para lo que sirve.
>
> **Y hay que escribirlo en los Términos**, que hoy no dicen nada de plazos.
> Mientras el texto no lo diga, el plazo no existe para el cliente.
>
> **Pendiente de construir.** Encaja con la limpieza de la papelera a los 30
> días: es el mismo trabajo —un disparador que mira fechas y limpia— y debería
> hacerse a la vez.

---

## 🟠 H-18 · Todas las cuotas de Google las paga UNA cuenta, y las gasta el almacén entero

**Dónde:** `appsscript.json`, `executeAs: USER_DEPLOYING`.

Cada clic de cada bodeguero se ejecuta **como el administrador**, y las cuotas
de Google son **por usuario**. Así que las **30 ejecuciones a la vez** no son 30
por persona: son 30 para toda la empresa. Y los **90 minutos de disparadores al
día** —en una cuenta normal— los comparten el respaldo, el archivado, el reporte
diario y el aviso de instalación parada.

**Por qué hay que arreglarlo.** El que se queda sin cuota **no es quien la
gastó**: es el almacén entero, hasta el día siguiente. El código ya lo sabe
(`throttle_` lo dice), así que la defensa existe. **Lo que falta es verlo
venir.**

**Lo que yo haría:** que 🩺 Check this installation enseñe lo que se gasta
—ejecuciones, minutos de disparadores, correos— igual que ya enseña el espacio.
Mismo razonamiento que funcionó con las 10M celdas.

---

## 🟠 H-19 · La app manda 14 clases de correo y **nunca pregunta cuántos le quedan**

**Medido:** 14 llamadas a `MailApp.sendEmail`, **cero** a
`getRemainingDailyQuota()`. El límite de correo es del orden de **100
destinatarios al día** en una cuenta normal frente a 1.500 en Workspace, y
varios sitios se tragan el fallo a propósito para que un aviso no tumbe la
operación.

**Por qué es MEDIA, y no es por el correo:** la limpieza de la papelera a los 30
días se decidió sobre el argumento de que *se avisa cinco veces y la
responsabilidad pasa al cliente*. **Ese argumento sólo vale si los correos
llegan.** Si el día 29 la cuenta se quedó sin cuota, el borrado ocurre igual y
el cliente no recibió el último aviso — y la frase deja de ser verdad justo
cuando hace falta que lo sea.

**Lo que yo haría:** preguntar antes de mandar y **juntar en un solo correo todo
lo que caduca** (que además había que hacerlo porque cinco correos al día nadie
los lee); y **no borrar lo que no se pudo avisar**.

---

## 🟠 H-20 · Gmail personal: 90 minutos de disparadores al día. Workspace: 6 horas

**Cuatro veces menos**, sobre un recurso que comparte la instalación entera, y
justo sobre lo que corre de noche sin que nadie lo mire. Un respaldo de una hoja
grande tarda minutos; el archivado también. **Lo que falla de noche falla en
silencio** — y el aviso de que falló es un correo, que es la cuota de H-19.

**Y tiene la misma causa que el problema de continuidad** de
`SI-SE-VA-EL-ADMINISTRADOR.md`: con Gmail personal no se puede transferir la
propiedad. **Una sola frase en la guía arregla los dos:** instálalo desde una
cuenta de empresa, no desde un Gmail personal. Hoy la guía no lo dice.

---

## 🟡 H-21 · Los seis minutos por ejecución son iguales en Workspace

Comprobado hoy contra la página de cuotas de Google, **porque se repite mucho lo
contrario** (que Workspace da 30 minutos) y es falso: **6 minutos en los dos
casos.**

**Por qué se anota:** es la diferencia entre «cuando el cliente crezca que pague
Workspace» y la verdad, que es que **todo lo que procese muchas filas tiene que
poder reanudarse**. No hay salida comercial a ese límite, y el cierre de período
de `CUANDO-SE-LLENE-EL-SHEET.md` va a chocar con él de frente.

---

# Hallazgos estructurales

Del `ANALISIS-ESTRUCTURAL.md` del 27/10. Misma escala de gravedad: no es lo feo
que es, es **qué pasa si no se arregla**.

## 🟠 E-01 · El número de versión está escrito dos veces y nada ata los dos

**Dónde:** `Code_v3_fixed.gs:131` y `Index_v3_fixed.html:5856`, los dos
`var APP_VERSION = '13.0'`.

**Comprobado que nadie los compara:** `check-publicado.js` lee sólo el del
`.gs`; `test-pegar.js` compara **cada archivo con su propia salida**, no un
archivo contra el otro; los demás sitios lo usan, no lo cotejan.

**Qué pasa si se separan.** El cliente ve el número del `Index`; el registro de
cambios y el sello de publicación usan el del `.gs`. Una instalación puede decir
**13.0** mientras nosotros creemos que tiene **13.1**.

**Por qué es MEDIA:** es *dos cosas que tienen que coincidir sin que nada lo
obligue*, en **el dato con el que se diagnostica todo lo demás**. Cada
conclusión de soporte partiría de un dato falso.

**Tamaño:** tres líneas en una prueba que ya existe.

---

## 🟠 E-02 · Seis funciones pasan de 300 líneas; la mayor tiene 655

`addMovementsBatch_` (655), `archiveOldMovements` (465), `onEdit` (424),
`processMovementInner_` (341), `refreshDerivedSheets_` (340), `getInitialData`
(339).

**Por qué importa aquí y no es manía:** casi todos los incidentes de este
proyecto —el archivado que perdió filas, el guardia de la papelera que culpaba
al almacén, el `Number('1,250')`, la fusión que vuelve sola— vivían dentro de
una de estas seis. **Una función de 655 líneas no se lee entera antes de
tocarla**, así que se cambia mirando las veinte de alrededor — y ahí el contexto
local miente.

**Lo que NO haría: partirlas.** Tocar el camino por el que entra cada movimiento
del sistema, para ganar elegancia, es riesgo real por beneficio estético.

**Lo que sí:** una regla — *nada nuevo entra dentro de esas seis*. Lo nuevo va a
una función con nombre, como se hizo con `numeroDeFichero_` y `adjustDirection_`.

---

## 🟡 E-03 · 873 funciones en un solo ámbito global. Hoy está limpio y nada lo obliga

**Comprobado, y sale bien:** ningún nombre de función se repite entre los dos
archivos, y los únicos repetidos dentro del `Index` (`draw`, `attempt`) están
anidados, cada uno en su ámbito.

**Por qué se anota igual:** esa limpieza **no la sostiene nada**. En JavaScript
la segunda declaración de un nombre **gana en silencio** — es el mismo patrón
que ya mordió en el `data-i18n` de la landing. Dos `_guardarAjustes()` a 9.000
líneas de distancia no dan error, no dan aviso, y la app hace lo que dice la
segunda.

**Tamaño:** una prueba de diez líneas, y vale para siempre.

---

## 🟡 E-04 · Las pruebas tienen forma de historia, no de sistema

180 archivos, cada uno nacido de algo que pasó de verdad — **y ninguno de esos
fallos puede volver**. Eso primero, porque es una virtud.

**La pega es la otra cara:** la cobertura sigue **lo que se rompió**, no lo que
importa. Consecuencia comprobable: **lo más nuevo es lo menos cubierto**, y lo
más nuevo es justo lo que acepta ficheros de fuera — el importador de CSV tiene
**dos** pruebas que lo mencionan, de 180.

**Lo que yo haría:** que lo **nuevo** que toque datos de fuera nazca con su
prueba el mismo día, aunque no se haya roto nunca. Para lo viejo y estable, la
cobertura por incidentes es la correcta y más barata.

---

## 🟠 H-22 · Editar el comentario de una fila importada la vuelve invisible para «deshacer la importación»

**Dónde:** `Code_v3_fixed.gs` `undoImport` (~10337).

```js
var marca = 'Imported from file ' + importId;
var res = borrarFilasEnTanda_(ss, auth, function (f) {
  return String(f[AC.COMMENTS] || '').indexOf(marca) === 0;   // ← por el comentario
}, MAX_BORRADO_POR_TANDA);
```

**Lo encontró Jose el 27/10**, razonando sobre otra cosa: *"la app le pone ese
comentario e igual el usuario puede editar el comentario, entonces no es un
arreglo fijo, es sólo provisional."*

**Y no es provisional: ya está roto hoy.** `comments` es uno de los campos que
`modifyMovement` deja editar (`~16374`). Así que basta con que alguien corrija
el comentario de una fila importada —algo completamente normal: *"llegó roto",
"revisar con el proveedor"*— para que esa fila **deje de pertenecer a su
importación** a ojos de la app.

**Qué pasa entonces, y es lo peor de los dos mundos:** «deshacer la importación»
se lleva las otras mil y **deja ésa**. El cliente ve la importación deshecha y
una fila huérfana que no sabe de dónde salió, con un material que ya no debería
existir. **Y nada avisa.**

**Por qué es MEDIA y no baja:** es *dos cosas que tienen que coincidir sin que
nada lo obligue* otra vez, pero con un agravante — **una de las dos la puede
cambiar el usuario, sin saber que está cambiando nada.** El guardia depende de
que nadie toque un campo de texto libre.

**Lo que yo haría, y la idea es de Jose:** que la pertenencia a una importación
viva en **un campo que el usuario no pueda tocar**, no en el comentario.

> ### ✅ ARREGLADO EL 27/10 — la columna `IMPORT_ID`
>
> `AC.IMPORT_ID` (col 25), añadida **al final**, que es lo único seguro sobre
> datos que ya existen. La escribe **sólo** el importador y **no está en el
> mapa de campos editables** de `modifyMovement` — esa es la propiedad
> entera: si se pudiera editar, no sería mejor que el comentario.
>
> `esDeLaImportacion_(fila, importId)` es ahora la única regla, con nombre y
> suelta para poder probarla: **columna primero, comentario como respaldo**.
> El respaldo no es decoración — las importaciones anteriores a la columna no
> tienen más rastro que ése, y poder deshacerlas a medias es mejor que decirle
> a alguien que su botón dejó de funcionar.
>
> **Lo que se pudo hacer primero, y sin lo cual esto no era posible:** desatar
> la papelera del ancho del archivo (`alinearPapelera_`). El 22/10 esta misma
> columna se descartó escrita en el código —*«es un riesgo enorme para una
> etiqueta»*— y tenía razón entonces.
>
> Prueba: `tools/test-importacion-con-nombre-propio.js`, 19 comprobaciones,
> incluido el caso exacto de este hallazgo — una fila importada con el
> comentario reescrito entero sigue siendo de su tanda.
>
> **Lo que NO cambia con esto, y sigue pendiente:** deshacer sigue mandando las
> filas a la papelera. Que no vayan —decisión del 26/10— es el paso siguiente.

---

## 🔴 H-23 · Un nombre de modelo de Google dentro del archivo apagó el lector en una instalación entera

**Dónde:** `Code_v3_fixed.gs` ~1881, `GEMINI_MODEL_DEFAULT`.

Lo encontró Jose el 27/10 intentando poner la clave de IA en la copia de OX
Glass: *"es raro porque en la cuenta de mi warehouse (DEMO) las claves sí
funcionan... intenté usar la misma, pero no me deja, e incluso creé otra. La
intenté cambiar como 5 veces."*

**No era la clave, y ninguna clave lo habría arreglado.** Google contestaba:

> *This model `models/gemini-2.5-flash` is no longer available to new users.*

**La distinción que lo explica todo: el modelo NO está retirado — está cerrado
a quien no lo usaba ya.** La DEMO entró antes y sigue funcionando; OX Glass es
cuenta nueva y no puede entrar. De cara a quien lo sufre, las dos cosas se ven
igual: *«mi clave no funciona»*.

**Por qué es ALTA:** no es que una función fallara. Es que **la app dijo algo
falso sobre la causa**, y mandó a Jose a hacer cinco veces lo único que no podía
servir. Un cliente en esa situación concluye que el producto está roto y pide la
devolución — y tendría razón con la información que la app le dio.

**Y había un segundo fallo detrás del primero,** que es el que convirtió un
mensaje raro en un callejón sin salida: `setAiKey` comprobaba la clave contra
**un solo modelo** (`unSoloModelo = true`), por una optimización del 07/10 cuyo
razonamiento —*"si la clave está mal, está mal para los cuatro"*— **era verdad
sólo de las claves malas**. La lista de respaldo existía y habría contestado al
segundo intento. El atajo la desactivó justo en el caso que la necesitaba.

**Arreglado el 27/10:**

1. `GEMINI_MODEL_DEFAULT` pasa a **`gemini-3.8-flash`** — comprobado en la
   página de retiradas de Google: salió el 2/9/2026, es el recomendado para
   proyectos nuevos y no tiene fecha de apagado.
2. La lista de respaldo queda `gemini-3.8-flash` → `gemini-flash-latest` →
   `gemini-2.5-flash` → `gemini-2.5-flash-lite`. **Los viejos se quedan, al
   final:** siguen sirviendo a las cuentas que ya los usaban, y quitarlos
   apagaría la DEMO a cambio de nada.
3. **El atajo se quita.** Validar una clave vuelve a recorrer la lista, y no
   cuesta tiempo: `geminiFetch_` sólo pasa al siguiente modelo con un **404**,
   así que una clave mala para en el primero igual de rápido. El parámetro
   `unSoloModelo` se borra entero — uno que ya no se usa no se deja «por si
   acaso».

**La lección, anotada para no repetirla:** un atajo que pasa por alto el 404 da
por sentado que lo único que puede fallar es la clave. Y es el ejemplo vivo de
la Parte 4 del análisis de seguridad — *lo que Google puede cambiar debajo*—
ocurriendo el mismo día en que se escribió.

---

# 📦 LA MUDANZA — lo del 24/11, cinco cosas

Jose va a mover **todos los estantes de una bodega a otra**: bajar y sacar todo
de A, B, C, P, O, X, y reinstalarlos en otro orden. Los estantes se quedan con
las mismas letras —A, B, C, D y O— pero **A tendrá 10 bays y las demás 5 cada
una**. Nada de esto está arreglado todavía. Está **anotado y verificado**, con
una sugerencia cada uno, y la decisión es suya.

---

## 🟠 MU-01 · Los topes de deriva: elegimos la tanda. **No se ha hecho nada**

**Dónde:** `tools/test-escala.js`, `tools/test-espaciado.js`.

Son dos pruebas que cuentan cuántas medidas sueltas hay escritas a mano en el
CSS en vez de salir de la escala (`--esp-1`, `--esp-2`…) y del tamaño de letra.
Tienen un número máximo escrito dentro, y la v16.4 lo pasó: **están rojas por
contar, no porque nada se vea mal.**

**Hay dos formas de cerrarlas** y Jose eligió:

> *«OK ANOTA QUE ELEGIMOS LA TANDA, PERO NO HAGAS NADA AUN.»*

- **Subir el tope** (lo rápido): dos números, un minuto, y la prueba vuelve a
  verde sin que nada mejore. Es renunciar a la prueba.
- **La tanda** (lo elegido): pasar las medidas sueltas a la escala de verdad,
  en una sola versión dedicada a eso, y dejar el tope como está.

**Lo que hace falta antes de empezarla:** las dos pruebas tienen que correr en
un navegador de verdad sobre `_site/`, porque el riesgo de la tanda no es
romper una prueba — es **mover un pixel en una pantalla que nadie vuelve a
mirar**. Primero las capturas de antes, luego el cambio, luego las de después.

**Estado: esperando su «hazlo».**

---

## 🔴 MU-02 · Un cambio en Ajustes no repinta las otras pestañas de Ajustes

> *«SI ELIMINO UN MATERIAL EN SETTINGS, Y LUEGO VOY A LOCATIONS ESA LOCACION AUN
> NO ACTUALIZA, DEBEMOS ACTUALIZAR TODO PERO, UNA CORRECCION, DEBEMOS ACTUALIZAR
> TODO, PRIMERO LO QUE EL USUARIO ESTA VIENDO, LUEGO LO DEMAS, ASI TODO SE
> ACTUALIZA SIN TENER QUE SALIR Y VOLVER A ENTRAR.»*

**Encontrado, y la causa es de una línea.** `Index_v3_fixed.html` ~9458:

```js
var _TAB_RENDERS = {
  dashboard: …, movements: …, projects: …, warehouse: …, incoming: …
};
```

**Son cinco. `settings` no está.** Y `renderAll()` hace exactamente esto:
marca sucias **las pestañas del mapa** y repinta la activa. Las de Ajustes
—Locations, Materials, Packs, Users, PMs, System— **no están en el mapa, así
que ni se marcan sucias ni se repintan nunca.** La única cosa que las pone al
día es recargar la página entera.

Y los datos **sí llegan**: `_matCall` termina con
`loadDataFromGoogle(true, true)`, que se trae el almacén nuevo. Lo que no pasa
es el repintado. Es otra vez **dos cosas que tienen que coincidir sin que nada
lo obligue**: una lista de cinco pestañas escrita a mano, y once pantallas que
deberían estar en ella.

**Un detalle que corregir de lo que yo le dije dos veces:** en Ajustes →
Materials **no hay botón de borrar un material entero** — hay *Rename*,
*Category* y *Merge* (`_matCall`, ~22231), y aparte *Forget this pack*. Pero eso
no cambia nada del hallazgo: **los tres cambian lo que hay en una locación**, y
ninguno repinta Locations. Lo que él vio es real; lo que no existe es el botón
que él creía haber pulsado.

**Su corrección es la parte importante, y es una regla, no un arreglo:**
*primero lo que el usuario está viendo, luego lo demás.* Eso ya es la mitad de
lo que hace `renderAll` (repinta la activa, marca sucias las otras). Lo que
falta es que **las de Ajustes entren en ese reparto**.

**Sugerencia (una versión pequeña, sin tocar ninguna pantalla):** meter los
paneles de Ajustes en `_TAB_RENDERS` con su propia función de repintado, y que
entrar en un panel compruebe su marca de sucio igual que lo hace una pestaña.
Es un registro más y seis funciones de una línea. **Y la prueba que lo ata:**
una que recorra los paneles de Ajustes y falle si alguno no está en el mapa —
porque si no, el panel número doce volverá a quedarse fuera.

---

## 🔴 MU-03 · El movimiento masivo tiene que ser de CUALQUIER locación a CUALQUIER locación

> *«AQUI DEBES RECORDAR QUE NO NECESARIAMENTE ES P EN D SINO TAMBIEN PUEDE SER
> A1A EN B1A, O P1C EN C3B, O ASI, DEBEMOS MANEJAR CUALQUIER MOVIMIENTO ENTRE
> LOCACIONES.»*

Anotado, y me corrige bien: yo lo había descrito como *«vaciar el estante P en
el D»*, de estante a estante. **No es eso.** La unidad real es el **bay**:
`A1A → B1A`, `P1C → C3B`, y cualquier par.

**Hoy la app lo puede hacer** —es lo que hace REASSIGN, uno por uno— y por eso
esto no es un fallo, es trabajo a mano: cada material de cada bay es un
formulario. En su bodega de hoy eso son **~48 formularios**, y con la mudanza
serán muchos más, porque cada pallet se toca dos veces (ver MU-05).

**Sugerencia (sigue siendo la misma, con el alcance corregido):** un «Move
everything» que tome **un origen y un destino, ambos a nivel de bay**, enseñe la
lista de lo que hay dentro con sus cantidades, deje **quitar líneas** de la lista
antes de confirmar, y escriba **un TRANSFER por línea** en una sola llamada. El
origen y el destino salen del mismo desplegable de locaciones, sin reglas sobre
qué letra puede ir a qué letra.

> **CORRECCIÓN DEL 2/12 — esto decía «un REASSIGN por línea», y está mal.**
> REASSIGN contesta *«¿de quién es?»*; TRANSFER contesta *«¿dónde está?»*. Una
> mudanza cambia **dónde**, no **de quién**: el material sigue siendo del mismo
> proyecto, sólo que en otro estante. Escribirlo como REASSIGN habría contado
> una historia falsa en el historial y habría tocado la atribución de proyecto,
> que es justo lo que no cambia aquí.

**Lo que la prueba tiene que ejecutar es el motor, no un doble:** `A1A → B1A` y
`P1C → C3B`, no sólo «origen → destino». Y tiene que comprobar que **las
reservas del origen se respetan** (`enforceMaterialLock_` ya bloquea un
TRANSFER de material apartado) y que no se mueve más de lo que hay.

### Lo que propuso Jose el 2/12, y lo que encontré al ir a mirarlo

> *«¿Qué tal si hacemos eso como lo hicimos con los datos de entrada de un
> archivo, una ventana con opción para mover con drag and drop, le damos la
> oportunidad de seleccionar qué se va a mover, de qué locación a otra y sólo se
> mueve eso? Eso me haría la vida mucho más fácil en este momento, sólo que en
> el teléfono no sería igual.»*

**EL HALLAZGO QUE CAMBIA EL PLAN: la app no sabe, en el navegador, de qué
proyecto es lo que hay en un bay.** `calculateStock` agrupa por
`getMaterialId(category, name)` — **sin el proyecto** (`Code_v3_fixed.gs` ~3747).
Así que `warehouseLocs['A1A'] = 157` es la suma de **todos** los proyectos, y
`s.project` es el del primer movimiento que tocó ese material, no el de esas
unidades.

Si A1A tiene 117 WINDOW SCREEN de RIVER MEADOWS y 40 de VINEYARD, la pantalla
dice **una línea de 157** y el navegador no puede partirla. Una ventana que
escribiera un REASSIGN de 157 con un solo proyecto de origen **inventaría la
atribución de 40 unidades** — y el proyecto de origen es justo lo que la v16.3
arregló para el REASSIGN de uno.

**El dato existe, pero en el servidor:** `LIVE_STOCK` es *Category, Name,
**Project**, Location, Qty, Unit* (~8988). O sea que la ventana **no se puede
armar con lo que el navegador ya tiene**: necesita una llamada que devuelva *las
líneas de verdad de ese bay*. Es pequeña, pero es una pieza más que «reusar la
ventana de importar».

**Y es un hallazgo con vida propia fuera de esto:** cualquier pantalla que diga
«hay N de esto en este estante» está diciendo un total de varios proyectos sin
avisar.

### Sobre el drag and drop: mi recomendación es que vaya SEGUNDO

Lo que de verdad hace útil la ventana de importar **no es arrastrar** —no
arrastra nada—: es *verlo todo, marcar lo que quieres, corregir los números, un
botón, y o entra todo o no entra nada*. **Eso es exactamente lo que el
movimiento masivo necesita, y es lo que él mismo describe** cuando dice
«seleccionar qué se va a mover… y sólo se mueve eso». El arrastre es el adorno
de su propia propuesta.

**Dónde el arrastre SÍ gana, y no es adorno:** en **repartir un bay entre
varios**. Dos paneles —lo que hay en A1A a la izquierda, los bays de destino a
la derecha— y arrastras líneas. Con un desplegable haces un destino cada vez;
arrastrando abanicas un bay en tres. En la mudanza eso pasa.

**Por qué aun así va segundo, y no es por prudencia:**

1. **El teléfono.** La pantalla de Locations ya lleva escrita la frase: *«Dragging
   needs a mouse — on a phone this list is read-only for now»*. Jose va a estar
   en el suelo de la bodega con el teléfono, no en un escritorio. Una ventana
   sólo-arrastre **no sirve para la mudanza**. Él ya lo vio: *«en el teléfono no
   sería igual»*.
2. **Lo arriesgado es el motor, no el gesto.** Escribir N reasignaciones en una
   escritura, soltar las reservas, llevar el coste y no inventar el proyecto de
   origen. Estrenar eso detrás de la interfaz más simple posible es cómo se
   sabe, si algo sale mal, que la culpa no es de la pantalla.
3. **Y es el camino más corto a lo que pide.** La lista se puede tener en un día;
   los dos paneles son dos o tres más. *«Me haría la vida mucho más fácil en este
   momento»* se contesta antes con la lista.

**Propuesta: v16.7 la lista (con el proyecto por línea, traído del servidor), y
v16.8 los dos paneles con arrastre encima del mismo motor, que entonces es puro
añadido y no puede romper nada.**

### Y lo que ya existe, que es MUCHO más de lo que yo di a entender

Fui a mirarlo el 2/12 para contestar a su *«explícame mejor qué es lo que
necesitamos y no tenemos»*, y la respuesta corrige mi propio tamaño:

**EL MOTOR DE «UN MATERIAL A VARIOS DESTINOS» YA ESTÁ HECHO Y YA SE USA.**
`processMovement('TRANSFER')` acepta `transferLocations`: una lista de pares
*(estante de origen → estante de destino)* **con su propia cantidad cada uno**,
escritos como **una fila de archivo por par, en una sola escritura atómica**
(`Code_v3_fixed.gs` ~4223). Y el formulario de Transfer ya lo expone: varias
filas, cada una con su origen, su destino y su cantidad (~14244).

O sea que **hoy Jose ya puede repartir un material de un bay entre tres bays,
en un solo guardado**. Lo que no puede es hacerlo con **todo un bay de una vez**,
porque un bay tiene varias líneas.

**ENTONCES LO QUE FALTA SON EXACTAMENTE TRES COSAS, Y UNA ADVERTENCIA:**

1. **Una lectura: qué hay de verdad en un bay.** El navegador sólo tiene
   `warehouseLocs[rack]`, el total sumado entre proyectos. Hace falta una
   función de servidor que devuelva las líneas reales —categoría, nombre,
   **proyecto**, cantidad, unidad— de `LIVE_STOCK`. **Pequeña.**
2. **Una escritura que abarque VARIOS materiales.** Hoy una llamada = un
   material con sus pares. Un bay tiene varias líneas, y hacerlo con N llamadas
   **no vale**: no sería atómico —media mudanza registrada es peor que
   ninguna— y cada llamada reconstruye las hojas derivadas. Hace falta **un
   envoltorio que meta las líneas de todos los materiales en un
   `addMovementsBatch_`**. **Mediana.**
3. **La pantalla**, que es la idea de Jose.

**La advertencia:** `processMovement` toma `data.project` como **un solo valor
para toda la llamada**. Un bay con el mismo material para dos proyectos necesita
el proyecto **por línea**, no por llamada. Si el envoltorio no lo lleva, inventa
la atribución — que es el hallazgo de arriba visto desde el lado de la
escritura.

**Estado: esperando su decisión sobre partirlo en dos.**

---

## 🟠 MU-04 · Las fotos: hoy son fotos DEL ESTANTE, y sólo cabe una

> *«LO DE LAS FOTOS DE LOS ESTANTES NO ES TAN EXACTA… QUIERO PODER PONER UNA
> FOTO EN UNA LOCACION PERO QUE NO NECESARIAMENTE ES UNA FOTO DE LA LOCACION
> SINO UNA FOTO DEL MATERIAL… CUANDO PONES 3 OPCIONES PARA LAS FOTOS PORQUE HAY
> 3 LUGARES ESTAS CERRANDO LAS POSIBILIDADES, NO QUIERO QUE APAREZCAN ESAS COSAS
> SINO SOLO UN ICONO DONDE PODAMOS VER TODAS LAS FOTOS DE LO QUE HAY.»*

Se entiende perfectamente, y **hay un fallo detrás de su queja que él todavía no
ha visto.** `Index_v3_fixed.html` ~6707:

```js
var rackPhotos = {}; // { LOCATION_UPPER: { url, uploadedBy, uploadedAt } }
```

**La foto está colgada de la LOCACIÓN, y cabe UNA.** De ahí salen las dos cosas
que le molestan:

- **Las tres tarjetas** (su captura: WINDOW SCREEN con A5C·117, A6C·110,
  C1B·8) no son tres sitios para fotos. Son **una tarjeta por estante en el que
  hay ese material** (~10213: `racks.map(…)`). Si el material está en seis
  estantes, salen seis tarjetas.
- **Y lo grave:** si sube la foto de esos WINDOW SCREEN sobre A5C, esa foto
  pasa a ser **«la foto del estante A5C»** — y aparecerá en la ficha de
  **cualquier otro material que esté en A5C**, con el nombre de A5C debajo.
  Hoy la app no tiene dónde guardar «foto de este material en este estante».

**Sugerencia:** cambiar la forma del dato antes que la pantalla. `RACK_PHOTOS`
pasa de **una fila por locación** a **una fila por foto**, con locación,
material (vacío = foto del estante, como hoy) y quién y cuándo. Con eso:

- caben **varias** fotos en una locación;
- una foto puede ser **del material** y no del estante, que es lo que pide;
- y la pantalla se vuelve lo que él describe: **un solo icono** `📷 n` en la
  fila, y al pulsarlo **todas** las fotos de ese material en un visor, sin
  tarjetas por estante.

Las fotos de hoy entran sin tocarlas: una fila por locación, con el material
vacío, es exactamente el caso de hoy.

**Y hay que mirar `forgetRackPhotos_`** (`Code_v3_fixed.gs` ~15944) antes de
hacerlo: borra las fotos de una locación que se va.

### Las cuatro decisiones, contestadas por Jose el 27/11

**1 · El tope: 10, no 20.** *«EL TOPE DE 20 ME PARECE INCLUSO MUCHO, 10 ESTA
BIEN.»* Decidido.

**2 · Al borrar la locación: la foto va a la PAPELERA, no desaparece.**
*«MI RESPUESTA ES QUE SE VAYA A LA PAPELERA»* — y de ahí sale MU-06, que es la
pieza grande. Mi opinión de antes («sobrevive y se queda sin locación») queda
**descartada por él**, y con razón: una foto sin locación es un huérfano que
nadie vuelve a encontrar. A la papelera, con su locación escrita al lado, para
poder devolverla.

**3 · La foto sigue al material, y depende de a dónde va.** Palabras suyas:

> *«CUANDO EL MATERIAL SE VA TAMBIEN SE VA LA FOTO CON EL, PERO DEPENDE DE A
> DONDE SE VA EL MATERIAL, SI EL MATERIAL SALE DE LA BODEGA SE BORRA LA FOTO
> (PAPELERA) PERO SI SE CAMBIA DE LOCACION SE VAN A ESA NUEVA LOCACION.»*

Y el recordatorio que lo justifica: *«EN EL DASHBOARD LAS FOTOS APARECEN SON EL
MATERIAL NO NECESARIAMENTE CON LA LOCACION NI EL MOVIMIENTO»*. O sea: **la foto
es del material; la locación es dónde se tomó, no su dueña.**

**Pero hay un caso que su regla no cubre, y es el normal: las cantidades se
parten.** 117 pantallas en A5C, salen 50, quedan 67. ¿Se va la foto? ¿Cuál de
las tres? La app no lo puede saber. **Regla propuesta, que cubre sus dos casos
sin adivinar:**

- **La foto se mueve sola cuando el movimiento DEJA LA LOCACIÓN A CERO de ese
  material y hay UN solo destino.** Es el caso sin ambigüedad — y es
  exactamente el de la mudanza, donde un bay se vacía entero en otro.
- **Si el movimiento parte el material entre dos sitios, o deja unidades
  atrás, la app NO mueve nada y lo dice.** Pregunta: *«Estas 3 fotos están en
  A5C. ¿Se van con las 50 a B1A?»*, y él contesta — que es su propia regla del
  v16.2, la del incoming corregido: *«el usuario debe decir si o no»*.
- **La salida de la bodega sigue la misma forma:** la foto va a la papelera
  **sólo cuando la última unidad de ese material sale de esa locación.** Un
  EXIT parcial no toca ninguna foto.

**4 · Al fusionar dos locaciones las fotos se juntan, y puede pasar de 10.**
Él: *«HAY QUE HACER QUE LA APP DIGA CUANDO LA SUMA DE LAS FOTOS ES MAS DE 10,
EN ESE CASO PODRIAMOS DEJAR QUE SUBA LA CANTIDAD PERO NO SE QUE PIENSAS TU?»*

**Mi respuesta: el tope es para AÑADIR, no para TENER.** Un tope existe para
que nadie se apoye en la cámara; una fusión no es eso — son dos juegos de fotos
de verdad. Tirar una para cumplir un número sería perder un dato para proteger
una cuenta. Así que: **la fusión pasa entera, la app dice «A1B tiene ahora 14
fotos, por encima de 10: no se pueden añadir más hasta quitar algunas»**, y el
botón de añadir explica por qué está apagado. Es lo mismo que un estante que
queda por encima de su capacidad después de una mudanza: no se tiran pallets,
simplemente no entra uno más.

**Estado: las cuatro decididas. Esperando su «hazlo» para la v16.6.**

---

## 🔴 MU-05 · «¿Cómo creo otras locaciones si llevan los mismos nombres en otro lugar?»

> *«COMO PUEDO CREAR OTRAS LOCACIONES SI LLEVAN LOS MISMOS NOMBRES EN OTRO
> LUGAR?»*

Pregunta buena, y **deja ver que mi consejo anterior estaba mal.** Yo le dije
*«crea los bays nuevos ANTES de bajar un solo pallet»*, y eso no se puede hacer
cuando el nombre nuevo es el mismo que el viejo. Lo que verifiqué en el código:

1. **La app no sabe dónde está un estante físicamente. Sólo sabe su nombre.**
   La lista de locaciones es una columna de texto en CONFIG
   (`saveLocationLayout`, ~15794) y cada movimiento guarda su locación **como
   texto**, no como un enlace.
2. **No puede haber dos locaciones con el mismo nombre a la vez.** El nombre es
   la clave: `seen[key]` compara en mayúsculas y **se come la segunda sin
   avisar** (~15804). No hay «A1A de la bodega vieja» y «A1A de la nueva».
3. **No se puede borrar ni renombrar un bay que todavía tiene material.**
   `locationBlockReason_` lo para con tres motivos: tiene unidades, tiene una
   reserva, o una reserva lo nombra como destino permitido. Y **renombrar entra
   por la misma puerta**: el nombre viejo desaparece de la lista, así que
   `removedLocations_` lo cuenta como borrado y lo bloquea igual.
4. **Renombrar NO reescribe los movimientos.** El dicho del propio código:
   *«existing movements keep the name they were recorded with».* Por eso el
   bloqueo de (3) existe: sin él, el material se quedaría contado bajo un
   nombre que ya no ofrece ningún desplegable.

**La respuesta, entonces: el choque de nombres sólo existe donde el nombre viejo
y el nuevo tienen que vivir A LA VEZ.** Y eso pasa únicamente mientras el
material está en el bay viejo y el nuevo ya hace falta.

**Lo que NO hace falta tocar:** un bay que se queda con su nombre —A1A antes,
A1A después— **no necesita ningún movimiento**, aunque el acero haya cruzado la
ciudad. La app no se enteró de la mudanza y no tiene por qué.

**Sugerencia — se puede hacer HOY, sin ninguna función nueva, con un nombre de
paso:**

1. Crear **una** locación de paso, nombre nuevo que no choque: `FLOOR`,
   `STAGING`, `TRUCK`. Sale en el desplegable como cualquier otra.
2. **Bajar sólo UN estante al suelo** —el A, que es el que cambia de 5 a 10
   bays— moviendo su material a `FLOOR`.
3. Ahora todos los bays de A están vacíos, así que **se pueden borrar los que
   sobran y crear los nuevos** (A1A…A10C). Sin choque: los viejos se van en el
   mismo guardado en que entran los nuevos.
4. Reinstalar los estantes de verdad.
5. **Todo lo demás se mueve bay a bay, UNA sola vez:** B1A → A3C, P1C → C3B, lo
   que toque. El destino ya existe con su nombre final.
6. Vaciar `FLOOR` hacia los bays nuevos y borrarla — está vacía, así que la
   puerta la deja ir.

**Por qué ese orden y no otro:** bajar un solo estante al suelo es lo que hace
que **sólo ese** material se toque dos veces. Si baja los seis al suelo, paga
dos movimientos por pallet en toda la bodega.

**Y aquí es donde MU-03 se paga solo:** los pasos 2, 5 y 6 son, hoy, un
formulario por material. Con el «Move everything» son un origen, un destino y
un botón.

**Estado: la ruta está verificada y se puede empezar cuando quiera. Si quiere
MU-03 antes de la mudanza, eso cambia el orden del trabajo, y es su decisión.**

---

## 🔴 MU-06 · La papelera que guarda TODO y sabe en qué orden devolverlo

> *«DEBEMOS ANALIZAR LA OPCION QUE PEDI HACE ALGUNAS SESSIONES, QUE LA PAPELERA
> GUARDE TODO LO QUE BORRAMOS, Y QUE SE PUEDA DEVOLVER SI SE NECESITA, EL
> PROBLEMA ES CUANDO BORRAMOS UNA FOTO Y LUEGO SU LOCACION, SI QUEREMOS DEVOLVER
> LA FOTO PERO NO SE HA DEVUELTO LA LOCACION, NO SE PODRA Y LA APP DEBE DECIRLO,
> Y DAR LA OPCION DE DEVOLVER LA LOCACION TAMBIEN PARA LUEGO DEVOLVER LA FOTO,
> ¿QUE PIENSAS?»*  — Jose, 27/11

**Lo que pienso: que tiene razón, y que el principio ya está escrito en el
código — en un solo sitio y con estas palabras.** `docIdSigueEnUso_`
(`Code_v3_fixed.gs` ~9578) existe para no tirar un fichero de Drive al que
todavía apunta una fila de la papelera, y su comentario dice:

> *«restaurar un movimiento borrado tiene que devolver sus documentos. **Un
> borrado que deja la mitad de la pareja es el fallo que este repositorio se
> encuentra una y otra vez.**»*

Jose está pidiendo **convertir eso en la regla** en vez de una excepción para
una pareja. Es el mismo diagnóstico de siempre visto desde el otro lado.

### Hoy hay DOS papeleras y él sólo puede ver una

| Qué se borra | Dónde va | ¿Puede devolverlo desde la app? |
|---|---|---|
| Un movimiento | `MOVEMENT_TRASH`, **para siempre** (ver H-02) | **Sí** |
| Un documento | su fila se queda; el fichero a la papelera de Drive | parcialmente |
| **Una foto** | **la fila se BORRA**; el fichero a la papelera de Drive (30 días) | **No** |
| Una locación, un proyecto, un proveedor, un PM, un pack | la celda se vacía | **No** |

**Y el detalle que decide el diseño entero:** de una foto borrada, el fichero
sigue existiendo en Drive 30 días, pero **la fila que decía de qué locación y
de qué material era se borra**. Sin esa fila no hay nada que devolver, aunque el
fichero esté. **Para poder restaurar algo hay que guardar la FILA, no el
fichero.**

### La forma que tiene que tener

**Nada se borra: se marca borrado.** Una papelera única con, por cada cosa:
qué era, de qué tipo, **de qué cosas cuelga**, quién la borró y cuándo. La
dependencia es lo que contesta la pregunta de Jose: una foto cuelga de una
**locación** y de un **material**; un movimiento cuelga de un material, una
locación y sus documentos.

**Su caso, resuelto:** al devolver la foto, la app ve que su locación está
borrada y **no bloquea — ofrece**: *«Esta foto estaba en A1B, que ya no existe.
¿Devuelvo A1B también?»*, con los dos botones. **Y una tercera salida que él no
pidió pero va a querer:** *«ponerla en otra locación»* — porque después de una
mudanza A1B puede no volver nunca, y la foto pertenece a A7C ahora.

### Por qué NO ahora, y qué sí ahora

**Esto no es una versión, es un proyecto.** Toca **todos** los caminos de
borrado: movimientos, fotos, documentos, locaciones, materiales, proyectos,
proveedores, PMs, packs, usuarios, incomings. Y la mudanza es en días.

**Lo que sí propongo hacer ya, dentro de MU-04 y sin coste extra:** que **la
fila de una foto no se borre nunca — se marque borrada**, guardando su locación
y su material, y el fichero a la papelera de Drive como hoy. Con eso:

- las fotos pasan a ser **lo primero que de verdad se puede devolver**;
- es **el primer ladrillo de la papelera universal, puesto en la forma
  correcta** — no un parche que luego haya que deshacer;
- y la papelera universal se convierte en *«hacer lo mismo con las otras ocho
  cosas»*: trabajo, sí, pero ya no diseño.

**Estado: analizado. La pieza grande esperando su decisión; el primer ladrillo
propuesto como parte de la v16.6.**

---

## 🟠 MU-07 · La mudanza de verdad, con los números reales de Jose

> *«LO DE 2 LOCACIONES IGUALES EN LUGARES DIFERENTES ES UN HECHO. ACTUALMENTE
> TENEMOS RACKS A, B Y C PARA VENTANAS TODOS CON BAYS DEL 1 AL 5 Y NIVELES DEL
> 1 AL 3, PERO EN LA MUDANZA TENDREMOS RACKS A, B, C Y D PARA VENTANAS Y SOLO
> EL RACK A TENDRA 10 BAYS CON 3 NIVELES CADA UNO, LOS RACKS B Y C TENDRAN SOLO
> 4 BAYS CON 3 NIVELES Y EL D SOLO 3 BAYS CON 3 NIVELES, ENTONCES SE ME HACE
> COMPLICADO MOVER LOS SCREENS DE A1B AL RACK A1B DEL OTRO LUGAR.»*

**Con nombres, deja de ser complicado.** Las cuentas (sólo los estantes de
ventanas; P, O y X van aparte):

| | Antes | Después |
|---|---|---|
| A | 5 bays × 3 niveles = **15** | 10 × 3 = **30** |
| B | 5 × 3 = **15** | 4 × 3 = **12** |
| C | 5 × 3 = **15** | 4 × 3 = **12** |
| D | — | 3 × 3 = **9** |
| **Total** | **45** | **63** |

Y cruzando los nombres:

- **39 nombres existen ANTES Y DESPUÉS** — A1A…A5C, B1A…B4C, C1A…C4C. **No hay
  que crearlos ni borrarlos. Ya existen y van a seguir existiendo.**
- **24 nombres son NUEVOS y no choca ninguno** — A6A…A10C (15) y D1A…D3C (9).
  **Se pueden crear hoy mismo, antes de bajar un pallet.**
- **6 nombres desaparecen** — B5A/B/C y C5A/B/C. Se borran cuando queden a cero.

### Las dos cosas que esto cambia

**1 · Si las pantallas de A1B acaban en el A1B nuevo, NO HAY NADA QUE
REGISTRAR.** La app no sabe dónde está el acero: sólo conoce el nombre, y A1B
antes y A1B después son **la misma fila de CONFIG**. El movimiento sólo hace
falta **cuando cambia el NOMBRE**. De los 45 bays de hoy, los que vayan al bay
del mismo nombre son cero trabajo en la app.

*La contrapartida, dicha para que la sepa antes de apoyarse en ella:* el
historial **no va a contar que la bodega se mudó**. Para el stock y para «dónde
estaba esto el 27/11» da igual, y si quiere que quede constancia es un
comentario escrito una vez, no 45 movimientos.

**2 · Los 24 nombres nuevos son el espacio de trabajo que evita el suelo.** Mi
consejo anterior —un nombre de paso y bajar un estante al suelo— era para el
caso sin nombres libres. **Él tiene 24.** Entonces:

1. Crear hoy los 24 nombres nuevos (A6A…A10C, D1A…D3C). Sin choque.
2. Llenar **primero** esos 24 desde los estantes viejos: **un movimiento por
   pallet.**
3. Eso vacía 24 bays viejos cuyos nombres **se reusan** en la distribución
   nueva. Ahora están a cero en la app, así que el siguiente pallet entra
   directo. **Otro movimiento por pallet, ninguno doble.**
4. Seguir en ese orden hasta el final, y borrar al final B5* y C5*.

**Hecho en ese orden, la mudanza entera es UN movimiento por pallet y no hace
falta ni suelo ni nombre de paso.** Lo que lo hace posible es el orden; lo que
lo rompe es empezar por un bay cuyo nombre de destino todavía tiene material
viejo dentro — ahí los dos juegos se **mezclan** bajo el mismo nombre y ya no se
distinguen. **El riesgo de la mudanza no es el nombre: es la mezcla.**

**Lo que queda por decidir:** si la app debe **calcular ese orden** (le das la
distribución nueva y te dice en qué secuencia vaciar) o si basta con MU-03 (el
«Move everything» bay a bay) y la lista en papel. **Mi recomendación: MU-03 y la
lista.** El planificador es bonito y es una semana; MU-03 es un día y le quita
el 90 % de las pulsaciones.

---

## 🟡 MU-08 · Dos cosas anotadas y nada más, por ahora

**1 · Las fotos en el mapa del almacén.** Él: *«EN EL MAPA TAMPOCO APARECEN LAS
FOTOS, AUNQUE ESO ULTIMO PODRIAMOS TAMBIEN ANALIZARLO Y AÑADIRLO LUEGO.»*
Anotado como **después de MU-04**, no antes: el mapa tendría que enseñar «las
fotos de este bay», y qué es eso depende de la forma del dato que MU-04 decide.

**2 · Crear varios incomings a la vez.** Él: *«TAMBIEN EN LA CORRECCION Y MEJORA
DE LA CREACION DE VARIOS INCOMINGS A LA VEZ.»* Anotado sin analizar todavía.
**Va junto con el tema pendiente de «el incoming y el entry como una sola
cosa»** (ver la nota del 409 de este documento): no tiene sentido mejorar cómo
se crean varios si está por decidirse si son dos pasos o uno.

---

## 🟡 MU-09 · El desbordamiento no es de la ventana de etiquetas: es de TODOS los cuadros de confirmar

**Encontrado arreglando lo de Jose del 2/12** (la ventana de etiquetas que se
sale por arriba y por abajo). La causa no está en la ventana de etiquetas:

```css
.cconfirm-overlay{position:fixed;inset:0;display:none;align-items:center;…}
.cconfirm-dialog{…;width:100%;max-width:420px;overflow:hidden;…}
```

**`.cconfirm-dialog` no tiene `max-height`, y el overlay centra con flex.** Así
que cualquier cuadro más alto que la pantalla se sale **por los dos lados a la
vez**, y como el overlay es `position:fixed`, no hay nada que desplazar: lo que
quedó fuera no se puede alcanzar. Si lo que quedó fuera es el pie, **el botón de
confirmar deja de existir para quien lo mira.**

**La v16.6 lo arregló sólo para `#labelsOverlay`**, a propósito: el fallo lo
tienen los treinta y pico cuadros que usan esa clase, pero los demás son cuatro
líneas y un botón y nunca se acercan al alto de la pantalla. Tocar la clase
compartida habría sido cambiar treinta ventanas para arreglar una, en la misma
versión en que Jose está probando otra cosa.

**Lo que queda abierto, y es un caso real que llegará:** el cuadro de confirmar
**crece con su contenido**, y hay varios cuyo texto depende de los datos — el de
borrar varios movimientos nombra lo que se va, el de fusionar lista los nombres,
el de «¿también llegó esto?» lleva una casilla por entrega. Con una tanda
grande, cualquiera de esos llega al mismo sitio. **Y en un teléfono llegan
antes.**

**Sugerencia:** mover las cuatro líneas de la v16.6 de `#labelsOverlay` a
`.cconfirm-dialog` y revisar los cuadros uno por uno con la prueba de
`test-labels-caben.js` como molde — cuatro altos, incluido un teléfono. Es media
hora de trabajo y una tarde de repaso visual, y por eso no va suelto en una
versión de arreglos: **va cuando se pueda mirar cada ventana.**

**Estado: anotado. No es urgente hasta que alguien borre cuarenta movimientos
de una vez desde el móvil.**

---

## 🔵 MU-10 · El mapa de la bodega — lo que hablamos y lo que Jose quiere

**Esta ficha es el registro de la conversación, que él pidió expresamente:**
*«lo del mapa anótalo para saber lo que habíamos dicho y lo que yo quería»*.

### 1 · Lo que YO dije primero, y estaba de más

Escribí que el mapa y «dos estantes que se llaman igual» (MU-05) eran **la
misma pieza**, y que por eso el mapa era en realidad *«el cambio de la locación
de nombre a cosa»*, o sea un proyecto grande.

**Eso valía para el mapa que yo estaba imaginando**, uno que *entiende* la
bodega: que sabe que A1B pertenece al estante A, que distingue dos estantes del
mismo nombre, que navega por dentro.

### 2 · Lo que ÉL quiere, en sus palabras (2/12)

> *«El mapa 3D es sólo para visualizar: alguien puede ver y mover los estantes y
> racks y lugares para visualizar cómo se ve su bodega y puede planificar
> también cómo mejorarla, no debe haber nada más que eso. A lo mucho darle clic
> y que le diga el nombre y lo lleve a la lista de los materiales en el lugar.
> No necesitamos que haga nada más ni que se mueva la cámara por las
> locaciones: será sólo una vista isométrica de la bodega donde se podrá
> reacomodar y mover las locaciones.»*

Y precisando después, cuando yo escribí «cajas» y él lo leyó literal:

> *«NO QUIERO CAJAS, quiero estantes, áreas abiertas, cajas y oficinas. Quiero
> un área donde se pueda elegir y poner 4 o 5 áreas diferentes, nombrarlas y
> reordenarlas al arrastrar, y que al dar clic se pueda saber qué hay en esa
> área. Tal vez es mucho para GS y HTML, no sé.»*

**Entonces son CUATRO O CINCO TIPOS DE ÁREA, no una forma genérica:**
estantería, **área abierta** (lo que él llama *warehouse*), **caja/pallet**,
**oficina**, y el **carrito** que nombró antes. Cada tipo con su aspecto, para
que la planta se lea de un vistazo.

### 3 · Mi corrección: para ESE mapa, no hace falta cambiar nada de fondo

**Tiene razón y yo lo exageré.** Su mapa es un **dibujo**, y la clave del dibujo
es el nombre — que hoy ya es único y ya funciona.

| Lo que hace | Qué hace falta |
|---|---|
| Dibujar en isométrica | **Nada nuevo.** La proyección isométrica son seis líneas de cuentas sobre un `canvas`. **Sin librería**, que además es obligatorio: la app es UN SOLO ARCHIVO sin `<script src>` |
| Cuatro o cinco tipos de área | Un tipo por figura y su dibujo. Trabajo de pintar, no de arquitectura |
| Saber dónde va cada una | Una hoja con *nombre, tipo, x, y, ancho, fondo*. **Es lo único que no existe** |
| Arrastrar para reacomodar | Guarda x e y. **No mueve material**, y él no quiere que lo mueva |
| Clic → qué hay en esa área | **Ya funciona hoy**: el nombre es la clave con la que todo se busca |

**¿Es mucho para GS y HTML?** No. Lo pesado de un 3D es la librería y la
cámara, y él quitó las dos: isométrica fija y sin navegar. Lo que queda son
polígonos sobre un `canvas` y aritmética de instituto. **Donde sí hay que tener
cuidado es en el número de figuras**: con 63 locaciones dibujadas una a una el
arrastre se nota. Por eso van **ÁREAS**, que es lo que él pide — un estante es
una figura, no quince bays.

**Y la pieza que yo creía que faltaba ya existe, en Ajustes.** Cada locación ya
lleva un **tipo/grupo** (`locationTypes`, `getSettings` ~15500) y la pantalla de
Locations ya deja crear grupos y arrastrar locaciones dentro. **El mapa dibuja
una figura por grupo**; esa agrupación ya la hizo él a mano y nadie la ha
dibujado nunca.

### 4 · La única regla que hay que poner

**El mapa NUNCA es dueño de la lista de locaciones.** Lee la lista de CONFIG y
guarda sólo *dónde se dibuja cada área*. Una locación sin posición aparece en
una bandeja de «sin colocar». Sin esa regla serían **dos listas que tienen que
coincidir sin que nada lo obligue**: borras una locación y queda su figura
fantasma; creas una y es invisible.

**Un aviso honesto:** arrastrar necesita ratón. Para una vista de
planificación está bien — se planifica en un escritorio, no en el suelo de la
bodega.

### 5 · Tamaño y orden

**Dos o tres días con su prueba. No es un proyecto.** Va **después de la
mudanza por urgencia, no por dependencia** — eso también lo dije mal la primera
vez: no depende de MU-05 en absoluto.

**Estado: anotado tal y como él lo quiere. Pendiente de su «hazlo».**

---

## 🟢 MU-11 · La Básica deja hacer el trabajo entero y LUEGO dice que no se puede

> *«En Básico me permite elegir una imagen y luego subirla, aunque no se guarda
> y manda ese error. Quedamos en que no debe dejar que el usuario haga nada que
> es de Pro y debe avisarle al hacer clic en eso, en lugar de dejar que termine
> para luego decirle que no se puede.»* — Jose, 2/12, con dos capturas

**Es una regla que ya habíamos acordado y que este camino no cumple.** En su
captura: pulsa el `+` de la foto, elige el archivo del disco, espera la subida,
y **entonces** sale el error rojo:

> *Error uploading photo: Rack photos is not part of Acopio Basic.*

**Dónde está, y por qué pasa:** la negativa vive en el SERVIDOR
(`uploadRackPhoto` empieza con `basicNiega_('Rack photos')`,
`Code_v3_fixed.gs` ~9812). O sea que la puerta está al final del pasillo: el
botón se pinta, el selector de archivos se abre, el archivo se lee, se manda, y
el «no» llega de vuelta. **Todo el trabajo de la persona se tira.**

Y hay un agravante en la misma captura: debajo sale también un toast gris que
dice **«The photo was not saved»** — dos avisos para un solo hecho, uno de
ellos sin decir por qué.

**El servidor TIENE que seguir negando** — es la frontera de verdad y no se
toca. Lo que falta es que **el botón no deje empezar**: apagado, con el candado
de Pro, y al pulsarlo la oferta de Pro, que es lo que ya hace
`_basicApagarZona` en el resto de la app. El mecanismo existe; a este botón
nadie se lo puso.

**Hay que repasar los demás caminos de Pro con el mismo criterio**, porque si
éste se quedó fuera puede haber más: la regla es **la puerta al principio del
pasillo, no al final**.

**Sugerencia: va junto con MU-04**, que reescribe esta misma pantalla de fotos
de arriba abajo. Arreglarlo suelto ahora sería tocar dos veces el mismo código
en dos versiones seguidas.

**Estado: anotado, propuesto para la v16.8 junto con MU-04.**

---

### ✅ HECHO EN LA v17.26 (27/12) — y suelto, sin esperar a MU-04

Jose: *"Tu sigue despues con mu 11"*. Mi sugerencia de arriba era juntarlo con
MU-04 para no tocar dos veces el mismo código; él lo pidió suelto y tiene
razón, porque **el arreglo no está en la pantalla de fotos**. Está en el
reparto de clics, que MU-04 no toca. Las dos cosas no se pisan.

**POR QUÉ SE QUEDÓ FUERA, que es lo único que importa de este hallazgo.**
Arriba escribí *"el mecanismo existe; a este botón nadie se lo puso"*. Eso
estaba mal, y lo de verdad es peor: **no se le podía poner**. Las tres listas
que apagan cosas en Básico —`BASIC_PRO_ZONAS`, `BASIC_PRO_SISTEMA`,
`BASIC_PRO_BOTONES`— van por `id`, y este botón **no tiene `id`**: se pinta uno
por estante, de nuevo en cada repintada. Una lista de ids no lo alcanza nunca.

Y eso explica el otro apunte de este archivo, el del 22/10: *"Mi repaso
recorrió `BASIC_PRO_BOTONES` y no tocó `BASIC_PRO_ZONAS`"*. No fue falta de
cuidado las dos veces. Es que **el agujero no estaba en ninguna lista que
recorrer**, así que cualquier repaso, por minucioso que fuera, daba verde.

**La cuarta puerta: `BASIC_PRO_ACCIONES`**, que va por `data-action` y la lee
el reparto de clics (`dispatch`) antes de repartir nada. Por ahí pasa cada
botón pintado de la app —los de hoy y los que se pinten mañana—, así que es el
único sitio donde una entrada vale para todas las pantallas a la vez.

**Lo que ve el cliente en Básico:** el botón sigue ahí (Jose, 19/10: el botón
es la superficie de venta, y el momento de pulsarlo es el de máxima intención
que vamos a tener nunca), con el candado puesto **antes** de que lo toque, la
ayuda diciendo que las fotos son de Pro, y al pulsarlo la oferta. **El
explorador de archivos no llega a abrirse.** El servidor sigue negando: esa
frontera no se toca, sólo se deja de llegar hasta ella habiendo trabajado.

**Lo vigila `tools/test-la-puerta-al-principio.js`, 25 comprobaciones**, y lo
que de verdad lo cierra es que **la prueba no lee ninguna de las cuatro
listas**. Saca las puertas del servidor —toda función que empieza por
`basicNiega_('…')`, hoy once, nueve alcanzables desde la pantalla— y comprueba
dos cosas:

1. **En un navegador**, en Básico: el botón lleva candado sin pulsarlo, el clic
   enseña la oferta de fotos, **el explorador no se abre** y el servidor no
   recibe nada. Y en Pro, lo contrario, porque un candado que se quedara puesto
   en la edición que se paga sería peor que el fallo.
2. **En el archivo, sin pintar nada**: se recorren TODOS los `data-action` que
   existen, se sigue a dónde manda cada uno, y el que llegue a una puerta del
   servidor tiene que estar en `BASIC_PRO_ACCIONES` — ni uno menos, y tampoco
   uno de más, que apagaría en Básico algo que sí funciona. Si mañana alguien
   escribe un botón nuevo hacia una función de Pro, esto se pone rojo el mismo
   día, sin que nadie actualice la prueba.

Verificada en rojo contra el código de antes: **9 fallos**, entre ellos el
exacto de la captura de Jose — *el explorador de archivos NO se abre → 1*.

**Lo que sigue pendiente y no es esto:** MU-04 / MU-04 bis, la pantalla de
fotos reescrita (una fila por foto, «No photos attached», y en Pro preguntar a
qué locación se adjunta). MU-11 ya no depende de ella.

---

## 🔴 MU-04 bis · Las fotos, precisado por Jose el 2/12

> *«En lugar de las 3 cámaras con las cantidades y las locaciones debe decir NO
> PHOTOS ATTACHED y no mostrar nada, sólo el botón de subir la foto — pero como
> es Básico, inhabilitado; en la Pro habilitado, pero el usuario debe elegir en
> cuál de las locaciones quiere adjuntar la imagen.»*

Esto **cierra** la discusión de MU-04 y la hace más simple de lo que yo
proponía. Queda así:

1. **Sin fotos → no se enseña nada**, sólo *«No photos attached»* y el botón de
   subir. **Se acaban las tres tarjetas por estante**, que es lo que él venía
   diciendo desde el 24/11: *«cuando pones 3 opciones para las fotos porque hay
   3 lugares estás cerrando las posibilidades»*.
2. **El botón, apagado en Básico** con la oferta de Pro al pulsarlo — que es
   MU-11, y por eso van juntos.
3. **En Pro, al pulsarlo la app pregunta A QUÉ LOCACIÓN se adjunta.** Y esto es
   lo que de verdad lo resuelve: hoy la foto se cuelga del estante *por la
   tarjeta en la que pulsaste*, o sea que la pantalla elegía por ti. Ahora
   eliges tú, y la lista de dónde puedes elegir sale de los estantes donde ese
   material está.
4. Y sigue en pie lo decidido el 27/11: **una fila por foto** (no una por
   locación), **tope 10**, a la papelera al borrar, la foto sigue al material, y
   una fusión puede pasar de 10 diciendo que no entran más.

**Lo que esto SIMPLIFICA de mi propuesta:** ya no hace falta inventar un visor
con rejilla para «todas las fotos del material» como primera pantalla. Primero
es *«no hay fotos»* o *«hay N»*, y el visor es lo que se abre al pulsar. Menos
pantalla, menos decisiones.

**Estado: decidido. v16.8, junto con MU-11.**

---

## 🔴 MU-12 · El barrido se saltaba una puerta, y por eso llegó rota la v16.7

**Lo encontró Jose el 2/12, en treinta segundos, con la pantalla en rojo:**

> *Uncaught ReferenceError: `_mcAbrirDesdeEstante` is not defined*

**Qué pasó.** Al renombrar las clases `mc-` (que chocaban con las columnas de la
tabla de movimientos) renombré también las funciones, pero **el `onclick` que
las llama vive en `openRackDrawer`, fuera de las tres regiones que toqué.** La
función pasó a llamarse `_vacAbrirDesdeEstante` y el botón siguió pidiendo
`_mcAbrirDesdeEstante`. **El fallo de siempre: dos cosas que tienen que
coincidir sin que nada lo obligue.**

### Lo grave no es el renombrado. Es que la red SÍ estaba puesta

`tools/check-refs.py` existe exactamente para esto —*«encuentra funciones que la
app llama y no define en ningún sitio»*— y lo coge:

```
Index_v3_fixed.html: 1 call(s) to an app helper that is not defined anywhere
   _mcAbrirDesdeEstante()
```

**No saltó porque yo no la ejecuté.** El barrido que corro sacaba los comandos
del README con un filtro que empezaba en la primera línea `node tools/`, y
`check-refs.py` es la **primera** línea del bloque y es `python3`. Llevaba toda
la sesión saltándomela. Y el README la pasa por **los dos archivos**; yo, las
veces que la corrí a mano, sólo por el HTML.

**La segunda red tampoco estaba puesta donde hacía falta:** mi prueba nueva
llamaba a `openMoveContents('A1A')` directamente, así que pasó en verde sobre
una versión que no se podía abrir. **Medía la ventana, no el camino hasta
ella** — y estaba en el único sitio desde el que se podía ver. Corregido: ahora
abre el cajón del estante y **pulsa el botón**, y comprobado en rojo contra la
versión rota.

### Lo que hay que arreglar de verdad

**Que correr «todas las puertas» sea un solo comando que no pueda saltarse
ninguna línea.** Hoy el bloque del README es una lista que alguien copia a mano,
y copiarla mal no avisa. `check-suite.js` comprueba que la lista esté
**completa**, pero nadie comprueba que se haya **ejecutado entera**.

**Sugerencia:** un `tools/run-suite.js` que lea el bloque del README y ejecute
cada línea, sea `node` o `python3`, y falle si alguna falla. Las dos líneas de
`node --check <js extracted…>` son prosa, no comandos, así que harían falta como
excepción escrita — y eso es exactamente lo que hay que mirar antes de
escribirlo, porque una excepción sin argumentar es por donde se cuela la
siguiente.

**Estado: la v16.8 lo arregló en la prueba y en mi procedimiento. El runner
queda propuesto.**

---

## 🔴 MU-13 · El historial de movimientos son DOS hojas, y quien decide leía una

**Lo encontró Jose el 8/12/2026, con un vídeo de tres minutos:**

> *"un problema al mover materiales, si hay la locación, si hay la cantidad de
> material, los materiales están con el stock calculado, pero la app dice que no
> hay material para mover, ni siquiera mueve un material."*

En su pantalla, GOLDEN ACRE APARTMENTS H: **43 unidades** en MIRRORS/SHOWERS
WAREHOUSE. En el rechazo del servidor, el mismo material, el mismo segundo:

```
INSUFFICIENT STOCK for GOLDEN ACRE APARTMENTS H. Available: 0
```

### Los dos números eran distintos porque leían hojas distintas

El trabajo nocturno (`archiveOldMovements`) **mueve** los movimientos viejos de
`MASTER_ARCHIVE_V3` a `ARCHIVE_HISTORY`. En la hoja de Jose ya hay **542 filas**
ahí — y lo decía su propia pantalla en el vídeo: *«All older history loaded
(542)»*, con 1.088 en la lista reciente.

| Quién | Qué leía | Qué decía |
|---|---|---|
| `LIVE_STOCK` (lo que se VE) | archivo **+** histórico | 43 ✅ |
| `buildStockSnapshot_` (quien **decide**) | sólo el archivo | 0 ❌ |

De todo material cuya entrada ya había cruzado el corte, el validador creía que
no existía. Y como la tanda es **atómica**, una sola fila así tumbaba las
noventa y tres: *«ni siquiera mueve un material»*, literalmente. Afectaba igual
a cualquier EXIT, TRANSFER o WASTE de material viejo; la mudanza es donde se vio
porque es lo único que toca el almacén entero de golpe.

**No lo trajo ninguna versión.** Lleva ahí desde que existe el archivado y **se
encendió solo**, la noche en que el trabajo nocturno pasó las primeras filas al
histórico. Es la clase de avería que no se puede encontrar leyendo un diff.

### Y estaba PREDICHO POR ESCRITO, dos veces

El comentario de `refreshOrDefer_` decía, como si fuera lo correcto:

> *"Validar un movimiento —¿queda material?, ¿alcanza en ese estante?— se hace
> contra `buildStockSnapshot_`, que lee EL ARCHIVO, no las derivadas."*

Y el de `refreshDerivedSheets_` daba por hecho que el histórico estaría vacío
*"y el de Jose después de un año de uso"*. Llevaba 542 filas. **Las dos frases
estaban copiadas también en `tools/test-refresco-tanda.js`**, o sea que la
prueba repetía la premisa equivocada en vez de comprobarla.

Es el quinto caso contado en este documento del mismo patrón: **dos cosas que
tienen que coincidir sin que nada lo obligue** — aquí, cuatro lectores de stock
de los que el único que *decide* era el único ciego.

### Lo que se hizo (v17.3)

Una sola función contesta *«¿cuáles son las filas de movimientos?»*
(`movementValues_` / `historyValues_`), y **todos** los lectores pasan por ella:
`buildStockSnapshot_`, el respaldo de `calculateStock`, `getOutstandingBySite`
—que ofrecía devoluciones sin ver lo más viejo, que es justo lo que más tarda en
volver— y `getCurrentStockForItem`. No hay segunda lista que olvidar, así que el
sexto lector no puede nacer torcido.

**El histórico va DELANTE.** Sus filas son por definición las más viejas.
Contarlas después hace que una salida se calcule antes que la entrada que la
permite, y como `warehouseQty` tiene suelo en cero, ese suelo se traga unidades
que sí existían. `refreshDerivedSheets_` lo hacía al revés; ahora los dos
cuentan las mismas filas **en el mismo orden**, que es la única forma de que no
se vuelvan a contradecir. Eso obligó a re-basar los números de fila de la
reparación de MatID — una resta que estaba copiada tres veces y que ahora vive
en una sola función, porque esas filas **no se leen, se escriben**.

**Coste:** un viaje a Sheets (~400 ms) y sólo cuando el histórico tiene filas.
El guardado ya pagaba esa misma lectura dentro de `refreshDerivedSheets_`.

### Y el mensaje mentía

`shortStockTag_` mandaba el **disponible** en los dos campos, así que el
navegador no podía distinguir *«se lo llevaron»* de *«está apartado»* — y
enseñaba siempre lo primero. Ahora viajan también el total del almacén y lo
reservado (campos nuevos, opcionales: un Index viejo los ignora). De paso,
`_shortStockFix` bajaba `availableQty` a cero y dejaba `warehouseQty` y
`reservedQty` como estaban: por eso el tablero de Jose enseñó **«0 of 0 ·
Reserved»** en un material con 43 unidades dentro. Tres números que tienen que
cuadrar y se corregía uno.

### La prueba

`tools/test-stock-mira-las-dos-hojas.js` **ejecuta, no lee**: reproduce el caso
de Jose y exige que los tres lectores den el mismo número sobre las mismas
filas. Su última sección sí lee el código, y es a propósito: si mañana alguien
vuelve a escribir `buildStockSnapshot_(archiveValues)`, las secciones de arriba
seguirían verdes —porque la caja de pruebas le da lo que ella quiere— y Jose
volvería a no poder mover nada.

**Estado: arreglado en la v17.3.**

---

## 🟠 MU-14 · La fila de material de la ventana de mudanza, estandarizada

**Jose, 10/12:**

> *"quiero estandarizar la fila de los materiales en la ventana, ya que si el
> nombre es muy largo, el candado y release bajan; entonces quiero solo dejar el
> candado y que al hacer clic aparezca el toast/popup con la información y un
> botón que diga release, así como hicimos con el nombre de los usuarios que
> mueven materiales."*

**Qué pasa hoy.** El 🔒 y el botón *Release* van pegados al nombre, dentro de
`.vac-name`, que envuelve. Con un nombre largo —y los suyos lo son: *GOLDEN ACRE
APARTMENTS H*— el botón se cae al renglón de abajo y la fila deja de medir lo
mismo que las demás. Una lista de noventa y tres filas donde unas miden un
renglón y otras dos no se lee de un vistazo.

**Lo que pide, y es la forma correcta:** en la fila sólo el candado, y la
información —motivo, quién la puso, cuándo— con su botón de soltar en un popup
al pulsarlo. **Ya existe esa pieza en la app**: es lo que se hizo con el nombre
de quien mueve un material. Reusarla es además lo que impide que haya dos
maneras distintas de enseñar lo mismo.

**Lo que hay que mirar al hacerlo:**

· El 🔒 pasa a ser un botón de verdad, no un `<span>` con `title` — un `title`
  no se puede abrir con el dedo, y la mitad de esta app se usa en el teléfono.
· El *Release* vive entonces en UN sitio y no en dos. Hoy está también en el
  cajón del estante y en la tira de reservas; los tres tienen que seguir
  pasando por `unlock-material`, que es la puerta común.
· Y la fila gana una medida fija, que es lo que Jose pide de fondo: que las
  noventa y tres midan igual.

**Estado: anotado el 10/12. Jose: *"no es de vida o muerte"*.**

---

## 🟠 MU-15 · Las casillas de los movimientos siguen desapareciendo

**Jose, 10/12, vídeo 1:** *"los checkboxes de los movimientos siguen
desapareciendo luego de hacer algún movimiento o después de que la app ha hecho
un movimiento, al parecer no se arregló totalmente cuando lo trabajamos la vez
pasada."*

**Lo que ya se arregló, el 16/09.** `_TAB_RENDERS.movements` ponía `_movPage = 1`
antes de pintar, y a ese mapa lo llama `renderAll` — o sea, cada recarga
silenciosa. La tabla se plegaba a la primera página y las filas marcadas de la
página 2 en adelante dejaban de verse. **Y la mitad peligrosa:** la selección NO
se perdía, así que *Delete* seguía armado sobre filas que ya no estaban en
pantalla. Las dos tienen prueba (`test-seleccion-viva.js`).

**Así que queda otra causa distinta**, y esta nota existe para no volver a
mirar donde ya se miró. Hipótesis a comprobar, por orden:

1. Que el repintado venga de otro sitio que sí reconstruye la tabla —no de
   `renderAll`— y que ahí las casillas nazcan sin su estado.
2. Que `_movSelection` se esté vaciando en el camino de guardado (una
   recarga que reemplaza la lista de movimientos por objetos nuevos deja las
   claves viejas sin fila).
3. Que sea el mismo síntoma con los **ids nuevos**: una fila recién escrita
   llega con otro `movId` y la casilla marcada apunta al de antes.

**Lo que NO hay que hacer:** dar por bueno que es lo de septiembre. La prueba de
entonces sigue verde, así que lo que Jose ve ahora es otra cosa.

**Estado: anotado el 10/12.**

---

## 🔴 MU-16 · Ajustes → Sistema no para de recalcular, y por eso no se vacía la papelera

**Jose, 10/12, vídeo 3:** *"acabo de eliminar todos los transfers que se hicieron
al hacer los bulk transfer, todos, y al parecer algo está haciendo la app aún
que no ha dejado de recalcular o repintar la fila de los movimientos borrados y
tampoco me permite borrar toda la papelera."*

Ya lo había dicho el 8/12 —*"en settings-system la app actualiza varias veces las
listas de los movements id's y de los deleted movements"*— y se quedó en la
lista. Con noventa y tres borrados seguidos deja de ser una molestia.

### La causa, confirmada leyendo

Tres cosas encajan y las tres son ciertas por separado:

1. **La v16.5 hace que Ajustes se repinte solo.** `_refrescarAjustesAbiertos()`
   corre al final de cada `renderAll()`. Era lo que Jose pidió: que Ajustes se
   ponga al día sin cerrarlo y abrirlo.
2. **Repintar la pestaña Sistema dispara TRES llamadas al servidor**:
   `_loadSpaceUsage`, `_loadMovIdStatus` y `_loadTrash`.
3. **La caché de esas tres cuelga de `_dataStamp`**, y el sello cambia con
   **cada movimiento**. Así que la caché nunca acierta mientras se trabaja.

Borrar noventa y tres movimientos, con la pestaña abierta, son **noventa y tres
repintados y unas doscientas ochenta ejecuciones de servidor** encoladas detrás
de los borrados. De ahí las dos mitades de lo que vio: la fila que no para de
repintarse, y *Empty the trash* que no consigue pasar porque va la última de una
cola que no se vacía.

**No es peligroso —no corrompe nada— pero no es cosmético:** cada ejecución la
paga la cuenta del administrador y la comparte el almacén entero (H-18).

### La forma del arreglo, no el parche

La app ya tiene resuelto esto **dos veces**, y esta pestaña no se enteró:

· `refreshOrDefer_` en el servidor — *"¿viene más trabajo detrás? entonces no
  refresques todavía"*.
· `_reloadWhenIdle` en el navegador, escrito justo cuando Jose aplicó veinte
  arreglos seguidos de «Check my data».

Lo que falta es que estas tres secciones entren por esa misma puerta: **mientras
la cola de escrituras o la de borrados tenga algo, no se pregunta nada; se
refresca una vez cuando se vacía.** Un parche que suba el tiempo de la caché
dejaría números viejos al lado de un botón, que es lo que este archivo evita en
todas partes.

**Estado: anotado el 10/12. La causa es de la v16.5 y es mía.**

---

## 🟠 MU-17 · Las reservas salen en 0 un instante después de una mudanza

**Jose, 10/12, vídeo 2:** *"la ventana de las reservas no cambia enseguida, por
un momento dice que en la locación ya no hay materiales con reserva y salen en
0, y luego cambian y se ven normal. El cambio debería ser inmediato."*

**La causa, leída:** en `addMovementsBatch_`, `moverReservasDeTraslados_` muda las
reservas al estante nuevo —escribe en `MATERIAL_LOCKS`— pero **no actualiza
`locksMap`**, que es la copia en memoria leída al principio de la tanda. Unas
líneas más abajo, `stockAfter` calcula lo reservado con esa copia vieja:

    reservedQtyFromRacks_(locksMap, matId, snapshot[matId].locs)

El candado sigue apuntando al estante de ORIGEN, que acaba de quedarse en cero,
y el de DESTINO no está en el mapa. Suma **cero**. Eso es lo que viaja al
navegador y lo que la pantalla pinta durante el segundo que tarda la recarga.

O sea: los números de después se calculan con la foto nueva de los estantes y la
foto vieja de las reservas. **Dos mitades del mismo instante que no son del
mismo instante.**

**El arreglo es pequeño y no cuesta un viaje:** que `moverReservasDeTraslados_`
devuelva lo que mudó y se aplique sobre `locksMap` en memoria antes de calcular
`stockAfter`. Volver a leer la hoja sería pagar ~400 ms por un dato que la propia
función acaba de escribir.

**Estado: anotado el 10/12. Es de la v17.4/v17.5 y es mío.**

---

## 🟠 MU-18 · Deshacer después de los 20 segundos, como con los imports

**Jose, 10/12:** *"¿hay forma de crear alguna forma de deshacer después de los 20
segundos, así como lo hacemos con los import?"*

Sí, y el camino ya existe entero: `listImports` + `undoImport` tienen su lista
en Ajustes. Lo mismo para mudanzas sería una lista con fecha, origen, destino,
cuántos materiales y un botón.

**El servidor ya está hecho.** `undoMoveBatch` recibe una tanda y no le importa
de dónde venga la llamada; lo que falta es `listMoveBatches` —un barrido del
archivo agrupando por `AC.BATCH_ID`— y la pantalla.

**Lo que hay que decidir al hacerlo:** hasta cuándo se ofrece. Una mudanza de
hace tres meses se puede deshacer técnicamente y casi nunca se debe: lo que haya
pasado encima —salidas, ajustes— se queda sin su traslado. `undoImport` ya tiene
esa conversación resuelta; conviene leer cómo antes de inventar otra regla.

**Estado: anotado el 10/12.**

---

## 🟠 MU-19 · El aviso del Sheet al editar a mano

**Jose, 10/12, imagen 1:** *"me gusta que hiciste que el sheet advierta de
cambios directos, pero ¿es posible mejorar esa ventana? Ponle un símbolo de
advertencia antes del 'heads up!' y cambia el texto a 'warning, this document
must not be edited by hand, use the app or call support' o algo parecido."*

**La mitad que NO se puede:** ese cuadro lo dibuja Google. El icono y el «Heads
up!» son suyos y no se tocan desde Apps Script.

**La mitad que sí:** la descripción del rango protegido. `protection.setDescription(...)`
y el texto aparece en el aviso. Ahí cabe lo que Jose pide.

**Por qué no entró con lo demás:** toca el instalador —donde se crean las
protecciones— y mezclarlo con un arreglo de stock habría puesto dos cosas sin
relación en la misma versión.

**Estado: anotado el 10/12.**

---

## 🟠 MU-20 · La reserva que se pone, se quita y vuelve

**Jose, 10/12, vídeo 2:** *"estoy reservando materiales para ver el
comportamiento al moverlos de locación y encuentro que en algún momento la app
lo reserva y lo quita y luego de varios segundos lo vuelve a poner."*

Misma familia que MU-17: el navegador pinta con una copia de los candados que
todavía es la vieja, y la recarga lo corrige unos segundos después. La diferencia
es que MU-17 es al MOVER y esto es al RESERVAR.

**Hipótesis a comprobar, sin tocar nada antes:** `submitLockMaterial` aplica el
candado en memoria y repinta; si entre medias llega una recarga silenciosa con
la lista de candados ANTERIOR, lo borra de la pantalla hasta la siguiente.

**Estado: anotado el 10/12. No reproducido.**

---

## 🔴 MU-21 · «Someone else took the last of…» de un material que está ahí

**Jose, 13/12, dos vídeos del 11/12 grabados en la app de OX.** Vídeo 1: un
traslado de 72 unidades de `2PER SAGE@COMPASS` desde B2B, con la pantalla
diciendo `✓ Available: 72 units | B2B (72)` encima del formulario. Vídeo 2: la
mudanza de 34 materiales de C3B a A5C. Los dos acaban igual:

> ⚠️ *Nothing left. Someone else took the last of … while this window was open
> — nothing was saved. The numbers on screen are updated.*

Nadie se llevó nada. El navegador está traduciendo un rechazo del servidor que
dice `Available: 0`, y lo traduce bien: con `there <= 0` y sin reserva de por
medio, "alguien se lo llevó" es la única explicación que esa función conoce.

**La causa, reproducida con el código de la v17.8 y dos filas:** la pantalla y
el validador suman los mismos movimientos de formas distintas.

```
filas:  ENTRY 72 → B2B     ·     EXIT 12 sin estante de origen

LIVE_STOCK escrito:   ["SCREEN","2PER SAGE@COMPASS","","B2B",72,"UNIT"]
PANTALLA  (buildStockFromDerivedSheets_):  warehouseQty = 72   locs = {"B2B":72}
VALIDADOR (buildStockSnapshot_):           wh           = 60   locs = {"B2B":60}
```

Las 12 unidades se restan **de dos sitios distintos**: `refreshDerivedSheets_`
las quita del cajón `UNASSIGNED` —que no existe, así que la fila sale negativa y
se tira al escribir la hoja— y `applyMovementToSnapshot_` las quita del primer
estante con material (`findFirstWarehouseLoc`). Con todas las salidas de un
material así, la pantalla se queda con todo lo que entró alguna vez y el
validador baja a cero.

**Segundo camino al mismo sitio, sin ninguna fila rara:** un estante con punto o
barra en el nombre. `JOE L. BAY` y `JOE L BAY` son **dos** estantes para la
pantalla (`toUpperCase().trim()`) y **uno** para el validador
(`normalizeString`). En OX existen los dos nombres.

**Lo que empeora el golpe:** `addMovementsBatch_` valida las 34 filas antes de
escribir ninguna, así que **un** material malo tumba la mudanza entera.

**Y el aviso miente dos veces:** nadie se llevó nada, y el nombre que enseña es
el normalizado (`name = normalizeString(d.name)`), así que buscarlo en
Movimientos o en Stock no encuentra nada — que es justo lo que le pasó a Jose en
el vídeo 2 con `LGILOT1001 2W`.

**Y mueve dinero:** el coste medio se calcula sobre ese mismo `wh`
(`(whAntes × media + qty × coste) / (whAntes + qty)`). Un `wh` que vale 0 cuando
debería valer 72 tira la media al coste de la compra siguiente.

**Reconstruir el stock no lo arregla**: la reconstrucción usa el lector que no
cuadra.

Todo el análisis, con los cuatro lectores comparados, en
[`MAPA-DE-LA-APP.md`](MAPA-DE-LA-APP.md) §2.

**ARREGLADO EN LA v17.9**, y en dos mitades, que es lo que Jose eligió al
leer esto (*«la raíz primero»*):

1. **Una sola aritmética.** `aplicarAEstantes_` es ahora la única copia de
   «cómo reparte un movimiento entre los estantes». Había **cuatro**. Y el
   total de bodega dejó de llevarse aparte: **se deriva** de los estantes
   (`totalEnEstantes_`), así que no puede discrepar de ellos. El negativo se
   tapa en un solo sitio (`saldarEstantes_`) y se apunta **con el nombre del
   estante** antes de taparlo — `NEG_TOTAL_WAREHOUSE` decía que algo no
   cuadraba y nunca dónde. Mismo caso, medido antes y después:
   **72/60 → 60/60**.

2. **Una fila mala ya no tumba las otras 33.** La mudanza pide
   `saltarFilasMalas`: lo que no puede moverse se aparta **con su motivo**, lo
   demás se mueve, la ventana vuelve con lo apartado y el aviso dice
   *«N of M moved»* en vez de cantar victoria. Sólo vale para traslados, y la
   razón está escrita donde se decide: apartar una fila obliga a dejar el mundo
   como estaba, y un traslado es el único tipo que no toca nada fuera de la
   foto — con una entrada habría que deshacer también el coste medio.

**Dos cosas las encontró la suite, no yo:** `test-adjust` señaló una **cuarta**
copia de la cuenta que se me había pasado (`getCurrentStockForItem`), y
`test-no-caduca` pilló que la prueba nueva fijaba una fecha y además ejecutaba
código que lee el reloj.

**Sigue abierto de este hallazgo:** el nombre que sale en el rechazo es el
**normalizado**, así que buscarlo en Movimientos o en Stock no lo encuentra. Es
la invariante I-5 del mapa y no entró en la v17.9.

---

## 🟠 MU-22 · En el teléfono el dedo toca una cosa y se mueve otra

**Jose, 13/12, vídeo 1:** *"al tocar la pantalla no se tocan los botones donde
están, parece que siempre estaba desfasada la parte táctil y podía tocar la
pantalla pero se movía otra cosa en otro lado."*

**Lo comprobado en el código, no en el teléfono:**

- `<meta name="viewport" content="width=device-width, initial-scale=1.0">` —
  sin la directiva `interactive-widget`.
- `.overlay{position:fixed;inset:0}` con `.modal{max-height:90dvh;overflow-y:auto}`.
- **Cero** usos de `window.visualViewport` en todo el archivo.

En Android Chrome el teclado encoge el *visual viewport* y deja quieto el
*layout viewport* (`interactive-widget=resizes-visual`, que es el valor por
defecto). Un `position:fixed` se dimensiona contra el layout viewport, así que
la ventana sigue midiendo la pantalla entera y se mete por debajo del teclado.
Dentro del iframe de Apps Script eso se nota como lo que describe Jose: el dibujo
se desplaza y las zonas sensibles se quedan donde estaban.

**Lo barato de probar, una línea:** añadir `interactive-widget=resizes-content`
al meta. Hace que el teclado encoja el layout viewport, con lo que `position:
fixed` y `dvh` vuelven a medir lo que se ve.

**Lo que NO se puede afirmar todavía:** que ésa sea la causa. El vídeo enseña el
desfase **con el teclado abierto**, y eso encaja; no hay ninguna prueba de que
pase sin teclado. Hay que reproducirlo antes de tocar nada.

**CONFIRMADO el 14/12.** Jose, con un vídeo: *"tu suposición es correcta, la
pantalla que no se puede tocar bien tiene que ver con el teclado; cuando el
teclado está a la vista sí se comporta bien, cada cosa en su lugar y botón y
todo."*

Y los fotogramas enseñan la otra mitad: con el teclado abierto, la ventana sale
**cortada** — se ve una tira con *Material 1 needs a name · Cancel · Save to
System* y el resto queda fuera. Es lo que se espera de un `position:fixed` que
se dimensiona contra el área de siempre mientras lo que se ve es más pequeño.

Así que la causa es la del apunte de arriba y el primer intento sigue siendo el
mismo: `interactive-widget=resizes-content` en el meta. Lo que **no** se sabe
todavía es si esa línea basta dentro del iframe de Apps Script, y eso sólo lo
dice el teléfono de Jose.

**Estado: confirmado el 14/12. La prueba de una línea, pendiente de meterla en
una versión para que Jose la pruebe en el almacén.**

---

## 🟢 MU-23 · La sugerencia del navegador que no hace nada

**Jose, 14/12, vídeo 1:** *"la app o el navegador me ofrecen una opción al
nombre que escribo en la ventana de salida, pero (creo que es la sugerencia del
navegador) no hace nada, solo aparece y al darle clic no hace nada, esa hay que
eliminarla totalmente de toda la app ya que no sirve."*

Tiene razón en de quién es. En el vídeo se ven **las dos cajas a la vez**: la
nuestra, blanca y a la izquierda (`📦 In Warehouse · WINDOW · SUNRIDGE.5050.C02
· 2 avail`), y encima una **burbuja oscura** con el nombre repetido. La oscura es
de Chrome.

**Y no es el `datalist`**, que es lo que ya se arregló el 22/10. Aquel arreglo
—`_listaNavegador`, que le quita el atributo `list` al campo mientras nuestra
caja está puesta— sigue en pie y sigue haciendo su trabajo. Lo que queda es otra
cosa: el **autorrelleno** de Chrome, que recuerda lo que se escribió antes en un
campo y lo ofrece. No lo gobierna `list`; lo gobierna `autocomplete`.

**Por qué parece que "no hace nada":** sí hace algo — rellena el campo con el
mismo texto que ya está. Desde fuera es indistinguible de un clic perdido.

**Lo medido en el archivo:** de **170** campos de texto, sólo **5** llevan
`autocomplete="off"`. En todos los demás Chrome puede ofrecerlo.

**Lo que haría falta mirar antes de tocar:** `autocomplete="off"` a secas no
siempre basta en Chrome; el campo también se delata por su `name` cuando se
parece a uno de dirección o de contacto. Hay que comprobarlo en el teléfono de
Jose, no darlo por hecho.

**ME EQUIVOQUÉ DE MECANISMO, y el vídeo del 14/12 por la noche lo demuestra:
con la v17.10 puesta, la burbuja SIGUE AHÍ.**

Lo que el fotograma enseña, ampliado: la burbuja es oscura, redondeada y lleva
**un puntero que apunta al campo**. Y el campo lleva su **▼** a la derecha.

  * **No la dibuja la app.** No hay en todo el archivo una sola regla de CSS
    que pinte un triángulo de ésos — se buscó y no existe. `#acTip`, que es
    nuestra burbuja oscura, no tiene puntero y sólo sale en elementos con clase
    `.tip`; este campo no la tiene.
  * **No era el autorrelleno**, o no sólo: está apagado en los 103 campos desde
    la v17.10 y la burbuja no se movió.
  * **El ▼ dice de quién es**: ese campo tiene un `<datalist>`. Y una lista de
    un solo elemento, dibujada por el navegador, es exactamente esto — y al
    pulsarla pone en el campo el mismo texto que ya había, que es por qué
    *"no hace nada"*.

**Entonces el arreglo del 22/10 estaba a medias y no lo vi.** `_listaNavegador`
apaga la lista del navegador **sólo en `#mName`**. Hay **más de una docena** de
campos con `list=` — el de entregas, el de la ventana de editar, los estantes,
los proyectos, los proveedores — y en todos ellos la lista del navegador sigue
saliendo, encima de la nuestra cuando la hay.

**Lo que había que decidir** era qué hacer con los campos donde la app **no**
ofrece su propia caja: ahí esa lista era la única ayuda que había, y quitarla
sin más habría sido quitar algo que sirve. Dos caminos: extender la regla
«manda la nuestra» sólo a los campos que tienen las dos, o darles caja propia a
todos y quitar la del navegador en la app entera. Jose ya lo había dicho
—*«eliminarla totalmente de toda la app»*— y el 20/12 pidió seguir con esto.

**ARREGLADO EN LA v17.19, por el segundo camino.**

El trabajo resultó ser menos de lo que parecía porque **la caja ya existía y ya
estaba probada**: es la de `#mName`. Lo único que faltaba era de dónde saca los
nombres, y los saca **del propio `<datalist>`**, que sigue en la página y lo
sigue llenando el mismo código de siempre. Ni una lista duplicada, ni un segundo
sitio que mantener. El campo pierde su `list` —que es lo único que apaga al
navegador— y guarda el nombre de la lista en `data-sug`.

Tres cosas que hubo que resolver y que no se veían desde fuera:

  * **Once de los 34 campos los escribe el JavaScript** al abrir una ventana o
    añadir una fila. Una pasada al arrancar habría dejado la mitad sin hacer, así
    que hay un observador; y vigila también el **atributo**, no sólo los campos
    nuevos, porque cuatro sitios cambiaban la lista con `setAttribute('list')` y
    volver a escribirlo reabriría el agujero. Ahora se deshace solo.
  * **`_esCampoDeUbicacion` decidía si un campo es de estantes leyendo ese mismo
    atributo.** Quitarlo lo habría dejado sin reconocer ni uno: adiós al aviso de
    «esa locación no existe en tu almacén» y al botón de crearla, en silencio.
    Es la trampa de siempre —dos sitios que tienen que coincidir— y casi se
    escapa. Ahora los dos preguntan por `_sugListaDe`.
  * **`locationList` no existe**, y llevaba así desde siempre: los dos campos de
    la ventana de editar un movimiento apuntaban a una lista que no está en
    ninguna parte del archivo, así que el navegador no les enseñaba nada.
    Apuntan a `rackList`, que es la de verdad.

En el teléfono la caja va **debajo del campo y de borde a borde**: la colocación
de las otras busca hueco a los lados, y en 360 px de ancho la caja mide 144 px,
donde no cabe `SUNRIDGE.5050.CO2`.

Medido por `test-la-lista-del-navegador-se-fue.js`, **en un navegador de
verdad**, porque el arreglo del 22/10 ya pasó en verde una vez sobre este mismo
fallo leyendo el archivo.

**Lo que sí entró en la v17.10 y se queda:** el autorrelleno apagado en los 103
campos. No era lo que Jose veía, pero es correcto por su cuenta — ofrecía lo
que se había tecleado antes, sin saber cuánto hay ni dónde — y tiene su puerta
en la suite.

**Estado: mal diagnosticado el 14/12, corregido el mismo día. Sin arreglar.**

---

## 🟠 MU-24 · Al pegar un nombre entero no se sugiere nada

**Jose, 14/12:** *"al copiar y pegar un nombre en el campo, no se sugiere nada,
aunque sea un nombre escrito correctamente. Solo al borrar parte del nombre
aparece la sugerencia de la app."*

**Lo que sí está comprobado en el código:** `_checkStockSuggest` cuelga de
`oninput` **y** de `onfocus`, así que pegar debería dispararla y tocar el campo
también. El filtro pide tres cosas: categoría igual, `availableQty > 0`, y que
el nombre guardado **contenga** lo tecleado. El valor se recorta (`.trim()`)
antes de comparar, así que un espacio suelto al final no es la causa.

**La hipótesis que mejor encaja, y hay que confirmarla antes de tocar nada:**
que el nombre pegado y el guardado **no sean el mismo texto**. En el vídeo,
nuestra caja enseña `SUNRIDGE.5050.C02` — con **cero**— y el campo lleva
`SUNRIDGE.5050.CO2` — con **letra O**. Si es eso, el entero no casa y sólo
empieza a casar cuando se borra hasta antes de la diferencia, que es exactamente
lo que Jose describe. Y entonces esto no es un fallo de la sugerencia: es que
**la cero y la O se leen igual y la app no ayuda a distinguirlas**, que es un
problema más grande y más interesante.

**Cómo confirmarlo en diez segundos:** pegar el nombre y borrar sólo el último
carácter. Si la sugerencia aparece **y el nombre que ofrece es distinto del que
estaba escrito**, es esto.

**CONFIRMADO el 14/12, con dos capturas de Jose, y no es lo que parecía.**

  * Captura 1 — campo: `SUNRIDGE.5050.C` → la tarjeta sale y ofrece
    **`SUNRIDGE.5050.CO2`**, con **letra O**.
  * Captura 2 — campo: `SUNRIDGE.5050.C0`, con **cero** (se ve en la barra de
    predicción del teclado: *0C · 0.99 · 0.15*) → **la tarjeta desaparece**.

La sugerencia funciona perfectamente. Lo que falla es que **en este tipo de
letra la O y el cero son el mismo dibujo**, así que Jose teclea o pega un cero
donde el material guardado lleva una O, y a partir de ese carácter no hay nada
que casar. Al borrar, vuelve a casar — exactamente lo que describió.

Entonces esto **no es un fallo de la caja de sugerencias**: es que la app no
ayuda a distinguir caracteres que se leen igual. Y es más grande de lo que
parecía, porque la misma confusión crea **materiales gemelos** — un
`...CO2` y un `...C02` con existencias cada uno y nadie los suma nunca.

**Lo que NO se puede hacer, y conviene dejarlo escrito antes de que a nadie se
le ocurra:** tratar la O y el cero como el mismo carácter **al guardar**. Eso
fundiría dos materiales que pueden ser de verdad distintos, y es irreversible.
La equivalencia sólo puede vivir en la **búsqueda**.

**DECIDIDO el 14/12 por Jose: sólo el aviso al guardar.** *"Solo el aviso,
deja escrito que podemos revisar lo de la búsqueda en otro momento."*

Lo que entra: que el aviso de *material parecido* no se deje engañar por
caracteres que se leen igual, para que el **gemelo no llegue a nacer**. Es la
mitad que protege los datos.

Lo que queda escrito para otro momento, con su argumento para no tener que
reconstruirlo: **que la búsqueda tampoco los distinga**, de modo que teclear
`C0` encuentre `CO2`. Hoy sigue sin encontrarlo, así que la molestia de Jose
sigue ahí — lo que se evita es la avería. Su coste, cuando se retome: dos
materiales que de verdad sólo se diferencien en eso aparecerán los dos en la
lista y hay que elegir.

**Estado: la mitad del aviso, en marcha. La búsqueda, aplazada a propósito.**

---

## 🟠 MU-25 · Un espacio delante al pegar, y la app no lo reconoce

**Jose, 14/12:** *"debemos manejar que la app busque nombres con un espacio
delante, o al copiar y pegar no deje que se peguen espacios delante del nombre,
por ejemplo al copiar y pegar 'LGILOT1001' a veces se copia ' LGILOT1001' y la
app no lo reconoce."*

**Dónde NO está el fallo, para no buscarlo ahí:** `normalizeString` recorta y
junta espacios, así que el **servidor** ya trata ` LGILOT1001` y `LGILOT1001`
como el mismo material. La sugerencia de la pantalla también recorta
(`.trim()`).

**Dónde hay que buscarlo entonces:** en los sitios de la pantalla que comparan
el valor **crudo** del campo, sin pasar por `_normKey`. Son los que deciden si
un material "existe" antes de mandarlo, y son los que harían que un nombre
correcto con un espacio delante se vea como uno nuevo. Hay que recorrerlos uno a
uno; el mapa (`MAPA-INDICE.md`) dice cuáles tocan `stockData`.

**Y la otra mitad, que es la barata:** recortar al pegar y al perder el foco, en
el campo, una vez. Jose pidió que se discutan las dos.

**Estado: anotado el 14/12 para discutir.**

---

## 🟠 MU-26 · Al actualizarse, la app repinta todo en vez de lo que cambió

**Jose, 14/12:** *"al actualizarse no debe repintarse todo ni recalcular todo,
solo debe aparecer o desaparecer lo que falta o se borró, eso debe pasar siempre
en la app en todos lados."*

Es una regla de toda la app, no un arreglo suelto, y por eso va aquí y no en el
backlog: `renderAll()` vuelve a dibujar pantallas enteras donde lo que cambió es
una fila. Se nota en la tabla de movimientos (las casillas marcadas se pierden —
MU-15) y en Ajustes → Sistema.

**Lo que ya existe y habría que aprovechar antes de escribir nada nuevo:** el
servidor ya devuelve `movimientos` —las filas recién escritas— y `stockAfter`
desde la v12.24, precisamente para no tener que repintar. Algunos caminos lo
usan y otros llaman a `renderAll()` por costumbre.

**Y hay una prueba de ello, del vídeo del 14/12 por la noche:** al refrescarse,
la caja de *Deleted movements* vuelve a poner **«Checking…»** y se dibuja
entera, aunque lo único que haya cambiado sea una fila. Eso es, exactamente, la
queja de Jose con nombre y apellidos.

Lo que ya existe y hay que aprovechar: `_sysLoad` **tiene** la respuesta
anterior guardada (`_sysBox[key].payload`) y ya sabe callarse cuando es
idéntica. Lo que no sabe es pintar **la diferencia** cuando no lo es.

**Estado: anotado el 14/12, con la prueba del vídeo. Para revisar en toda la
app.**

---

## 🟠 MU-27 · Al recargar aparece el logo y se pierde el nombre

**Jose, 14/12:** *"al recargar la página de Acopio, solo aparece el logo y no el
nombre, y cuando hay solo nombre sí aparece el nombre nomás."*

Las dos mitades del mismo sitio —la marca de la empresa— y sólo una sobrevive a
la recarga cuando están las dos. Con nombre solo, el nombre se queda.

**Dónde mirar, sin tocar nada todavía:** quien pinta la cabecera decide entre
logo y nombre, y la sospecha es que lo trata como una cosa **o** la otra en vez
de las dos. Si es eso, se arregla donde se decide y no donde se pinta.

**Estado: anotado el 14/12. Sin reproducir.**

---

## 🟠 MU-28 · Soltar una reserva no contesta, y se puede pulsar tres veces

**Jose, 14/12, vídeo 1:** *"al hacer release de una reserva no hay feedback, se
puede aplastar el botón algunas veces y la app solo le pone x2, x3 al toast."*

En los fotogramas se ve exactamente eso: la fila **se queda** en la lista
después de soltarla, se vuelve a pulsar, y el aviso contesta *"🔓 You already
released this one. Nothing left to do."* con un **×2** y un **×3** al lado.

La app no está haciendo nada malo con los datos —la segunda pulsación no suelta
nada, y lo dice— pero la pantalla no contesta a la primera, y una pantalla que
no contesta se vuelve a pulsar. Es la misma familia que MU-26: la lista espera a
que vuelva el servidor para enterarse de algo que ya se sabe.

**Y Jose dejó dicho el comportamiento entero, que es más de lo que yo habría
escrito solo:**

1. la fila **desaparece enseguida**, antes de que conteste el servidor;
2. el aviso se queda, para que haya constancia de lo que pasó;
3. si falla, **la app lo reintenta ella sola**;
4. y si de verdad no se puede, **la fila vuelve a la lista con un texto que lo
   diga**.

Eso es, con otras palabras, el patrón que la app ya usa al mover material: pinta
el resultado antes de tenerlo y lo corrige si el servidor no acompaña. Lo que no
hay todavía es **devolver la fila** cuando no acompaña, y ésa es la pieza que
hay que escribir con cuidado: una fila que vuelve sin decir por qué es peor que
una que nunca se fue.

**Estado: anotado el 14/12, con el comportamiento especificado por Jose.**

---

## 🟢 MU-29 · Un anillo que cuenta los veinte segundos del deshacer

**Jose, 14/12:** *"los 20 segundos del undo del traslado de una locación a otra
debe tener un anillo que se vaya llenando hasta que lleguen los 20 segundos y
desaparezca. ¿Qué piensas?"*

**Me parece que sí, y hay un argumento que hace una semana no existía.** Hasta la
v17.11, esos veinte segundos eran *la única* oportunidad de deshacer una
mudanza: un reloj corriendo encima habría sido una cuenta atrás de verdad, de
las que hacen decidir con prisa. Desde la v17.11 la mudanza está también en
Ajustes → Sistema y se puede deshacer mañana.

Así que el anillo ya no dice *"se te acaba el tiempo"*: dice *"este atajo se va,
el otro camino se queda"*. Eso es información y no presión, y es justo lo que un
aviso temporal debería saber decir de sí mismo.

**Dónde vivirá, para no hacerlo dos veces:** no en el aviso de la mudanza, sino
en `showToast`, que es quien conoce la duración. Cualquier aviso con acción y
con tiempo lo hereda — y los hay: el de deshacer un import es el mismo caso.

**HECHO EN LA v17.21.** Vive en `showToast`, como se dijo: sale cuando el aviso
tiene **acción** y dura al menos seis segundos. Sin botón no hay plazo que
contar, y por debajo de seis segundos el anillo se completa antes de que a nadie
le dé tiempo a mirarlo.

**Se llena, no se vacía**, por el argumento de arriba: lo que se acaba es el
atajo, no la oportunidad. Es un SVG con `stroke-dashoffset` animado y no un
`conic-gradient`, que para animarse necesita `@property` y esto corre en los
teléfonos que haya en la bodega.

Medido en `test-el-anillo-de-los-veinte-segundos.js`, **leyendo el trazo
dibujado en dos momentos** dentro de un navegador: el CSS puede tener la
animación escrita y no avanzar, y todo lo demás daría verde igual.

---

## 🟢 MU-30 · El tablero contaba un trozo del almacén

**Jose, 19/12:** *"mejor analiza las gráficas y los sku y dime si lo que muestran
es real o se lo inventan y propón el arreglo"*.

**Primero, lo que no pasa: nada se lo inventa.** Las cinco llamadas a
`Math.random` del producto son temblor de gráfica (para que dos puntos iguales no
se tapen), identificadores del DOM, identificadores de tanda y el estado de
OAuth. Ningún número del tablero sale de un relleno: todos se cuentan, y el
problema era *sobre qué* se contaban.

### Arreglado en la v17.16

1. **Waste Cost** — ese `M` de *"N of M waste records priced"* se contaba sobre
   `movements`, que es **sólo `MASTER_ARCHIVE_V3`**. En la instalación de Jose,
   554 de 1.068 filas viven en `ARCHIVE_HISTORY`. La tarjeta se escribió
   precisamente para ser honesta con lo que no sabe, y el denominador estaba mal.
2. **Active Projects** — lo mismo, más dos cosas: contaba `GENERIC` (la palabra
   antigua para «sin asignar»; el resto del archivo la excluye en tres sitios) y
   contaba el texto crudo, así que `YARROW PHASE 2` y `Yarrow  Phase 2` eran dos.
3. **«N with stock»** — contaba `availableQty`, que es el almacén **menos lo
   reservado**. Un material con sus 43 unidades enteras reservadas no contaba, y
   está ahí: se puede tocar, contar y trasladar. Su propia ayuda dice *"cuántos
   tienen existencias ahora mismo"*, que es otra pregunta. Ahora cuenta
   `warehouseQty`.

**Cómo:** los dos primeros los cuenta el servidor en `refreshDerivedSheets_`,
que ya recorre las dos hojas fila a fila para otra cosa, y los deja en una
propiedad del script (`WMS_DASH_TOTALS`). Contarlos al entrar costaría un viaje
más a Sheets —unos 400 ms medidos— en cada inicio de sesión, para números que no
cambian hasta que alguien guarda. Es el camino que ya tomó `WASTED_STOCK`.
Mientras no haya habido un guardado desde la actualización llegan en `null` y el
navegador cuenta como antes: corto, no roto. Medido por
`test-el-tablero-cuenta-todo-el-archivo.js`.

### Arreglado en la v17.17

4. **La barra Top-8 daba dos rótulos iguales.** Se cortaba a 20 caracteres por
   el final, y en este almacén lo que DISTINGUE un material está al final:
   `GOLDEN ACRE APARTMENTS A` y `...H` quedaban los dos en
   `GOLDEN ACRE APARTMEN…`, y los dos existen en los datos de Jose. Dos barras
   que se leen igual con números distintos no son un rótulo feo: son una
   gráfica que no se puede leer, y el Top 8 es justo la pantalla donde se mira
   cuál es cuál. Ahora se corta **por el medio**, se nombra la categoría cuando
   dos materiales se llaman igual, y la unidad cuando las barras no miden todas
   lo mismo. Medido por `test-dos-barras-no-se-llaman-igual.js`, que pide **la
   propiedad y no la forma**: de ocho barras no pueden salir dos rótulos
   iguales. La línea vieja cumplía «mide menos de 22» perfectamente mientras
   producía dos nombres idénticos.
6. **`SKUs Tracked` daba cifras distintas según por dónde arrancara la app — y
   debajo había algo bastante peor.** Las tres hojas calculadas sólo tenían fila
   **donde había cantidad**. Un material que llega a cero en todas partes —una
   corrección de conteo lo deja ahí— no escribía fila en ninguna, así que para
   `buildStockFromDerivedSheets_`, que es el arranque NORMAL, dejaba de existir:
   fuera de la tabla de Stock (no se podía ver, ni ponerle un mínimo, ni
   encontrarlo para darle entrada) y fuera de **Zero Stock**, que es la tarjeta
   cuyo único trabajo es enseñar los materiales a cero. Volvía a aparecer el día
   que la app caía al recorrido completo, sin que nada hubiera cambiado en el
   almacén. Ahora conserva su fila en LIVE_STOCK, con la locación en blanco y
   cantidad 0 — que es exactamente lo que pasa. Los otros dos lectores de esa
   hoja no se inmutan: `locationUsage_` salta las filas a cero y una locación en
   blanco no es un estante. Medido por
   `test-un-material-a-cero-sigue-estando.js`, que ejecuta **los dos caminos de
   arranque y compara las listas de materiales**.

### Arreglado en la v17.18

5. **Las tarjetas sumaban nueve unidades de medida.** `In Warehouse`,
   `Dispatched` y `Total Wasted` sumaban UNIT con BOX, CASE, PALLET, BAG, SET,
   ROLL, SHEET y LF, y enseñaban el resultado como si fuera una cantidad. No lo
   es: 1.240 unidades más 32 cajas no son 1.272 de nada.

   **Pregunta hecha el 20/12 con tres opciones** —un total por unidad, un total
   con aviso, o dejarlo anotado— porque no es un fallo con una respuesta obvia:
   cambia lo que la tarjeta SIGNIFICA. **Jose eligió el total por unidad.**

   Hecho así: la tarjeta enseña la unidad que más tiene y nombra las demás en la
   línea de debajo (no en la cifra grande: la tarjeta mide 175 px y el número va
   a 1.8 rem, así que tres cantidades ahí se desbordan, que es otra forma de no
   decir nada). La ayuda las lista todas y dice que no se pueden sumar.

   **Lo que de verdad había que vigilar no era partir el número, era que con una
   sola unidad no cambiara nada.** Todo lo de OX está en `UNIT`. Las tres
   tarjetas salen con el mismo número y el mismo texto que antes, y
   `test-no-se-suman-unidades-distintas.js` lo comprueba contra la cuenta vieja
   —escrita dentro de la propia prueba— y pintando `renderStats` entero.

   La tarta de categorías lo dice en el título cuando hay mezcla, y no se
   arregla más: un trozo de tarta **es** una proporción de un total, así que ahí
   no hay forma de no mezclar; lo que sí se puede es no callarlo.

   El ranking del Top 8 sigue ordenando por una cantidad que mezcla unidades
   (40 PALLET por encima de 300 UNIT). Lo que hay desde la v17.17 es que el
   rótulo de cada barra diga su unidad, así que la mezcla se ve. Ordenar dentro
   de cada unidad querría decir ocho barras de una sola unidad y dejar fuera las
   demás — otra decisión, y sin un caso real que la pida.

**Estado: 1, 2 y 3 en la v17.16. 4 y 6 en la v17.17. 5 en la v17.18. MU-30
cerrado.**

---

## 🟢 MU-31 · El botón de columnas en el teléfono

**Jose, 20/12:** *"como la app en teléfono funciona con tarjetas, entonces ya no
es necesario el botón de mover/ocultar columnas."*

Tiene razón y es literal: en modo tarjeta la cabecera de la tabla está escondida
(`.tarjetas thead{display:none}`) y ese botón abre un editor **que se maneja
arrastrando cabeceras**. Era un botón que no podía hacer su trabajo, ocupando la
fila donde en Movements viven Editar y Borrar, que sí hacen falta desde la
bodega.

**Arreglado en la v17.19.** La regla va **dentro de la misma media query que hace
las tarjetas**, no en una nueva con el mismo ancho escrito otra vez: son la misma
decisión, y el día que el ancho cambie cambia una vez. (La parte de JavaScript
lee ese ancho con `matchMedia`, ver `MOV_TARJETAS_MQ`.)

  * En **Movements** se esconde el botón y su «i»; la fila se queda, porque lleva
    las acciones.
  * En el **Dashboard** la fila no lleva nada más, así que se va entera: una
    franja vacía con su margen es un hueco que nadie dejó a propósito.
  * **Y al estrechar la ventana con el editor abierto, se cierra solo.** Si no,
    queda abierto algo que ya no se puede cerrar —su botón no se ve y la cabecera
    no está— y al volver al ordenador las cabeceras reaparecerían a medio editar.
    Va sólo en el cambio de ancho y no dentro de `_sincronizarTarjetas`, que
    corre en cada repintado: cerrar desde ahí dispararía otro repintado.

**En el ordenador el botón se queda**, porque ahí sí hay columnas. Medido en
`test-tarjetas-en-el-telefono.js` sección 4, midiendo el rectángulo y no la
regla: un `display:none` puede perder contra otra regla más específica y el
archivo seguiría diciendo lo correcto.

---

## 🟢 MU-32 · La caja de sugerencias se veía y no se podía tocar

**Jose, 22/12, vídeo 1:** *"muestra que ya no aparece la burbuja oscura en la app
pero sí aparece una lista de sugerencias pero no se puede hacer scroll ni
seleccionar de la lista, entonces no sirve, y no tiene el mismo formato de las
demás listas de la app, ¿por qué?"*

**La causa, medida en el navegador y no deducida:** `elementFromPoint` sobre una
fila de la caja devolvía `#moveOverlay`, y `getComputedStyle(caja).pointerEvents`
era `none`.

La caja cuelga del `body` —tiene que colgar, para que la ventana no la recorte—
y `_syncModalShield` congela **todo hijo del `body`** que no sea la ventana de
delante, con `inert` y `pointer-events:none`. La caja se llevaba ese trato como
si fuera una ventana de atrás: pintada y sorda.

**Arreglo:** está en `_SHIELD_SKIP`, al lado de `toastContainer`, que es
exactamente el mismo caso — algo que flota y pertenece a la ventana que esté
delante, no una ventana propia.

**Y lo del formato tenía razón por partida doble.** Le faltaba la franja de
arriba que llevan las otras dos cajas, y se colocaba **al lado** del campo
porque reusaba `_positionSuggestBox`, que es la colocación de la caja rica de
`#mName` —una ficha grande, pegada a un campo que vive solo en su fila—. En un
campo estrecho eso la dejaba encima del campo de al lado, así que el clic que
Jose daba sobre un nombre caía en ese otro campo. Ahora va debajo del campo, con
su ancho y con su cabecera.

**De paso, una esquina que esto destapó:** un campo escondido mide 0×0, y la
caja colocada contra 0×0 aparecía sola en la esquina de la pantalla. Ahora no se
abre para un campo que no se ve.

**Medido** en `test-la-lista-del-navegador-se-fue.js`, secciones 7b y 7c, con
`elementFromPoint` y con un clic de ratón de verdad: mirar si la caja «está
visible» daba verde sobre el fallo entero.

---

## 🟢 MU-33 · Una obra no es un estante

**Jose, 22/12, imagen 4:** *"me está sugiriendo nombres de proyectos en las
locaciones, ¿por qué?"*

Porque `rackList` —la lista de estantes de ORIGEN— se llenaba con las ubicaciones
configuradas **más todo `sourceLoc` y todo `destLoc` de cualquier movimiento**. Y
el `destLoc` de una SALIDA es la obra a donde se fue el material. Cada obra a la
que ha salido algo se ofrecía como sitio donde guardar.

Es **exactamente la distinción que él mismo hizo el 23/10** —dentro de la bodega
y fuera son dos cosas— ya aplicada en `fueraSitioList` y en `rackListDest`, y
que a esta tercera lista no se le había aplicado nunca.

**No es nuevo de la v17.19**, y conviene decirlo: la lista del navegador ofrecía
lo mismo. Lo que cambió es que ahora la caja es nuestra, lleva cabecera y se lee,
así que se vio.

**Lo que SÍ se queda:** los sitios de DENTRO que no están configurados. Si hay
material en `A1P` —un estante que nunca debió existir— hay que poder sacarlo de
ahí. Lo que se va son las dos puertas: el destino de una SALIDA y el origen de
una DEVOLUCIÓN.

**Y un agujero más pequeño que apareció al mirar:** las dos listas comparaban el
tipo de movimiento con el texto crudo, así que una fila vieja escrita
`DISPATCHED` no contaba como salida — su obra no entraba en la lista de sitios de
fuera **y** entraba en la de estantes. Las dos leen ahora el tipo con `normMT`.

---

## 🟢 MU-34 · El aviso de locación, a tiempo y sin saltos

**Jose, 22/12, imágenes 2 y 3**, tres cosas en una:

1. *"al escribir una locación que no existe debo salir de ese cuadro para que la
   app me diga si la locación existe o no… debe decir enseguida sin salir…
   podemos hacer que tome 1 o 1.5 segundos luego de dejar de escribir"*.
   Hecho: 1,2 s, y el reloj se reinicia con cada tecla. Avisar en cada tecla
   diría «A no es una locación» mientras va camino de `A1A`.
2. *"el cuadro se hace más grande para poner el texto y los botones, debemos
   hacerlo estándar, un mismo tamaño con y sin el texto y botones, para que no
   se vea un salto"*. La línea del aviso está **siempre**, vacía cuando no hay
   nada que decir, con alto fijo de una línea y sin envolver.
3. *"reduce el texto… mejor `📍xx is not a location yet` y solo un botón
   `+ Create xx`, porque puedo buscar otra locación en el mismo cuadro"*. Hecho,
   y con ello se borró `_ubicacionParecida` y su botón «Use A1A»: era de cuando
   la única ayuda de ese campo era la lista del navegador y no se podía mirar qué
   locaciones hay sin salir del formulario.

**Y una regla nueva que salió de juntar las dos pantallas:** mientras la caja de
sugerencias está puesta, el aviso se calla. Si al escribir `A1` la app está
ofreciendo `A1A` y `A1B`, decir «A1 no es una locación» es cierto y es inútil.

---

## 🟢 MU-35 · Un 503 no es la clave de nadie

**Jose, 22/12, imagen 1:** la ventana de leer un correo decía *"The AI could not
be reached (HTTP 503). Check the Gemini key in Script Properties"*, y pregunta:
*"¿por qué sucede esto, y si no es culpa de la app, esto debería mostrarse
diferente, porque sí parece que la app no lo puede hacer?"*

Tiene razón dos veces. Un 503 es el servidor de Google diciendo «ahora no puedo»,
y su clave no tiene nada que ver: mandarle a revisarla es mandarle a buscar un
fallo que no existe, **en el único sitio de todo esto que se puede romper de
verdad si lo toca**. Y el texto sonaba a «esto no funciona» cuando lo que pasa es
«ahora no, vuelve a darle».

**Y la traducción ya estaba escrita.** `geminiErrorText_` distingue el servidor
ocupado de la clave rechazada desde la v12.47, y la usan el lector de documentos
y la comprobación de la clave. El lector de **correos** era la única puerta que
se había escrito la suya a mano. Tres sitios diciendo lo mismo de tres maneras es
cómo uno de los tres acaba mintiendo, y éste mentía.

---

## 🟢 MU-36 · El candado: apagado cuando no hay reserva, y «Reserve» a secas

**Jose, 22/12, imagen 1:**

> *"Quiero que solo aparezca el candado cuando esté activo y haya una reserva y
> que el icono esté desactivado cuando no lo haya, así cuando está desactivado se
> le da clic para activarlo. También el texto al hacer hover no debe ser tan
> largo, solo debe decir 'Reserve' ya que no tendrá nombre, solo el icono. Ahora
> otra cosa, el Acopio Básico el icono debe aparecer desactivado siempre y al dar
> clic debe mostrar el toast de Acopio Pro."*

Tres cosas, y las tres son la misma idea: **el icono es un interruptor y tiene
que decir en qué posición está.** Hoy el botón dice `🔒 Reserve` con texto, y la
ayuda al pasar por encima es una frase larga.

  * **Apagado** cuando ese material en ese estante no tiene reserva; **encendido**
    cuando la tiene. Al pulsarlo apagado, se reserva.
  * La ayuda dice sólo `Reserve`. Sin nombre al lado, la frase larga tapa la
    propia lista.
  * En **Básico** siempre apagado, y al pulsarlo sale el aviso de Pro — que es lo
    que ya hace el resto de lo que Básico no incluye.

**Preguntado el 22/12** —con el candado ENCENDIDO, ¿pulsarlo suelta la reserva?—
porque eso lo convierte en un interruptor de ida y vuelta y hoy soltar es una
fila aparte en la lista de reservas. **Jose eligió: sí, suelta.** El icono es un
interruptor completo.

**Y eso deja una cosa resuelta y otra por resolver.** Resuelta: el gesto es uno
solo y se entiende sin explicación. Por resolver: **soltar es destructivo y
queda a un toque**, en una pantalla que se usa de pie y con una mano. No lleva
confirmación —Jose descartó preguntar cada vez, y tiene razón: un cuadro en un
gesto de todos los días se acaba pulsando sin leer—, así que lo que tiene que
llevar es **vuelta atrás**: el aviso de «released» con su botón de deshacer, que
es el camino que la app ya usa para las mudanzas y que desde la v17.21 además
enseña cuánto tiempo queda (ver MU-29).

**Resumen de lo que hay que escribir:**

  * Icono apagado cuando no hay reserva en ese material y ese estante; encendido
    cuando la hay.
  * Apagado + clic → reserva. Encendido + clic → suelta.
  * Soltar deja un aviso con «Undo», no un cuadro de confirmación.
  * La ayuda al pasar por encima dice sólo `Reserve` / `Release`.
  * En **Básico** siempre apagado, y el clic saca el aviso de Pro.

**HECHO EN LA v17.22**, con las cinco cosas de la lista. Dos que no estaban en
la lista y salieron al escribirlo:

  * **El candado lo ve cualquiera**, pueda pulsarlo o no. Antes la insignia la
    veían todos y los botones eran de admin; ahora que es un solo elemento
    había que decidir, y saber si hay material apartado es media respuesta a
    «¿me puedo llevar esto?». Esa mitad es de todos; lo que cambia con el
    permiso es si se puede pulsar.
  * **Las otras dos puertas de soltar no cambian.** Desde la tira de reservas y
    desde la ventana de mudanza se sigue preguntando, y es a propósito: ahí
    estás LEYENDO una lista de reservas y el cuadro es lo que te enseña quién la
    puso y por qué antes de quitarla. Aquí estás trabajando sobre el material.
    Si Jose prefiere que las tres se comporten igual, es una línea.

Medido en `test-el-candado-es-un-interruptor.js`, incluidos el caso de Básico y
el de quien no puede reservar. Y el «Undo» devuelve la reserva **con su razón,
su estante y sus destinos permitidos**: una reserva sin su motivo es otra
reserva.

**Estado: hecho.**

---

## 🟢 MU-37 · La app guarda en MAYÚSCULAS y el aviso enseña lo tecleado

**Jose, 22/12, imágenes 2, 3 y 4:**

> *"La app solo guarda locaciones y nombres en mayúscula, pero si escribo una
> locación en minúscula y la guardo con el botón '+create…' entonces sí se
> guarda en minúsculas. La app debe mostrar el nombre real que se puede guardar.
> En este caso debe decir 'AAA is not a location, +Create AAA', porque si no la
> app no tiene un formato establecido completamente."*

Y la imagen 3 lo prueba: en su lista de locaciones hay una `aca` en minúsculas,
entre setenta y dos en mayúsculas.

**Es el fallo de siempre con otra cara:** dos sitios que tienen que coincidir sin
que nada lo obligue. Uno normaliza al guardar y el otro enseña lo que se tecleó.

**El arreglo tiene dos mitades y las dos hacen falta:**

  1. **El aviso enseña lo que se va a guardar**, no lo que se escribió: `📍 AAA is
     not a location yet` y `+ Create AAA`.
  2. **Y lo que se manda al servidor es eso mismo.** Sólo cambiar el cartel
     dejaría el cartel diciendo `AAA` y la fila guardada diciendo `aaa`, que es
     peor que ahora: mentiría con cara de precisión.

**Y hay una tercera, que es la que lo cierra:** mirar por qué `_cfgAddValue`
—o quien recibe el alta— no normaliza ya. Si el resto del archivo normaliza y
esta puerta no, la puerta es el fallo, no el cartel.

**Lo de `aca` que ya está guardado** no se arregla solo: hay que renombrarlo o
borrarlo en Settings → Locations.

**HECHO EN LA v17.24, y la tercera mitad era la de verdad.**

Lo escrito arriba decía que había que mirar por qué el alta no normaliza ya.
Estaba señalado **desde hace versiones**, en el comentario del `rename` del
propio `updateConfig`:

> *"Uppercased, like every other write to this list… `_cfgAdd` uppercases in
> the browser, the wizard uppercases, the chip inputs uppercase."*

O sea: **la regla la cumplían los llamadores**, cada uno por su cuenta, y el
`add` del servidor se fiaba. Cuando llegó una puerta nueva —el «+ Create» de
debajo del campo— nadie se acordó, y no tenía por qué: la regla no estaba
escrita donde se aplica. Es el fallo de siempre, otra vez.

**Arreglado donde se aplica.** `op:'add'` limpia con `cleanDisplay_`, que es la
misma función que el archivo ya usa para el nombre que se lee: mayúsculas, sin
espacios de sobra. Con ella van también el `rename` —que antes tenía su propio
`.toUpperCase()`, una segunda forma de escribir la misma regla— y las dos
escrituras de catálogo de la importación.

Y el navegador enseña antes lo que va a quedar: `📍 AAA is not a location yet`,
`+ Create AAA`, la copia local con ese nombre y **el propio campo también** —si
se quedara en `aaa`, el formulario llevaría hacia el guardado una locación que
acaba de crearse con otro nombre.

**Lo que casi rompo, y lo cazaron DOS pruebas:** el `rename` escribe el valor en
**cuatro** sitios —citado a CONFIG, y crudo al archivo, a su histórico y a las
entregas esperadas, que citan ellos— y cambié sólo el primero a `cleanDisplay_`.
CONFIG habría guardado `IGU UNIT` y los otros tres `IGU  UNIT`: exactamente el
desajuste que esa rama existe para no tener.

`test-category-rename` cazó la primera mitad y `test-incoming` la segunda, una
por cada sitio que me dejé. Ahora los tres reescritores reciben la misma
variable en vez de repetir la llamada.

Y las dos comprobaciones dejaron de pedir el literal `nv.toUpperCase()`: una
compara **las dos expresiones entre sí** y la otra pide **la variable**. Escritas
contra el literal habrían dado rojo igual si todas hubieran cambiado a la vez,
sobre código sano — que es la diferencia entre medir la regla y medir la letra.

**Lo de `aca` que ya está guardado** no se arregla solo: hay que renombrarlo o
borrarlo en Settings → Locations. Renombrarlo ahora sí lo deja en mayúsculas.

**Estado: hecho.**

---

## 🟢 MU-38 · La categoría no puede venir elegida de antemano

**Jose, 22/12, imagen 5:** *"la app pone como categoría inicial siempre BONEYARD
por ser la primera en la lista, debe no elegir nada, para evitar errores, debe
decir 'Select one' o algo parecido, y el movimiento no debe guardarse si no hay
una categoría seleccionada."*

Tiene razón y el daño es silencioso: un `<select>` sin opción vacía viene con la
primera puesta, así que **un movimiento guardado sin tocar ese campo queda
clasificado como BONEYARD** sin que nadie lo haya decidido. Y BONEYARD es
precisamente la categoría de las sobras: lo que entre ahí por descuido se mezcla
con lo que de verdad lo es.

**Dos mitades, otra vez, y la segunda es la que importa:**

  1. Una opción vacía por delante —`Select a category`— en todos los
     desplegables de categoría.
  2. **Y que no se pueda guardar sin ella.** Sólo lo primero cambia el fallo de
     sitio: en vez de guardar BONEYARD sin querer, guardaría vacío sin querer.
     La comprobación tiene que estar en el servidor también, que es quien decide
     si una fila entra.

**HECHO EN LA v17.23**, y la segunda mitad resultó estar ya puesta: el servidor
rechaza desde siempre una fila sin categoría —`Category and Name are
required.`—. Lo que fallaba era que **nunca llegaba vacía**, porque el
desplegable venía con la primera de la lista. Ése era exactamente el engaño.

Hecho así:

  * `_catOptionsElegir()`, aparte de `_catOptions()`, para los desplegables
    donde una persona ELIGE para un movimiento nuevo. **Dos funciones y no una
    con un parámetro**: en un filtro la opción vacía significa «todas» y es una
    respuesta legítima; aquí significa «todavía no has contestado» y bloquea el
    guardado. Mezclarlas sería escribir la diferencia en el sitio donde se
    olvida.
  * El texto dice qué hacer y no qué falta: «Select a category…» es una
    instrucción; «None» o «—» es un hueco con nombre.
  * La comprobación va en el validador del formulario —así el botón lo dice
    antes del clic, que es la regla de MU-11— **y** en los tres guardados, para
    el camino que no pasa por el botón.

Medido en `test-la-categoria-no-viene-elegida.js`, que comprueba las seis
pantallas, que el guardado no salga **aunque se fuerce**, y que los filtros
sigan empezando en «todas».

**Y una cosa que quité al escribirlo:** había añadido
`_updateMoveSubmitState()` al `onchange` de los tres desplegables, y sobraba —
ya hay un manejador delegado de `change` sobre la ventana entera que lo llama.
Dos cosas haciendo un trabajo es la mitad de un fallo futuro.

**Estado: hecho.**

---

## 🔵 MU-39 · Que el incoming enseñe de qué correo salió

**Jose, 22/12:**

> *"La parte del lector de correos es una muy buena feature pero no lo hemos
> probado en todo su potencial, porque que una persona entre a la app y encuentre
> las lecturas de los emails y los incomings listos para ser verificados y
> guardados es algo muy importante y de alto valor, pero seguro habrá algunos que
> la persona no entenderá o no tendrán suficiente información, entonces la app
> (que ya tiene acceso al correo) debe mostrar el link o el correo dentro de la
> ventana por si el usuario quiere leer de dónde sale ese incoming y si está
> correcto, ¿qué piensas?"*

**Me parece que sí, y lo más importante es que casi no hay que inventar nada.**
`scanGmail` ya se queda con `emailId` (el id del hilo), `subject`, `from` y
`date` de cada correo, y hoy sólo se usan para ordenar. El enlace a Gmail se
arma con ese id.

**Y hay un argumento más fuerte que la comodidad:** lo que la IA saca de un
correo es una LECTURA, no un dato. Una pantalla que ofrece guardar una lectura
sin dejar ver el original le está pidiendo a alguien que confirme algo que no
puede comprobar. El enlace no es un extra: es lo que convierte «guardar esto»
en una decisión en vez de un acto de fe.

**Lo que habría que decidir, y es suyo:** enseñar sólo el enlace —un clic, abre
Gmail, fuera de la app— o además las primeras líneas del correo dentro de la
ventana. Lo segundo se lee sin salir pero mete texto de correo en una pantalla
que hoy es corta, y hay que decidir cuánto.

**Estado: anotado el 22/12. Aprobado en la idea, sin escribir.**

---

## 🟢 MU-40 · Los avisos de la IA: cortos, y con algo que pulsar

**Jose, 22/12, dos capturas y un apunte:**

> **Imagen 1** (el error de lectura): *"no tiene sentido lo que dice aquí, hay
> que buscar una forma clara y corta de decir que Google es el que no está
> respondiendo correctamente, y darle una alternativa al usuario para que haga
> lo que necesita."*
>
> **Imagen 2** (el 503): *"el texto es demasiado largo, ni siquiera yo lo quiero
> leer, pero el problema es que no le estamos dando la información importante y
> directamente al cliente. Solo debe decir: Google is not responding because
> you're using the free version of Gemini, add billing to your account to make
> it faster. Y el link para que lo haga, o alguna otra sugerencia."*
>
> *"También no debemos poner un id en el mensaje porque no significa nada para
> el usuario."*

**Tenía razón en las tres.** El aviso del 503 eran cuatro frases, y la que
importaba —de quién es el problema y qué hacer ahora— estaba en la tercera,
detrás de dos de consuelo. Un aviso que no se lee no avisa. Y *"answered in a
shape this could not read"* describe el fallo desde dentro del código: desde
fuera lo que pasó es que Google contestó algo que no era lo que se le pidió.

**ARREGLADO EN LA v17.21.**

  * **Una frase**, que empieza diciendo que es Google quien no contesta y nombra
    la causa de verdad: la clave gratuita espera detrás de las de pago.
  * **Dos botones**: `Add billing`, que lleva a Google AI Studio, y
    `Add it by hand`, que cierra el lector y abre la ventana de añadir la
    entrega. Un aviso tiene que terminar en algo que se pueda pulsar.
  * **El `[ID: …]` fuera.** Y aquí había un despiste con nombre propio:
    `_humanErr` lo quita y lo manda a la consola desde la v12.56, y esta
    pantalla se había escrito su propia limpieza —un `replace` del `Error:`—
    que se dejaba las otras dos cosas. Una tercera copia de algo que ya existía,
    y la copia estaba a medias.

**El enlace no cabe en el texto del error**: una cadena lanzada desde el
servidor llega al navegador como letras. Así que el texto lleva la marca
`[AI_FREE_KEY]` y la pantalla la cambia por el botón — el mismo truco que
`NO_AI_KEY`, y por el mismo motivo: que la frase siga viviendo en un solo sitio.

**Lo que NO se acortó, a propósito:** el aviso de clave rechazada sigue nombrando
sus dos causas —copiada a medias, o la API sin encender— porque ahí quien lee es
un admin poniendo la clave y eso es justo lo que puede arreglar. Cortarlo habría
dejado un aviso corto que no dice qué hacer, que es el fallo de antes con menos
palabras.

---

## 🟢 MU-41 · «Acopio Pro» se monta encima de lo que tapa

Jose, 24/12, con dos capturas:

> *"Hay algunas partes donde 2 cosas se ponen una sobre la otra; no debemos
> dejar que eso pase. En esta parte en particular, 'acopio pro' debe ir arriba
> de toda la franja para que se vea el botón, aunque todo siga desactivado.
> (…) creo que poner acopio pro y el candado sobre el objeto o cosa es una
> buena idea, aunque debamos poner más espacio entre cada cosa."*

**La causa está en una sola línea**, `Index_v3_fixed.html`:

```css
.pro-off::after{content:'🔒 Acopio Pro';position:absolute;top:var(--sp-2);right:var(--sp-3)}
```

`position:absolute` significa **que el rótulo no ocupa sitio**. Se pinta en la
esquina de arriba a la derecha de la caja, y lo que ya hubiera ahí se queda
debajo. No es que falte margen: es que **nadie reservó ese hueco**, así que
cualquier contenido que llegue a esa esquina queda tapado. En la captura 2 lo
que llega es el texto de la tarjeta (`…including [🔒 Acopio Pro] st days`); en
la captura 1 la franja mide una línea de alto, así que **toda la franja es esa
esquina** y el rótulo cae sobre el botón.

Y es la falta de siempre, escrita en CSS: **dos cosas que tienen que coincidir
—dónde se pinta el rótulo y hasta dónde llega el contenido— sin que nada lo
obligue.** Hoy coinciden en tres tarjetas y chocan en cuatro; mañana cambia un
texto y cambia cuál es cuál.

**Jose tiene razón y la regla se puede escribir más fuerte que «ponlo arriba»:
que el rótulo ocupe sitio.** Si es una línea de verdad dentro de la caja —no
algo flotando sobre ella— el navegador le reserva su altura, y entonces **no
puede solaparse nunca**, con ningún texto, a ningún ancho, en ningún idioma. La
separación deja de ser un número que alguien acertó y pasa a ser una
consecuencia.

**El matiz honesto:** con esa regla, cada zona apagada crece una línea. En las
tarjetas de Ajustes no se nota. En la franja de avisos de la captura 1 sí: la
franja pasa de una línea a dos. Es el precio de que el botón se vea, y es
exactamente lo que Jose pidió para ese sitio.

**ARREGLADO EN LA v17.25, y vale para todas las zonas apagadas.** Una regla
que se aplica sola es la única que no se olvida la próxima vez que se apague
una zona nueva.

El rótulo pasó de `::after` absoluto a `::before` en el flujo, con tres
declaraciones de tamaño que no son redundancia: `display:block` para una caja
normal, `width:100%` para `.field` —que es `flex-direction:column`, donde un
`flex-basis` se mediría en alto— y ese mismo ancho más `flex:0 0 auto` para la
franja, que es una fila con `flex-wrap:wrap`: un primer elemento del ancho
entero empuja al resto a la línea siguiente, que es exactamente «arriba de toda
la franja».

---

## 🟢 MU-42 · Dos botones a la vez: el segundo le borra la rueda al primero

Jose, 24/12, con vídeo:

> *"Veo este comportamiento siempre en muchas partes de la app: si aplasto 2
> botones a la vez, el primero se detiene (por lo menos la animación) justo al
> terminar el segundo, y es porque los 2 no tienen el mismo tiempo de
> respuesta. Debemos hacer que cuando un botón termine de calcular o hacer algo
> eso no interrumpa a los demás botones o listas."*

**Lo que se ve en los fotogramas** (Ajustes → System, 2 fps): «Rebuilding…» y
«Looking…» giran a la vez durante casi un segundo, y en el fotograma siguiente
**los dos vuelven a su etiqueta al mismo tiempo**.

**La causa no es que una llamada cancele a la otra.** `_rebuildStockNow` termina
→ `loadDataFromGoogle` → `renderAll` → `_renderSettingsTab('system')` →
**`_renderSystemTab` reconstruye la pestaña entera**. El botón que estaba
girando deja de existir: en su sitio hay uno nuevo, recién escrito, con la
etiqueta de antes.

Y es peor de lo que Jose vio: `_renderSystemTab` vuelve a escribir `#dqBox`
con el botón virgen *«🔍 Check my data»* y su frase de presentación, así que
**una pintada tira también la lista de hallazgos que estaba en pantalla**.

**Lo que NO pasa, y conviene decirlo:** el trabajo del servidor sigue y termina.
No se pierde nada. Lo que se pierde es la señal de que está pasando — que es
otra forma de que la app mienta sobre lo que está haciendo.

**Esta función ya intenta defenderse, y por eso se ve bien el fallo.** Desde el
14/12 guarda el contenido de siete cajas antes de reconstruir y lo devuelve
después (`_yaPuesto`). Es el arreglo correcto aplicado a **una lista escrita a
mano de siete ids**: un botón en vuelo no está en esa lista, y `dqBox` tampoco.
La misma falta de siempre, una capa más abajo.

**ARREGLADO EN LA v17.25.** *Estar ocupado* ya no vive en el nodo: vive en
`_enVuelo`, al que `_btnBusy` apunta y del que `_btnReset` da de baja —y por
ahí pasan también `_btnLabel` y `_btnDone`, así que las cuatro puertas del
estado son dos. Dos pintadas lo devuelven: el final de `renderAll` y una
envoltura sobre `_renderSettingsTab`, porque sus trece paneles salen por trece
`return` y una lista a mano de trece es la falta de siempre otra vez. Sólo se
devuelve un botón con `id`; sin él no hay forma de reconocerlo en la pantalla
nueva, y los que hacen esperar lo tienen.

**Y me equivoqué en la mitad del diagnóstico.** Escribí aquí que una pintada se
llevaba por delante la lista de hallazgos de «Check my data». **No es cierto:**
se devuelve desde el 9/9, veinte líneas más abajo en la misma función, y la
prueba lo enseñó al dar verde con el arreglo quitado. Casi añado una segunda
copia de algo que ya existía — el mismo despiste que el texto de la IA en la
v17.21.

Lo que sí se perdía es **el otro resultado**: la guarda era `_dqFindings.length`,
así que un barrido que no encuentra nada volvía al botón virgen. En pantalla,
«lo revisé y está limpio» pasaba a ser «todavía no lo has revisado» — la misma
mentira que el botón que deja de girar, y encima invitando a repetir un barrido
entero del archivo. Ahora la guarda pregunta por `_dqLast`, que es «¿se ha
mirado?», que es la pregunta correcta.

---

## 🟢 MU-43 · Sacar el código de Pro de la copia gratis

Jose, 24/12:

> *"Ya que la app básica no tiene las partes importantes en funcionamiento, no
> es buena idea dejar que cualquiera tenga todo el código que hemos pasado
> meses mejorando. ¿Por qué no mejor cortamos todas esas partes que no
> funcionan en el básico (solo dejamos los toasts y los botones y partes
> desactivadas como un cascarón) y solo ponemos el código que sí se utiliza?
> Y así lo mantenemos en otra rama de GitHub cuando cambiemos o movamos cosas
> en la versión pro, solo para que se parezca, no para que funcione."*

**El riesgo que señala es real y `PROTEGER-EL-CODIGO.md` no lo cubre.** Ese
documento estudia tres formas de *esconder* el código y concluye que ninguna
sirve hoy. Esto es una cuarta, y es la única gratis: **no esconderlo — no
mandarlo.** Quien hace una copia de la plantilla gratis se queda con el
proyecto de Apps Script entero, `.gs` incluido, y puede leerlo, copiarlo y
venderlo.

**Dónde no estoy de acuerdo: en la rama mantenida a mano.** «Que se parezca
pero no funcione», llevado al día a mano cada vez que cambia Pro, es
literalmente la falta que este proyecto lleva veinte veces encontrando: dos
cosas que tienen que coincidir sin que nada lo obligue. En semanas, la copia
gratis estaría enseñando un producto que ya no existe.

**La versión que sí sostiene: que el cascarón se genere, no se mantenga.** Ya
hay máquina para eso (`andamio.js`, `build-paste.js`, los marcadores). Un paso
de construcción que saque de Pro el archivo de la básica deja **una sola
fuente**, y «se parecen» pasa a ser una consecuencia en vez de una promesa.

**Y una matización que cambia el tamaño del trabajo:** el HTML **no se puede
proteger de ninguna manera**. Se le entrega al navegador de cualquiera que abra
la app — en Pro también. Lo único que hoy sólo ve quien tiene la copia es el
`.gs`. Así que el corte que de verdad paga es **el del servidor**: respaldo
nocturno, informe diario, lector de correos, archivado. Son las cuatro que la
básica ya no puede ni llamar (le falta el permiso), son las de más valor, y el
cascarón no cambia de aspecto al quitarlas porque los botones están en el HTML.

**Lo que no se puede ignorar:** el HTML que se sirve lleva los comentarios
dentro, y los comentarios son el diario de desarrollo, con las frases de Jose
citadas. Cualquiera que abra «ver código fuente» los lee. Eso vale para la copia
gratis **y para la de OX hoy**.

**Mi recomendación:** sí, pero no ahora y no así. Cortar el servidor de la
básica con un paso de construcción es un trabajo de semanas y compite de frente
con la salida de enero. Lo barato y que sirve ya: quitar los comentarios del
archivo que se publica.

---

### ✅ HECHO EL 27/12 — y mi recomendación de arriba estaba mal medida

Jose: *"hagamos mu 43 antes de todo"*. Y tenía razón para ponerlo primero: ese
mismo día el enlace `/copy` entró en acopio.net, así que a partir de ahora
cualquiera se lleva el proyecto entero. La ventana para hacerlo «después» se
había cerrado.

**Dije «semanas» y no lo era, porque di por hecho que habría que DECIDIR qué es
de Pro.** No hay que decidirlo: ya está decidido, y desde hace meses, en
`appsscript.basic.json`. La gratis se instala con **un** permiso,
`spreadsheets.currentonly`. No tiene `drive`, ni `script.send_mail`, ni
`script.scriptapp`, ni `script.external_request`, ni `documents`, ni
`script.container.ui`. O sea que toda función que toque `DriveApp`, `MailApp`,
`GmailApp`, `UrlFetchApp`, `DocumentApp`, un disparador o el menú de la hoja
**no puede ejecutarse en la gratis pase lo que pase**. El corte no es una
opinión sobre qué merece ser de pago: es lo que Google no le deja hacer. Y eso
lo puede leer un programa.

**`tools/build-basica.js`** lee el manifiesto y hace tres cosas:

| | Qué | Cuántas |
|---|---|---|
| **Vacía** | el nombre y los argumentos se quedan; el cuerpo pasa a ser `basicNiega_('…')` | 57 funciones |
| **Borra** | las que, vaciadas las anteriores, ya no llama nadie | 38 funciones |
| **Poda** | lo que viene detrás de un `if (basicApagado_()) return …`, que el propio archivo ya declaraba muerto | 2 funciones |

Vaciar y no borrar es lo que lo hace **un cascarón y no una app rota**, que es
exactamente lo que Jose pidió: el `google.script.run` del navegador sigue
encontrando la puerta, y dentro está `basicNiega_()` —que existe desde el
15/10— diciendo en inglés que eso es de Pro. El botón está, lo pulsas, te dice
que no.

**Donde le sigo diciendo que no** es en la rama mantenida a mano. Esto se
genera. Una sola fuente, y «se parecen» deja de ser una promesa para ser una
consecuencia.

**Lo que sale, en números honestos:** el `.gs` que se pega baja de 452 KB a
338 KB. Es el 25 %, no la mitad — y el que espere la mitad se va a llevar una
decepción que conviene adelantarle: **lo que la gratis SÍ usa no se puede
cortar**, y lo que sí usa es el motor entero (movimientos, existencias,
locaciones, el repartidor con sus 73 ramas). Lo que se va es la parte cara:
Gemini, OAuth, Drive, el respaldo nocturno, el informe diario, el archivado y
el lector de correos. Si algún día quieres que la gratis lleve aún menos, la
palanca no es recortar código: es darle menos funciones.

**Y los comentarios.** `build-paste.js` ahora recorta también `basica/`, en el
mismo sitio y con la misma verificación, para que no haya dos herramientas que
quiten comentarios. Importa: los comentarios de este proyecto son el diario de
desarrollo, con las frases de Jose citadas y los documentos internos nombrados.

**Lo vigila `tools/test-basica.js`, 37 comprobaciones**, y dos merecen
contarse:

- La que le da sentido a todo: **cero referencias, en código, a los doce
  servicios prohibidos**. Binaria, sin interpretación. Se verificó en rojo
  metiendo un `DriveApp` a mano.
- La contraria, que es la que evita entregarle una app rota a un desconocido
  sin nadie a quien preguntar. Y ahí **el generador ya falló una vez**: su
  primera versión buscaba las puertas sólo en `Index_v3_fixed.html`, se dejaba
  `SetupWizard.html` fuera, y daba por huérfano el asistente de instalación
  entero —lo único que la gratis necesita sí o sí—. Lo enseñó el recuento (25
  raíces en vez de 104), no una prueba. Ahora las raíces se cogen de sobra a
  propósito, y el asistente y el motor están nombrados uno a uno.
- Y una tercera que hace falta por cómo está hecha la app: contar
  `google.script.run.loQueSea(` encuentra sólo **cuatro** puertas, porque todo
  pasa por `processMovement('acción', …)`. Esa comprobación sola habría seguido
  en verde con cuarenta ramas del repartidor arrancadas. Así que se cuentan las
  **55 acciones** que el HTML pide y se exige que cada una conserve la suya.

**Lo que esto NO arregla, y sigue siendo verdad:** el HTML no se puede proteger
de ninguna manera. Se le entrega entero al navegador de cualquiera que abra la
app, en Pro también.


---
---

# La primera instalación de verdad de Acopio Básico — 28/12

Jose instaló una copia del template gratis (v17.25 · build c55ee206) y mandó
doce capturas. **No es una lista de doce fallos: son cuatro causas.** Ocho de
las doce capturas salen de la primera.

Nada de esto está arreglado. Esto es el análisis y lo que propongo.

---

## 🟢 MU-44 · La versión gratis NO PUEDE crear sus hojas, así que no guarda nada — nunca

> *"AL RECARGAR LA PAGINA SUCEDIO ESTO, NO ES POSIBLE QUE PASE ESTO, INGRESE MIS
> DATOS OTRA VEZ Y RECARGUE OTRA VEZ Y LA APP NO ESTA GUARDANDO LOS DATOS, Y NO
> QUIERO QUE EL CLIENTE LUEGO DE USAR LA APP POR UNAS HORAS VEA QUE NADA DE LO
> QUE HIZO SE GUARDO, ESO HARA QUE SE DESHAGA DE LA APP Y NO LA VUELVA
> UTILIZAR."* — imágenes 7, 8 y 9

**Tiene toda la razón y es peor de lo que parece: no es que a veces falle, es
que en la versión gratis no puede funcionar jamás.** Es el hallazgo más grave
que hay en este archivo, porque el daño no es un fallo visible: es un cliente
que trabaja una tarde entera creyendo que está guardando.

**La cadena, de principio a fin:**

1. Toda acción del cliente pasa por `processMovementInner_`, y su segunda línea
   es:

   ```js
   var archive = ss.getSheetByName(SHEETS.ARCHIVE);
   if (!archive) throw new Error('Archive sheet not found.');
   ```

2. En el archivo entero, la hoja `MASTER_ARCHIVE_V3` la crea **una sola
   función**: `ensureCoreSheets_`. Buscada en las 20.142 líneas, se llama desde
   exactamente dos sitios: `saveSetupWizard` y `menuCheckInstallation`.

3. **Los dos están cerrados en Básico.** El asistente no se abre nunca, porque
   `getSetupState` empieza por
   `if (basicApagado_()) return { needsSetup: false }` (línea 855, de antes de
   todo esto). Y el menú de la hoja no existe, porque `onOpen` empieza por
   `if (basicApagado_()) return;`.

4. Conclusión: **en Acopio Básico no hay ningún camino que cree las hojas.** Si
   la copia no las trae ya hechas, no las va a tener nunca, y cada movimiento
   que el cliente intente guardar va a morir contra ese `throw`.

**Y explica OCHO de las doce capturas**, que no son fallos distintos sino el
mismo error saliendo por ocho sitios:

| Captura | Lo que se ve |
|---|---|
| 2 y 3 | «Load Older History» → *Error: Archive sheet not found.* |
| 7, 8, 9 | Los datos no se guardan al recargar |
| 10 | Ajustes → Categories se queda en «Loading…» con el mismo error |
| 11 | Sistema → *Could not measure the file: … Archive sheet not found* y *RECENT MOVES: … Archive sheet not found* |

Hay un segundo efecto, más callado: sin la hoja `CONFIG`, `loadConfig()`
devuelve **`{}`** (línea 3073: `if (!cfg) return {};`). O sea que
`config.categories`, `config.locations` y `config.suppliers` no son listas
vacías: **no existen**. Eso es coherente con el *«Cannot read properties of
undefined (reading 'filter')»* de las imágenes 7 y 8 — aunque de eso hablo
aparte en MU-53, porque no he conseguido reproducirlo y no quiero dar por
cierto algo que no he visto.

### Lo que propongo

**Lo primero, hoy mismo, sin tocar código: comprobar la plantilla.** Abre
`acopio template` y mira si tienen pestaña `MASTER_ARCHIVE_V3` y `CONFIG`. Si
el *"💣 Erase everything — make this a blank template"* las borró en vez de
vaciarlas, la plantilla que está colgada en acopio.net está rota desde el
26/12, y eso no se arregla con código sino arreglando la plantilla. **Esto hay
que mirarlo antes que nada, porque cambia cuál es el arreglo.**

**El arreglo de código, en cualquier caso, es el mismo y no depende de eso: la
app no puede depender de que la plantilla venga bien hecha.** Hay tres formas y
recomiendo la primera:

1. **Que `getInitialData` llame a `ensureCoreSheets_` cuando falte algo.** Es
   donde entra todo el mundo, en las dos ediciones, siempre. La función ya está
   escrita, ya es segura sobre datos existentes (no toca nada que tenga texto),
   y ya devuelve qué creó. Una copia a la que le falte una pestaña se arregla
   sola la primera vez que alguien la abre, y en una copia sana no cuesta nada
   porque no hay nada que crear. **Es la que arregla también las copias que ya
   estén repartidas**, que las otras dos no arreglan.
2. Que el asistente también corra en Básico. Es más trabajo, y además en Básico
   casi todo lo que el asistente pregunta no aplica.
3. Dejarlo en el momento de guardar. No sirve: la pantalla ya se vería rota
   antes de que nadie guarde nada.

**Y por encima de eso, lo que de verdad cierra el agujero:** una prueba que
arranque la app contra una hoja VACÍA —sin una sola pestaña— y exija que se
pueda guardar un movimiento y volver a leerlo. Hoy no existe ninguna prueba así,
y por eso esto llegó hasta la plantilla pública. Es exactamente el mismo
razonamiento que MU-11: no vale repasar, hay que medirlo.

---

### ✅ HECHO EN LA v17.27 (28/12)

Jose, al mirar la plantilla: *"EL SHEET DE ACOPIO TEMPLATE NO TIENE LA PESTAÑA
QUE TU PREGUNTAS... ES UNA COPIA LIMPIA COMPLETAMENTE, ¿NO SE SUPONE QUE DEBE
SER ASI?"*

**Sí, debe ser así, y yo me expliqué mal arriba.** Una plantilla vacía es lo
correcto: el cliente debe recibir una hoja con sus datos, no con los de otro.
Lo que estaba mal no era la plantilla: era que **crear las pestañas siempre fue
trabajo de la app** y la app no lo hacía. Su captura lo confirmó: `START HERE`
y `ERROR_LOG`, nada más.

**El arreglo**, en `getInitialData`, que es por donde entra todo el mundo en las
dos ediciones:

```js
if (!archive || !ss.getSheetByName(SHEETS.CONFIG)) {
  try { ensureCoreSheets_(ss); archive = ss.getSheetByName(SHEETS.ARCHIVE); }
  catch (eHojas) { Logger.log(...); }
}
```

Tres cosas de por qué así y no de otra forma:

- **Sólo si falta alguna.** Esto corre en cada apertura de cada cliente; si se
  pusiera a repasar pestañas siempre, el arreglo de hoy sería el problema de
  mañana. En una copia sana no escribe nada.
- **El muro del servidor no se toca.** `processMovementInner_` sigue muriendo
  si no hay dónde escribir. Quitarlo habría sido el arreglo equivocado: esa
  guarda es la que mantiene los números honestos. Lo que se arregla es que
  llegue a faltar.
- **Arregla las copias que ya están repartidas.** Desde el 26/12 el enlace
  `/copy` está en acopio.net. Quien se llevó una se la arregla sola la próxima
  vez que abra la app, sin pegar nada y sin enterarse. Las otras dos formas que
  propuse arriba no hacían eso.

Y la mitad barata de MU-53, en la misma versión: `loadConfig()` devolvía `{}`
sin hoja `CONFIG`, o sea `config.categories === undefined`. Ahora devuelve las
listas vacías. Hay 147 `.filter(` en la pantalla y ninguna tiene por qué saber
que esa función tenía dos formas de contestar.

**Lo vigila `tools/test-la-copia-nueva-se-arregla-sola.js`, 17 comprobaciones.
Y lo que importa de esta prueba no es lo que mide, es dónde empieza:** con un
archivo **sin una sola pestaña**. Ninguna de las 253 pruebas que había hacía
eso — todas le daban a la app una hoja ya hecha, que es justo el accesorio que
el cliente no tiene. Por eso esto llegó hasta la plantilla pública con la suite
en verde.

Corre `getInitialData` de verdad, en modo gratis y con `Session.getActiveUser()`
reventando como revienta allí, y la comprobación que cierra el caso no es
«existe la hoja» sino **que la condición exacta por la que no se guardaba nada
ya no se cumple**. Verificada en rojo contra el código de antes: **10 fallos**.

**Lo que sigue abierto de esta tanda:** MU-45 (el candado que avisa y no
cierra), y la otra mitad de MU-53, que necesita la línea de la consola.

---

## 🔴 MU-45 · El candado de Básico sólo cierra los botones con `onclick`; los demás siguen abiertos

> *"IMAGEN 1: MUESTRA EL BOTON DE INGRESAR UN DOCUMENTO LUEGO DE DAR CLIC EN
> SCAN LABEL Y CERRAR EL MENSAJE DE QUE NO SE PUEDE ESCANEAR DESDE LA
> COMPUTADORA, HAY QUE CAMBIAR ESO"*

En la captura pasan **las dos cosas a la vez**: sale el aviso
*«🔒 📷 Scan a label is part of Acopio Pro»* **y** detrás se abre la ventana
«Scan» con su botón azul y su explicación larga. O sea que el candado avisó y
no impidió nada.

**Por qué.** `_basicCandado` apaga un botón así:

```js
el.onclick = function(ev){ ... _proPitch(clave); return false; };
```

y su propio comentario explica que se reemplaza el `onclick` en vez de añadir
un oyente, *"porque un oyente añadido correría ADEMÁS de la acción"*. Eso vale
para los botones cuya acción está escrita en el HTML. **Pero `btnEscanearMov`
no es de ésos**: su acción se registra aparte, con

```js
_safeOn('btnEscanearMov','click', function(){ _escAbrir(); });
```

que es un `addEventListener`. Reemplazar el `onclick` no lo quita. Resultado:
el aviso (del `onclick` nuevo) y el escáner (del oyente de siempre).

**Y es el mismo patrón de MU-11 por tercera vez**: el mecanismo que apaga cosas
sólo alcanza a una forma de escribir los botones, y lo que esté escrito de otra
forma pasa por debajo sin que ningún repaso lo vea. Van tres formas: por `id`
con `onclick` (funciona), por `id` con `addEventListener` (**no funciona, esto**)
y por `data-action` (arreglado en la v17.26).

### Lo que propongo

**Que `_basicCandado` ponga un oyente en fase de captura que corte el clic**,
exactamente como ya hace `_basicApagarZona` —`ev.stopPropagation()` en captura,
que llega antes que cualquier oyente de dentro— **además** de reemplazar el
`onclick`. Un solo cambio, en un solo sitio, y cubre las dos formas a la vez.

Y ampliar `tools/test-la-puerta-al-principio.js` para que pulse de verdad cada
botón de `BASIC_PRO_BOTONES` en Básico y exija que **no pase nada más que el
aviso**: que no se abra ninguna ventana. Hoy la prueba mira los `data-action`,
que es por donde entró MU-11, y esto habría pasado por al lado.

---

## 🟠 MU-46 · «Load Older History» en una copia nueva lo intenta, falla, y habla en jerga

> *"AL DAR CLIC EN LOAD OLDER HISTORY, LA APP TRATA DE CARGAR EL HISTORIAL
> AUNQUE ES UNA COPIA NUEVA, DEBERIA DARSE CUENTA EN LUGAR DE TRATAR DE
> HACERLO, TAMBIEN ENVIA UN ERROR COMO SI LA APP ESTUVIERA MAL"* — imágenes 2 y 3

Dos cosas distintas, y las dos tiene razón:

- **Que lo intente.** La app sabe cuántos movimientos tiene (cero) y sabe que
  es una copia recién hecha. Preguntarle al servidor por «lo más viejo» cuando
  no hay nada nuevo es trabajo que no puede salir bien.
- **Lo que dice cuando falla.** *«Error: Archive sheet not found»* no es un
  mensaje para un cliente: es el nombre interno de una pestaña. Lo que lee es
  que la app está rota, y en este caso además **acierta** — pero por MU-44, no
  por el botón.

### Lo que propongo

Dos cambios pequeños y separados:

1. **El botón se apaga cuando no hay historia que cargar** (cero movimientos y
   ninguna pestaña de archivo), con la ayuda diciendo *"Nothing older to
   load"*. Un botón que no puede dar resultado no debería estar encendido:
   es la misma regla de MU-11.
2. **Ningún mensaje del servidor llega crudo a la pantalla.** Hoy llegan tal
   cual. Propongo una traducción en un solo sitio, de los tres o cuatro
   errores internos que el cliente puede ver, a frases que digan qué hacer.
   Una vez arreglado MU-44 este error ya no debería salir — pero el día que
   salga otro, saldrá igual de crudo.

---

## 🟠 MU-47 · Edit / Delete / Labels apagados no dicen nada, y «Labels» no debería prometer nada en Básico

> *"AL TOCAR LOS BOTONES DESACTIVADOS EDIT, DELETE O LABEL LA APP NO DICE NI
> HACE NADA, DEBERIAMOS MOSTRAR UN MENSAJE/TOAST QUE DIGA SELECCIONA UN
> MOVIMIENTO PRIMERO... EN LA DE LABEL... COMO ESTAMOS EN BASICO JAMAS
> FUNCIONARA PERO NO CREO QUE DEBAMOS DEJAR QUE MUESTRE EL TOAST DE SELECCIONA
> UN MOVIMIENTO PRIMERO SI NUNCA VA A FUNCIONAR, ENTONCES SOLO EN LA BASICA
> SIEMPRE DEBE SALIR EL TOAST DE QUE ES PARTE DE PRO Y EN LA PRO DEBE DECIR QUE
> DEBES SELECCIONAR ALGO PRIMERO, ¿QUE PIENSAS?"* — imagen 3

**Pienso que su criterio es el correcto, y por una razón que vale para toda la
app:** un botón apagado tiene que contestar **el motivo por el que está
apagado**, no un motivo cualquiera. «Selecciona un movimiento primero» en
Básico sería mentira por omisión: lo seleccionas, vuelves a pulsar, y entonces
te enteras de que nunca iba a funcionar. Eso es MU-11 otra vez — el «no» al
final del pasillo.

Queda, pues:

| | Básico | Pro |
|---|---|---|
| Edit, Delete | «Select a movement first» | «Select a movement first» |
| Labels | **siempre** la oferta de Pro | «Select a movement first» |

**Y hay una regla general detrás que propongo escribir una vez:** cuando un
botón está apagado por DOS motivos a la vez, manda el que no se puede quitar.
Ser de Pro no se arregla seleccionando nada; no haber seleccionado sí se
arregla. Primero el definitivo.

---

## 🟠 MU-48 · El aviso de configuración salta y cambia de alto al pasar el ratón

> *"QUIERO QUE ESTE MENSAJE NO SALTE AL HACER HOVER Y APARECER LOS BOTONES EN
> COMPUTADORA, QUIERO QUE LOS BOTONES APAREZCAN AL LADO DERECHO, Y QUE EL TEXTO
> Y EL ALTO DEL MENSAJE SE QUEDE IGUAL, LO UNICO QUE CAMBIA ES EL LARGO Y LOS
> BOTONES QUE APARECEN (EN TELEFONO DEJALO COMO ESTA), ¿QUE OPINAS?"*
> — imágenes 4 y 5

**Opino que sí, y que además es la misma falta que acabamos de arreglar en
MU-41**: algo que aparece y empuja lo que ya estaba. Allí era el rótulo «Acopio
Pro» tapando un botón; aquí son dos botones que nacen debajo del texto y
estiran la caja hacia arriba justo cuando el ratón llega. Lo que se mueve
debajo del cursor se pulsa sin querer.

En computadora: los botones a la derecha del texto, la caja crece a lo ancho y
el alto no se toca. En teléfono, como está (ahí no hay ratón, no hay salto, y
a lo ancho no hay sitio).

**Y propongo lo mismo que en MU-41: que el sitio esté reservado siempre**, no
que se añada al pasar el ratón. Si los botones ocupan su hueco desde el
principio —invisibles hasta el hover— no hay nada que recalcular y el salto no
puede volver por otro camino.

---

## 🟠 MU-49 · El CSV se descarga aunque no haya nada que descargar

> *"EL BOTON DE CSV SI FUNCIONA TAMBIEN, AUNQUE LA APP NO TENGA NADA, NO DEBERIA
> FUNCIONAR SI LA APP NO TIENE NADA QUE MOSTRAR."*

De acuerdo. Un archivo con sólo la fila de cabeceras parece un error del
cliente («se descargó vacío, algo falló») cuando en realidad es exacto. Y es la
misma familia que MU-46: un botón encendido que no puede dar resultado.

**Propongo** apagarlo cuando la tabla está vacía, con la ayuda diciendo
*"Nothing to export yet"*. No un aviso al pulsar: apagado, que se ve antes.

Y de paso **revisar los otros botones de exportar con el mismo criterio** —
Projects, y cualquier otro—, porque si éste estaba así los demás pueden estarlo
también. Esa revisión es la que propongo convertir en prueba, no en repaso.

---

## 🟠 MU-50 · Veinte ventanas de Google en medio de la app

> *"EN LA PESTAÑA PROJECTS EL BOTON EXPORT MUESTRA ESE POP UP QUE NO ESTA
> ESTANDARIZADO COMO EL RESTO DE LA APP, HAY QUE CAMBIARLO, TAMBIEN CREO QUE
> DEBERIA DECIR ALGO COMO SELECCIONA UN PROYECTO PRIMERO Y LUEGO INTENTA OTRA
> VEZ, EN LUGAR DE TODAS ESAS LETRAS QUE NO ME DICEN NADA A MI Y TAMPOCO AL
> USUARIO."* — imagen 6

Es `alert('Select a project first')`, en la línea 27483. Y **no es un caso
suelto: contados, quedan 20 `alert()`, un `confirm()` y un `prompt()`** en la
pantalla. Todos se ven igual de mal, y por una razón que no podemos tocar:
dentro del marco de Apps Script, Google antepone *"An embedded page at
n-udn7a2y5gohtb2nopg6flggww3dw6mwwqpeuata-0lu-script.googleusercontent.com
says"*. Esa línea es más larga que el mensaje y no se puede quitar. El cliente
lee una dirección de Google, no a nosotros.

**Propongo tres cosas, en este orden:**

1. **Cambiar ese primero**, con el texto que él dice: *"Select a project first,
   then press Export."* Decir qué hacer, no qué falta.
2. **Cambiar los otros 21**, cada uno por el aviso o el cuadro de confirmación
   de la app. El `confirm()` y el `prompt()` son los que más corren: un
   `confirm()` dentro de ese marco es el peor sitio donde puede estar una
   pregunta que borra algo.
3. **Una prueba que prohíba `alert`, `confirm` y `prompt` en el cliente**, para
   que no vuelvan. Sin ella, el número 21 entra la semana que viene.

---

## 🟠 MU-51 · Ajustes se queda en «Loading…» para siempre y enseña el error en crudo

En la imagen 10 el panel de Categories dice «Loading…» y debajo, en rojo,
*«Error: Error: Archive sheet not found.»* — con «Error:» dos veces, que es lo
que pasa cuando un mensaje que ya traía la palabra se mete dentro de otro.

Tres cosas, que son tres y conviene no mezclarlas:

1. **La causa es MU-44.** Arreglado aquél, este error concreto desaparece.
2. **«Loading…» no se quita cuando la respuesta falla.** Eso es un fallo
   aparte y sobrevive a MU-44: cualquier otro error futuro dejará el reloj
   girando para siempre. Ya nos pasó una vez, el 3/11, con las secciones de
   Pro, y lo apunté entonces: *"apagar una llamada no es apagar lo que esa
   llamada iba a rellenar"*. Vuelve a ser eso.
3. **«Error: Error:».** Un sitio que pone el prefijo sin mirar si ya está.

**Propongo** arreglar los tres, y el 2 primero: que todo panel que diga
«Loading…» tenga obligatoriamente qué poner cuando la respuesta no llega. En
la imagen 11 se ve la versión aún peor del mismo defecto: *"Not available on
this version. Error: Archive sheet not found."* — dos respuestas pegadas que se
contradicen, porque una dice que es de Pro y la otra que algo reventó.

### El censo, hecho el 29/12 (Jose: *"anota los loading"*)

Barrí los **trece sitios** de `Index_v3_fixed.html` que escriben «Loading…» y
miré, uno por uno, **si el camino del fallo escribe en el MISMO sitio donde se
escribió la palabra**. Ése es el único criterio que importa: un `withFailureHandler`
que existe no sirve de nada si pone el error en otro lado.

**Los cinco que se quedan colgados:**

| Dónde | Línea | Qué pasa cuando la respuesta no llega |
|---|---|---|
| **El panel de Ajustes** (`settingsTabContent`, en `_loadSettings`) | 18371 | El fallo llama a `_settingMsg('Error: …')`, que escribe **en la barra de mensajes, no en el panel**. El panel se queda diciendo «Loading…» con el error debajo. **Esto es exactamente la imagen 10 de Jose**, y confirma el punto 2 desde el código: el `'Error: '` de esa línea es además el segundo «Error:» del punto 3. |
| **La lista de usuarios activos** (`activeUsersList`) | 5195 | Se pinta sólo con `if (data.activeUsers) renderActiveUsers(...)`. Sin esa clave —o con la carga caída— no hay `else`, no hay nada: «Loading…» para siempre. Se cruza con MU-52(b): en Básico no hay usuarios, así que es el caso **normal**, no el raro. |
| **El nombre de la cuenta** (`acctName`) | 5189 | Lo escribe `_setAccountIdentity`, al que sólo se llega desde el éxito de `getInitialData` (o desde la caché). Carga caída = la tarjeta de la cuenta diciendo «Loading…». |
| **La semana de llegadas** (`incomingWeekGrid`) | 5709 | Lo pinta `renderIncomingWeekGrid`, que cuelga de `renderAll()` en el éxito. Igual. |
| **La tabla de usuarios** (`usersTableBody`) | 5412 | `_loadUsersTable` **sí** escribe el error en su sitio. Se queda colgado sólo si esa función no llega a correr. Es el menos grave de los cinco. |

**Y los ocho que están bien**, que es la otra mitad del hallazgo, porque enseñan
cómo se hace: `_renderPmDirectoryTab`, `_loadMatList` (y por él
`_renderMaterialsTab`), `_loadUsersTable`, `_refrescarErrorLog` (y por él
`_renderErrorLogTab`), `openMediaPreview` —que además dice *"Could not load this
file"* en vez de un error de programador—, y los dos botones que se ponen en
«Loading…» (`_loadOlderHistoryClicked` y `_spotMovementRows`), que restauran su
rótulo con `_rotuloHistorico(btn)` pase lo que pase. **Ocho de trece ya tienen
la regla.** Esto no es rehacer nada: es terminar lo empezado.

**La regla, dicha para que se pueda vigilar sola:** *quien escribe «Loading…»
se queda con la obligación de escribir en ese mismo sitio cuando la respuesta
no llegue.* Con eso se puede hacer una prueba que barra el archivo, encuentre
cada escritura de «Loading…», y exija que el camino del fallo toque el mismo
contenedor. Hoy esa pareja —la palabra y quien la borra— son dos cosas que
tienen que coincidir sin que nada lo obligue, y por eso llevan cinco sitios
descoincidiendo.

**Los dos primeros son los que de verdad ve el cliente**, y los dos salen en
las capturas que ya mandó: el panel de Ajustes (imagen 10) y la tarjeta de la
cuenta con su lista (imágenes 11 y 12).

---

## 🟠 MU-52 · Tras «Skip for now» la cuenta se queda sin nombre, y la lista de usuarios confunde

> *"IMAGEN 10 Y 11: LO QUE MUESTRA LA APP EN SETTINGS, AL DAR SKIP AL NOMBRE E
> EMAIL. IMAGEN 12: MUESTRA AL USUARIO QUE CREE HACE RATO CONECTADO A LA APP
> COMO SI FUERA OTRA PERSONA PERO MUESTRA COMO SI ESTA SESION DE LA APP NO SE
> COMPLETO, NO ENTIENDO"*

Son dos cosas y por eso no se entiende:

**(a) El «?» redondo.** Al dar «Skip for now» la app no tiene nombre, así que
pinta un interrogante donde va la inicial. Pero un interrogante azul en la
esquina no se lee como «no me has dicho tu nombre»: se lee como «algo falla».
**Propongo** que sin nombre ponga el icono de persona y, al abrir la tarjeta,
una línea que lo diga y lo arregle: *"Nobody is signed here yet — add your
name"*, con el enlace que vuelve a abrir el cuadro. Hoy, si saltas, **no hay
forma de volver a esa pregunta**, y eso sí es un agujero.

**(b) «ACTIVE USERS: JUAN JUAN (you) · ADMIN · just now».** En la imagen 12 él
mismo aparece listado como si fuera un equipo de uno. En Pro tiene todo el
sentido —ahí hay varias personas y saber quién está dentro importa—. En
**Básico no hay usuarios**: es una sola persona, en su propia copia, y
`Manage Users` está con candado dos líneas más abajo. Enseñarle una lista de
«usuarios activos» con él dentro sólo puede hacerle pensar que hay alguien más.

**Propongo** que en Básico esa sección no se enseñe. No con candado: fuera. El
candado es para lo que querrías tener; esto no es una función de Pro que le
falte, es una lista que en su caso no significa nada.

---

## 🔵 MU-53 · El `TypeError … reading 'filter'` que NO he conseguido reproducir

En las imágenes 7 y 8 sale, abajo a la izquierda:

> *Something went wrong loading the app: Uncaught TypeError: Cannot read
> properties of undefined (reading 'filter') — please report this with the 🐞
> button.*

**No lo doy por diagnosticado, porque no lo he visto.** Lo intenté: arranqué la
app en un navegador con lo que el servidor devuelve en una copia virgen —
`config: {}`, sin movimientos, sin stock, en modo Básico y con el cuadro de
identidad abierto—, después quitando uno a uno cada campo de la respuesta, y
después con todas las llamadas al servidor fallando como en su copia. **Catorce
combinaciones, cero errores.** Así que algo tiene su copia que yo no estoy
reproduciendo.

Lo que sí sé: hay 147 llamadas a `.filter(` en la pantalla, y con la hoja
`CONFIG` ausente `loadConfig()` devuelve `{}` en vez de listas vacías, así que
la familia del fallo encaja. Pero *cuál* de las 147 no lo puedo saber desde
aquí.

**Lo que propongo, y es para Jose:** en esa copia, abrir la consola del
navegador (clic derecho → Inspeccionar → Console) y mandarme la línea roja
entera, con el número de línea. Con eso voy directo: `tools/test-pegar.js`
garantiza que el número de línea del archivo pegado es el mismo que el del
repositorio, así que «línea 19174» me lleva exactamente a la línea 19174. Vale
igual lo que suelte el botón 🐞.

**Y mientras tanto, lo que sí se puede hacer sin saberlo:** que `loadConfig()`
devuelva las listas vacías en vez de `{}` cuando no hay hoja. Hoy devolver `{}`
convierte «no hay categorías» en «la palabra categorías no existe», que son dos
cosas muy distintas para quien la lee. Eso es correcto lo cause esto o no.

---

## El orden que propongo

1. **MU-44** — nada más importa si no se guarda. Y primero de todo: mirar si la
   plantilla colgada en acopio.net tiene sus pestañas.
2. **MU-45** — el candado que no cierra. Es de la misma familia que MU-11 y se
   arregla en el mismo sitio.
3. **MU-53** (la mitad barata: `loadConfig` devolviendo listas) — y la otra
   mitad cuando Jose mande la línea de la consola.
4. **MU-51** — «Loading…» que no se quita, porque esconde cualquier fallo
   futuro.
5. **MU-47, MU-49, MU-46** — botones que prometen lo que no pueden dar. Los
   tres son la misma regla y salen juntos.
6. **MU-50** — las veinte ventanas de Google, con su prueba.
7. **MU-48** — el aviso que salta.
8. **MU-52** — el «?» y la lista de usuarios.

---

# La segunda tanda de la instalación de Básico — 28/12

Jose, mientras verificaba la v17.27: *"AUN NO TERMINO DE VERIFICAR TODA LA APP."*
Tres cosas más, y una de ellas es la familia de siempre otra vez.

---

## 🟢 MU-55 · El aviso de Pro se pinta sobre la ventana pero está congelado: ni hover, ni clic, ni cerrar

Jose, 28/12, con captura y vídeo: *"TODOS LOS TOAST SE QUEDAN SI SE HACE HOVER
EN EL PERO ESTOS SOBRE LA VENTANA DE MOVIMIENTOS NO, Y TAMPOCO SE LES PUEDE
HACER CLIC PARA IR A PRO... POR QUE AL ELIMINAR LA VENTANA ANTES DE QUE
DESAPAREZCA EL TOAST, SI SE PUEDE HACER HOVER Y SE PUEDE DAR CLIC."*

Él supuso *"un problema de permisos y prioridades"*. No es de prioridades: el
aviso **sí** se pinta por encima (z-index 9999 contra 550 de la ventana, y en
su vídeo se ve encima). Es que está **inerte**.

### Medido, no deducido

Con la ventana de movimientos abierta y un aviso de Pro en pantalla:

```
toast z-index .......... 9999        (la ventana está en 550)
pointer-events ......... auto
elementFromPoint en el centro del aviso → DIV#moveOverlay
#proToastContainer ..... inert = true, class="app-inert"
```

O sea: el ratón que apunta al aviso aterriza en la ventana que hay debajo.

### La causa, y es la familia de siempre

Cuando se abre una ventana, `_syncModalShield` recorre **todos los hijos de
`<body>`** y les pone `inert` a los que no son la ventana de delante. `inert`
no es z-index: un elemento inerte sigue pintándose, pero no recibe ratón, ni
teclado, ni foco. De ahí que el aviso se vea perfecto y no responda a nada —
el ✕ incluido.

Lo que se salva de eso es una lista escrita a mano:

```js
var _SHIELD_SKIP = { toastContainer: 1, appSplash: 1, sugBox: 1 };
```

**`proToastContainer` no está.** Los avisos de Pro van en su propia caja —
arriba y centrados, decisión del 2/12— y cuando se creó esa caja nadie la
añadió aquí. Es **dos cosas que tienen que coincidir sin que nada lo obligue**,
exactamente igual que MU-11.

Y no es la primera vez con ESTA lista: `sugBox` entró el 22/12, también después
de un vídeo de Jose (*"aparece una lista de sugerencias pero no se puede hacer
scroll ni seleccionar"*). **Van tres.** El comentario encima de la lista dice
desde el principio *"toasts float above every window on purpose and must stay
readable"* — la intención estaba escrita; lo que no estaba era obligada.

### No es sólo el aviso de Pro

Barriendo todos los hijos de `<body>` que quedan inertes y pintan por encima
de la ventana, salen tres que no son ventanas:

| | z-index | qué pasa |
|---|---|---|
| `proToastContainer` | 9999 | lo de Jose |
| `topToasts` | 9999 | la otra tira de avisos, igual de congelada |
| `progWrap` | 9998 | la línea de progreso; no se toca, así que hoy no duele |

Los otros seis (`confirmOverlay`, `promptOverlay`, `labelsOverlay`,
`alsoArrivedOverlay`, `mediaPreviewOverlay`, `wizOverlay`) llevan una clase que
el escudo reconoce como ventana, así que al abrirse pasan a ser la de delante y
se sueltan solas. Ésos están bien.

### Lo que propongo

**Que la regla sea la que ya está escrita en el comentario, en vez de una lista
que hay que acordarse de rellenar:** no congelar nada que esté `position:fixed`
y **por encima** de la ventana de delante. Se saca del z-index que el navegador
ya calcula; no hay nada que mantener, y mañana una caja de avisos nueva nace
protegida.

La lista a mano se puede quedar de red de seguridad, pero deja de ser lo único
que sostiene esto.

**Y una prueba que no lea ninguna de las dos listas** — leerlas sería repetir la
falta. Que abra una ventana de verdad, dispare un aviso, y mida
`elementFromPoint` en el centro del aviso: si no da el aviso, está roto. Esa
comprobación habría estado roja el 2/12, el 22/12 y hoy.

---

## 🟢 MU-54 · «Acopio Pro» se parte en dos líneas; es el nombre del producto

Jose, 28/12, con dos capturas: *"DICE ACOPIO PRO PERO EL PRO ESTA EN UNA LINEA
ABAJO PORQUE NO ENTRA ARRIBA, DEBEMOS HACER QUE ACOPIO PRO VAYA SIEMPRE JUNTO
PORQUE ES EL PRODUCTO... HAY QUE ACTUALIZAR LOS POPUPS, LOS TOASTS Y TODO LO
QUE DIGA ACOPIO PRO EN LA APP."*

No es un fallo, es el nombre del producto roto por la mitad en el único momento
en que se lo estamos vendiendo.

Dónde se escribe hoy:

- `#proTitulo` y `#proTexto` de la ventana (`_proPitch`): texto plano, o sea que
  hoy no hay dónde agarrarse para impedir el corte.
- El aviso corto (`_proToast`): `<a class="toast-pro">Acopio Pro</a>`.
- Los `title=` de los botones con candado: *"Photos are part of Acopio Pro"*.
- La etiqueta `.pro-off::before`, que ya lleva su `content:'🔒 Acopio Pro'`.

**Propongo** un solo trozo de marca —`<span class="marca-pro">Acopio&nbsp;Pro</span>`
con `white-space:nowrap`— y que **todos** esos sitios lo usen, en vez de
escribir el nombre suelto cada uno. Una prueba que barra el archivo buscando
«Acopio Pro» fuera de ese trozo lo mantiene así.

**Lo de que «Pro» se vea distinto queda para hablarlo.** Jose: *"ES UNA IDEA Y
ALGO QUE PODEMOS DISCUTIR LUEGO."* Lo que sí conviene decidir antes de tocar
nada: si cambia el aspecto, cambia **en la app y en la landing a la vez**, o
acabamos con dos marcas.

### ✅ LAS DOS, HECHAS EN LA v17.28 (28/12)

**MU-55.** La regla ya no es una lista: `_flotaEncima_` dice que lo que está
colocado y tiene un z-index MAYOR que la ventana de delante no se congela,
porque el navegador lo va a pintar encima y entonces no es una ventana de
atrás. `_SHIELD_SKIP` se queda de red de seguridad, no de mecanismo. Suelta
`proToastContainer`, `topToasts` y `progWrap`, y ninguna ventana de más: las
otras seis llevan una clase que `_SHIELD_SEL` reconoce y se sueltan solas al
abrirse.

**MU-54.** El nombre se escribe una vez, en `MARCA_PRO`, y el `nowrap` vive en
la clase `.marca-pro`. Donde no hay dónde agarrarse —los `title=`, que los
pinta el sistema— va un espacio que no se parte. Importante para lo de dar
contraste al «Pro»: ahora se cambia en un sitio.

**La prueba, `tools/test-el-aviso-se-puede-tocar.js`, 22 comprobaciones**, y no
lee ninguna de las dos listas. Abre una ventana, dispara un aviso y pregunta al
navegador qué hay en ese punto — lo que el ratón de Jose iba a encontrar. Mide
también el contraste, que es la mitad que se olvida: **soltar de más rompe el
escudo al revés**, así que comprueba que la app de detrás sigue congelada y que
el ratón sobre la barra de arriba no la alcanza. Y de MU-54 mide lo que se ve,
a 380 px de ancho: una línea, no dos.

Verificada en rojo contra el código de antes: **13 fallos**.

---

## 🟢 MU-56 · El mapa vacío dice qué falta pero no deja hacerlo

Jose, 28/12: *"POR QUE NO PONEMOS UN BOTON QUE DIGA 'ADD LOCATION' DEBAJO DEL
TEXTO 'NO LOCATIONS YET' Y EL BOTÓN ABRE LA VENTANA DE SETTINGS EN LA PARTE DE
LOCATIONS... Y ESTE BOTÓN SOLO APARECE CUANDO NO HAY NINGUNA LOCACION, PERO EN
LA VENTANA CON MÁS LOCACIONES PODEMOS PONERLO AL LADO DEL TÍTULO, WAREHOUSE
MAP, Y QUE DIGA +ADD... Y QUE AL HACER HOVER DIGA ADD LOCATION."*

Hoy el mapa vacío dice *"No locations configured. Add them in ⚙ Settings →
Locations."* Es una instrucción, no un camino: el usuario tiene que leerla,
acordarse y buscarlo.

**Estoy de acuerdo, y las dos mitades son la misma regla**: donde la app dice
que falta algo, debe llevarte a hacerlo. Es la misma que ya aplicamos al
catálogo vacío.

Una cosa que hay que resolver al hacerlo, y que la propuesta no cubre: **abrir
Settings en la parte de Locations** no es abrir Settings. Hoy `openSettingsModal`
abre por donde abra; hace falta que acepte a qué sección ir, o el botón deja al
usuario en la puerta y no dentro.

El `+ Add` junto al título tiene además una ventaja que el texto vacío no tiene:
**sigue estando cuando ya hay locaciones**, que es cuando se añade una de
verdad, y hoy para eso hay que ir a Settings a mano igual.

---

### ✅ HECHO EN LA v17.29 (28/12)

Las dos mitades, y exactamente como las pidió: el botón grande sólo cuando no
hay ninguna locación, el `+ Add` junto al título cuando ya las hay, y nunca los
dos a la vez.

**Lo que no estaba en la propuesta y hubo que resolver**, que es lo que anoté
arriba: abrir Ajustes no es abrir Ajustes en Locations. Ahora hay
`abrirAjustesEn(seccion)`, y **el atajo de categorías pasa por ella** en vez de
poner `_settingsTab` por su cuenta como hacía. Dos formas de abrir la misma
ventana es el principio de que una se quede atrás.

**Y una tercera cosa que tampoco estaba en la propuesta y es la que más me
importa:** Ajustes es de ADMIN o de WAREHOUSE con permiso de catálogo. Un botón
que lleva a una puerta cerrada es justo lo que Jose lleva señalando desde la
mañana — *"AL TOCAR LOS BOTONES DESACTIVADOS... LA APP NO DICE NI HACE NADA"*—
así que al operario sin permiso se le sigue diciendo qué falta, para que sepa a
quién pedírselo, pero sin botón. Esa pregunta la contestaba `applyRoleUI` en una
variable suya; ahora está en `_puedeAbrirAjustes` y la usan las dos.

**`tools/test-el-mapa-vacio-lleva-a-crear.js`, 22 comprobaciones.** Lo que mide
y no es obvio: no que la ventana se abra, sino **qué pestaña queda marcada**; y
que el botón **no salga** cuando no se puede usar, incluido llamar a
`abrirAjustesEn` a mano. Verificada en rojo contra el código de antes: **17
fallos**.

Me equivoqué una vez escribiéndola, y vale la pena anotarlo porque es un error
que se repite: pinté el mapa sin abrir su pestaña y pregunté por `offsetParent`.
La prueba decía «no hay botón» sobre botones que sí estaban. **Medir si algo se
ve exige que la pantalla esté abierta.**

---

## 🟠 MU-57 · Los comentarios del CSS de la landing se publican tal cual

**Encontrado solo, el 29/12, por una prueba que se puso roja.** Al escribir las
tres tarjetas de precio puse en un comentario del `<style>` la palabra
«margen», y `test-site-privacy` cantó: *"margin talk — found in: es/index.html,
index.html"*. La palabra estaba sólo en un comentario. O sea que el comentario
**está en la página publicada**.

Lo medí: **35 comentarios y 10.162 caracteres** —unos 10 KB, el 12 % del
archivo— de notas internas en español viajando en `www.acopio.net/index.html`,
donde cualquiera que abra el código fuente las lee. Y no son notas neutras: la
más larga de la sección de ediciones empieza citando a Jose con fecha —*"Jose,
24/10: en la landing y en todos los documentos sólo se habla de Acopio…"*—.
Hay varias así.

**La causa, exacta:** `build-site.js` quita los comentarios **de HTML**
(`<!-- … -->`). Los de CSS (`/* … */`) van dentro de un `<style>`, que para el
que quita comentarios de HTML es texto normal. Nadie lo decidió: simplemente
nadie miró ahí.

**No es un agujero de seguridad** —no hay claves ni datos de nadie— pero sí dos
cosas de verdad: enseña cómo trabajamos a quien mire, y la prueba de privacidad
que nos protege está mirando **el idioma de las notas**, no el de la página; va
a volver a ponerse roja cada vez que un comentario use una palabra de su lista,
que es un guardia que se dispara por el motivo equivocado.

**Propongo** que `build-site.js` quite también los comentarios de CSS al
publicar. Los comentarios siguen enteros en `landing/acopio.html`, que es donde
sirven; lo que se publica es la hoja sin ellos. Pesa menos y no cuenta nada.
Es un cambio en el constructor, no en la página.

**Qué NO propongo:** escribir los comentarios en inglés, ni acortarlos, ni
quitarlos del archivo. El sitio donde están es el correcto; lo que está mal es
que viajen.

**Lo dejo anotado y sin tocar**, porque cambia cómo se construye todo el sitio
—no sólo la landing— y eso lo decides tú.

---

## 🔴 MU-58 · El botón «Saving…» que no vuelve nunca — y lo causa el arreglo de MU-42

**Jose, 29/12, video 1:** *"en acopio básico la app en settings al guardar el
nuevo nombre el botón save no cambia y se queda así siempre."*

**No es del básico. Es de las dos ediciones.** Lo medí en el navegador, con el
servidor contestando «guardado» a la primera, y sale igual con `basic:true` y
con `basic:false`:

| momento | lo que dice el botón | `_botonesEnVuelo` |
|---|---|---|
| antes de pulsar | `Save changes` | `{}` |
| pulsado | `Save changes` | `{coSave: 'Saving…'}` |
| **ya contestó el servidor** | `Save changes` | `{coSave: 'Saving…'}` ← la deuda ya está |
| tras el primer repintado | **`Saving…` girando** | `{coSave: 'Saving…'}` |
| y a partir de ahí | **`Saving…` girando, para siempre** | — |

O sea: **el nombre se guarda bien y el botón vuelve bien.** Lo que falla llega
después, en el siguiente repintado —el refresco de cada 20 segundos vale— y por
eso en el video parece que la app «se quedó pensando»: no se quedó, volvió y
luego se rompió sola.

### La causa, exacta

`_botonesEnVuelo` (MU-42) es la lista de botones que están girando. Existe para
que un repintado no se lleve por delante una rueda: después de pintar,
`_devolverLosQueSiguen()` recorre la lista y **devuelve la rueda** a cada botón
que siga apuntado.

De esa lista sólo se sale por una puerta: `_btnReset`. Lo dice su propio
comentario —*"la baja del registro va aquí y en ningún otro sitio"*—.

Y `_saveCompanyProfile`, en su camino de éxito, **no pasa por esa puerta**:

```js
.withSuccessHandler(function(res){
  …
  // Sin aviso: la pestaña se repinta y el logo aparece en la cabecera.
  _renderCompanyTab();      // ← el botón nuevo nace limpio…
})                          //   …pero `coSave` sigue apuntado en la lista
```

Usa **el repintado como forma de terminar la rueda**. Eso era correcto hasta
que MU-42 hizo que los repintados **devolvieran** las ruedas. Las dos
decisiones son buenas por separado y se destruyen juntas: una apaga el botón
pintándolo de nuevo, la otra vuelve a encenderlo porque sigue en la lista.

Es, otra vez, **dos cosas que tienen que coincidir sin que nada lo obligue** —
pero esta vez la trampa la puso el arreglo anterior, que es lo que la hace
grave: cada botón que se escriba a partir de ahora puede caer en ella.

### Cuántos más

Hay **52 sitios** que ponen un botón a girar. Miré, uno a uno, si su camino de
ÉXITO termina en `_btnReset`, `_btnLabel` o `_btnDone`:

* **19** sí.
* **16** no lo hacen en su propio cuerpo. De esos, los dos que más importan —el
  Save del formulario de movimientos— están salvados porque `closeModal` tiene
  escrito a mano `_btnReset(moveSubmit)` y `_btnReset(attachSubmit)`. **Una
  lista de dos nombres**, que es exactamente la forma de arreglo que este
  archivo lleva un año desmontando.
* `coSave` no está en ninguna de las dos listas. Por eso se rompe él.
* Los **13** restantes tienen la misma forma pero **no los he medido**, y la
  forma no es prueba. Sólo afirmo el que vi romperse.

### Propongo (y no toco nada)

**Una regla derivable, no una lista más:** que `_devolverLosQueSiguen` sólo
devuelva la rueda a un botón **cuya petición siga abierta de verdad** —apuntando
en `_botonesEnVuelo` la llamada, no sólo la etiqueta, y dándola de baja cuando
el servidor contesta, gane o pierda—. Así da igual que un manejador se acuerde
o no de soltar el botón: la lista deja de ser una promesa que alguien tiene que
cumplir a mano.

Y una prueba que lo sostenga: **ningún camino de éxito puede dejar un `id` en
`_botonesEnVuelo`**. Eso se mide sin abrir el navegador y cubre los 52 sitios,
incluidos los que todavía no se han escrito.

**Lo que NO propongo:** añadir `_btnReset(btn)` dentro de `_saveCompanyProfile`.
Arregla el botón que Jose filmó y deja los otros trece esperando.

---

## ✅ MU-59 · La misma cosa con más de un nombre: de ahí salen los 389 avisos

**Jose, 29/12, imagen 1:** *"son las mismas 24 screens, dime cuál es el problema
aquí"*, con «Check my data» diciendo que `RIVER MEADOWS 3060 S` está en **−24**
y que la causa es *el orden de los movimientos, o un movimiento que no se hizo,
o que la app está borrando movimientos*.

**No es ninguna de las tres.** La app no ha borrado nada y el orden da igual.
Las seis filas que devuelve la búsqueda **no son un material: son tres**, y
salen juntas porque el buscador compara por trozo de texto.

| nombre | categoría | movimientos | suma |
|---|---|---|---|
| `SCREENS - RIVER MEADOWS 3060 S` | BONEYARD | +5 (01/04) +13 (02/04), TRANSFER 18 C2B→A5C | 18 dentro, 18 movidas ✔ |
| `SREENS - RIVER MEADOWS 3060 S` | BONEYARD | +6 (02/04), TRANSFER 6 C2B→A5C | 6 dentro, 6 movidas ✔ |
| `RIVER MEADOWS 3060 S` | **SCREEN** | EXIT −24 (26/08, Adam Allred) | **0 dentro, 24 fuera → −24** ✘ |

**5 + 13 + 6 = 24 entraron. 24 salieron. 18 + 6 = 24 se trasladaron.** La
aritmética cuadra a la perfección. Lo único que no cuadra es que **entraron con
dos nombres y salieron con un tercero** — y uno de esos nombres es un dedazo
(`SREENS`, sin la C).

Y explica la pregunta que Jose se hacía (*"no sé si está correcto que la app me
dejó moverlas"*): **sí lo estaba.** Bajo los nombres de BONEYARD las 24 seguían
ahí, porque la salida se apuntó en otro sitio. La app permitió el traslado
porque, según sus cuentas, el material existía. Y físicamente existía.

La imagen 2 es el mismo cuadro con otro nombre: `ACC STUDENT` y `ACC STUDENT
HOUSING` conviviendo en la misma búsqueda, con entradas en uno y salidas en el
otro.

### Lo que esto significa para los 389

«Check my data» dijo **389 cosas que mirar sobre 1.610 movimientos**. Su mensaje
nombra tres causas posibles y **ninguna de las tres es ésta**, que es la que de
verdad produjo las dos que hemos mirado. Un diagnóstico que no nombra la causa
más común manda a Jose a buscar un movimiento borrado que no existe.

### Propongo (y no toco nada)

**Tres cosas, en este orden:**

1. **Que el mensaje nombre esta causa la primera**, con el ejemplo delante:
   *«`RIVER MEADOWS 3060 S` (SCREEN) está en −24, y hay 24 unidades repartidas
   entre `SCREENS - RIVER MEADOWS 3060 S` y `SREENS - RIVER MEADOWS 3060 S`
   (BONEYARD). Puede que sean lo mismo con tres nombres.»* Eso es barato: el
   revisor ya tiene todas las sumas, sólo le falta buscar nombres parecidos
   entre los que están en negativo y los que sobran.

2. **Que la app avise al escribir el nombre**, no seis meses después. Cuando
   alguien teclea un material que no existe y hay uno parecido con existencias,
   decirlo en el momento: *«No hay nada con ese nombre. ¿Querías decir
   `SCREENS - RIVER MEADOWS 3060 S` (18 en C2B)?»*. Es el mismo patrón de
   `_avisarUbicacion` para las locaciones, que ya está escrito y funciona.

3. **Que haya forma de decir «estos dos son el mismo»** y que la app rehaga las
   cuentas. Hoy existe fusionar categorías y proyectos; materiales no.

**Lo que NO propongo:** prohibir nombres parecidos. `SCREENS - X` y `SCREEN - X`
pueden ser dos cosas distintas de verdad, y una app que no deja escribir lo que
hay en el estante se arregla saltándosela.

### ✅ MU-59 bis · Hechas las dos primeras — y la segunda ya estaba escrita

Jose eligió las dos primeras el 30/12. La primera se construyó. **La segunda ya
existía, y por triplicado.**

Antes de escribir el aviso al teclear fui a ver dónde ponerlo, y la app ya tenía
tres ayudantes que podían habérselo enseñado a Jose aquel día:

| dónde | qué hace |
|---|---|
| `_checkExitMatSuggest` | la caja flotante de cada línea de EXIT |
| `_checkStockSuggest` | la caja del campo único (TRANSFER, WASTE, ADJUST) |
| `_findSimilarMaterial` | la tarjeta «💡 Similar material exists» |

Los tres se callaron. **Y los tres por la misma línea, copiada tres veces:**

```js
(!cat || nt(s.category) === cat) && s.<algo>Qty > 0 &&
s.name.toLowerCase().indexOf(typed) !== -1
```

El filtro por categoría no está mal en general: un material **es** categoría +
nombre, y enseñar BONEYARD mientras alguien trabaja bien en SCREEN sería ruido
casi siempre. Lo que está mal es que **la categoría era justo el dato
equivocado**, así que filtrar por ella garantizaba el silencio exactamente
cuando hacía falta hablar. *Un ayudante que sólo funciona cuando ya lo tienes
bien no es un ayudante.*

La regla pasa a ser **su categoría primero y, sólo si ahí no hay nada, las demás
diciendo cuál**, y un resultado cruzado viaja marcado: es una afirmación
distinta —«puede que te hayas equivocado de categoría», no «puede que hayas
escrito mal el nombre»— y la cabecera de la caja lo dice. Las cuatro copias del
predicado son ahora una, `_materialesParecidos`; lo que decide cada pantalla
—qué cantidad mira y cuántas enseña— sigue siendo suyo, porque eso **sí** es
distinto de verdad: una entrada mira la bodega y una salida mira lo disponible.

#### La tarjeta fallaba por 0,033

Medido con los nombres de verdad, no supuesto:

| | nota | umbral |
|---|---|---|
| `RIVER MEADOWS 3060 S` vs `SCREENS - RIVER MEADOWS 3060 S` | **0.667** | 0.70 |
| `ACC STUDENT` vs `ACC STUDENT HOUSING` | **0.667** | 0.70 |

**Los dos casos reales caen justo debajo**, por dos motivos distintos:

1. **El guion contaba como palabra.** `split(' ')` sobre `SCREENS - RIVER…` da
   seis trozos, uno de ellos `-`. Sin él la nota sale 0.8 y la tarjeta salta. Y
   la forma `PREFIJO - NOMBRE` es la que usa media bodega de Jose, así que el
   fallo pegaba donde más material hay.
2. **La fórmula castiga al subconjunto.** `ACC STUDENT` comparte **todas** sus
   palabras con `ACC STUDENT HOUSING` y aun así puntúa 2/3, porque el divisor es
   el nombre más largo. El comentario de encima decía *«both directions checked
   to handle subsets»*: **la intención estaba escrita, la fórmula no la
   cumplía** — y nadie lo había medido.

#### Lo que el arreglo abrió, y hubo que cerrar

Al dejar que la tarjeta cruce categorías, el botón «Use this name» pasó a estar
mal: ponía sólo el nombre. Un material es categoría + nombre, así que el
formulario se quedaba apuntando a algo que **sigue sin existir** y el guardado
volvería a fallar por lo mismo — después de que la app dijera que lo arreglaba.
Ahora pone también la categoría, y si esa categoría ya no está en el catálogo
(se quitó después de apuntar sus movimientos) lo dice en vez de dejar un
formulario con pinta de arreglado.

#### Y el revisor

La tarjeta del rojo nombraba tres causas —algo salió dos veces, una entrada sin
apuntar, o mirar la papelera— y **ninguna de las tres era**. Ahora, cuando hay
materiales con nombre parecido que tienen justo lo que al rojo le falta, eso va
**primero**, con los nombres y las cifras delante; lo de la papelera se queda
detrás, que es donde le toca cuando hay una explicación mejor.

Dos decisiones que importan:

- **La relación es contención, no parecido.** `SCREENS - RIVER MEADOWS 3060 S` y
  `RIVER MEADOWS 3060 S` se llevan trece caracteres: la distancia de edición
  (familia 3) no los vería nunca. Que uno **contenga** al otro es justo la razón
  por la que a Jose le salieron juntos al buscar.
- **Cruza categorías a propósito**, porque ahí vive media causa: el rojo es
  SCREEN y los que tienen las unidades son BONEYARD.

Y dice en voz alta lo que convierte una pista en una respuesta: **faltan 24 y
entre los dos nombres sobran exactamente 24.** Eso no afirma nada que no esté ya
en las sumas.

### ✅ MU-59 ter · La tercera — y la fusión decía «success» sin fusionar nada

Jose eligió la tercera el 30/12: la única que arregla **las filas ya escritas**.

**Y también existía ya.** `manageMaterial` tiene `op: 'merge'` desde hace
tiempo, con su pantalla en Settings → Materials («Tick two or more to merge them
into one»). Lo que no existía era **la fusión que su lío pide: la que cruza
categorías**. El comentario del servidor lo decía en voz alta:

```js
// Rename all rows of sourceName → targetName (same category)
```

y escribía sólo la columna del NOMBRE.

#### Medido antes de tocar nada

Fusionando `RIVER MEADOWS 3060 S` (SCREEN) en `SCREENS - RIVER MEADOWS 3060 S`
(BONEYARD), que es exactamente la fusión que hace falta:

| | antes | después |
|---|---|---|
| | `BONEYARD ||| SCREENS - RIVER MEADOWS 3060 S` | `BONEYARD ||| SCREENS - RIVER MEADOWS 3060 S` |
| | `BONEYARD ||| SREENS - RIVER MEADOWS 3060 S` | `BONEYARD ||| SREENS - RIVER MEADOWS 3060 S` |
| | `SCREEN ||| RIVER MEADOWS 3060 S` ← el −24 | `SCREEN ||| SCREENS - RIVER MEADOWS 3060 S` ← el −24 |

**Tres materiales antes y tres después.** El −24 no se movió: cambió de nombre,
a uno que nadie había tecleado nunca. Respuesta:
`{status:'success', merged:1}`.

*Una herramienta que informa de un trabajo que no hizo es peor que no tenerla.*
Jose habría pulsado Merge, leído «success», y su −24 seguiría ahí bajo un cuarto
nombre.

`moverDependencias_` se llevaba el mismo error: recibía `catNuevo: SCREEN`, así
que movía envases, coste medio y mínimos a un material inexistente.

#### Por qué la cuenta de filas no lo detectaba

`merged: 1` era cierto —una fila se reescribió— y **daba 1 tanto cuando
funcionaba como cuando no**. Por eso la prueba nueva mide **qué materiales
quedan**, que es la pregunta de verdad, y no cuántas filas se tocaron. Un
contador que no distingue el éxito del fracaso es un contador que tranquiliza.

#### Lo que hubo que resolver

Un material es categoría + nombre, así que fusionar dos es por fuerza escribir
**las dos columnas**, y `rewriteArchiveColumn_` escribe una por pasada.

La coincidencia se calcula **una sola vez** —en la pasada del nombre, contra los
valores originales— y la pasada de la categoría reusa esa lista **por
posición**. Por posición y no por contenido a propósito: después de la primera
pasada las filas ya no coinciden con `(cat, nombreViejo)`, y volver a buscar por
`(cat, nombreNuevo)` arrastraría cualquier material que ya se llamara así en la
categoría de origen. Las dos pasadas leen el mismo rango de la misma hoja dentro
del mismo candado, así que la fila número *i* es la misma fila en las dos.

No hizo falta una función nueva, que habría sido otra copia del cuidado que
`rewriteArchiveColumn_` ya tiene con la comilla de `textCell_`.

#### Lo que NO hace, a propósito

- **El dedazo no se toca.** `SREENS - …` es otro material y nadie ha dicho que
  sea el mismo; fusionarlo de regalo sería decidir por Jose.
- **La fusión dentro de la misma categoría se comporta igual que siempre**, y
  una pantalla vieja que no mande `targetCategory` también. Era correcta; lo que
  no podía era ser la única que hay.
- **Fusionar un material consigo mismo ahora se niega.** Antes contestaba
  `success` después de reescribir la columna entera para nada.

#### Dos cosas del lado de la pantalla

- `_matCatDe(nombre)` buscaba por nombre con `querySelector`, así que con dos
  materiales del mismo nombre en categorías distintas —**el lío de MU-59**—
  devolvía el primero de la lista y no el marcado. En una fusión eso manda las
  filas de un material a la categoría de otro. Ahora prefiere el marcado.
- Al pintar en local se cambiaba sólo el nombre, así que la lista decía la
  categoría vieja hasta la siguiente recarga: el «dos cosas que tienen que
  coincidir» de siempre. Y las unidades fusionadas se le sumaban al primero que
  se llamara igual, no al destino de verdad.

El cuadro de confirmación **dice que las filas cambian de categoría**, porque
eso es más que un renombrado: mueve el material de sitio en toda la app.

---

## ✅ MU-60 · Salidas imposibles: las que la app de hoy ya rechaza, y la que todavía no

**Jose, 29/12, imagen 2:** *"permite una salida de un windows acc student de la
locación C6A pero no hay nada ahí, sino que está en B6A, también un exit de B6A
a B6A."*

Lo primero, para no vender un arreglo que ya está hecho: **la versión de hoy
rechaza las dos primeras.** `addMovementsBatch_` comprueba, antes de escribir,
tanto el total como el estante:

```
INSUFFICIENT STOCK for <material>. Available: 0 … Cannot remove 24.
INSUFFICIENT at C6A for <material>. Available there: 0 …
```

Sus filas son de abril a septiembre de 2026, de una versión anterior. Por ahí
ya no entra nada nuevo. **Lo que sigue abierto es lo viejo que quedó dentro**,
y eso es MU-61.

### Lo que SÍ sigue pasando hoy: origen = destino

`EXIT · B6A → B6A · −1` (13/04). Un movimiento cuyo origen y destino son el
mismo sitio no significa nada: o es un traslado a ninguna parte, o es un
destino mal escrito. Y **resta una unidad**, así que no es inofensivo: de las
tres salidas que dejan `ACC STUDENT HOUSING` en −2, ésta es una.

Busqué la regla que lo impida. **No existe**, ni en el servidor ni en el
formulario. Hoy se puede volver a guardar.

### Propongo (y no toco nada)

Que un movimiento con **origen igual a destino** se rechace al guardarlo, con
el mensaje diciendo cuál es el caso: *«El origen y el destino son el mismo sitio
(B6A). Si lo estás moviendo a otro estante, elige el estante. Si sale de la
bodega, pon a dónde va.»* Una regla, cuatro líneas, en el mismo sitio donde ya
viven `INSUFFICIENT STOCK` e `INSUFFICIENT at`.

---

## 🔴 MU-61 · Un movimiento archivado no se puede corregir desde la app — y la app no lo dice

**Jose, 29/12, imagen 1:** *"tampoco me deja corregirlos ni editarlos, ¿por
qué?"*

**Porque están archivados, y un archivado es de sólo lectura.** Lo medí en el
código, no lo supongo:

* Los movimientos viejos **viven en otra hoja**: `ARCHIVE_HISTORY`, no
  `MASTER_ARCHIVE_V3`. `loadOlderHistory` los trae marcados `archived: true`.
* `modifyMovement` y `deleteMovements` localizan la fila por su número **en
  `MASTER_ARCHIVE_V3`**. Mandarles el número de un archivado no fallaría: **
  editaría la fila equivocada de la otra hoja.** El propio comentario del
  servidor lo dice: *"must never be sent to modifyMovement"*.
* Por eso la tabla, a una fila archivada, **ni le pinta la casilla**:
  `m.archived ? '' : <input…>`. No está apagada: no está.

Mirando las capturas se ve: en las dos, **sólo la primera fila tiene cuadrito**;
las demás tienen la celda vacía. Jose no puede marcar, así que Edit y Delete no
se encienden nunca. **La app tiene razón y no lo explica.** Una celda vacía no
es un mensaje.

### Por qué esto es lo más grave de las cinco cosas de hoy

«Check my data» encontró **389 cosas que mirar**. Las de los últimos meses se
pueden arreglar. Las otras —las 682 que hay que cargar con «Load older
history», que son justo donde están los líos de abril y mayo— **no se pueden
tocar desde la app en absoluto.** El único camino es abrir el sheet, y eso
choca de frente con la regla del producto: *el cliente no debe ir al sheet
nunca.*

O sea: la app sabe decirle al cliente que tiene 389 problemas y, para la mayor
parte, no le da ninguna manera de resolverlos.

### Propongo (y no toco nada) — dos partes, y la primera es barata

1. **Que lo diga.** Donde hoy hay una celda vacía, un candadito con su
   explicación al pasar por encima: *«Archived — movements older than 12 months
   are read-only.»* Y que Edit, con una fila archivada marcada, diga por qué en
   vez de quedarse apagado. Esto es media hora y quita la sensación de app rota.

2. **Que se pueda corregir.** La vía honrada **no es** dejar editar el archivo
   —reescribir el pasado de la bodega sin rastro es peor que no poder—, sino
   **apuntar la corrección como un movimiento nuevo** (un ajuste con su razón,
   su autor y su fecha, que apunta al movimiento que corrige). El histórico
   queda intacto, las cuentas cuadran, y queda escrito quién lo corrigió y por
   qué. Es más trabajo y es el que yo haría.

---

## ✅ MU-62 · EXIT usado como TRANSFER antes de que TRANSFER existiera

**Jose, 29/12, imagen 1 nueva:** *"muestra un exit de un rack a un bay, pero eso
no es exit, es transfer, y fue hecho antes de que creemos ese tipo de
movimiento."*

Tiene razón, y las cuentas lo confirman solas. `LGI DESERT EDGE TOWNHOMES B1`,
categoría SCREEN:

* `ENTRY +22 · C2B` (16/04)
* `EXIT −22 · **C2B → JOE L. BAY**` (23/04) ← esto es una mudanza interna
* `EXIT −22 · **JOE L. BAY → LGI DESERT EDGE TOWNHOMES**` (14/08) ← ésta sí es
  la salida de verdad, a la obra

**22 entraron, 44 salieron, quedan −22.** El material salió **una vez** y la app
lo apuntó **dos**, porque en abril la única forma de decir «lo cambié de sitio»
era una salida.

Es el mismo −22 que «Check my data» señala, y la causa no es un error de nadie:
es **historia escrita con un vocabulario que entonces no tenía la palabra**.
Las entradas de ese tipo tienen una firma reconocible: una salida cuyo destino
es **una locación de la propia bodega**.

### Propongo (y no toco nada)

Que el revisor **reconozca esa firma y la nombre**: *«Esta salida va a JOE L.
BAY, que es una locación tuya. Probablemente era un traslado, de antes de que
existieran los traslados.»* Con eso, un buen puñado de los 389 dejan de ser un
misterio y pasan a ser una lista de cosas a reclasificar.

Y, si se hace MU-61 punto 2, **ésa es la corrección**: un ajuste que dice «esta
salida era un traslado», sin tocar la fila vieja.

---

## 🟢 MU-63 · Tres cosas pequeñas que enseñó el video, y que no son de lo anterior

Del mismo video de 85 segundos, apuntadas para no perderlas:

1. **El aviso de reconstruir totales enseña los nombres de las pestañas del
   sheet:** *"Reconciliation complete. LIVE_STOCK and SITE_STOCK refreshed."*
   El cliente no sabe qué son ni debe saberlo — la regla es que no va al sheet
   nunca. Debería decir qué pasó, no dónde.
2. **En Import, el recuadro `WHAT WILL BE SAVED` sale vacío**: un marco con un
   título y nada dentro. O se llena o no se pinta.
3. **Un aviso de abajo a la izquierda** —*"You haven't set up your suppliers,
   projects yet."*— **se queda los 85 segundos enteros.** Si es permanente no
   es un aviso, es parte de la pantalla, y entonces va en otro sitio y con un
   botón que lleve a arreglarlo.

### MU-61 bis · La herramienta para corregir ya existe, y una línea la cierra

**Corrijo lo que escribí arriba.** Propuse «apuntar la corrección como un
movimiento nuevo» como si hubiera que inventarlo. **Ya está inventado y está en
la app**: el tipo `ADJUST` — la pestaña **⚖ Adjust**, *"Correct the Count"*.

Y es exactamente la herramienta correcta, hasta en los detalles:

* No preguntas cuánto sumar o restar: dices **lo que contaste**, y la app saca
  la diferencia. (*"el número que una persona tiene en la cabeza delante del
  estante es «38», no «menos 2»"*.)
* **Exige una razón**, y su lista ya tiene la de Jose:
  ***"A movement was never recorded"*.**
* No lleva proyecto ni coste: corregir una cuenta no es de ninguna obra y no
  es dinero perdido.
* Su aritmética ya está en `cuentaComoAjuste_`, en un solo sitio.
* No toca el histórico. La fila vieja se queda como está, que es lo correcto.

**O sea que MU-61 no necesita un mecanismo nuevo. Necesita que el que hay
funcione sobre un negativo.** Y hoy no funciona.

### Lo medí

Monté un material en **−24** con la forma exacta que manda el servidor
(`warehouseQty: -24`, `warehouseLocs: {}`, `_errors: ['NEG@C2B=-24']`), abrí
⚖ Adjust, puse el estante C2B y conté 0:

```
la app cree    : {warehouseQty: -24, locs: {}, errores: ["NEG@C2B=-24"]}
«The app says» : 0
veredicto      : ✓ The count matches. There is nothing to correct — close this window.
```

**La única pantalla que puede arreglar el −24 dice que no hay nada que
arreglar.**

### La causa, y son dos clamps en fila

1. **En el servidor**, `saldarEstantes_` pone a cero todo estante negativo y
   apunta la deuda aparte (`NEG@C2B=-24`); después se **borran** las entradas
   ≤ 0 de `warehouseLocs`. El total `warehouseQty` se calcula **antes**, así
   que el −24 sobrevive ahí — eso es C-02 y es deliberado: *"el cero ya no se
   traga la prueba"*.
2. **En el cliente**, `_readAdjust` hace `says = Math.max(0, …)` sobre un
   estante que además ya no existe.

Resultado: **el mismo material se lee −24 en el panel y 0 en el ajuste.** Dos
lecturas de la misma cosa que no están de acuerdo — otra vez.

> #### Corrección al punto 1 — el −24 no sobrevive en `warehouseQty`
>
> **Me equivoqué al escribirlo, y conviene dejar escrito en qué.** Dije que el
> total conserva el −24 «porque se calcula antes». No lo conserva:
> `totalEnEstantes_` termina en `return Math.max(0, t)`, y el suelo está
> documentado en su propia cabecera. Los otros lectores por material (el del
> barrido de calidad, línea 7309) **vuelven a poner el suelo** al devolver. **No
> hay ningún camino por el que un `warehouseQty` negativo llegue al cliente.**
>
> **Y lo que de verdad falla en mi medición es otra cosa, que es peor.** El
> estado que monté a mano (`warehouseQty: -24`) **el servidor no lo produce
> nunca**. Así que aquella prueba midió el clamp del cliente —ése sí es real y
> sigue siendo el fallo— pero *no* midió lo que yo dije que medía. Una medición
> sobre un estado imposible demuestra lo que yo había supuesto, no lo que hace
> la app: exactamente el error que este archivo existe para no cometer.
>
> **Entonces, ¿de dónde sale el −24 que Jose fotografió?** De **"Check my
> data"**, y de ningún otro sitio. El −24 existe durante dos líneas —4072 lo
> apunta como `NEG_TOTAL_WAREHOUSE=-24` y 4083 lo pisa con el total ya con
> suelo— y lo que queda de él es esa nota en `_errors`, que es justo la que
> alimenta el informe de calidad. Por eso Jose ve un problema en un sitio y
> «no hay nada que corregir» en el otro: **no son dos lecturas en desacuerdo,
> son una lectura y un recibo de que hubo una.**
>
> **Lo que no cambia es el arreglo**, y sale reforzado: la deuda tiene que
> viajar **como número y por estante**, porque es el único dato que ni el total
> ni el mapa de estantes pueden representar. Ya está hecho en el servidor
> (`__deudas` + `rackTruth`, 17 comprobaciones). Lo que falta sigue siendo que
> ⚖ Adjust lo pida.

Y hay que decir que el clamp del servidor **no está mal**: un estante en rojo
no puede entrar en las sumas como un número negativo, o contamina todos los
totales. Lo que falta no es quitarlo: es que **la deuda llegue entera a quien
tiene que pagarla**. El servidor ya la escribió; sólo viaja como texto
(`'NEG@C2B=-24'`), que es un número guardado en una frase y que alguien tendría
que volver a leer con una expresión regular — justo la forma de acuerdo frágil
que este archivo lleva un año desmontando.

### Propongo (y no toco nada)

Que el servidor mande las deudas **como números y por estante**, junto a
`_errors` y sin quitar nada de lo que ya manda, y que ⚖ Adjust las use:

* «The app says» para C2B pasa a ser **−24**, no 0.
* Contar 0 da **+24**, hacia arriba, con su razón obligatoria.
* El aviso que ya existe —*"⚠ The app has no X at that rack at all"*— cambia
  por el que de verdad toca: *«Este estante está en −24: salió más de lo que
  entró. Contar lo que hay de verdad lo deja a cero.»*

Nada nuevo que calcular, ningún tipo de movimiento nuevo, el histórico
intacto, y la corrección queda firmada con su autor, su fecha y su razón.

**Y entonces MU-61 primera parte cambia de texto.** El candadito de la fila
archivada deja de ser una disculpa —*«esto no se puede editar»*— y pasa a ser
un camino: *«Archived — las correcciones se apuntan como un ajuste.
[Corregir]»*. Por eso creo que esta mitad va **antes** que la otra: si se
escribe primero el mensaje, hay que reescribirlo después.

### MU-61 ter · Editar por ID y alcanzar el histórico (camino de Jose, 29/12)

**Jose:** *"la edición debería poder alcanzar el archive ya que todos los
movimientos ahora tienen un id, no debe ser un problema; también… mostrar un
aviso de que se está editando un movimiento de hace más de 6/12 meses (según el
archivado activo). ¿No crees que es mejor de esta manera? ¿Qué no impide
hacerlo así y cuál es el riesgo?"*

**Es mejor, y el terreno ya está puesto.** Fui a mirar antes de contestar:

* **`findMovementById_(ss, movId)` ya existe y ya busca en las DOS hojas.**
  Devuelve `{sheet, sheetName, rowIdx, row}`. No es nuevo ni es teórico: **el
  borrado y la restauración ya lo usan.** O sea que *borrar* un movimiento
  archivado ya funcionaría hoy por debajo; lo único que lo impide es que la
  tabla no le pinta la casilla.
* **Los IDs ya son únicos entre las dos hojas, y a propósito.** El relleno
  (`backfillMovementIds_`) recorre `MASTER_ARCHIVE_V3` y `ARCHIVE_HISTORY` con
  **una sola lista de nombres**, y su comentario dice por qué: *"una fila en el
  archivo activo y una en el histórico son dos movimientos, y dos movimientos
  no pueden compartir nombre"*. Alguien ya pensó en esto.
* Y el stock se recalcula leyendo **las dos hojas** desde el 8/12
  (`movementValues_`), así que editar una fila archivada actualiza las cifras
  correctamente sin tocar nada más.

### Lo único que lo impide, y es pequeño

`modifyMovementLocked_` empieza por `data.rowIdx` y va a `SHEETS.ARCHIVE` a
pelo. Nada más. El cambio es: **buscar por `movId` con `findMovementById_` y
trabajar contra la hoja que conteste.**

**Y de paso quita una fragilidad que hoy tiene editar CUALQUIER movimiento,
archivado o no.** Ahí dentro hay esta defensa:

```js
// Row numbers shift whenever archiveOldMovements() reconciles the sheet —
// guard against silently editing the wrong movement if the client's cached
// rowIdx is now stale… fail loudly instead of overwriting a different movement.
if (data.expectedCategory !== undefined || data.expectedName !== undefined) { … }
```

Existe **porque el número de fila no es una identidad**: el archivado nocturno
mueve filas y el número de ayer apunta a otro movimiento. Hoy eso se tapa
comparando la categoría y el nombre — dos cosas que tienen que coincidir sin
que nada lo obligue. **Con el ID, el guardia sobra:** el ID ES la fila, esté
donde esté. El camino de Jose no añade un riesgo: **cierra uno que ya está
abierto.**

### Los riesgos de verdad, los cuatro

1. **Filas sin ID.** «Todos los movimientos tienen un id» es verdad **después**
   de correr el relleno (Settings → System → Movement IDs). La propia tabla lo
   sabe: una fila sin ID lleva la casilla apagada con *"This movement has no ID
   yet — run Settings → System → Movement IDs"*. Así que la edición por ID
   tiene que **convivir** con la de hoy: si llega `movId`, por ID; si no, por
   número de fila contra el archivo reciente, como ahora. Y si el usuario
   intenta editar una fila sin ID, decirle que corra el relleno — no quedarse
   callado.
2. **Editar lo viejo mueve las cifras de hoy.** Es el riesgo que Jose ya vio, y
   su aviso por antigüedad es la defensa correcta. Yo lo ataría al corte real
   (`archiveCutoffMonths`), no a un 6/12 escrito a mano, para que no haya dos
   números que puedan separarse.
3. **El rastro mentiría.** El `AUDIT_LOG` y el correo dicen hoy
   `"Row #N — MASTER_ARCHIVE_V3"`. Con dos hojas en juego tienen que decir
   **cuál**, y llevar el ID delante. Un registro que señala a la hoja
   equivocada es peor que no tenerlo.
4. **La fila no debe cambiar de hoja al editarla.** Si alguien corrige la fecha
   de un movimiento archivado, que lo mueva el archivado nocturno por su
   cuenta, no la edición. Mover filas al editar rompería el orden por fecha del
   que depende «Load older history».

### Lo que NO sustituye

El ajuste y la edición no son lo mismo y hacen falta los dos:

* **Editar** arregla *un movimiento mal escrito* — sabes cuál es y qué debía
  decir. Es lo de Jose en la imagen 1: esa salida era un traslado.
* **Ajustar** cuadra *un estante* cuando ya no sabes qué fila fue, o fueron
  varias. Es lo de las 24 pantallas repartidas en tres nombres.

Y hay un caso que **sólo** la edición puede arreglar: `EXIT` que debía ser
`TRANSFER` (MU-62). Un ajuste cuadra el número pero deja el movimiento diciendo
que el material se fue a una obra cuando sólo cambió de estante.

**Orden que propongo:** la edición por ID primero, porque es la que Jose pidió
y la que arregla el caso con el que vino; el ajuste después, con la mitad del
servidor ya hecha (`rackTruth`, commit `126e1f7`).

---

### MU-61 quater · Dónde moría la deuda, y por qué `rackTruth` sobraba

**Hecho el 29/12.** El ajuste ya ve el rojo. Pero el camino no es el que
propuse en MU-61 bis, y la diferencia importa más que el arreglo.

#### Lo que medí antes de escribir nada

Propuse que ⚖ Adjust **pidiera** la deuda al servidor, y construí el endpoint
(`rackTruth`). Antes de conectarlo fui a ver dónde se pierde exactamente, y la
respuesta estaba en una línea de `refreshDerivedSheets_`:

```js
if (q > 0) { liveRows.push([...]); puesto = true; }
```

**Ahí moría.** `saldarEstantes_` la calcula bien, el recorrido completo la lleva
en la ficha… y al escribir LIVE_STOCK se tiraba, porque esa línea sólo dejaba
pasar lo positivo. Y LIVE_STOCK **es de donde arranca la app** el 99 % de las
veces (`buildStockFromDerivedSheets_`), así que la única pantalla capaz de
arreglar un −24 cargaba con un 0.

#### Por qué el endpoint era el camino equivocado

Con la línea arreglada, la deuda viaja con el stock por el camino de siempre.
Un endpoint que rehace la foto entera para contestar lo mismo sería **un quinto
lector de stock**, con su propia aritmética, que tendría que coincidir con los
otros cuatro sin que nada lo obligue. Es, palabra por palabra, el fallo que este
archivo lleva un año desmontando — y yo estaba a punto de añadirle una
instancia nueva mientras cerraba otra.

**Así que `rackTruth` se ha borrado**, con su línea del despachador. Lo que
sostenía —que la deuda quede como número en `__deudas`— se queda: es la
cimentación. Sus comprobaciones no se perdieron; preguntan directamente al mapa
en vez de a través de una acción de servidor.

#### Lo que la prueba cazó y yo no habría visto

`applyReservationsAndFinalize_` **recalcula** el total desde `warehouseLocs`. El
camino derivado trae las deudas apartadas, así que se le perdían: un material
con +10 y −24 daba **10 por un lado y 0 por el otro**. Dos lectores del mismo
historial con dos números distintos, otra vez, y esta vez lo habría metido yo.

Se arregla devolviendo la deuda al mapa de estantes **antes** de sumar. De ahí
para abajo hay una sola historia y los dos caminos no pueden discrepar, porque
ya no son dos.

#### Y una corrección de método, que vale más que el arreglo

En MU-61 bis medí la pantalla montando a mano un `warehouseQty: -24` **que el
servidor no produce nunca**. Esa medición demuestra lo que yo había supuesto,
no lo que hace la app. La prueba de hoy
(`test-la-deuda-llega-a-la-pantalla.js`) no monta ningún estado: monta el
**historial** de Jose —la salida de 24— y deja que el código recorra los cuatro
tramos él solo. La regla que queda escrita: **se monta la causa, nunca el
síntoma.**

#### Lo que sigue abierto

El `EXIT B6A → B6A` y el `EXIT` que era traslado (MU-60, MU-62). El ajuste
cuadra el número; no arregla el movimiento que lo cuenta mal.

---

### MU-60 y MU-62 · Hechos, y por qué uno se impide y el otro sólo se nombra

**29/12.** Las dos cosas que Jose encontró en su registro de todo el año tienen
la misma forma —**una salida que no sale**— y han necesitado arreglos de clase
distinta. La diferencia es la parte que vale la pena dejar escrita.

#### MU-60 es una regla, porque se puede impedir

`EXIT B6A → B6A`. Busqué la regla que lo impidiera y **no existía**: se podía
volver a guardar el mismo día. Ahora se rechaza al guardar, antes de tocar la
foto del stock.

**No mira el tipo de movimiento, y es deliberado.** Da igual si es una salida,
un traslado o un retorno: si las dos puntas son el mismo sitio, la fila no dice
nada que pueda ser cierto. Atarlo a una lista de tipos sería otra lista que
mantener al día — y **esa lista ya creció una vez**, cuando nació `TRANSFER`,
que es exactamente el origen de MU-62. El arreglo de uno es la causa del otro,
y por eso no se repite el patrón.

Compara **claves normalizadas**, no el texto: `B6A`, `b6a` y `B-6-A` son el
mismo estante para el resto de la app, así que colarla con un guion era lo
fácil.

Y el rechazo **no se pinta de rojo**. Entra por la puerta única de
`_errorConocido`, en ámbar, sin la palabra «Error» delante de algo que no lo es
— la lección del 13/10, cuando `UNKNOWN_LOCATION|P|B` apareció en un toast rojo
y la app pareció rota mientras hacía su trabajo. No lleva botón: la salida es
una decisión que sólo sabe quien lo está guardando —o quería otro estante, o
quería una obra— y adivinar por alguien es peor que preguntarle.

#### MU-62 sólo se nombra, porque afirmarlo sería inventar

`EXIT C2B → JOE L. BAY` está escrito desde abril, y «esto era un traslado» es
una afirmación sobre la **intención** de quien lo escribió hace ocho meses. Eso
no se deduce de una hoja.

Así que el revisor **reconoce la firma y la nombra**: *«Left, but never left»*,
en ámbar, diciendo el daño —el material se cuenta fuera dos veces, aquí y
cuando salió de verdad— y **sin botón**, igual que la familia 4 y por la misma
razón.

**De dónde sale «es una locación mía», que es la única parte difícil:** del
catálogo de ubicaciones, más **las dos puntas de los traslados**. Lo segundo
porque un traslado sólo va de estante a estante, así que sus puntas son tuyas
por construcción; sin eso, una ubicación que alguien retiró del catálogo
volvería invisible justo el lío más viejo, que es el que más falta hace
encontrar.

**Y lo que decidí NO usar como fuente**, que parecía la tercera obvia: «aparece
como origen de una salida». El origen de un **retorno** es una **obra**, no un
estante, así que tomarlo por locación propia metería nombres de clientes en la
lista — y entonces cada salida normal a esa obra se señalaría como si fuera una
mudanza. Una fuente de datos que parece razonable y produce falsos positivos en
masa.

#### Lo que une esto con MU-61

El hallazgo lleva el **`movId`**. Hasta esta mañana eso no habría servido de
nada: un movimiento archivado no se podía editar. Desde MU-61 el ID alcanza las
dos hojas, así que el informe ya no señala un problema sin salida — señala una
fila a la que se puede ir. Las dos mitades se hicieron el mismo día sin
planearlo y encajan.

#### Lo que sigue abierto

El `EXIT B6A → B6A` **ya escrito** sigue ahí: la regla impide los nuevos, no
limpia los viejos. Ésos se corrigen a mano con la edición por ID, o se cuadran
con ⚖ Adjust.

---

### MU-64 🔴 · `warehouseQty` significa dos cosas distintas según quién la calcule

**Lo encontró el robot solo**, en su primera tanda útil: 150 operaciones al azar
con semilla 11, y uno de los nueve inspectores saltó.

> `WINDOW|||ACC STUDENT @ C6A: movements say 0, derived sheets say -2`

Reducido a 15 pasos y reproducido a mano, el caso mínimo es de tres líneas:

```
ENTRY  SCREEN / X  x10  →  A1B
EXIT   SCREEN / X  x10  A1B →  OBRA
DELETE la entrada            (la salida sigue viva)
```

Medido con los dos lectores puestos uno al lado del otro sobre ese mismo
archivo:

| | barrido completo | hojas derivadas |
|---|---|---|
| **bodega (total)** | **0** | **−10** |
| estante A1B | 0 | *(en deudas: −10)* |
| obra | 10 | 10 |

Coinciden en el estante y coinciden en la obra. **Discrepan en el total de la
bodega, y por una razón escrita a propósito en los dos sitios:**

- `buildStockFromDerivedSheets_`, línea 4364:
  `else if (qty < 0) { s.warehouseDebts[loc] += qty; s.warehouseQty += qty; }`
  — la deuda se aparta **y además se suma al total**.
- `totalEnEstantes_`, en el barrido completo: cada estante **se pisa a 0** antes
  de sumar, así que la deuda no llega al total.

Las dos mitades son deliberadas. **Su desacuerdo no lo es.** `warehouseQty`
quiere decir *«lo que se puede sacar»* por un camino y *«lo que dicen los
libros, deudas incluidas»* por el otro, y cada pantalla pregunta a uno solo: es
exactamente la misma forma del fallo del 29/12, un piso más abajo.

**POR QUÉ NO SALIÓ ANTES.** Hizo falta llegar hasta aquí, y llegar costó cuatro
hallazgos del propio robot:

1. La app de hoy **no deja** dejar un estante en negativo por ninguna vía
   normal: la salida sin existencias se rechaza (`INSUFFICIENT STOCK`), el ajuste
   hacia abajo también (`COUNT CHANGED`). Comprobado, no supuesto.
2. Así que una deuda sólo nace de **reescribir el pasado** — y eso es lo que
   hizo falta añadirle al robot. Sin la operación de borrar no habría llegado
   nunca, hiciera las operaciones que hiciera.
3. Las deudas de Jose vienen de versiones viejas que sí permitían la salida. Por
   eso están en sus datos y no se reproducen tecleando.
4. Y por eso ninguna prueba lo tenía: todas construyen el archivo a mano o
   guardan movimientos válidos. Ninguna **borraba** uno.

**QUÉ NO SE HA HECHO, Y POR QUÉ.** No se ha tocado. Jose decide: *«NO ARREGLES
NADA ANTES DE DECIRME LA SUGERENCIA»*. Y hay una decisión de producto de por
medio, no sólo de código — cuál de los dos números es el verdadero para el total
de la bodega:

- **que el total no incluya la deuda** (el barrido completo gana) es coherente
  con «disponible para sacar», y deja la deuda viva en su sitio, que es el
  estante;
- **que sí la incluya** (las hojas derivadas ganan) es coherente con «lo que
  dicen los libros», y hace que el total cuadre con la suma de los estantes.

Mi sugerencia es la primera, y separar el otro número con su propio nombre en
vez de meterlo en `warehouseQty`, porque un campo con dos significados vuelve a
separarse en cuanto se toque otra cosa.

**EFECTO SECUNDARIO QUE HAY QUE SABER.** Mientras esto siga así, `--sabotaje` no
da señal limpia: `stock-paths` salta con **cualquier** deuda, con el código bueno
y con el fallo del 29/12 plantado. O sea que hoy el robot encuentra esto antes de
poder demostrar que encontraría otra cosa. Está escrito en `test-robot.js` para
que no se lea como un verde.

---

### MU-65 🔴 · Fusionar dos materiales que se llaman IGUAL enseña «ACC STUDENT becomes ACC STUDENT»

Encontrado el 30/12 al construir el cambio de categoría en lote, midiendo en el
navegador el mismo fallo un función más allá.

`_matCatDe(nombre)` busca la casilla por `data-val`, o sea **por nombre**. Con el
mismo nombre marcado en dos categorías devuelve la misma para las dos. En la
acción de categoría eso ya está arreglado —se leen `data-val` y `data-cat` de la
casilla—, pero **`fusionar` sigue deduciendo por el nombre**, y es justo el caso
real de Jose: `ACC STUDENT` es una screen y también una ventana.

Medido en el navegador con los dos marcados y quedándose con el de WINDOW:

```
ACC STUDENT

Every row recorded under that name becomes "ACC STUDENT". This cannot be undone.
```

Dos daños:

1. **El aviso no dice nada.** «ACC STUDENT se convierte en ACC STUDENT» no deja
   distinguir cuál se va y cuál se queda, que es la única decisión que hay ahí.
2. **No sale el aviso de categorías cruzadas** que MU-59 ter añadió —*«⚠ It is in
   a different category. Its rows move to WINDOW as well»*— porque `cruzan` se
   calcula con la categoría deducida, y las dos salieron SCREEN.

Después, el servidor contesta *«Those are the same material»*, que es correcto
para lo que le llegó y desconcertante para lo que Jose pidió.

**NO SE HA TOCADO**, y la razón es de tamaño, no de pereza: arreglarlo de verdad
es cambiar el contrato de `_barraMarcados` para materiales —hoy `marcadas()`
devuelve **nombres**, y el desplegable de «keep which name?» también— y ese mismo
contrato lo usan otras tres pantallas. Un arreglo en caliente ahí tocaría cosas
que nadie ha pedido tocar.

Sugerencia: que `marcadas()` pueda devolver `{name, category}` donde la pantalla
lo declare, y que el desplegable muestre `CATEGORÍA — NOMBRE` cuando dos marcadas
compartan nombre. Está vigilado en `test-filtro-materiales.js`, que comprueba por
separado el trozo arreglado para que arreglar uno no tape el otro.
