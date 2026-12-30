# Agentes que usen la app para encontrar fallos

> Idea de Jose, 2026-09-28: *"¿hay alguna forma de crear agente(s) que prueben la
> app? Agentes que hagan entries con materiales inventados en tiempos aleatorios
> (receiving), agentes que corrijan materiales (warehouse), agentes que auditen la
> información (admins)… cada uno debe decir qué está mal según su criterio y
> sugerir una mejora, y luego de colectar todas esas mejoras en una lista las
> revisamos, les ponemos prioridad y si van a V1 (errores) o V2 (mejoras)."*

## Primero: la idea es buena, y por una razón concreta

**Todos los fallos graves de este mes los encontró Jose usando la app.** El PO
`07-6329` convertido en fecha, los movimientos sin ID, el archivo borrado a las
3:19, las columnas que saltan al filtrar. Ninguno salió de leer el código:
salieron de que una persona usara el sistema durante semanas y mirara.

Eso es un cuello de botella de **una** persona. Y los tres peores no se
encuentran leyendo código *por naturaleza*: aparecen con el tiempo (el archivado
nocturno), con el volumen (mil movimientos sin ID) o con un dato raro que a nadie
se le ocurre teclear (`07-6329`). Un robot que use la app sin parar durante
semanas es exactamente la herramienta para esa clase de fallo.

## Pero hay que partir la idea en tres, porque cuestan cosas muy distintas

La idea de Jose mezcla tres máquinas. Separadas, dos de ellas **no necesitan
ninguna IA y no consumen ningún plan**, y son las que encuentran los fallos
graves. La tercera sí es de agentes, y es la que hay que racionar.

| | Qué hace | ¿Necesita IA? | Qué clase de fallo encuentra |
|---|---|---|---|
| **1. El robot** | usa la app sin parar con datos inventados | **No** | los del tiempo y el volumen — los tres peores de este mes |
| **2. Las invariantes** | comprueba lo que debe ser verdad pase lo que pase | **No** | distorsiones de datos, descuadres, silencios |
| **3. El panel** | mira las pantallas y opina por oficio | **Sí** | UI/UX, huecos de flujo, cosas que "están bien" y molestan |

**El orden importa: 1 y 2 primero.** Son gratis de ejecutar, corren solos
durante meses, y son las que habrían pillado lo del 26 de septiembre.

---

## 1. El robot — un `.gs` con disparador en la copia DEMO

Un script en la copia **"my warehouse"** (la DEMO, nunca la de OX) con un
disparador que cada hora hace unas cuantas operaciones al azar llamando a las
funciones del propio sistema: `addEntry`, `submitMovement`, `manageMaterial`,
renombrar, ajustar, borrar, restaurar de la papelera.

Los materiales inventados ya están escritos: `tools/demo-nombres.gs` tiene
`BASES_DEMO` (40) y `TIPOS_DEMO` (12), que es de donde salen los nombres que Jose
ya usó para las capturas.

**Lo que hay que hacer bien, y es todo el valor del robot:**

- **Que corra a horas incómodas a propósito.** 1:55, 2:05, 2:59, 3:05. El backup
  es a las 2 y el archivado a las 3: **ahí vive la clase de fallo que borró el
  archivo**, y sólo se encuentra escribiendo mientras el trigger corre.
- **Que use datos feos a propósito.** `07-6329`, `0012`, `1/2`, `2.5`, nombres
  con acentos, con comillas, con `|||` (que es el separador del material ID),
  cantidades negativas, cero, y un nombre de 300 caracteres. Uno de cada diez.
- **Que a veces haga cosas a la vez.** Dos salidas del mismo estante en el mismo
  segundo — la prueba que Jose ya hizo a mano y que destapó los bloqueos.
- **Que deje rastro de lo que hizo**, en su propia pestaña, para que cuando algo
  descuadre se pueda reconstruir la secuencia. Sin esto, el robot encuentra
  fallos que no se pueden reproducir, que es casi lo mismo que no encontrarlos.

**Coste: cero.** Corre dentro del Google de Jose, con su cuota de Apps Script, sin
tocar ningún plan de Claude.

## 2. Las invariantes — lo que debe ser verdad pase lo que pase

La segunda mitad del robot, y la que convierte "hizo mil cosas" en "encontró
algo". Una función que lee la hoja después y exige:

