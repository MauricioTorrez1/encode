=== sd-req ===

## La idea: antes de construir, entender

**Diseñar un sistema** es decidir qué piezas (servidores, bases de datos, cachés, colas…) necesitas y cómo se conectan para cumplir unos objetivos. Igual que un arquitecto no dibuja un edificio sin saber si es una casa o un hospital, tú no diseñas sin conocer los **requisitos**.

- **Funcionales**: qué hace el sistema. «El usuario puede subir fotos», «puede seguir a otros».
- **No funcionales**: cómo de bien lo hace. «Responde en menos de 200 ms», «disponible el 99,9 % del tiempo», «soporta 10 millones de usuarios».

> Los no funcionales son los que deciden la arquitectura: una app para 100 usuarios y otra para 100 millones hacen lo mismo, pero se construyen de forma completamente distinta.

---

## Estimaciones de servilleta

No necesitas números exactos, sino el **orden de magnitud** («¿miles o millones por segundo?»). Datos útiles:

| Dato | Valor |
|---|---|
| Segundos en un día | ≈ 86 400 (≈ 10⁵) |
| 1 millón de peticiones al día | ≈ 12 por segundo |
| Pico de tráfico | ≈ 2–5 veces la media |

```python
peticiones_dia = 100_000_000
por_segundo = peticiones_dia / 86_400
print(round(por_segundo), "de media;", round(por_segundo * 3), "en picos")

registros, tamano = 10_000_000, 1_000          # 10 M al día de 1 KB
gb_dia = registros * tamano / 1e9
print(gb_dia, "GB/día ≈", round(gb_dia * 365 / 1000, 2), "TB/año")
```

```out
1157 de media; 3472 en picos
10.0 GB/día ≈ 3.65 TB/año
```

---

## Tiempos que todo ingeniero debería conocer

| Operación | Tiempo aproximado |
|---|---|
| Leer de memoria RAM | 100 ns |
| Leer de un SSD | 100 µs (1 000× más) |
| Ida y vuelta dentro del mismo centro de datos | 0,5 ms |
| Ida y vuelta entre continentes | 150 ms |

Consecuencias: la memoria es muchísimo más rápida que el disco (por eso existen las cachés), y la red entre continentes es lenta (por eso existen las CDN).

---

## Disponibilidad: los «nueves»

| Disponibilidad | Caída máxima al año |
|---|---|
| 99 % | ≈ 3,65 días |
| 99,9 % | ≈ 8,8 horas |
| 99,99 % | ≈ 52 minutos |
| 99,999 % | ≈ 5 minutos |

Cada «nueve» extra cuesta muchísimo más (redundancia, varias regiones, guardias 24/7). Hay que elegir lo que el negocio necesita, no el máximo.

---

## Resumen

- Requisitos **funcionales** (qué) y **no funcionales** (cómo de bien).
- Estima en órdenes de magnitud: 1 M/día ≈ 12/s; picos 2–5×.
- RAM ≪ SSD ≪ red; los «nueves» de disponibilidad son caros.

?> en la entrevista de diseño, los primeros 5–10 minutos deben ser preguntas y estimaciones. Saltarlos es el error más común.

=== sd-scale ===

## La idea: cuando un servidor no basta

Tu app empieza en un solo servidor. Crece, y ese servidor se satura. Dos caminos:

- **Escalar verticalmente**: un servidor **más potente** (más CPU, más RAM). Fácil, pero tiene un límite y si ese servidor cae, cae todo.
- **Escalar horizontalmente**: **más servidores** iguales repartiendo el trabajo. Prácticamente sin límite y tolerante a fallos, pero exige diseñar la aplicación para ello.

> Es como un restaurante: puedes contratar a un cocinero más rápido (vertical) o a más cocineros (horizontal). Lo segundo escala más, pero necesitas organizar la cocina.

---

## El balanceador de carga

Con varios servidores, alguien tiene que **repartir** las peticiones: el **balanceador de carga**.

```text
                ┌──► servidor 1
usuarios ──► LB ├──► servidor 2
                └──► servidor 3
```

Estrategias para repartir:

- **Round-robin**: por turnos.
- **Menos conexiones**: al que tenga menos trabajo ahora.
- **Hash** (de IP o de usuario): el mismo usuario siempre al mismo servidor.

```python
import itertools

servidores = itertools.cycle(["s1", "s2", "s3"])
print([next(servidores) for _ in range(5)])
```

```out
['s1', 's2', 's3', 's1', 's2']
```

Además hace **health checks**: si un servidor no responde, deja de enviarle tráfico.

---

## La clave: servidores sin estado

