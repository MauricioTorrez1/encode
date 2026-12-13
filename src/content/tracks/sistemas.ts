import theory from '../theory/sistemas.md?raw'
import { as, ask, code, lesson, match, mc, num, order, predict, tf, track, unit, withTheory } from '../dsl'

type D = Parameters<typeof as>[1]
const py = <T extends D>(e: T): T => as('python', e)

export default withTheory(track('sistemas', undefined, [
  unit('sd1', 'Bloques de construcción', 'intermedio', 'Requisitos, estimaciones, escalado, caché y bases de datos: el vocabulario del diseño de sistemas.', [
    lesson('sd-req', 'Requisitos y estimaciones', '', [
      mc('¿Cuál es un requisito NO funcional?', ['«El 99 % de las peticiones debe responder en menos de 200 ms»', '«El usuario puede subir una foto»', '«El usuario puede iniciar sesión»', '«El sistema envía un email al registrarse»'], 'Los no funcionales describen cualidades: latencia, disponibilidad, escala…'),
      num('Si un servicio recibe 100 millones de peticiones al día, ¿cuántas por segundo son aproximadamente, en media? (redondea a la centena)', 1200, '10⁸ / 86 400 ≈ 1 157 ≈ 1 200.', 0.15),
      num('¿Cuántos GB se escriben al día si recibes 10 millones de registros de 1 KB?', 10, '10⁷ × 1 KB = 10 GB.'),
      match('Empareja cada disponibilidad con la caída máxima anual aproximada', [
        ['99 %', '≈ 3,65 días'],
        ['99,9 %', '≈ 8,8 horas'],
        ['99,99 %', '≈ 52 minutos'],
        ['99,999 %', '≈ 5 minutos'],
      ]),
      mc('Estás en una entrevista y te piden «diseña un servicio de chat». ¿Qué haces primero?', ['Aclarar requisitos, alcance y escala con preguntas', 'Dibujar directamente los microservicios', 'Elegir la base de datos', 'Hablar de Kubernetes'], 'Sin requisitos claros es imposible justificar decisiones.'),
      tf('Para estimar la carga de pico conviene multiplicar la media por un factor (p. ej. 2–5×).', true, 'El tráfico no es uniforme: dimensiona para los picos, no para la media.'),
      ask('¿Cuántas horas de caída al año tolera aproximadamente un 99,9 % de disponibilidad? (número entero más cercano)', ['9', '8', '8.8', '8,8'], '0,1 % de 8 760 h = 8,76 h.'),
    ]),

    lesson('sd-scale', 'Escalado y balanceo', '', [
      mc('¿Qué requisito debe cumplir una aplicación para escalar horizontalmente con facilidad?', ['Ser sin estado: el estado vive fuera de las instancias', 'Estar escrita en C', 'Usar un único servidor', 'No tener base de datos'], 'Si cada instancia guarda sesiones en memoria, las peticiones del mismo usuario deben ir siempre a la misma.'),
      match('Empareja cada algoritmo de balanceo con su descripción', [
        ['Round-robin', 'Reparte por turnos'],
        ['Menos conexiones', 'Elige la instancia con menos conexiones activas'],
        ['Hash de IP', 'Mismo cliente → misma instancia'],
        ['Ponderado', 'Más tráfico a los servidores más potentes'],
      ]),
      mc('Tu API es lenta por una consulta SQL sin índice. ¿Qué es lo más adecuado?', ['Crear el índice antes de añadir servidores', 'Duplicar los servidores', 'Cambiar de lenguaje', 'Aumentar el timeout'], 'Escalar sin diagnosticar es caro y a veces inútil.'),
      mc('¿Para qué sirven los *health checks* de un balanceador?', ['Detectar instancias caídas y dejar de enviarles tráfico', 'Cifrar las peticiones', 'Contar visitas', 'Elegir el idioma'], 'Permiten tolerar fallos sin intervención humana.'),
      tf('El escalado vertical elimina el punto único de fallo.', false, 'Una sola máquina, por potente que sea, sigue siendo un punto único de fallo.'),
      mc('Un usuario inicia sesión en una instancia y la siguiente petición va a otra. ¿Cómo evitas que pierda la sesión?', ['Guardar las sesiones en un almacén compartido (p. ej. Redis) o usar tokens', 'Pedirle que inicie sesión de nuevo', 'Usar un solo servidor para siempre', 'Desactivar el balanceador'], 'Es la clave de una arquitectura sin estado.'),
    ]),

    lesson('sd-cache', 'Caché', '', [
      py(predict(`from collections import OrderedDict

class LRU:
    def __init__(self, capacidad):
        self.cap, self.d = capacidad, OrderedDict()

    def get(self, k):
        if k not in self.d:
            return None
        self.d.move_to_end(k)
        return self.d[k]

    def put(self, k, v):
        self.d[k] = v
        self.d.move_to_end(k)
        if len(self.d) > self.cap:
            self.d.popitem(last=False)

c = LRU(2)
c.put("a", 1); c.put("b", 2)
c.get("a")
c.put("c", 3)
print(c.get("a"), c.get("b"), c.get("c"))`, '1 None 3', 'Al insertar `c`, se expulsa la clave menos usada recientemente: `b`.')),
      mc('En *cache-aside*, ¿qué hace la aplicación ante un *miss*?', ['Lee de la base de datos y rellena la caché', 'Devuelve un error', 'Borra la caché', 'Escribe solo en la caché'], 'La aplicación controla la caché; la BD sigue siendo la fuente de verdad.'),
      match('Empareja cada estrategia con su descripción', [
        ['Write-through', 'Se escribe a la vez en la caché y en la BD'],
        ['Write-back', 'Se escribe en caché y se vuelca a la BD después'],
        ['Cache-aside', 'La aplicación consulta y rellena la caché'],
        ['TTL', 'Los datos caducan tras un tiempo'],
      ]),
      mc('Un recurso muy popular caduca en la caché y miles de peticiones llegan a la vez a la BD. ¿Cómo se llama el problema?', ['Cache stampede', 'Cache hit', 'Write-through', 'Sharding'], 'Se mitiga con *single-flight*, TTL con *jitter* o refresco anticipado.'),
      num('Una caché tiene 900 aciertos y 100 fallos. ¿Qué porcentaje de aciertos (hit ratio) tiene?', 90, '900 / 1000 = 90 %.'),
      tf('Cachear siempre mejora un sistema sin ningún riesgo.', false, 'Introduce datos obsoletos y complejidad de invalidación: úsala donde la lectura sea cara y el dato tolere cierta antigüedad.'),
    ]),

    lesson('sd-db', 'Bases de datos a escala', '', [
      mc('Tu aplicación tiene muchas más lecturas que escrituras. ¿Qué técnica usas primero para escalar la base de datos?', ['Réplicas de lectura', 'Sharding inmediato', 'Cambiar a NoSQL', 'Eliminar los índices'], 'Es más sencillo que el particionado, aunque hay retraso de replicación.'),
      mc('¿Qué riesgo tiene particionar una tabla de usuarios por la primera letra del apellido?', ['Reparto desigual: algunos nodos reciben mucha más carga (puntos calientes)', 'No se puede consultar', 'Pierde las transacciones siempre', 'Ninguno'], 'Una buena clave reparte uniformemente (p. ej. un hash del ID).'),
      match('Empareja cada tipo de base de datos con su caso típico', [
        ['PostgreSQL', 'Datos relacionales con transacciones'],
        ['Redis', 'Caché y estructuras clave-valor en memoria'],
        ['Elasticsearch', 'Búsqueda de texto completo'],
        ['InfluxDB', 'Series temporales y métricas'],
      ]),
      mc('Escribes un dato en el líder y lo lees inmediatamente de una réplica, pero no aparece. ¿Por qué?', ['Retraso de replicación (*replication lag*)', 'La réplica está rota siempre', 'Los datos se cifraron', 'La BD no admite lecturas'], 'La replicación asíncrona ofrece consistencia eventual en las réplicas.'),
      mc('¿Qué problema reduce el hashing consistente?', ['Mover muchos datos al añadir o quitar nodos', 'La falta de índices', 'Los ataques de inyección', 'La latencia de DNS'], 'Solo se reubica una fracción de claves, no casi todas.'),
      tf('Un sistema relacional no puede escalar nunca más allá de un servidor.', false, 'Con réplicas, particionado y bases distribuidas (CockroachDB, Spanner, Vitess) puede escalar enormemente.'),
    ]),
  ]),

  unit('sd2', 'Sistemas distribuidos', 'avanzado', 'Consistencia, mensajería, APIs y arquitectura: las decisiones que definen un sistema grande.', [
    lesson('sd-cap', 'CAP y consistencia', '', [
      mc('Hay una partición de red entre dos centros de datos. Si el sistema decide seguir respondiendo en ambos lados aceptando divergencias, ¿qué ha elegido?', ['Disponibilidad (AP)', 'Consistencia (CP)', 'Particiones', 'Ninguna'], 'Después tendrá que reconciliar los datos.'),
      match('Empareja cada sistema con su tendencia CAP típica', [
        ['etcd / ZooKeeper', 'CP: consistencia ante todo'],
        ['Cassandra', 'AP: disponibilidad, consistencia eventual'],
        ['Una BD relacional en un solo nodo', 'No es un sistema distribuido: no aplica la partición'],
      ]),
      num('Un clúster Raft tiene 5 nodos. ¿Cuántos fallos puede tolerar manteniendo el quórum?', 2, 'El quórum es 3 de 5 (más de la mitad): se toleran 2 caídas.'),
      mc('¿Qué significa consistencia eventual?', ['Si dejan de llegar escrituras, todas las réplicas acaban teniendo el mismo valor', 'Los datos nunca coinciden', 'Todas las lecturas ven el último valor', 'Las escrituras se pierden'], 'Es el modelo de muchos sistemas de alta disponibilidad.'),
      mc('Un saldo bancario necesita que nunca se vea un valor incorrecto. ¿Qué modelo prefieres?', ['Consistencia fuerte', 'Consistencia eventual', 'Ninguna consistencia', 'Caché de 1 hora'], 'Para dinero y reservas de stock se acepta menor disponibilidad a cambio de corrección.'),
      tf('CAP dice que un sistema siempre debe sacrificar una de las tres propiedades en todo momento.', false, 'Solo debes elegir entre C y A *durante una partición*; sin ella puedes tener ambas.'),
    ]),

    lesson('sd-queue', 'Colas y eventos', '', [
      mc('Un consumidor puede recibir el mismo mensaje dos veces. ¿Qué propiedad debe tener?', ['Idempotencia', 'Alta latencia', 'Ser síncrono', 'Usar HTTP'], 'Procesarlo dos veces debe dar el mismo resultado que una.'),
      mc('¿Para qué sirve una dead-letter queue?', ['Apartar los mensajes que fallan repetidamente para analizarlos', 'Acelerar la cola', 'Cifrar mensajes', 'Borrar la cola'], 'Evita que un mensaje «venenoso» bloquee el procesamiento.'),
      match('Empareja cada patrón con su finalidad', [
        ['Saga', 'Coordinar una transacción distribuida con pasos compensatorios'],
        ['Outbox', 'Publicar eventos de forma atómica con el cambio en la BD'],
        ['Event sourcing', 'Guardar los eventos como fuente de verdad del estado'],
        ['CQRS', 'Separar el modelo de escritura del de lectura'],
      ]),
      mc('Tu web envía un email de bienvenida al registrarse y el proveedor tarda 2 s. ¿Qué haces?', ['Encolar el trabajo y responder al usuario enseguida', 'Esperar a que acabe el email antes de responder', 'Enviarlo en el navegador', 'Quitar el email'], 'El trabajo pesado o no crítico va a una cola.'),
      mc('En Kafka, ¿dónde se garantiza el orden de los mensajes?', ['Dentro de una misma partición', 'En todo el topic', 'Nunca', 'Entre consumidores distintos'], 'Por eso se usa la clave (p. ej. el ID de usuario) para enviar eventos relacionados a la misma partición.'),
      tf('Con las colas, productor y consumidor deben estar disponibles al mismo tiempo.', false, 'Es justo lo contrario: la cola desacopla en el tiempo.'),
    ]),

    lesson('sd-api', 'Diseño de APIs', '', [
      mc('Una tabla tiene 100 millones de filas y los usuarios paginan sin parar. ¿Qué paginación es mejor?', ['Por cursor (`WHERE id > último_id LIMIT 20`)', 'Por offset (`OFFSET 50000000`)', 'Devolver todo', 'Paginar en el cliente'], 'El offset obliga a la BD a recorrer y descartar filas; el cursor usa el índice.'),
      mc('¿Qué cambio es **compatible hacia atrás** en una API?', ['Añadir un campo opcional a la respuesta', 'Renombrar un campo', 'Eliminar un campo', 'Cambiar un tipo de dato'], 'Los clientes antiguos ignoran los campos nuevos.'),
      match('Empareja cada estilo de API con su ventaja principal', [
        ['REST', 'Simplicidad y amplio soporte'],
        ['GraphQL', 'El cliente elige exactamente los campos que necesita'],
        ['gRPC', 'Eficiencia y tipado entre servicios'],
      ]),
      mc('¿Qué hace un *circuit breaker*?', ['Deja de llamar a un servicio que falla para no sobrecargarlo y falla rápido', 'Cifra las llamadas', 'Reintenta sin límite', 'Balancea la carga'], 'Se «abre» tras varios fallos y prueba de nuevo pasado un tiempo.'),
      ask('¿Qué código HTTP devuelve una API que supera el límite de peticiones permitido?', ['429'], 'Idealmente con la cabecera `Retry-After`.'),
      tf('Es seguro eliminar un campo de una respuesta si «casi nadie» lo usa.', false, 'Cualquier cliente que dependa de él se romperá: depreca primero y anuncia la retirada con una nueva versión.'),
    ]),

    lesson('sd-mono', 'Monolito vs. microservicios', '', [
      mc('Una startup de 4 personas construye su primer producto. ¿Qué arquitectura es más razonable?', ['Un monolito modular', 'Veinte microservicios con Kubernetes', 'Funciones sin servidor para todo, sin diseño', 'Una arquitectura distinta por cada módulo'], 'La complejidad operativa de los microservicios se paga en tiempo de un equipo pequeño.'),
      match('Empareja cada ventaja con la arquitectura donde es más clara', [
        ['Transacciones locales y depuración sencilla', 'Monolito: una sola base de datos'],
        ['Escalar cada parte por separado', 'Microservicios: escalado por servicio'],
        ['Equipos autónomos con tecnologías propias', 'Microservicios: despliegue por equipo'],
        ['Menor complejidad operativa', 'Monolito: un único despliegue'],
      ]),
      mc('Un servicio de pedidos llama a inventario y a pagos. Si pagos tarda 30 s, ¿qué debes tener?', ['Timeouts, reintentos controlados y un circuit breaker', 'Nada: funciona siempre', 'Un único servidor', 'Transacciones distribuidas inmediatas sin más'], 'En sistemas distribuidos hay que diseñar para el fallo parcial.'),
      mc('¿Qué es un monolito distribuido?', ['Microservicios tan acoplados que deben desplegarse juntos: lo peor de ambos mundos', 'Un monolito en varias zonas', 'Un monolito con réplicas', 'Un servicio sin estado'], 'Señal de que los límites entre servicios están mal trazados.'),
      mc('Quieres dividir un monolito. ¿Por dónde cortas?', ['Por dominios de negocio (contextos delimitados)', 'Por capas técnicas (todos los controladores, todos los repositorios)', 'Al azar', 'Por tamaño de archivo'], 'Los servicios deben alinearse con capacidades de negocio para minimizar dependencias entre ellos.'),
      tf('Los microservicios siempre mejoran el rendimiento respecto a un monolito.', false, 'Añaden llamadas de red y coste operativo; su beneficio es organizativo y de escalado selectivo.'),
    ]),
  ]),

  unit('sd3', 'Producción', 'experto', 'Fiabilidad, observabilidad y dos casos completos de diseño.', [
    lesson('sd-rel', 'Fiabilidad', '', [
      match('Empareja cada término con su significado', [
        ['RPO', 'Cantidad máxima de datos que se puede perder (en tiempo)'],
        ['RTO', 'Tiempo máximo aceptable para recuperar el servicio'],
        ['SPOF', 'Componente cuyo fallo detiene todo el sistema'],
        ['Bulkhead', 'Aislar recursos para contener fallos'],
      ]),
      mc('El servicio de recomendaciones falla. ¿Qué haría una degradación elegante?', ['Mostrar la página sin recomendaciones o con unas genéricas', 'Mostrar un error 500 en toda la web', 'Reiniciar la base de datos', 'Cerrar el sitio'], 'Lo crítico (comprar) debe seguir funcionando.'),
      mc('Tus backups se hacen cada noche, y se restauran a la primera vez que hace falta. ¿Cuál es el problema?', ['Nunca se ha probado la restauración', 'Se hacen de noche', 'Son demasiados', 'Ocupan poco'], 'Hay que ensayar periódicamente la recuperación.'),
      mc('Con backups diarios a las 02:00, un fallo a las 17:00 provoca una pérdida de datos de hasta…', ['15 horas (el RPO real)', '0 horas', '1 minuto', '1 semana'], 'El RPO real depende de la frecuencia de los backups o de la replicación.'),
      order('Ordena la respuesta ante un incidente', ['Detectar y declarar el incidente', 'Mitigar para restaurar el servicio (rollback, failover)', 'Comunicar el estado a los afectados', 'Analizar la causa raíz', 'Redactar un postmortem sin culpa y acciones de mejora']),
      tf('Un postmortem sin culpa busca identificar al responsable del error para sancionarlo.', false, 'Busca causas sistémicas y mejoras, asumiendo que las personas actuaron con la mejor información disponible.'),
    ]),

    lesson('sd-obs', 'Observabilidad', '', [
      match('Empareja cada pilar de observabilidad con su pregunta', [
        ['Logs', '¿Qué ocurrió exactamente en este evento?'],
        ['Métricas', '¿Cómo evoluciona el sistema en el tiempo?'],
        ['Trazas', '¿Por dónde pasó esta petición y dónde tardó?'],
      ]),
      mc('La latencia media es 100 ms, pero el p99 es de 4 s. ¿Qué significa?', ['El 1 % de las peticiones es muy lento y afecta a usuarios reales', 'Todo va perfecto', 'La media está mal calculada', 'Hay un error de red general'], 'Las colas largas de latencia importan, sobre todo con muchas llamadas por página.'),
      mc('¿Cuáles son las cuatro «señales de oro»?', ['Latencia, tráfico, errores y saturación', 'CPU, RAM, disco y red', 'Logs, métricas, trazas y alertas', 'Disponibilidad, coste, seguridad y rendimiento'], 'Son las que más informan del estado de un servicio de cara al usuario.'),
      mc('Quieres seguir una petición que atraviesa 6 microservicios. ¿Qué necesitas?', ['Trazas distribuidas con un identificador de correlación', 'Solo más CPU', 'Un único log', 'Reiniciar los servicios'], 'El ID de traza se propaga en cabeceras entre servicios.'),
      mc('¿Cuál es una buena alerta?', ['«La tasa de errores del checkout supera el 2 % durante 5 min»', '«La CPU del nodo 3 llegó al 71 %»', '«Se escribió un log»', '«Hoy es martes»'], 'Alerta sobre síntomas con impacto en el usuario y que requieran acción.'),
      tf('Un SLO del 100 % es una buena meta.', false, 'Es inalcanzable y caro; un SLO realista deja un presupuesto de error para innovar.'),
    ]),

    lesson('sd-url', 'Caso: acortador de URLs', '', [
      num('Con 7 caracteres base62 (62 símbolos), ¿cuántos miles de millones de códigos posibles hay aproximadamente? (redondea al entero)', 3522, '62⁷ ≈ 3 521 614 606 208 ≈ 3,5 billones = 3 522 miles de millones.', 0.02),
      py(predict(`ALFABETO = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

def a_base62(n):
    if n == 0:
        return "0"
    s = ""
    while n:
        n, r = divmod(n, 62)
        s = ALFABETO[r] + s
    return s

print(a_base62(125), a_base62(3844))`, '21 100', '125 = 2×62 + 1 → "21". 3844 = 62² → "100".')),
      mc('El servicio recibe 100 lecturas por cada escritura. ¿Qué optimización es la más rentable?', ['Una caché delante de la base de datos', 'Más servidores de escritura', 'Cifrar las URLs', 'Particionar por fecha'], 'Los códigos populares se piden una y otra vez: alto hit ratio.'),
      mc('Quieres contar los clics de cada enlace. ¿Qué redirección usas?', ['302 (temporal): el navegador vuelve a preguntar cada vez', '301 (permanente): el navegador la cachea', '200 con JavaScript', '404'], 'Con 301 muchas visitas no llegarían a tu servidor.'),
      mc('¿Cómo generarías códigos únicos sin colisiones entre varios servidores?', ['Un generador de IDs distribuido (p. ej. rangos asignados a cada servidor) convertido a base62', 'Números aleatorios sin comprobar nada', 'Usando la hora en segundos', 'El primer carácter de la URL'], 'Los rangos pre-asignados evitan coordinar en cada petición.'),
      tf('Es necesario usar una base de datos relacional con JOINs para este sistema.', false, 'El acceso es por clave (`short → url`): una BD clave-valor encaja muy bien y escala fácilmente.'),
    ]),

    lesson('sd-chat', 'Caso: chat y feed', '', [
      mc('Una celebridad con 50 millones de seguidores publica. ¿Qué estrategia de feed evita escribir 50 millones de entradas?', ['*Fan-out on read* (o un híbrido) para las cuentas muy grandes', '*Fan-out on write* siempre', 'Enviar un email a cada seguidor', 'Borrar el feed'], 'Los seguidores leen los posts de las celebridades al cargar el feed.'),
      mc('¿Qué transporte usarías para entregar mensajes de chat en tiempo real al cliente?', ['WebSocket', 'FTP', 'Polling cada hora', 'SMTP'], 'Conexión bidireccional persistente y baja latencia.'),
      order('Ordena el camino de un mensaje de chat', ['El emisor lo envía por su WebSocket', 'El servidor lo guarda de forma duradera en el log de la conversación', 'Se publica a los destinatarios conectados (o se envía una notificación push)', 'Los destinatarios confirman la entrega y la lectura']),
      mc('¿Qué clave de partición elegirías para guardar mensajes de chat?', ['El ID de la conversación', 'La fecha del mensaje', 'El primer carácter del texto', 'El tamaño del mensaje'], 'Todos los mensajes de una conversación quedan juntos, y las conversaciones se reparten entre nodos.'),
      match('Empareja cada componente con su función', [
        ['Servicio de presencia', 'Saber qué usuarios están conectados'],
        ['Cola de entrega', 'Guardar mensajes para destinatarios desconectados'],
        ['Notificación push', 'Avisar a un dispositivo sin conexión abierta'],
        ['ID tipo Snowflake', 'Generar identificadores únicos y ordenables por tiempo'],
      ]),
      code('Escribe `merge_feeds(a, b)`: fusiona dos listas ya ordenadas de (timestamp, texto) por timestamp ascendente (como el feed de dos fuentes).', `
        def merge_feeds(a, b):
            pass`, `
        def merge_feeds(a, b):
            res, i, j = [], 0, 0
            while i < len(a) and j < len(b):
                if a[i][0] <= b[j][0]:
                    res.append(a[i]); i += 1
                else:
                    res.append(b[j]); j += 1
            return res + a[i:] + b[j:]`, [['merge_feeds([(1, "a"), (4, "d")], [(2, "b"), (3, "c")])', '[(1, "a"), (2, "b"), (3, "c"), (4, "d")]'], ['merge_feeds([], [(1, "x")])', '[(1, "x")]'], ['merge_feeds([(5, "e")], [])', '[(5, "e")]']]),
    ]),
  ]),
]), theory)