- **El stock es la suma de los movimientos.** Reconstruir y comparar. Si no
  cuadra, el motor perdió algo — y esto es lo que hubiera gritado el 26/09 a las
  3:20 en vez de que lo descubriera una persona por la mañana.
- **Ningún movimiento sin `MOV_ID`.** Es el fallo de `josephl`, y sigue sin causa
  conocida (ver `BACKLOG.md`). Un robot que hace mil movimientos con tres roles
  distintos lo reproduce o lo descarta en una noche.
- **Ningún PO que se volvió número.** `test-text-stays-text.js` lo protege en el
  código; esto lo comprueba en los datos.
- **Todo material ID se recalcula igual.** `getMaterialId` no se guarda, se
  recalcula: si un renombrado dejó una fila cuyo ID no se reproduce, hay stock
  huérfano.
- **Las tres hojas derivadas coinciden con un rebuild.**
- **El audit log tiene una línea por cada cosa que pasó.** Un hueco en el audit
  log es un fallo por sí mismo.

Esto extiende lo que ya hay: `test-data-quality.js` y el menú **Run
Reconciliation**. **Coste: cero**, misma razón.

> **Las invariantes son la parte transferible.** Para cualquier programa con
> datos, "qué tiene que ser verdad sin importar lo que hizo el usuario" es una
> lista que se escribe una vez y se comprueba para siempre. Es lo que más se
> parece a un seguro de verdad.

## 3. El panel — aquí sí, agentes, y aquí hay que racionar

Los cuatro oficios de Jose son la parte buena de la idea, porque **cada uno ve
cosas distintas y ninguno ve las del otro**:

| Oficio | Qué mira, y qué sólo él nota |
|---|---|
| **Receiving** | cuántos clics cuesta meter una entrega de 12 líneas; si detecta el duplicado; si la etiqueta sale bien |
| **Shipping** | si puede sacar lo que no hay; si la reserva se respeta; si el proyecto equivocado es fácil de elegir |
| **Cycle count** | si la pantalla se puede comparar contra el estante sin papel; si el ajuste explica de dónde salió el número |
| **Admin** | si el audit log reconstruye el día; si los permisos hacen lo que dicen; si el coste no se filtra a quien no debe |

**El blocker honesto, dicho sin rodeos:** un agente mío no puede entrar a la app
desplegada. Requiere iniciar sesión con Google, no tengo esa sesión y no debo
tenerla. Lo que **sí** puede hacer, y es más de lo que parece, es conducir la app
contra el arnés que ya existe (`tools/andamio.js` + las 40 pruebas de navegador
con Playwright): la misma `Index_v3_fixed.html` de verdad, con un servidor de
mentira y datos fabricados. Eso cubre todo lo visual y todo el flujo. Lo que no
cubre es el servidor de verdad — y de eso se encarga el robot del punto 1, que sí
vive dentro.

## Sobre el plan Pro — lo que puedo afirmar y lo que no

**Lo que sí:** cada agente arranca en frío y vuelve a deducir el contexto, así
que un panel de seis agentes a la vez sobre la misma tarea es el camino caro. Y
los puntos 1 y 2 **no gastan plan en absoluto**, porque corren dentro del Google
de Jose.

**Lo que no:** no sé los límites exactos de su cuenta, y no voy a inventarlos.
Los ve él en su propio uso.

**Pero el diseño no depende de esa respuesta**, y eso es lo que importa:

- Puntos 1 y 2: gratis. Se construyen ya.
- Punto 3: **un oficio por sesión, no cuatro a la vez.** Cuatro sesiones cortas
  en cuatro días leen igual de bien que un panel simultáneo, cuestan menos, y
  además salen mejor: un agente solo no se contagia de las conclusiones de otro,
  que es justo el sesgo que un panel tiene que evitar.

## El filtro, que es lo que salva la lista de ser inútil

Un panel de agentes produce MUCHOS hallazgos, y la mayoría son opiniones. Sin un
filtro objetivo la lista se convierte en discusión.

**La regla, y encaja exacta con el V1/V2 que Jose ya propuso:**

> **Es un ERROR (V1) si se puede escribir una prueba que falle hoy y pase después.
> Si no se puede, es una MEJORA (V2).**