Si el servidor 1 guarda en su memoria que «Ana inició sesión», y la siguiente petición de Ana va al servidor 2, Ana aparece desconectada.

La solución es que los servidores sean **sin estado** (*stateless*): no guardan nada importante en su memoria. El estado vive **fuera**:

- Sesiones → en Redis o en un token firmado (JWT).
- Archivos subidos → en almacenamiento de objetos (S3).
- Datos → en la base de datos.

Así **cualquier** servidor puede atender **cualquier** petición, y puedes añadir o quitar servidores en función de la carga (**autoescalado**).

---

## Antes de escalar: mide

!> Muchos problemas de rendimiento no se arreglan con más servidores: una consulta sin índice seguirá siendo lenta en 10 servidores. Primero mide dónde está el cuello de botella.

Otras palancas antes o junto al escalado horizontal: **caché**, **CDN** para archivos estáticos, **colas** para el trabajo pesado y **réplicas de lectura** de la base de datos.

---

## Resumen

- **Vertical**: máquina más grande (límite y punto único de fallo). **Horizontal**: más máquinas.
- El **balanceador** reparte y detecta servidores caídos.
- Servidores **sin estado**: el estado vive en BD, Redis o almacenamiento externo.
- Mide antes de escalar.

=== sd-cache ===

## La idea: tener a mano lo que más usas

Una **caché** guarda una copia de datos que son **caros de obtener** (una consulta lenta, un cálculo, una llamada a otra API) en un sitio **rápido** (normalmente la memoria). La próxima vez, en lugar de repetir el trabajo, lees la copia.

> Como tener en la mesa los libros que más consultas, en lugar de ir a la biblioteca cada vez.

Se pone caché en muchos niveles: el navegador, la **CDN**, la aplicación (**Redis**, **Memcached**) y la propia base de datos.

---

## Cache-aside, el patrón más común

```text
1. La app busca en la caché.
2a. Si está (HIT) → la devuelve. Rapidísimo.
2b. Si no está (MISS) → la lee de la BD,
    la guarda en la caché y la devuelve.
```

```python
cache = {}
consultas_a_bd = 0

def obtener_usuario(id):
    global consultas_a_bd
    if id in cache:
        return cache[id]
    consultas_a_bd += 1
    usuario = {"id": id, "nombre": f"usuario{id}"}   # simula la BD
    cache[id] = usuario
    return usuario

for id in [1, 2, 1, 1, 3, 2]:
    obtener_usuario(id)
print("consultas a la BD:", consultas_a_bd, "de 6 peticiones")
```

```out
consultas a la BD: 3 de 6 peticiones
```

---

## ¿Qué se expulsa cuando se llena?

La memoria es limitada. Cuando la caché se llena, hay que expulsar algo:

- **LRU** (*Least Recently Used*): el que lleva más tiempo sin usarse. La más común.
- **LFU** (*Least Frequently Used*): el que menos veces se ha usado.
- **TTL**: cada dato caduca tras un tiempo, se use o no.

```python
from functools import lru_cache

@lru_cache(maxsize=2)
def cuadrado(n):
    return n * n

cuadrado(1); cuadrado(2); cuadrado(1); cuadrado(3)   # el 3 expulsa al 2
print(cuadrado.cache_info().hits, cuadrado.cache_info().misses)
```

```out
1 3
```

---

## Los problemas de la caché

> «Solo hay dos cosas difíciles en informática: invalidar la caché y ponerle nombre a las cosas.»

- **Datos obsoletos**: si el dato cambia en la BD, la caché puede seguir dando el viejo. Soluciones: TTL corto, o **borrar la entrada** al actualizar el dato.
- **Estampida** (*cache stampede*): una clave muy popular caduca y miles de peticiones van a la vez a la BD. Solución: que solo una regenere el dato y las demás esperen, o renovar antes de que caduque.
- **Tasa de aciertos** (*hit ratio*): si casi todo es MISS, la caché solo añade complejidad.

!> No caches datos donde un valor antiguo sea inaceptable (el saldo antes de un pago) sin pensar muy bien la invalidación.

---

## Resumen

- Caché = copia rápida de datos caros.
- **Cache-aside**: mirar en caché, si falla ir a la BD y guardar.
- Expulsión: LRU, LFU, TTL.
- Riesgos: datos obsoletos y estampidas.

?> en casi cualquier entrevista de diseño la caché aparece. Justifícala con la proporción lecturas/escrituras y di qué estrategia de invalidación usarías.

=== sd-db ===

## La idea: elegir el almacén adecuado

No todas las bases de datos son iguales: cada tipo está optimizado para un uso.

