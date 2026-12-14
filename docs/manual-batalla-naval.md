# Manual de Battleship clásico — Batalla Naval

Versión: 1.0  
Fecha de consulta documental: 13 de diciembre de 2026  
Idioma: español  
Modalidad: juego de mesa clásico para dos jugadores, un disparo por turno.

## Resumen ejecutivo

Battleship es un juego de información oculta para dos personas. Cada jugador coloca en secreto una flota de cinco barcos y dispara a coordenadas del tablero rival. El defensor responde si el ataque fue agua o tocado y anuncia qué barco se hundió al recibir todos sus impactos. Gana quien hunde primero los cinco barcos contrarios.

Este manual desarrolla únicamente el juego clásico: cuadrícula de diez por diez, barcos de cinco, cuatro, tres, tres y dos casillas, colocación horizontal o vertical y turnos alternos de un disparo. Acertar no da un nuevo disparo.

La flota ocupa diecisiete casillas. No se mueve ni se repara durante la partida. Los barcos no pueden solaparse ni salir del tablero; en las instrucciones básicas consultadas no se impone separación de agua entre ellos.

Las fuentes principales son instructivos oficiales de Hasbro en español e inglés. Existe una diferencia real entre ediciones: unas indican revelar el tipo de barco en cada impacto y otra instrucción en español indica no revelarlo hasta el hundimiento. Para evitar una mezcla contradictoria, el perfil principal de este manual usa respuesta «tocado» sin identificar el barco hasta hundirlo; la diferencia editorial queda documentada.

No se desarrollan salvas, ataques múltiples, poderes, versiones electrónicas, misiones especiales ni juegos de cartas. Se incluyen ejemplos, reglas operativas propuestas para incidencias y una especificación educativa para una posible implementación digital.

Las referencias [S01]–[S05] se encuentran al final. Las explicaciones están redactadas de forma original; el documento no reproduce íntegramente los folletos de Hasbro.

## Índice