No es una regla burocrática: es la que este proyecto ya usa sin haberla escrito.
Cada arreglo de este mes tiene su prueba, y cada prueba nació de un fallo que se
podía reproducir. Un hallazgo que no se puede convertir en una prueba que falla no
es un fallo — es una preferencia, y las preferencias van a V2 y se ordenan por
cuánto molestan.

## ¿Sirve para otros proyectos?

Sí, y el molde es `robot + invariantes + panel`:

- **El robot** se reescribe por proyecto (habla con el programa de cada uno).
- **Las invariantes** son el patrón transferible, y el más valioso.
- **El panel** se transfiere entero cambiando los oficios.

Y hay un detalle que lo hace más barato de lo que parece la segunda vez: **el
robot y las invariantes se escriben una vez y no envejecen**, porque no
comprueban cómo está hecho el programa, sino qué tiene que seguir siendo verdad.
Las pruebas que miran el código hay que actualizarlas cada vez que el código
cambia; éstas no.

## Qué haría yo, en orden

1. **El robot en la copia DEMO**, con las horas incómodas y los datos feos. Un
   día de trabajo, y es el que habría pillado lo del 26/09.
2. **Las invariantes**, corriendo detrás del robot cada noche, con aviso por
   correo cuando una falle. Medio día.
3. **Dejarlo corriendo una semana sin mirar**, y leer lo que salga.
4. **Después** el panel, un oficio por sesión, empezando por Receiving — porque
   es el que más veces al día se usa y donde un clic de más cuesta más.

El orden no es por tamaño: es porque los puntos 1 y 2 encuentran los fallos que
**pierden datos**, y el punto 3 encuentra los que **molestan**. Los primeros van a
V1 por definición.

---

## 27/10 — JOSE VUELVE A LA IDEA, Y AHORA HAY UN DATO QUE CAMBIA EL PLAN

> *"Creo que para poder mejorar la app más rápido necesitamos tener un agente
> que utilice la app todos los días durante 8-12 horas (seguidas / en grupos),
> alguien que supervise que los datos sean coherentes y que no cambien porque
> sí, y alguien que anote las anomalías y las estudie."*

**Las tres personas que describe son las tres máquinas de este documento**, y en
el mismo orden: el que usa, el que vigila que todo cuadre, y el que estudia.
Nada que cambiar ahí.

### Lo que SÍ cambia: dónde corre el robot

Cuando se escribió esto, el robot iba a ser *"un `.gs` con disparador en la copia
DEMO"*. **Con lo que salió en la Parte 4 del análisis de seguridad, eso ya no
vale, y el motivo es un número:**

| Cuenta | Tiempo total de disparadores **al día** |
|---|---|
| Gmail normal | **90 minutos** |
| Google Workspace | **6 horas** |

**Jose pide 8-12 horas diarias. No caben en ninguna de las dos.** Un robot por
disparadores se quedaría sin cuota a media mañana — y lo peor no es que se pare:
es que **se llevaría por delante el respaldo nocturno y el archivado**, que
comparten esa misma bolsa. El robot de pruebas rompería la copia de seguridad.

**Entonces el robot tiene que correr DESDE FUERA**, llamando a la app como la
llama un navegador: con su token de sesión, contra la dirección `/exec`. Eso lo
saca de la cuota de disparadores. **No lo saca de todas** —las ejecuciones del
web app también cuentan y son del administrador (H-18)—, así que:

1. **Corre contra la copia DEMO**, nunca contra la de OX Glass. Su cuota, sus
   datos inventados, su desastre.
2. **Se mide la primera semana.** Cuánta cuota se come de verdad, no cuánta
   creemos. Es la misma medida que hace falta para H-20.
3. **Y corre en tandas con pausas**, no 12 horas seguidas a toda velocidad: lo
   que buscamos son fallos del tiempo y del volumen, no una prueba de carga.

### Lo que no cambia, y conviene repetirlo

**Las piezas 1 y 2 no necesitan ninguna IA.** El robot hace operaciones al azar
con datos feos a propósito; las invariantes comprueban lo que debe ser verdad
pase lo que pase. **Son las dos que encuentran los fallos graves**, y las dos
corren gratis. La tercera —el panel que opina por oficio— es la de agentes, y es
la que hay que racionar.

**Prioridad:** después de deshacer-importación. Y el orden interno sigue siendo
**2 antes que 1**: un robot sin invariantes hace mil cosas y no sabe decir cuál
salió mal.


---

## 30/12 — JOSE OFRECE UNA CUENTA DE GOOGLE, Y ELIGE LAS INVARIANTES