| Tipo | Ejemplos | Ideal para |
|---|---|---|
| Relacional (SQL) | PostgreSQL, MySQL | Datos relacionados, transacciones. **La opción por defecto** |
| Clave-valor | Redis, DynamoDB | Acceso rapidísimo por clave, caché, sesiones |
| Documentos | MongoDB | Datos con estructura flexible |
| Columnar | Cassandra | Escrituras masivas y distribuidas |
| Búsqueda | Elasticsearch | Búsqueda de texto completo |
| Series temporales | InfluxDB, Prometheus | Métricas a lo largo del tiempo |

> Empieza con una base de datos relacional salvo que tengas una razón concreta: resuelve el 90 % de los casos.

---

## Escalar la base de datos, paso a paso

La base de datos suele ser el primer cuello de botella. Las soluciones, de la más simple a la más compleja:

1. **Índices y consultas bien hechas**. A menudo basta con eso.
2. **Caché** delante de la BD.
3. **Réplicas de lectura**: un servidor **líder** recibe las escrituras y las copia a varios **seguidores**, que atienden las lecturas.
4. **Particionado** (*sharding*): repartir los datos entre varias bases de datos.

```text
           escrituras
app ─────────────────► líder
  │                     │ copia
  └──── lecturas ──► réplica 1, réplica 2
```

!> Las réplicas se actualizan con un pequeño retraso (*replication lag*): si escribes y lees al instante de una réplica, puedes no ver tu propio cambio.

---

## Sharding: repartir los datos

Cuando los datos no caben en una máquina o las escrituras la saturan, se reparten por una **clave de partición**:

```python
import hashlib

def shard_de(usuario_id, num_shards=4):
    h = int(hashlib.md5(str(usuario_id).encode()).hexdigest(), 16)
    return h % num_shards

reparto = [0, 0, 0, 0]
for uid in range(10_000):
    reparto[shard_de(uid)] += 1
print(reparto)
```

```out
[2518, 2460, 2474, 2548]
```

Un **hash** de la clave reparte de forma uniforme. Elegir mal la clave crea **puntos calientes**: por ejemplo, particionar por país mete a la mitad de tus usuarios en el mismo shard.

---

## Hashing consistente

Con `hash % N`, si pasas de 4 a 5 servidores casi **todas** las claves cambian de sitio. El **hashing consistente** coloca servidores y claves en un anillo: al añadir un servidor, solo se mueve una pequeña fracción de las claves.

Otras dificultades del sharding: las consultas que cruzan shards (JOINs) y las transacciones entre shards son mucho más complicadas. Por eso es el **último** recurso.

---

## Resumen

- Relacional por defecto; otros tipos para casos concretos.
- Escalar: índices → caché → réplicas de lectura → sharding.
- Réplicas: retraso de replicación. Sharding: buena clave de partición y hashing consistente.

=== sd-cap ===

## La idea: cuando la red se parte

Cuando tus datos viven en **varias máquinas** (un sistema distribuido), tarde o temprano la red entre ellas fallará: es una **partición**. Ese momento obliga a elegir.

Imagina dos cajeros automáticos que comparten tu saldo y pierden la conexión entre ellos. Si sacas dinero en uno:

- **Opción A**: los cajeros se niegan a operar hasta reconectarse. Datos siempre correctos, pero no disponibles. → **Consistencia (C)**.
- **Opción B**: ambos siguen funcionando y luego se reconcilian. Siempre disponibles, pero podrían permitir sacar el dinero dos veces. → **Disponibilidad (A)**.

---

## El teorema CAP

Un sistema distribuido, **durante una partición** (P), debe elegir entre:

- **C**onsistencia: todos ven el dato más reciente (o reciben un error).
- **A** (disponibilidad): todos reciben respuesta, aunque pueda ser antigua.

| Elige | Ejemplos | Cuándo |
|---|---|---|
| **CP** | etcd, ZooKeeper, bases bancarias | El dato incorrecto es inaceptable |
| **AP** | Cassandra, DynamoDB, DNS | Mejor responder algo que no responder |

> CAP no dice que siempre sacrifiques algo: sin particiones puedes tener ambas. La elección es solo **cuando la red falla**.

---

## Niveles de consistencia

Entre «perfecta» y «ninguna» hay grados:

- **Fuerte**: el sistema se comporta como si hubiera una sola copia. Lees siempre lo último.
- **Eventual**: si dejan de llegar cambios, todas las copias **acaban** coincidiendo. Un «me gusta» puede tardar unos segundos en verse en todo el mundo, y no pasa nada.
- **Lee tus propias escrituras**: tú siempre ves tus cambios, aunque otros tarden un poco.