1. [Perfil exacto](#1-perfil-exacto)
2. [Objetivo y conceptos](#2-objetivo-y-conceptos)
3. [Componentes](#3-componentes)
4. [Tableros y coordenadas](#4-tableros-y-coordenadas)
5. [La flota](#5-la-flota)
6. [Preparación](#6-preparación)
7. [Colocación legal](#7-colocación-legal)
8. [Turno de ataque](#8-turno-de-ataque)
9. [Agua, tocado y hundido](#9-agua-tocado-y-hundido)
10. [Registro correcto](#10-registro-correcto)
11. [Final y victoria](#11-final-y-victoria)
12. [Información permitida y diferencias de edición](#12-información-permitida-y-diferencias-de-edición)
13. [Ejemplo de despliegue](#13-ejemplo-de-despliegue)
14. [Ejemplos de turnos](#14-ejemplos-de-turnos)
15. [Incidencias](#15-incidencias)
16. [Preguntas frecuentes](#16-preguntas-frecuentes)
17. [Razonamiento sobre el tablero](#17-razonamiento-sobre-el-tablero)
18. [Adaptación en papel](#18-adaptación-en-papel)
19. [Lista de comprobación](#19-lista-de-comprobación)
20. [Configuración educativa](#20-configuración-educativa)
21. [Modelo para software](#21-modelo-para-software)
22. [Casos de prueba](#22-casos-de-prueba)
23. [Glosario](#23-glosario)
24. [Fuentes y límites](#24-fuentes-y-límites)

## 1. Perfil exacto

| Elemento | Regla adoptada |
|---|---|
| Jugadores | Dos, uno contra uno |
| Tablero de cada flota | Diez filas por diez columnas |
| Coordenadas del manual | A–J y 1–10 |
| Barcos por jugador | Cinco |
| Longitudes | 5, 4, 3, 3 y 2 |
| Casillas ocupadas | Diecisiete por flota |
| Orientación | Horizontal o vertical, nunca diagonal |
| Solapamiento | Prohibido |
| Contacto entre barcos | Permitido mientras no compartan casillas; sin regla adicional de separación |
| Movimiento tras empezar | No permitido |
| Disparos | Uno por turno |
| Acertar | No concede turno adicional |
| Identidad tras impacto parcial | No se revela en el perfil principal |
| Hundimiento | Se anuncia el barco hundido |
| Victoria | Hundir los cinco barcos rivales |

La mecánica básica se fundamenta en las instrucciones oficiales de Hasbro. La cuadrícula A–J/1–10 se fija como convención explícita del manual. La repetición de disparos y otras incidencias se regulan como propuestas operativas, no como sanciones atribuidas sin respaldo al fabricante. [S01][S02][S03]

### 1.1 Cómo se elige al primero

Los instructivos indican decidir quién empieza, sin imponer en los textos consultados una regla única de edad, sorteo o pieza. Puede sortearse o acordarse. En una serie de partidas puede alternarse como regla doméstica anunciada. [S01][S02]

## 2. Objetivo y conceptos

El objetivo es localizar y hundir la flota oculta del adversario antes de que él hunda la propia. No se gana por acertar más veces en una cantidad fija de rondas ni por hundir primero el portaaviones. [S01][S02]

- Atacante: jugador cuyo turno está en curso.
- Defensor: propietario de la flota que recibe el disparo.
- Agua o fallo: la coordenada no contiene barco.
- Tocado o acierto: contiene una casilla de barco no impactada previamente.
- Hundido: todas las casillas de un barco han sido impactadas.
- Flota: los cinco barcos de un jugador.

Una misma casilla no puede aportar varios impactos nuevos. Volver a decir una coordenada ya atacada no convierte un barco intacto en hundido.

## 3. Componentes

### 3.1 Material de la versión física

- Dos unidades o estuches de juego.
- Dos flotas de cinco barcos: diez piezas en total.
- Una cuadrícula oceánica y otra de objetivos por jugador.
- Marcadores de impacto y de fallo.
- Instrucciones de la edición correspondiente. [S01][S04]

### 3.2 Cantidad y color de marcadores

Los contenidos cambian según edición. Un instructivo en español enumera ochenta y cuatro clavijas rojas y ciento sesenta y ocho blancas; la ficha mexicana F4527 enumera setenta y tres rojas y ciento sesenta y ocho blancas; una ficha en inglés de F4527 describe marcadores verdes de fallo.

Estas diferencias de inventario no modifican por sí mismas las longitudes de los barcos ni el objetivo. Para este manual, rojo significa impacto y blanco significa fallo; si una edición usa otro color, importa que se distinga de forma inequívoca. [S01][S04][S05]

### 3.3 Montaje

Seguir las instrucciones de la caja para adhesivos, rejillas y separación de piezas. Las fichas oficiales consultadas indican montaje por un adulto y edad orientativa de siete años en adelante. Eso describe el producto, no una regla que cambie el número de turnos. [S01][S04]

## 4. Tableros y coordenadas

### 4.1 Cuadrícula oceánica

Contiene los barcos propios y los impactos que estos reciben. Es información privada frente al rival. En los estuches suele ser la rejilla horizontal.

### 4.2 Cuadrícula de objetivos

Contiene el registro de los disparos que se realizan contra el adversario. No contiene la flota propia. En los estuches suele ser la rejilla de la tapa o pantalla vertical. [S01][S02][S03]

### 4.3 Convención de lectura

En este manual:

- Letras A–J: filas, de arriba abajo.
- Números 1–10: columnas, de izquierda a derecha.
- D4: fila D, columna 4.
- J10: fila J, columna 10.

La coordenada pronunciada se interpreta en la rejilla oceánica del defensor. No se refleja como en un espejo porque el otro jugador esté sentado enfrente. Ambas rejillas comparten las mismas etiquetas lógicas. [S02][S03]

### 4.4 Dos espacios privados

A4 en el tablero propio y A4 en el tablero rival son posiciones de tableros diferentes. Que el atacante tenga allí un barco no impide disparar a A4 del contrario.

### 4.5 Evitar ambigüedades

Decir la letra y el número completos. Si alguien no oyó bien, confirmar antes de revelar el resultado. No anunciar una coordenada borrosa para decidir cuál era después de escuchar «agua».

## 5. La flota

### 5.1 Flota del instructivo español seleccionado

| Barco | Casillas que ocupa | Impactos distintos necesarios para hundirlo |
|---|---:|---:|
| Portaaviones | 5 | 5 |
| Acorazado | 4 | 4 |
| Destructor | 3 | 3 |
| Submarino | 3 | 3 |
| Patrullero | 2 | 2 |
| Total | 17 | 17 |

La suma diecisiete deriva de las longitudes oficiales. No se necesitan dados ni tiradas de daño: cada disparo válido contra una casilla nueva de barco daña esa casilla. [S01][S03]

### 5.2 Diferencias de nombre

El folleto clásico en inglés llama cruiser al barco de tres y destroyer al de dos. Los instructivos españoles consultados utilizan destructor para uno de tres y patrullero para el de dos.

No crear un sexto barco por intentar incluir todos los nombres de distintas traducciones. La composición estable del perfil es una pieza de cinco, una de cuatro, dos de tres y una de dos. [S01][S02][S03]

### 5.3 Los dos barcos de tres no se fusionan

Tienen identidades distintas, aunque misma longitud. Tres aciertos repartidos entre ellos no hunden automáticamente uno: debe completarse uno de los barcos concretos.

### 5.4 Submarino sin poder especial

En este juego clásico el nombre no le da capacidad de sumergirse, moverse, eludir disparos ni atacar de otro modo. Todos los barcos siguen las mismas reglas de casillas e impactos. [S01][S02]

## 6. Preparación

1. Cada jugador toma su estuche y una flota completa.
2. Se distribuyen marcadores suficientes para empezar.
3. Ambos se sientan de modo que no vean la flota rival.
4. Se abren pantallas o tapas de ocultación.
5. Se colocan en secreto los cinco barcos.
6. Se comprueba que la propia distribución es legal.
7. Se acuerda la política de información: en este manual no se identifica el barco con cada acierto.
8. Se elige al primer jugador.
9. Ambos confirman que están listos.
10. Empieza la alternancia de disparos. [S01][S02]

No debe buscarse información del despliegue rival mirando por encima de la pantalla ni a través de reflejos. El objetivo es deducirlo mediante las respuestas del juego.

## 7. Colocación legal

### 7.1 Recta y continua

Cada barco ocupa su cantidad exacta de casillas consecutivas en una sola fila o en una sola columna.

Ejemplos:

- Portaaviones A1–A5: legal.
- Acorazado C7–F7: legal.
- Barco de tres B2, C3 y D4: diagonal, ilegal.
- Barco de tres E2, E3 y F3: doblado, ilegal.
- Barco de tres A1, A2 y A4: discontinuo, ilegal. [S01][S02]

### 7.2 Dentro del tablero

No se puede ocupar una casilla fuera de A–J o de 1–10 en el perfil adoptado. Un portaaviones que empieza en A8 no cabe horizontalmente hacia la derecha, porque requeriría A11 y A12.

No se permite que el barco atraviese el borde y reaparezca al otro lado.

### 7.3 Sin solapamiento

Dos barcos no pueden compartir ninguna casilla. Tampoco cruzarse como una cruz, porque la intersección duplicaría una posición. [S02]

### 7.4 Contacto permitido, sin superposición

Las instrucciones básicas consultadas prohíben superponerse, pero no exigen un anillo de agua alrededor de los barcos. Este manual no añade esa restricción:

- Pueden tocarse por lados.
- Pueden tocarse en diagonal.
- Pueden quedar consecutivos en una misma fila si siguen siendo piezas diferentes y no se solapan.

La regla «los barcos nunca se tocan» pertenece a otros perfiles caseros o juegos de papel y no se importa automáticamente a Battleship. Esta conclusión se refiere al perfil descrito, no a todas las cajas que alguna vez se hayan vendido. [S02]

### 7.5 Inmovilidad

Después de empezar, no se reubican ni giran barcos. Recibir un impacto no permite apartar el resto de la nave ni cambiar su orientación. Tampoco se pueden reparar casillas. [S02]

### 7.6 Daño y piezas físicas

La pieza representa todas las casillas que ocupa, no solo los dos puntos que la fijan al tablero. El número de salientes de anclaje no determina la cantidad de impactos necesarios.

## 8. Turno de ataque

### 8.1 Secuencia completa

1. El atacante consulta su cuadrícula de objetivos.
2. Elige una coordenada no atacada antes.
3. La anuncia con letra y número.
4. El defensor la localiza en su propia cuadrícula oceánica.
5. Responde «agua» o «tocado» y, si corresponde, anuncia hundimiento.
6. El atacante marca el resultado en su rejilla de objetivos.
7. El defensor marca el daño sobre su barco si hubo impacto.
8. Se comprueba si la flota defensora quedó completamente hundida.
9. Si no terminó la partida, el turno pasa al rival. [S01][S02][S03]

### 8.2 Acertar no repite turno

Después de agua, tocado o hundimiento ordinario, el turno acaba. El jugador no sigue disparando hasta fallar. Solo la destrucción de la última nave termina el juego en lugar de pasar turno. [S01][S02]

### 8.3 Un disparo, una casilla

No hay disparos a una fila completa, bombas de área, ataques de tres casillas ni elección de una región. La coordenada nombra un único objetivo.

### 8.4 Sin disparos simultáneos

Se resuelve cada turno antes de iniciar el del contrario. No se prepara una respuesta simultánea que sobreviva al hundimiento de toda la flota.

## 9. Agua, tocado y hundido

### 9.1 Agua

La coordenada no contiene ningún barco. El atacante coloca el marcador de fallo en su cuadrícula de objetivos.

No es obligatorio en los instructivos consultados marcar los fallos recibidos sobre la propia cuadrícula oceánica. Pueden anotarse si no confunden el registro, pero el dato indispensable para el atacante está en su cuadrícula de objetivos. [S01][S02]

### 9.2 Tocado

La coordenada corresponde a una casilla de barco. El atacante pone rojo en objetivos y el defensor señala el daño en la ubicación correspondiente de su barco.

En el perfil principal, se responde solo «tocado» mientras el barco no esté hundido. No se informa su orientación, extremos ni cuántas casillas le faltan. [S01]

### 9.3 Hundido

Se produce cuando todas las casillas de una misma nave fueron alcanzadas. El dueño anuncia qué barco se hundió. El disparo final cuenta como un impacto y además genera la declaración de hundimiento; no son dos ataques distintos. [S01][S02]

### 9.4 Un barco hundido no bloquea disparos futuros

No sirve como escudo para un barco cercano. Los disparos no recorren una trayectoria por el mar ni se detienen al tocar otra pieza: se comprueba directamente la coordenada elegida.

### 9.5 Daño en barcos distintos

Cinco impactos en la flota no garantizan un portaaviones hundido. Pueden estar repartidos entre varias naves. El estado se calcula barco por barco.

## 10. Registro correcto

### 10.1 Correspondencia

| Situación | Atacante | Defensor |
|---|---|---|
| Agua | Marca fallo en objetivos | No recibe daño |
| Tocado | Marca impacto en objetivos | Marca esa casilla de su barco |
| Hundido | Conserva los impactos y registra la nave hundida | Declara hundimiento |

La flotilla propia se representa en océano; la información sobre la flota contraria, en objetivos. [S01][S02][S03]

### 10.2 Errata del instructivo español

El PDF español [S01] contiene una frase que manda al atacante registrar su impacto en la cuadrícula oceánica. Su propio ejemplo inmediato lo sitúa correctamente en la cuadrícula de objetivos, igual que los otros instructivos oficiales.

Este manual sigue la interpretación coherente y verificable: objetivos para disparos realizados; océano para barcos propios y daño recibido. No reproduce la frase contradictoria como una regla distinta. [S01][S02][S03]

### 10.3 No borrar resultados

Los impactos y fallos permanecen durante toda la partida. El hundimiento no vuelve desconocidas esas casillas. Si se retira físicamente una pieza en una edición que así lo indique, debe conservarse el registro de su posición y daño.

### 10.4 Falta de clavijas

Para aprendizaje, puede continuarse con una hoja de registro equivalente si se agotan marcadores. Es una adaptación material propuesta; no cambia aciertos ni concede disparos extra.

## 11. Final y victoria

### 11.1 Condición

Gana el primer jugador que hunde los cinco barcos enemigos. Se verifica después de cada disparo válido. No basta hundir cuatro ni alcanzar diecisiete impactos contando coordenadas repetidas. [S01][S02]

### 11.2 Final inmediato

Cuando se destruye la última casilla de la última nave, la partida termina. El rival no recibe una «última oportunidad» de igualar por haber empezado segundo. Esa compensación no forma parte del turno alterno clásico descrito.

### 11.3 Sin puntuación por tamaño

No se conceden cinco puntos por el portaaviones ni dos por el patrullero. La victoria no se decide por sumar puntos parciales. Si se desea un torneo con puntos por partida, hace falta un reglamento separado.

### 11.4 Empate y límite de tiempo

Los instructivos básicos consultados no definen empate por reloj ni ganador por daño al terminar una duración fija. El perfil principal no introduce límite temporal. Abandono, suspensión y torneo se acuerdan aparte.

## 12. Información permitida y diferencias de edición

### 12.1 Perfil principal seleccionado

El PDF oficial en español [S01] indica expresamente que no se diga qué nave recibió un impacto parcial. Sí se identifica al hundirla.

El diálogo del perfil es:

- Atacante: «D4».
- Defensor: «Agua», «Tocado» o «Tocado y hundido: submarino», según corresponda.

### 12.2 Otros instructivos oficiales revelan identidad

El folleto clásico inglés [S02] y el español A3264 de 2012 [S03] dicen que se anuncie el barco tocado en cada impacto. Eso proporciona más información que el perfil anterior.

Ambas prácticas tienen respaldo editorial en instrucciones oficiales diferentes. No se presenta la revelación por impacto como una infracción universal ni la ocultación como una ocurrencia casera. La solución es elegir el folleto y comunicar el perfil antes de colocar la flota.

### 12.3 Qué no se revela gratuitamente

En el perfil seleccionado no se anuncia:

- Una coordenada adicional no disparada.
- La posición completa de un barco.
- Cuántos barcos comparten una zona.
- Que hay un barco diagonalmente junto a otro.
- La identidad de la nave por una simple sospecha del atacante.

La obligación es responder con exactitud a la información requerida por el reglamento, no ayudar a reconstruir la flota.

### 12.4 Tocar barcos no da deducción automática de agua

Como se permite contacto, hundir una nave no autoriza a marcar como agua todas sus vecinas. Una casilla contigua puede pertenecer a otro barco.

## 13. Ejemplo de despliegue

Disposición construida para este manual y comprobada programáticamente. Se muestra de forma abierta para explicar la preparación; durante la partida sería privada.

| Nave | Casillas |
|---|---|
| Portaaviones | A1, A2, A3, A4, A5 |
| Acorazado | C7, D7, E7, F7 |
| Destructor | E2, E3, E4 |
| Submarino | H6, H7, H8 |
| Patrullero | I10, J10 |

Leyenda: P = portaaviones; A = acorazado; D = destructor; S = submarino; L = patrullero; punto = agua.

| Fila | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | P | P | P | P | P | · | · | · | · | · |
| B | · | · | · | · | · | · | · | · | · | · |
| C | · | · | · | · | · | · | A | · | · | · |
| D | · | · | · | · | · | · | A | · | · | · |
| E | · | D | D | D | · | · | A | · | · | · |
| F | · | · | · | · | · | · | A | · | · | · |
| G | · | · | · | · | · | · | · | · | · | · |
| H | · | · | · | · | · | S | S | S | · | · |
| I | · | · | · | · | · | · | · | · | · | L |
| J | · | · | · | · | · | · | · | · | · | L |

La flota ocupa diecisiete posiciones únicas, sus barcos son rectos y continuos, y ninguno queda fuera de los límites.

## 14. Ejemplos de turnos

Todos los ejemplos se refieren al despliegue anterior como flota del defensor. Son situaciones construidas, no una partida histórica.

### 14.1 Agua

Ataque B4. No hay barco. Respuesta «agua». El atacante marca fallo en B4 de objetivos y acaba su turno.

### 14.2 Impacto

Ataque D7. Ocupa una casilla del acorazado. En el perfil elegido el defensor dice «tocado», sin identificarlo. Ambos registran el daño donde corresponde. El turno cambia aunque el ataque haya acertado.

### 14.3 Impactos desordenados

En turnos diferentes se alcanzan H8 y H6. El submarino todavía no se hundió porque falta H7. Cuando se acierta H7, el defensor anuncia «submarino hundido».

No hace falta acertar desde proa a popa ni en orden consecutivo.

### 14.4 Dos naves de tres

Impactar E2, E3 y H6 suma tres aciertos, pero ninguno de los barcos de tres está completo: faltan E4 para el destructor y H7–H8 para el submarino.

### 14.5 Patrullero

Se alcanza I10 y, en un turno posterior, J10. Con el segundo impacto se hunde el patrullero. El primer acierto no revela automáticamente que se trataba de un barco de dos.

### 14.6 Contacto entre naves

En otro despliegue podría haber una nave A1–A5 y otra A6–A9, sin compartir casillas. Impactos consecutivos sobre esa fila no demuestran que exista un solo barco de nueve: las piezas deben distinguirse internamente.

### 14.7 Última casilla

Si el patrullero es la única nave a flote y ya recibió I10, acertar J10 hunde el quinto barco y termina la partida. El defensor no realiza otro disparo.

## 15. Incidencias

Los instructivos clásicos consultados no desarrollan un código completo de sanciones. Las siguientes soluciones se presentan como política educativa propuesta, no como penalizaciones oficiales de Hasbro.

### 15.1 Coordenada fuera de rango

Si se anuncia K4, A11 o una coordenada incompleta, pedir una válida antes de revelar información. En el perfil propuesto no consume un turno si se corrige sin obtener respuesta nueva.

### 15.2 Disparo repetido

Los folletos indican registrar para no repetir, pero no detallan una sanción universal.

Política propuesta: rechazar la coordenada ya atacada y solicitar otra sin cambiar el tablero ni añadir daño. No volver a contar el impacto. Si un grupo prefiere que repetir pierda el turno, debe anunciarlo como regla doméstica diferente.

### 15.3 Respuesta equivocada

Detenerse, contrastar coordenada e historial y corregir el registro. Si el error afectó decisiones posteriores, acordar cómo reconstruir o reiniciar de manera justa. No corregir en silencio una respuesta previa para cambiar el ganador.

### 15.4 Barco desplazado por accidente

Volver a su posición original verificable. Si se desconoce, no inventar una nueva posición legal como sustitución secreta. En una partida de aprendizaje puede acordarse repetir con nueva preparación, sin declararlo solución universal.

### 15.5 Despliegue ilegal descubierto

Detener el juego y comprobar la infracción: longitud, diagonal, solapamiento o salida de límites. En aprendizaje puede rehacerse la partida. Una competición necesita un procedimiento previo; este manual no asigna automáticamente derrota a cualquier error material.

### 15.6 Ver la flota rival

Si se obtiene información accidentalmente, avisar y acordar solución. Mirar deliberadamente o mentir sobre impactos contradice la información oculta y las respuestas veraces que sostienen el juego.

### 15.7 Pausa

Conservar barcos, daños, objetivos, turno e identidad del jugador que debía actuar. Tapar ambas flotas antes de apartarse. Reanudar no permite cambiar posiciones.

## 16. Preguntas frecuentes

### ¿Si acierto vuelvo a disparar?

No. En el clásico seleccionado el turno termina tras un disparo, sea agua o tocado. [S01][S03]

### ¿Tengo que usar una casilla de separación?

No en este perfil. Se prohíben superposición y salida del tablero, sin añadir un margen de agua. [S02]

### ¿Puedo poner barcos en diagonal?

No. Solo horizontal o vertical. [S01][S02]

### ¿Puedo mover una nave que aún no ha sido tocada?

No después del comienzo. [S02]

### ¿El submarino tiene alguna ventaja?

No en las reglas clásicas desarrolladas. Ocupa tres casillas y necesita tres impactos distintos.

### ¿Debo decir qué barco fue tocado?

En el perfil principal no; se identifica al hundirlo. Otros instructivos oficiales sí lo revelan con cada acierto, por lo que hay que acordar la edición. [S01][S02][S03]

### ¿Una diagonal junto a un impacto puede ser parte de esa misma nave?

No puede pertenecer a la misma nave recta si solo está conectada en diagonal. Sí puede contener otra nave, porque el contacto no está prohibido.

### ¿Puedo ganar hundiendo solo el portaaviones?

No. Hay que hundir los cinco barcos. [S01]

### ¿Cuántos aciertos hacen falta?

Diecisiete casillas de barco distintas en total, por la suma de longitudes. Aciertos repetidos sobre la misma coordenada no cuentan de nuevo.

### ¿La cantidad de barcos propios a flote reduce mis disparos?

No en este manual: se conserva un disparo por turno mientras la partida continúa. La dependencia entre disparos y barcos propios pertenece a la modalidad Salvo, que queda fuera. [S02][S03]

## 17. Razonamiento sobre el tablero

Sección explicativa, no reglas nuevas ni una estrategia que garantice ganar.

### 17.1 Información de agua

Una casilla con fallo queda excluida como posición de barco. También invalida cualquier colocación hipotética de una nave que necesitara ocuparla, siempre que el registro sea correcto.

### 17.2 Información de tocado

Demuestra que la casilla pertenece a una nave. Por sí sola no dice cuál es ni su dirección en el perfil seleccionado. Los barcos son rectos, pero varios impactos próximos pueden pertenecer a piezas distintas.

### 17.3 Orientación

Dos aciertos alineados son compatibles con una nave horizontal o vertical según su posición, pero si se permite contacto no prueban siempre que pertenezcan a la misma pieza. La confirmación depende del resto del estado y de los hundimientos anunciados.

### 17.4 No hay una probabilidad universal por casilla

La flota ocupa diecisiete de cien casillas, pero no se concluye que cualquier coordenada concreta tenga siempre exactamente diecisiete por ciento de probabilidad de contener barco. Eso depende del procedimiento de colocación y de la información disponible.

Si se elige uniformemente una casilla de las cien contra una flota fija válida, la probabilidad de impacto sí es diecisiete entre cien. Es una afirmación sobre un disparo seleccionado al azar, no sobre todas las políticas de despliegue ni sobre un disparo decidido tras observar aciertos.

### 17.5 Partida frente a ruleta

Los disparos aportan información persistente sobre una disposición fija. No son resultados independientes de una rueda que se reinicia. Una casilla ya fallada continúa vacía y un barco dañado conserva su posición.

## 18. Adaptación en papel

Se puede reproducir la lógica clásica con dos hojas por persona o una hoja con dos cuadrículas, sin fabricar una copia del diseño comercial.

### 18.1 Preparación

1. Dibujar dos cuadrículas de diez por diez por jugador.
2. Etiquetar A–J y 1–10 en ambas.
3. Reservar una para flota y otra para objetivos.
4. Anotar en secreto las cinco naves de longitudes 5, 4, 3, 3 y 2.
5. Mantener oculto el tablero propio.
6. Usar símbolos diferentes para agua, tocado y hundido.

### 18.2 Sin cambiar el perfil

La adaptación no añade barcos de una casilla, diagonales, separación obligatoria, movimiento ni disparos extra. Si se desean tales cambios, ya se está configurando otro perfil de juego.

### 18.3 Símbolos propuestos

- Punto o círculo: agua confirmada.
- X: impacto confirmado.
- Borde o anotación: barco hundido cuando puede identificarse su posición.
- Casilla en blanco: resultado desconocido, no agua.

No marcar como confirmada una hipótesis. Las anotaciones de sospecha deben distinguirse de los resultados oficiales.

## 19. Lista de comprobación

### Antes de empezar

- [ ] Dos jugadores y dos espacios de flota ocultos.
- [ ] Cuadrículas y coordenadas comprendidas.
- [ ] Flota 5–4–3–3–2 por persona.
- [ ] Diecisiete casillas propias ocupadas sin superposición.
- [ ] Barcos rectos, continuos y dentro de límites.
- [ ] Sin regla adicional de separación, salvo acuerdo diferente.
- [ ] Política de revelar tipo al impacto elegida.
- [ ] Primer jugador decidido.
- [ ] Reglas de repetición y errores conocidas.

### Durante

- [ ] Un disparo por turno.
- [ ] Respuesta veraz.
- [ ] Registro de objetivos y daño separados.
- [ ] Hundimientos anunciados por identidad.
- [ ] Sin movimiento ni reparación.
- [ ] Sin información gratuita de casillas vecinas.

### Al terminar

- [ ] Cinco barcos del perdedor hundidos.
- [ ] Victoria declarada de inmediato.
- [ ] Sin turno compensatorio.
- [ ] Si se inicia otra partida, limpiar todos los registros y permitir nuevo despliegue.

## 20. Configuración educativa

Propuesta original para documentar el perfil. No es un formato oficial de Hasbro.

```yaml
nombre: "Battleship clásico"
version: "1.0"
jugadores: 2
tablero:
  filas: [A, B, C, D, E, F, G, H, I, J]
  columnas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
flota:
  - {id: portaaviones, longitud: 5}
  - {id: acorazado, longitud: 4}
  - {id: destructor, longitud: 3}
  - {id: submarino, longitud: 3}
  - {id: patrullero, longitud: 2}
colocacion:
  orientaciones: [horizontal, vertical]
  continua: true
  solapamiento: false
  contacto_lateral: true
  contacto_diagonal: true
  movimiento_tras_inicio: false
turnos:
  primer_jugador: "acordar_o_sortear"
  disparos: 1
  repetir_si_acierta: false
informacion:
  revelar_tipo_al_tocar: false
  revelar_tipo_al_hundir: true
  revelar_vecinos: false
victoria:
  condicion: "cinco_barcos_rivales_hundidos"
  inmediata: true
  turno_compensatorio: false
incidencias_educativas:
  repetido: "rechazar_sin_nuevo_dano_y_pedir_otro"
  fuera_de_rango: "pedir_coordenada_valida_sin_revelar_informacion"
  respuesta_erronea: "pausar_y_reconciliar_historial"
variantes:
  salvo: false
  ataques_area: false
  poderes: false
```

Cambiar revelar_tipo_al_tocar a true reproduce esa decisión informativa de los otros folletos citados, pero no autoriza a importar también ataques múltiples sin una elección separada.

## 21. Modelo para software

Diseño educativo derivado de las reglas; no especificación de un producto autorizado ni certificación de seguridad.

### 21.1 Entidades

- Partida: reglas, jugadores, fase, turno y ganador.
- Barco: identidad, longitud, casillas e impactos recibidos.
- Tablero privado: colocación completa del propietario.
- Registro de objetivos: resultados conocidos de un jugador sobre el otro.
- Disparo: identificador, atacante, defensor, coordenada, resultado y orden.

### 21.2 Identidad del barco

```json
{
  "id": "submarino",
  "longitud": 3,
  "casillas": ["H6", "H7", "H8"],
  "impactos": ["H6"],
  "hundido": false
}
```

Los dos barcos de longitud tres necesitan identidades distintas. No pueden agruparse como seis casillas indistinguibles si se deben anunciar hundimientos individuales.

### 21.3 Validar despliegue

Comprobar por nave:

1. Cantidad exacta de casillas.
2. Coordenadas dentro de límites.
3. Una sola fila o una sola columna.
4. Continuidad sin huecos.
5. Ausencia de repeticiones internas.
6. Ausencia de intersecciones con otras naves.

Por flota:

- Cinco identidades esperadas.
- Longitudes correctas.
- Diecisiete casillas únicas.
- Contacto lateral y diagonal no se rechazan en este perfil.

### 21.4 Resolver disparo

```text
Verificar que la partida está activa y corresponde el turno.
Validar coordenada.
Rechazar si ya fue atacada por ese jugador.
Buscar si un barco defensor ocupa la casilla.
Si no ocupa ninguno: registrar agua.
Si ocupa uno: añadir impacto nuevo a ese barco.
Si todos sus segmentos tienen impacto: registrar hundimiento.
Si todos los barcos defensores están hundidos: terminar y declarar ganador.
Si no terminó: cambiar turno.
Devolver solo la información permitida al atacante.
```

### 21.5 Privacidad

Una interfaz remota del atacante no debería recibir el tablero rival completo y ocultarlo solo visualmente. El resultado enviado debe limitarse a agua, impacto o hundimiento, más la identidad autorizada.

El servidor o árbitro puede conservar la distribución completa para resolver jugadas; eso no significa que deba compartirse con el cliente adversario. Esta es una recomendación de diseño de información oculta, no una regla de ensamblaje del juego físico.

### 21.6 Invariantes

- Las posiciones de barcos no cambian tras empezar.
- Una coordenada nueva añade como máximo un impacto.
- Cada disparo aceptado consume exactamente un turno salvo final de partida.
- Un disparo inválido no cambia daño ni historial de disparos válidos.
- Hundido equivale a todas las casillas de esa nave alcanzadas.
- La victoria equivale a todos los barcos defensores hundidos.
- No se ejecutan turnos tras declarar ganador.
- Reintentar una misma solicitud no aplica dos veces el daño ni avanza dos turnos.

## 22. Casos de prueba

Propuestos para validar reglas; no representan una simulación ejecutada de partidas.

| ID | Entrada o condición | Resultado esperado |
|---|---|---|
| BS-01 | Tablero A–J y 1–10 | Cien coordenadas válidas |
| BS-02 | Flota 5,4,3,3,2 sin solapar | Diecisiete casillas |
| BS-03 | Portaaviones A1–A5 | Colocación válida |
| BS-04 | Acorazado C7–F7 | Válida |
| BS-05 | Tres casillas B2,C3,D4 | Rechazar diagonal |
| BS-06 | Tres E2,E3,F3 | Rechazar barco doblado |
| BS-07 | Tres A1,A2,A4 | Rechazar discontinuidad |
| BS-08 | Barco que requiere A11 | Rechazar por límite |
| BS-09 | Dos barcos comparten E4 | Rechazar solapamiento |
| BS-10 | Dos barcos tocan por un lado | Aceptar si no comparten casillas |
| BS-11 | Contacto diagonal | Aceptar |
| BS-12 | Mover barco tras iniciar | Rechazar |
| BS-13 | B4 contra flota del ejemplo | Agua |
| BS-14 | D7 contra flota del ejemplo | Tocado, no revela tipo en perfil |
| BS-15 | H6 y H8 alcanzados | Submarino sigue a flote |
| BS-16 | Añadir H7 al caso anterior | Submarino hundido |
| BS-17 | E2,E3,H6 alcanzados | No hunde una nave de tres |
| BS-18 | Nuevo impacto correcto | Cambia turno |
| BS-19 | Agua | Cambia turno |
| BS-20 | Hundir nave no final | Cambia turno |
| BS-21 | Repetir D7 | No nuevo daño; pedir otra según política |
| BS-22 | Coordenada K4 | No válida |
| BS-23 | Jugador dispara fuera de turno | Rechazar |
| BS-24 | Última casilla de última nave | Victoria inmediata |
| BS-25 | Petición de turno compensatorio | Rechazar en perfil |
| BS-26 | Se hunde portaaviones y quedan cuatro naves | No termina |
| BS-27 | Flota propia dañada | Sigue un disparo por turno |
| BS-28 | Hundir nave junto a otra | No marcar vecinos como agua automáticamente |
| BS-29 | Configuración revela tipo por impacto | Emitir identidad solo en ese perfil |
| BS-30 | Repetir ID de solicitud válida | No duplicar daño ni cambio de turno |
| BS-31 | Consulta del rival al tablero privado | No entregar la distribución oculta |
| BS-32 | Empezar nueva partida | Eliminar daños y registros anteriores |

## 23. Glosario

| Término | Significado |
|---|---|
| Acierto / tocado | Impacto sobre una casilla de barco |
| Acorazado | Nave de cuatro casillas del perfil |
| Agua / fallo | Ataque a casilla sin barco |
| Atacante | Jugador que dispara |
| Casilla / segmento | Posición individual de la cuadrícula |
| Clavija | Marcador físico |
| Coordenada | Identificación de fila y columna |
| Defensor | Jugador cuya flota recibe el disparo |
| Despliegue | Colocación inicial secreta |
| Destructor | Nave de tres en el instructivo español elegido |
| Disparo | Ataque a una coordenada |
| Flota | Conjunto de cinco barcos de un jugador |
| Hundido | Barco con todas sus casillas impactadas |
| Información oculta | Datos que el adversario no puede conocer directamente |
| Patrullero | Nave de dos casillas del perfil |
| Portaaviones | Nave de cinco casillas |
| Rejilla oceánica | Representación de flota propia y daño recibido |
| Rejilla de objetivos | Registro de disparos contra el rival |
| Salvo / salvas | Modalidad de varios disparos, fuera de este manual |
| Segmento | Una de las casillas que ocupa un barco |
| Solapamiento | Dos barcos ocupando una misma casilla |
| Submarino | Una de las naves de tres casillas |
| Turno | Oportunidad individual de un disparo en el clásico |

## 24. Fuentes y límites

### 24.1 Instructivos oficiales consultados

- [S01] [Hasbro — Battleship: Reglas para dos jugadores, instructivo en español](https://www.hasbro.com/common/documents/dad261471c4311ddbd0b0800200c9a66/DC43DE785056900B109B0A81EE470A9E.pdf). Fuente principal para flota española, turno único y no revelar identidad en impacto parcial.
- [S02] [Hasbro / Milton Bradley — Battleship, folleto clásico en inglés, copyright 1990](https://www.hasbro.com/common/instruct/Battleship.PDF). Colocación, inmovilidad, turnos, hundimiento y perfil que revela el barco tocado.
- [S03] [Hasbro — Battleship A3264, reglas en español, copyright 2012](https://www.hasbro.com/common/documents/dad261471c4311ddbd0b0800200c9a66/805D571750569047F563BF06118D7780.pdf). Contraste de nomenclatura, registro e información por impacto.
- [S04] [Hasbro México — Battleship F4527](https://instructions.hasbro.com/es-mx/instruction/battleship). Identificación comercial, jugadores, edad e inventario de esa presentación.
- [S05] [Hasbro — Battleship F4527, ficha en inglés](https://instructions.hasbro.com/en-us/instruction/battleship-classic-board-game-strategy-game-for-kids-ages-7-and-up). Contraste de inventario y color de marcadores.

### 24.2 Decisiones y discrepancias preservadas

1. Se usa una sola modalidad: clásica de un disparo por turno. Las salvas descritas en los folletos no se incorporan.
2. El tipo de nave tras un acierto se oculta en el perfil principal, pero se documenta que otras instrucciones oficiales lo revelan.
3. Se corrige una frase contradictoria del PDF español sobre la rejilla donde el atacante marca el impacto, apoyándose en su ejemplo y en otros folletos.
4. La nomenclatura española se mantiene por longitud, evitando confundir destructor de tres con destroyer de dos de otra edición.
5. No se inventa una prohibición de contacto entre barcos a partir de la prohibición de solapamiento.
6. Repeticiones, errores, pausas y sanciones se distinguen de las reglas expresamente desarrolladas por el fabricante.
7. Los números de clavijas son inventarios de ediciones, no parámetros de victoria.
8. Ejemplos, YAML, modelo de software y pruebas son elaboración educativa original; no son una certificación ni un reglamento adicional de Hasbro.

Las fuentes están alojadas por el fabricante, pero incluyen ediciones históricas. El folleto de la caja concreta debe identificarse si se busca reproducir exactamente esa edición. Las páginas pueden cambiar después de la fecha de consulta.

## Conclusión

En Battleship clásico cada jugador oculta cinco barcos, realiza un disparo por turno y registra resultados hasta hundir toda la flota contraria. La colocación se mantiene fija, los impactos no dan turnos extra y el último hundimiento termina inmediatamente la partida.

Un reglamento claro debe separar barcos propios y registro de objetivos, distinguir contacto de solapamiento y fijar si se identifica el barco en cada impacto. Mantener esas decisiones coherentes evita importar sin querer reglas de otras ediciones, juegos de papel o modalidades avanzadas.