> *"Tengo una cuenta básica de Google que puedes usar, pero también me parece
> buena la idea del clasp, pero no nos sirve si estoy durmiendo. ¿Cuál
> prefieres? Dime si necesitas que te dé las credenciales… también trabajemos
> con las invariantes."*

**Tiene razón en lo del clasp, y es la observación que decide el asunto.** clasp
lo corre una persona. Sirve para que pegar en cinco copias deje de ser pegar en
cinco copias; no sirve para que algo pase de madrugada.

### Por qué las credenciales no resuelven eso

No es una regla: es que **no haría lo que pide.**

1. **Esta sesión se recicla cuando queda inactiva.** El contenedor es efímero
   por diseño. Lo que tiene que trabajar mientras Jose duerme no puede ser una
   sesión que desaparece sola — con credenciales o sin ellas.
2. **Y una credencial pegada en el chat queda en el chat.** Jose ya pegó el
   `OAUTH_CLIENT_SECRET` y la clave de Gemini en octubre y decidió no rotarlas
   todavía; añadir la contraseña de una cuenta a esa lista empeora algo que ya
   está pendiente.

### Lo que sí cambia con una cuenta aparte

La clave no es el permiso, **es separar la cuenta de los datos**. Una cuenta que
sólo tiene la copia DEMO —sin OX Glass, sin clientes, sin correo— convierte el
peor caso en «alguien destrozó un almacén de materiales inventados». Eso es lo
que hace viable el **robot** (punto 1), que necesita una máquina que no se
apague y una cuenta cuya cuota se pueda gastar.

**Pero el robot no es lo primero.** El orden de este documento ya decía 2 antes
que 1: *un robot sin invariantes hace mil cosas y no sabe decir cuál salió mal.*

### Hechas: las invariantes (`runInvariants_`, build 0bafaad4)

Ocho comprobaciones, un disparador a las 4 —después del respaldo (2) y del
archivado (3)— y correo **sólo cuando algo falla**. `tools/test-invariantes.js`,
48 comprobaciones.

**No necesitan ninguna IA, ninguna credencial de nadie, y corren mientras Jose
duerme.** Es, literalmente, lo que pedía.

Tres reglas que no se negocian, y están medidas:

- **No arreglan nada.** Una reparación silenciosa es indistinguible de que el
  fallo no existiera, y vuelve el mes siguiente sin que nadie sepa que se fue.
- **No construyen un lector de existencias más.** Ponen a discutir a los dos que
  ya hay. Un quinto contador con su propia aritmética sería una instancia nueva
  del fallo organizador del proyecto mientras se cierra otra.
- **No crean ninguna hoja** al mirar. La pestaña del registro la escribe el
  disparador, que está separado justo por eso.

#### Dos cosas que aparecieron al construirlas

**La primera invariante estaba mal, y la cazó su propia prueba.** Comparaba sólo
la bodega. Al reproducir el fallo del 29/12 las dos cuentas daban 0 ahí
—`saldarEstantes_` ya tapa el negativo en el recorrido completo— y diferían en
**la obra**: los movimientos decían 24 fuera y las hojas derivadas 0. Comparando
sólo la bodega, el inspector habría dado por bueno justo el caso que existe para
cazar.

**Y el disparador era una puerta.** El nombre de un disparador es un global
público: sin guarda, cualquier cuenta con la dirección de la app podía llamarlo
y hacer salir el correo cuando quisiera. Lo cazó `test-endpoint-auth` en cuanto
la función existió, que es exactamente para lo que está. Ahora comprueba
`requireOwnerContext_` y se traga la negativa, por el mismo motivo que
`dailyCheckinTrigger`: un disparador que lanza excepción manda un aviso de fallo
cada mañana, que es peor que la llamada que acaba de parar.

### Lo que queda, en orden

1. **El robot**, ya con sitio donde vivir: un programa normal que llama a
   `/exec` desde fuera (no por disparadores — no caben: 90 min/día en Gmail,
   6 h en Workspace, y comparten bolsa con el respaldo y el archivado), contra
   la copia DEMO de la cuenta aparte, en tandas con pausas, midiendo la primera
   semana cuánta cuota se come de verdad.
2. **clasp**, como lo que es: quitarle el pegar-en-cinco-copias. Lo corre Jose,
   la credencial no sale de su máquina.