```text
Saldo bancario, stock, reservas  → fuerte
Likes, visitas, feed             → eventual
Tu perfil tras editarlo          → lee tus escrituras
```

---

## Consenso: ponerse de acuerdo

¿Cómo deciden varias máquinas cuál es el valor correcto, o quién es el líder? Con algoritmos de **consenso** como **Raft** o **Paxos**: una decisión es válida cuando la acepta una **mayoría** (**quórum**).

```python
for nodos in [3, 5, 7]:
    quorum = nodos // 2 + 1
    print(f"{nodos} nodos: quórum {quorum}, toleran {nodos - quorum} caídas")
```

```out
3 nodos: quórum 2, toleran 1 caídas
5 nodos: quórum 3, toleran 2 caídas
7 nodos: quórum 4, toleran 3 caídas
```

Por eso los clústeres de consenso tienen un número **impar** de nodos.

---

## Resumen

- Durante una partición: consistencia **o** disponibilidad.
- CP para dinero y reservas; AP para likes y contenido.
- Consistencia fuerte, eventual y «lee tus escrituras».
- Consenso por mayoría: con 2f+1 nodos se toleran f fallos.

=== sd-queue ===

## La idea: dejar un recado en vez de esperar

Cuando te registras en una web, el sistema tiene que: crear tu cuenta, enviar un email de bienvenida, generar tu avatar, avisar al equipo de ventas… Si hiciera todo **antes** de responderte, tardarías varios segundos.

Con una **cola de mensajes**, el servidor crea la cuenta, **deja recados** en una cola («enviar email a Ana») y te responde al instante. Otros procesos (**workers**) recogen los recados y los hacen a su ritmo.

```text
API ──► [ cola: email, avatar, ventas ] ──► workers
```

---

## Qué ganas

- **Respuestas rápidas**: el usuario no espera al trabajo pesado.
- **Absorber picos**: si llegan 10 000 pedidos de golpe, la cola los guarda y los workers los procesan poco a poco.
- **Desacoplar**: quien produce no necesita saber quién consume ni que esté disponible en ese momento.
- **Reintentos**: si un worker falla, el mensaje vuelve a la cola.

```python
from collections import deque

cola = deque()
for pedido in ["p1", "p2", "p3"]:
    cola.append(pedido)                 # la API encola y responde
print("respondido al usuario; en cola:", len(cola))
while cola:
    print("worker procesa", cola.popleft())
```

```out
respondido al usuario; en cola: 3
worker procesa p1
worker procesa p2
worker procesa p3
```

---

## Entregas duplicadas e idempotencia

La mayoría de colas garantizan entrega **al menos una vez**: si un worker procesa el mensaje pero se cae antes de confirmarlo, la cola lo vuelve a entregar. Así que un mensaje **puede llegar dos veces**.

Por eso los consumidores deben ser **idempotentes**: procesar dos veces el mismo mensaje debe dar el mismo resultado que una.

```python
procesados = set()

def cobrar(mensaje):
    if mensaje["id"] in procesados:
        return "ya cobrado, se ignora"
    procesados.add(mensaje["id"])
    return f"cobrados {mensaje['importe']} €"

m = {"id": "pago-42", "importe": 30}
print(cobrar(m))
print(cobrar(m))    # llega duplicado
```

```out
cobrados 30 €
ya cobrado, se ignora
```

Los mensajes que fallan una y otra vez se apartan a una **dead-letter queue** para revisarlos.

---

## Colas, pub/sub y Kafka

- **Cola de tareas** (RabbitMQ, SQS): cada mensaje lo procesa **un** worker.
- **Pub/Sub**: un evento («pedido pagado») lo reciben **todos** los suscriptores (email, stock, puntos).
- **Kafka**: un **registro de eventos** persistente y particionado. Cada consumidor lleva su posición (*offset*) y puede releer el historial. El orden se garantiza **dentro de una partición**, así que los eventos de un mismo usuario se envían a la misma.

Patrones avanzados: **outbox** (guardar el evento en la misma transacción que el cambio en la BD), **saga** (transacciones entre servicios con pasos de compensación) y **event sourcing** (el estado es la suma de todos los eventos).

---

## Resumen

- Las colas desacoplan, absorben picos y aceleran las respuestas.
- Entrega «al menos una vez» → consumidores **idempotentes**.
- Dead-letter queue para los mensajes que fallan.
- Cola (un consumidor) vs. pub/sub (todos) vs. Kafka (registro persistente).

=== sd-api ===

## La idea: un contrato