3. **El panel**, un oficio por sesión, empezando por Receiving.

---

## 30/12 · La pregunta de la cadena de evaluación, y por qué casi ninguno de sus eslabones es un agente

Jose, al dar luz verde al robot:

> *«¿cómo sabremos qué es lo que el robot encontró mal y por qué dice que está
> mal? Debe haber alguien que haga una segunda evaluación del error, ¿verdad?
> Alguien que proponga una respuesta y alguien que evalúe si la corrección es
> correcta.»*

La pregunta es la correcta, y la respuesta es que **los cuatro eslabones que
describe ya existen — y tres de ellos son máquinas, no opiniones.** Eso no es un
atajo: es que en estos tres trabajos una máquina es mejor, porque **no se deja
convencer**.

### 1 · Quién dice que algo está mal → la invariante, no el robot

**El robot no opina nunca.** No tiene ni una línea que diga «esto está mal»: sólo
hace cosas. Quien lo dice son las invariantes, y lo dicen porque se rompió una
regla escrita **antes** de la tanda: *«las dos formas de contar las existencias
tienen que dar lo mismo»*. Eso no es un juicio. Son dos números que deben ser
iguales y no lo son, y de una resta no hace falta una segunda opinión.

Es la diferencia entera entre esto y un agente que «revisa la app»: un agente
dice *«creo que esto está mal»* y hay que creerle o discutirle. Una invariante
dice *«0 y −10»*.

### 2 · La segunda evaluación → la reducción, no un segundo revisor

Cuando salta algo después de mil operaciones, la pregunta de Jose —*¿por qué
dices que está mal?*— **no se contesta razonando: se contesta quitando cosas.**
El robot repite la misma semilla con la mitad de los pasos, y con la mitad de esa
mitad, hasta quedarse con la secuencia más corta que todavía rompe.

Lo que se entrega entonces no es «creo que hay un fallo». Son **tres operaciones
y un número que no cuadra**. El primer hallazgo de verdad (MU-64) bajó de 150
pasos a 15, y de 15 a tres escritos a mano.

Y la reducción tiene un efecto que no se ve venir y que contesta la mitad de la
preocupación de Jose: **los falsos hallazgos se mueren solos ahí.** Lo que no se
reproduce al repetirlo no era un fallo; era ruido, y se ha ido sin que nadie
tuviera que debatirlo. Un panel de agentes discutiendo si un hallazgo es real
gasta en conversación lo que esto resuelve repitiendo.

### 3 · Quién propone la corrección → yo, y viene con una prueba

Éste sí es el eslabón humano (o de IA), y es el único que lo es. Pero no entrega
una opinión: entrega **un cambio y una prueba que falla sin él**.

### 4 · Quién evalúa si la corrección es correcta → la prueba, no un revisor

La regla de este proyecto, escrita aquí antes de que existiera el robot:

> Es un ERROR (V1) si se puede escribir una prueba que falle hoy y pase después.
> Si no se puede, es una MEJORA (V2).

Una corrección es correcta cuando **la prueba que fallaba pasa y las otras 265
siguen pasando**. No es la opinión de nadie: es una medida, y es la única parte
de la cadena que no se puede convencer de nada.

Y funciona de verdad, medido este mes: de las invariantes, **cuatro cosas las
cazaron las pruebas y no yo** — que comparaban sólo la bodega y no la obra, que
el disparador era un global público o sea una puerta, que la gratis no puede
instalarlo, y que la pestaña nueva salía sin formato ni nota.

### Lo único que sigue siendo de Jose

**Decidir si lo encontrado merece arreglarse ahora, y cómo.** MU-64 es justo eso:
las dos mitades del desacuerdo están escritas a propósito, y cuál de los dos
números es el verdadero para el total de la bodega es una decisión de producto,
no de código. Ninguna máquina de esta cadena debería quitársela.

### Lo que el robot NO cubre, y conviene no olvidarlo

Corre contra el código de verdad pero sobre un libro de mentira, así que **no
mide nada de Google**: ni cuotas, ni el tiempo de ejecución, ni el candado con
dos personas guardando a la vez (eso lo mide `test-concurrency`), ni los
permisos, ni lo que pasa cuando Sheets reparsea una celda. Para eso sigue
haciendo falta correr en una copia de verdad — con la cuenta aparte y sólo con
datos de demostración.