Una **API** es el contrato entre tu servicio y quien lo usa (una app móvil, otra empresa, otro equipo). Una vez publicada, **cambiarla rompe** a sus clientes. Por eso se diseña con cuidado.

Tres estilos principales:

| Estilo | Ventaja | Inconveniente |
|---|---|---|
| **REST** | Simple, universal, cacheable | A veces pides de más o de menos |
| **GraphQL** | El cliente pide justo los campos que necesita | Más complejo en el servidor |
| **gRPC** | Binario, tipado, muy rápido | Menos cómodo desde el navegador |

---

## Paginar listas grandes

Nunca devuelvas «todos los pedidos»: pueden ser millones. Hay dos formas de paginar:

- **Offset**: `?page=500&limit=20`. Simple, pero la base de datos tiene que recorrer y descartar 10 000 filas para llegar ahí, y si alguien inserta un registro, se ven duplicados.
- **Cursor**: `?after=pedido_9871&limit=20`. La consulta es `WHERE id > 9871 LIMIT 20`, que usa el índice y es igual de rápida en la página 1 que en la 10 000.

```python
pedidos = list(range(1, 101))

def pagina(despues_de, limite=3):
    items = [p for p in pedidos if p > despues_de][:limite]
    return items, (items[-1] if items else None)

items, cursor = pagina(0)
print(items, cursor)
items, cursor = pagina(cursor)
print(items, cursor)
```

```out
[1, 2, 3] 3
[4, 5, 6] 6
```

---

## Evolucionar sin romper

- **Añadir** campos opcionales: seguro, los clientes antiguos los ignoran.
- **Quitar o renombrar** campos, o cambiar tipos: rompe. Hazlo en una **versión nueva** (`/v2/...`) y depreca la antigua con tiempo.
- Documenta con **OpenAPI**: genera documentación y clientes automáticamente.

**Protecciones** de una API pública:

- **Autenticación** y permisos por recurso.
- **Limitación de peticiones** (*rate limiting*): responde `429 Too Many Requests` con `Retry-After`.
- **Idempotencia** en los POST sensibles con una cabecera `Idempotency-Key`: si el cliente reintenta un pago, no se cobra dos veces.

---

## Del lado del cliente

Quien llama a otra API debe protegerse de sus fallos:

- **Timeouts** en todas las llamadas.
- **Reintentos con backoff exponencial y jitter** (esperas de 1 s, 2 s, 4 s… con algo de azar).
- **Circuit breaker**: tras varios fallos seguidos, deja de llamar un rato y falla rápido, en lugar de saturar al servicio caído.

```python
import random

def espera(intento, base=1.0, maximo=30.0):
    return min(maximo, base * 2 ** intento) * random.uniform(0.5, 1.0)

random.seed(1)
print([round(espera(i), 2) for i in range(5)])
```

```out
[0.57, 1.85, 3.53, 5.02, 11.96]
```

---

## Resumen

- REST por defecto; GraphQL para clientes con necesidades variadas; gRPC entre servicios.
- Pagina con **cursor** en tablas grandes.
- Cambios compatibles: añadir sí, quitar no; versiona lo incompatible.
- Rate limiting, idempotencia, timeouts, backoff y circuit breaker.

=== sd-mono ===

## La idea: una casa o un barrio

Un **monolito** es una sola aplicación que contiene todo: usuarios, pedidos, pagos, notificaciones. Se despliega de una vez.

Los **microservicios** dividen el sistema en **servicios pequeños e independientes**, cada uno con su propia base de datos, que se comunican por la red y se despliegan por separado.

> Un monolito es como una casa grande: todo a mano, pero reformar la cocina afecta a toda la casa. Los microservicios son un barrio: cada casa es independiente, pero ir de una a otra requiere salir a la calle.

---

## Comparación honesta

| | Monolito | Microservicios |
|---|---|---|
| Empezar | Rápido y simple | Lento: mucha infraestructura |
| Despliegue | Uno, todo junto | Muchos, independientes |
| Escalado | Todo junto | Cada servicio por separado |
| Fallos | Una llamada es una función | Una llamada puede fallar por red |
| Datos | Transacciones simples | Consistencia eventual, sagas |
| Equipos | Pocos | Muchos, autónomos |
| Depurar | Fácil | Necesita trazas distribuidas |

---

## Cuándo tiene sentido dividir

Los microservicios resuelven **problemas de organización** más que técnicos: permiten que 20 equipos trabajen y desplieguen sin pisarse. Su coste es enorme: red, fallos parciales, observabilidad, despliegues, consistencia de datos.

Recomendación habitual:

1. Empieza con un **monolito modular**: un solo despliegue, pero con módulos bien separados (pedidos no toca la base de datos de usuarios directamente).
2. Extrae un servicio cuando haya una **razón concreta**: un módulo con necesidades de escala muy distintas, o un equipo que necesita desplegar a su ritmo.
3. Corta por **dominios de negocio** (pagos, catálogo, envíos), no por capas técnicas.

!> El peor resultado es un **monolito distribuido**: microservicios tan acoplados que hay que desplegarlos todos juntos. Tienes lo malo de ambos mundos.

---

## Comunicación entre servicios

- **Síncrona** (HTTP/gRPC): «te pregunto y espero». Simple, pero si el otro cae, tú también fallas.
- **Asíncrona** (eventos y colas): «publico que pasó algo y sigo». Más resistente, pero más difícil de seguir.

Cada servicio debe tener **su propia base de datos**: compartir una base de datos entre servicios vuelve a acoplarlos.

---

## Resumen

- Monolito: simple; microservicios: independencia a cambio de complejidad.
- Empieza con un **monolito modular**; divide por dominios cuando haya un motivo.
- Cada servicio, su base de datos; prefiere eventos para desacoplar.

?> en entrevistas, decir «empezaría con un monolito modular y extraería servicios cuando…» suena mucho más senior que proponer 15 microservicios desde el día uno.

=== sd-rel ===

## La idea: todo falla, siempre

Discos que se rompen, redes que se cortan, despliegues con bugs, centros de datos sin luz. En un sistema grande, **algo está fallando en todo momento**. La fiabilidad no consiste en evitar los fallos, sino en **diseñar para sobrevivir a ellos**.

> Werner Vogels (CTO de Amazon): «Todo falla, todo el tiempo».

---

## Técnicas para sobrevivir

- **Redundancia**: al menos dos de todo lo importante, en zonas distintas. Ningún **punto único de fallo** (SPOF).
- **Degradación elegante**: si falla algo no esencial, el resto sigue. Si caen las recomendaciones, la tienda sigue vendiendo sin ellas.
- **Timeouts y reintentos** con backoff, y **circuit breakers** para no insistir contra un servicio caído.
- **Bulkheads** (mamparos): aislar recursos para que un fallo no hunda todo, como los compartimentos estancos de un barco.
- **Limitación de carga** (*load shedding*): ante una avalancha, rechazar parte del tráfico para servir bien al resto.

```python
def recomendaciones(usuario):
    raise TimeoutError("servicio de recomendaciones caído")

def pagina_producto(usuario):
    try:
        recs = recomendaciones(usuario)
    except TimeoutError:
        recs = ["más vendidos"]          # degradación elegante
    return {"producto": "café", "recomendaciones": recs}

print(pagina_producto("ana"))
```

```out
{'producto': 'café', 'recomendaciones': ['más vendidos']}
```

---

## Desplegar sin miedo

La mayoría de caídas vienen de **cambios** (nuevas versiones, configuración). Por eso:

- **Canary**: la versión nueva recibe primero un 1–5 % del tráfico; si las métricas van bien, se amplía.
- **Feature flags**: activar o desactivar funciones sin desplegar.
- **Rollback** rápido y probado.
- **Migraciones de base de datos compatibles** con la versión anterior del código.

---

## Copias de seguridad y desastres

Dos números definen tu plan de recuperación:

- **RPO** (*Recovery Point Objective*): cuántos datos puedes **perder**. Con backups diarios, hasta 24 horas.
- **RTO** (*Recovery Time Objective*): cuánto tardas en **volver** a funcionar.

!> Un backup que nunca has restaurado **no es un backup**. Ensaya la recuperación periódicamente.

**Postmortems sin culpa**: tras un incidente, se analiza qué falló **en el sistema** (no quién tuvo la culpa) y se proponen mejoras concretas. **Chaos engineering**: provocar fallos a propósito (apagar servidores en producción, como el *Chaos Monkey* de Netflix) para descubrir debilidades antes de que lo haga la realidad.

---

## Resumen

- Diseña para el fallo: redundancia, sin puntos únicos de fallo.
- Degradación elegante, timeouts, circuit breakers, bulkheads.
- Despliegues canary, feature flags y rollback.
- RPO y RTO; backups probados; postmortems sin culpa.

=== sd-obs ===

## La idea: ver dentro del sistema

Cuando un usuario dice «va lento», necesitas responder **qué** va lento, **dónde** y **desde cuándo**. Eso es **observabilidad**: poder entender el estado interno del sistema a partir de lo que emite. Tiene tres pilares.

---

## Logs, métricas y trazas

**Logs**: registros de eventos concretos. Mejor **estructurados** (JSON) que texto libre, para poder filtrarlos:

```python
import json

evento = {"nivel": "ERROR", "servicio": "pagos", "pedido": 42,
          "mensaje": "tarjeta rechazada", "request_id": "a1b2"}
print(json.dumps(evento))
```

```out
{"nivel": "ERROR", "servicio": "pagos", "pedido": 42, "mensaje": "tarjeta rechazada", "request_id": "a1b2"}
```

**Métricas**: números agregados en el tiempo (peticiones por segundo, % de errores, uso de CPU). Baratas y perfectas para gráficas y alertas (Prometheus + Grafana).

**Trazas distribuidas**: el recorrido de **una** petición a través de varios servicios, con cuánto tardó cada tramo (OpenTelemetry, Jaeger). Imprescindibles con microservicios.

---

## Las cuatro señales de oro

Si solo puedes vigilar cuatro cosas de un servicio (según el libro de SRE de Google):

1. **Latencia**: cuánto tardan las peticiones.
2. **Tráfico**: cuántas peticiones llegan.
3. **Errores**: qué porcentaje falla.
4. **Saturación**: cómo de lleno está (CPU, memoria, colas).

---

## La media miente: percentiles

Si 99 peticiones tardan 100 ms y una tarda 10 s, la media es ~200 ms: parece aceptable, pero un usuario esperó 10 segundos. Por eso se usan **percentiles**:

```python
import statistics

tiempos = [100] * 95 + [2000] * 5
print("media:", statistics.mean(tiempos))
cortes = statistics.quantiles(tiempos, n=100)
print("p50:", cortes[49], "p99:", cortes[98])
```

```out
media: 195
p50: 100.0 p99: 2000.0
```

**p99 = 2 s** significa que el 1 % más lento tarda 2 s o más. En una página que hace 50 llamadas, casi todos los usuarios sufren alguna lenta.

---

## SLI, SLO, SLA

- **SLI** (indicador): lo que mides. «% de peticiones que responden en menos de 300 ms».
- **SLO** (objetivo): la meta interna. «99,9 % de las peticiones en menos de 300 ms».
- **SLA** (acuerdo): el compromiso con el cliente, con penalizaciones si no se cumple.

El **presupuesto de error**: un SLO del 99,9 % te deja un 0,1 % de fallos. Si sobra presupuesto, puedes lanzar cambios más rápido; si se agota, toca priorizar la estabilidad.

!> Alerta sobre **síntomas que afectan al usuario** («la tasa de errores del pago supera el 2 %»), no sobre cada métrica interna. Demasiadas alertas inútiles hacen que se ignoren las importantes.

---

## Resumen

- **Logs** estructurados, **métricas** agregadas, **trazas** por petición.
- Señales de oro: latencia, tráfico, errores, saturación.
- Usa **percentiles** (p50, p95, p99), no la media.
- SLI / SLO / SLA y presupuesto de error; alertas accionables.

=== sd-url ===

## El problema

Diseña un **acortador de URLs** como bit.ly: dada una URL larga, genera un enlace corto (`enc.de/aZ3kP9q`) que redirige a la original.

**Requisitos funcionales**: crear el enlace corto y redirigir. Opcional: caducidad, estadísticas de clics, alias personalizados.

**No funcionales**: redirección muy rápida (menos de 50 ms), alta disponibilidad, y los enlaces no deben ser fáciles de adivinar en secuencia.

---

## Estimaciones

```python
nuevas_al_mes = 100_000_000
escrituras_s = nuevas_al_mes / (30 * 86_400)
lecturas_s = escrituras_s * 100            # 100 lecturas por escritura
almacenamiento_tb = nuevas_al_mes * 12 * 5 * 500 / 1e12   # 5 años, 500 B c/u
print(round(escrituras_s), round(lecturas_s), almacenamiento_tb)
```

```out
39 3858 3.0
```

Conclusiones: ~40 escrituras/s (poco), ~4 000 lecturas/s (muchas, y picos ×3) y unos 3 TB en 5 años. Es un sistema **de lectura intensiva**: la caché será clave.

---

## El código corto

Usamos **base62** (`0-9`, `a-z`, `A-Z`). Con 7 caracteres hay 62⁷ ≈ **3,5 billones** de combinaciones: suficiente para siglos.

Opción recomendada: un **contador único** (un ID creciente) convertido a base62. No hay colisiones. Para no depender de un único contador, cada servidor reserva **rangos** de IDs (el servidor A usa del 1 al 1 000 000, el B del siguiente millón…).

```python
ALFABETO = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

def base62(n):
    codigo = ""
    while n:
        n, resto = divmod(n, 62)
        codigo = ALFABETO[resto] + codigo
    return codigo or "0"

print(base62(125), base62(3_521_614_606_207), len(base62(3_521_614_606_207)))
```

```out
21 ZZZZZZZ 7
```

---

## La arquitectura

```text
usuario ─► balanceador ─► servidores (sin estado)
                              │
                     ┌────────┴────────┐
                   caché (Redis)     BD clave-valor
                   códigos calientes  código → URL
```

- **Crear**: `POST /v1/urls {url}` → genera el código, lo guarda y lo devuelve.
- **Redirigir**: `GET /{codigo}` → busca en la caché; si no está, en la BD; responde con una redirección.
- **301 o 302**: un **301** (permanente) lo cachea el navegador y no vuelve a pasar por ti (menos carga, pero pierdes las estadísticas). Un **302** (temporal) pasa siempre por ti: permite contar clics.

---

## Profundizar

- **Estadísticas**: no las escribas en la petición de redirección (la ralentizaría); envía un evento a una **cola** y procésalo aparte.
- **Base de datos**: el acceso es siempre por código, así que una **clave-valor** (DynamoDB, Cassandra) o una relacional particionada por el código funcionan bien.
- **Abuso**: limitación de peticiones al crear y detección de URLs maliciosas.
- **Caducidad**: TTL en la BD y en la caché.

?> en la entrevista, recorre este orden: requisitos → estimaciones → API → generación del código → arquitectura → caché y BD → estadísticas y abuso.

=== sd-chat ===

## El problema

Diseña un **chat** como WhatsApp o Slack: mensajes 1 a 1 y en grupo, en tiempo real, con estado «en línea» e historial. Y, de paso, el **feed** de una red social.

Requisitos no funcionales del chat: latencia muy baja, **no perder mensajes**, orden correcto dentro de cada conversación y soportar millones de usuarios conectados a la vez.

---

## Conexiones en tiempo real

Cada cliente mantiene un **WebSocket** abierto con un **servidor de conexiones** (*gateway*). Con millones de usuarios hay cientos de gateways, así que hay que saber **en cuál está cada usuario**: un servicio de **presencia** guarda «usuario → gateway» en Redis.

```text
Ana ═WS═ gateway 1 ─┐
                    ├─► servicio de mensajes ─► BD
Luis ═WS═ gateway 7 ─┘          │
                         presencia (Redis)
```

---

## El viaje de un mensaje

1. Ana envía el mensaje por su WebSocket.
2. El servicio de mensajes lo **guarda primero** de forma duradera (así no se pierde aunque algo falle después) y le asigna un ID ordenable.
3. Consulta la presencia: si Luis está conectado, lo envía a su gateway; si no, le manda una **notificación push** y el mensaje lo espera.
4. Luis confirma la recepción (✓✓) y la lectura (azul). Las confirmaciones son idempotentes.

**Almacenamiento**: particionado por **ID de conversación**, con los mensajes ordenados dentro. Bases como Cassandra encajan muy bien para este patrón de «escribir mucho y leer por conversación».

**IDs ordenables**: un esquema tipo *Snowflake* combina tiempo + número de servidor + secuencia, así los IDs son únicos y se ordenan por fecha sin coordinarse.

---

## El feed: dos estrategias

¿Cómo se construye «lo último de las personas que sigues»?

- **Fan-out al escribir** (*push*): cuando alguien publica, se añade el post al feed precalculado de **cada** seguidor. Leer es instantáneo. Pero una cuenta con 50 millones de seguidores provoca 50 millones de escrituras.
- **Fan-out al leer** (*pull*): al abrir la app, se buscan los posts recientes de cada persona que sigues y se mezclan. Escribir es barato, leer es caro.
- **Híbrido** (lo que hacen las redes reales): push para cuentas normales y pull para las celebridades.

```python
import heapq

seguidos = {
    "ana": [(10, "ana: hola"), (3, "ana: café")],
    "luis": [(8, "luis: gol"), (1, "luis: lunes")],
}
recientes = heapq.nlargest(3, (p for posts in seguidos.values() for p in posts))
print([texto for _, texto in recientes])
```

```out
['ana: hola', 'luis: gol', 'ana: café']
```

---

## Resumen

- Chat: WebSockets en gateways, servicio de presencia, guardar antes de entregar, push si está desconectado.
- Datos particionados por conversación; IDs ordenables tipo Snowflake.
- Feed: fan-out al escribir, al leer, o híbrido para celebridades.

?> estos dos casos (chat y feed) son de las preguntas de diseño más frecuentes en empresas grandes. Practica contarlos en 30 minutos.
