=== rd-osi ===

## La idea: enviar una carta

Cuando envías una carta, no te preocupas de cómo la clasifica correos, qué camión la lleva ni por qué carreteras va. Cada parte del sistema hace **su trabajo** y confía en las demás.

Las redes funcionan igual, organizadas en **capas**. Cada capa resuelve un problema y solo habla con la de arriba y la de abajo:

- **Aplicación**: ¿qué quieres decir? (una página web, un email).
- **Transporte**: ¿a qué programa va y llega completo? (TCP, UDP, puertos).
- **Red**: ¿a qué máquina del mundo va y por dónde? (IP, routers).
- **Enlace**: ¿cómo llega al siguiente aparato de esta red local? (Wi-Fi, Ethernet, MAC).
- **Física**: cables, luz, ondas de radio.

---

## OSI y TCP/IP

Hay dos modelos famosos. **OSI** (7 capas) es el teórico que se enseña; **TCP/IP** (4 capas) es el que se usa de verdad.

| # | OSI | TCP/IP | Ejemplos |
|---|---|---|---|
| 7 | Aplicación | Aplicación | HTTP, DNS, SSH |
| 6 | Presentación | Aplicación | TLS, codificación |
| 5 | Sesión | Aplicación | sesiones |
| 4 | Transporte | Transporte | TCP, UDP |
| 3 | Red | Internet | IP, ICMP |
| 2 | Enlace | Acceso a red | Ethernet, Wi-Fi |
| 1 | Física | Acceso a red | cables, radio |

> Regla mnemotécnica para OSI de abajo arriba: «**F**ui **E**n **R**ed **T**ras **S**aber **P**rogramar **A**plicaciones».

---

## Encapsulación: sobres dentro de sobres

Al enviar, cada capa **mete el mensaje en un sobre** con su propia información (cabecera):

```text
[ datos HTTP ]                               aplicación
[ cab. TCP | datos HTTP ]                    segmento
[ cab. IP | cab. TCP | datos HTTP ]          paquete
[ cab. Eth | cab. IP | cab. TCP | datos ]    trama
```

- La cabecera **TCP** lleva los **puertos** (qué programa).
- La cabecera **IP** lleva las **direcciones IP** (qué máquina).
- La cabecera **Ethernet** lleva las **direcciones MAC** (qué aparato de la red local).

Al recibir, cada capa abre su sobre y pasa el contenido a la de arriba.

---

## Por qué te importa como programador

Cuando algo «no conecta», las capas te dan un **método para diagnosticar**, de abajo arriba:

1. ¿Hay conexión física / Wi-Fi?
2. ¿Tengo dirección IP?
3. ¿Llego a la otra máquina? (`ping`)
4. ¿Se resuelve el nombre? (DNS)
5. ¿Está abierto el puerto? (TCP)
6. ¿Qué responde la aplicación? (HTTP)

?> «¿Qué pasa cuando escribes una URL en el navegador y pulsas Enter?» es una de las preguntas de entrevista más clásicas. Esta ruta te prepara para contestarla capa a capa.

=== rd-ip ===

## La idea: direcciones postales

Cada aparato conectado a una red necesita una **dirección** para recibir mensajes: la **dirección IP**. Una IPv4 son 4 números del 0 al 255 separados por puntos:

```text
192.168.1.37
```

Por dentro son **32 bits** (4 bytes). Igual que una dirección postal tiene «país, ciudad, calle, número», una IP tiene dos partes:

- **Red**: a qué red pertenece (como la calle).
- **Host**: qué aparato dentro de esa red (como el número de la casa).

---

## La máscara: dónde se corta

La **máscara** indica cuántos bits son de red. Se escribe en notación **CIDR** con una barra:

```text
192.168.1.37/24
└────────┘ └┘
  24 bits   8 bits
  de red    de host
```

`/24` = los primeros 24 bits son la red (`192.168.1`) y los 8 restantes identifican el aparato (`.37`). Con 8 bits hay 256 direcciones, pero dos están reservadas:

- La **primera** (`192.168.1.0`) identifica la **red**.
- La **última** (`192.168.1.255`) es el **broadcast** (mensaje para todos).

Hosts útiles = **2^(bits de host) − 2** = 254.

---

## Calcularlo con Python

El módulo `ipaddress` hace estos cálculos por ti, y sirve para comprobar los tuyos:

```python
import ipaddress

red = ipaddress.ip_network("192.168.10.77/26", strict=False)
print(red)                    # la red a la que pertenece
print(red.netmask)
print(red.broadcast_address)
print(red.num_addresses - 2)  # hosts útiles
```

```out
192.168.10.64/26
255.255.255.192
192.168.10.127
62
```

Con /26 quedan 6 bits de host → bloques de 2⁶ = 64 direcciones: 0–63, **64–127**, 128–191, 192–255. El `.77` cae en el bloque que empieza en 64.

---

## Direcciones especiales

| Rango | Uso |
|---|---|
| `10.0.0.0/8` | Privadas (redes internas grandes) |
| `172.16.0.0/12` | Privadas (de 172.16 a 172.31) |
| `192.168.0.0/16` | Privadas (casas y oficinas) |
| `127.0.0.1` | *localhost*: tu propia máquina |
| `169.254.x.x` | Autoasignada cuando falla el DHCP |

Las **IPs privadas** no salen a internet directamente: el router las traduce (NAT).

**IPv6** usa 128 bits (`2001:db8::1`) porque las IPv4 (unos 4 300 millones) se agotaron.

---

## Resumen

- IPv4 = 32 bits; parte de **red** + parte de **host**.
- `/n` = n bits de red; hosts útiles = 2^(32−n) − 2.
- Primera dirección = red; última = broadcast.
- Rangos privados: 10/8, 172.16/12, 192.168/16.

?> los ejercicios de subredes son típicos en entrevistas de redes y DevOps. Practica en el gimnasio «Subredes» hasta hacerlos de cabeza.

=== rd-dns ===

## La idea: la agenda de internet

Las máquinas se comunican con IPs (`142.250.185.78`), pero las personas recordamos nombres (`google.com`). **DNS** (*Domain Name System*) es la **agenda** que traduce nombres a IPs.

```python
import socket

print(socket.gethostbyname("localhost"))
```

```out
127.0.0.1
```

Cada vez que abres una web, tu equipo pregunta primero a DNS.

---

## Cómo se resuelve un nombre

Ningún servidor conoce todos los nombres del mundo. La búsqueda va **de lo general a lo concreto**:

```text
Tú ──► resolver (de tu operador o 8.8.8.8)
           │ 1. ¿Quién lleva «.com»?
           ├──► servidor RAÍZ
           │ 2. ¿Quién lleva «ejemplo.com»?
           ├──► servidor del TLD .com
           │ 3. ¿Qué IP tiene www.ejemplo.com?
           └──► servidor AUTORITATIVO de ejemplo.com
```

El **resolver** hace todo el trabajo y guarda la respuesta en **caché** durante el tiempo que indique el **TTL**. Por eso la segunda visita a una web es más rápida.

---

## Tipos de registros

| Registro | Para qué | Ejemplo |
|---|---|---|
| **A** | Nombre → IPv4 | `ejemplo.com → 93.184.216.34` |
| **AAAA** | Nombre → IPv6 | `→ 2606:2800::1` |
| **CNAME** | Alias de otro nombre | `www → ejemplo.com` |
| **MX** | Servidor de correo | `→ mail.ejemplo.com` |
| **TXT** | Texto libre | verificaciones, SPF, DKIM |
| **NS** | Servidores autoritativos | `→ ns1.proveedor.com` |

```bash
dig ejemplo.com A        # consultar un registro
dig ejemplo.com MX
nslookup ejemplo.com
```

---

## El TTL y las migraciones

El **TTL** (en segundos) dice cuánto tiempo se puede guardar una respuesta en caché.

- TTL alto (1 día): menos consultas, pero los cambios tardan en verse.
- TTL bajo (60 s): los cambios se propagan rápido.

!> Si vas a cambiar la IP de un servicio, **baja el TTL con antelación** (un día antes). Si no, durante horas algunos usuarios seguirán yendo a la IP antigua.

> «Siempre es DNS» es un chiste famoso entre ingenieros: una gran parte de las caídas misteriosas acaban siendo un problema de DNS.

---

## Resumen

- DNS traduce nombres a IPs: raíz → TLD → autoritativo, con caché.
- Registros A, AAAA, CNAME, MX, TXT, NS.
- El TTL controla la caché: bájalo antes de una migración.

=== rd-tcp ===

## La idea: puertos como departamentos

La IP te lleva al **edificio** (la máquina). Pero en ese edificio hay muchas oficinas: el servidor web, la base de datos, SSH… El **puerto** (un número de 0 a 65535) indica a qué **programa** va el mensaje.

| Puerto | Servicio |
|---|---|
| 22 | SSH |
| 53 | DNS |
| 80 / 443 | HTTP / HTTPS |
| 5432 | PostgreSQL |
| 3306 | MySQL |
| 6379 | Redis |

Una conexión queda identificada por **IP y puerto de origen + IP y puerto de destino**.

---

## TCP: la llamada telefónica

**TCP** es como una llamada: primero se establece la conexión, luego se habla con garantías y al final se cuelga.

Garantiza que los datos llegan **completos, sin errores y en orden**: numera cada trozo, el receptor confirma lo que recibe (**ACK**) y lo que se pierde se **reenvía**.

Antes de enviar datos, el **saludo en tres pasos**:

```text
Cliente ──SYN──────► Servidor   «¿hablamos?»
Cliente ◄──SYN-ACK── Servidor   «sí, ¿me oyes?»
Cliente ──ACK──────► Servidor   «te oigo»
```

Usan TCP: la web (HTTP/1.1 y HTTP/2), SSH, bases de datos, email.

---

## UDP: la postal

**UDP** es como mandar postales: envías y te olvidas. Sin conexión, sin confirmaciones, sin reenvíos. Si se pierde una, se pierde.

¿Para qué querría alguien eso? Porque es **mucho más rápido** y, para ciertas cosas, **un dato viejo no sirve**:

- Videollamadas y juegos en línea: un fotograma que llega tarde ya no importa; mejor seguir con el siguiente.
- DNS: una consulta pequeña; si no llega, se repite.
- HTTP/3 (QUIC), que construye su propia fiabilidad encima de UDP.

---

## Conectar desde código

Un **socket** es el «enchufe» que usa un programa para hablar por la red. Este ejemplo crea un servidor TCP y un cliente en la misma máquina:

```python
import socket, threading

servidor = socket.socket()
servidor.bind(("127.0.0.1", 0))      # puerto libre cualquiera
servidor.listen()
puerto = servidor.getsockname()[1]

def atender():
    conexion, _ = servidor.accept()
    conexion.sendall(conexion.recv(1024).upper())
    conexion.close()

threading.Thread(target=atender).start()
cliente = socket.create_connection(("127.0.0.1", puerto))
cliente.sendall(b"hola tcp")
print(cliente.recv(1024).decode())
cliente.close()
```

```out
HOLA TCP
```

---

## Resumen

| | TCP | UDP |
|---|---|---|
| Conexión | Sí (saludo en 3 pasos) | No |
| Fiable y ordenado | Sí | No |
| Velocidad | Menor | Mayor |
| Usos | Web, SSH, bases de datos | Vídeo, juegos, DNS |

?> pregunta habitual: «¿diferencia entre TCP y UDP? ¿Cuándo usarías cada uno?».

=== rd-http ===

## La idea: cómo ha evolucionado la web

HTTP es el protocolo de la web: el cliente pide y el servidor responde (lo viste en Fundamentos). Su **mensaje** apenas ha cambiado en 30 años, pero la forma de **transportarlo** sí, para que las webs carguen más rápido.

> Una página moderna hace cientos de peticiones: el HTML, decenas de scripts, hojas de estilo, imágenes, fuentes… La forma de transportarlas importa muchísimo.

---

## HTTP/1.1, HTTP/2 y HTTP/3

**HTTP/1.1** (1997): texto plano; en cada conexión, **una petición tras otra**. Si una tarda, las demás esperan (*head-of-line blocking*). Los navegadores abrían 6 conexiones en paralelo para compensar.

**HTTP/2** (2015): binario, y **multiplexa**: muchas peticiones a la vez por **una sola conexión**, intercaladas. Comprime las cabeceras.

**HTTP/3** (2022): funciona sobre **QUIC**, que va sobre **UDP**. En HTTP/2, si se pierde un paquete TCP, se paran todos los flujos; en QUIC cada flujo es independiente. Además integra el cifrado y conecta más rápido (sobre todo en redes móviles).

```text
HTTP/1.1: TCP ─ [pet1]──[pet2]──[pet3]
HTTP/2:   TCP ─ [1][2][3][1][2][3] (intercaladas)
HTTP/3:   QUIC/UDP ─ flujos independientes
```

---

## Caché: no descargar dos veces

La forma más rápida de descargar algo es **no descargarlo**. Las cabeceras de caché dicen cuánto puede reutilizarse una respuesta:

```http
Cache-Control: max-age=3600
ETag: "v42"
```

- `max-age=3600`: el navegador puede reutilizarla durante una hora sin preguntar.
- Pasado ese tiempo, pregunta con `If-None-Match: "v42"`. Si no cambió, el servidor responde **304 Not Modified** sin cuerpo.

Una **CDN** (Cloudflare, CloudFront…) guarda copias de tus archivos en servidores repartidos por el mundo, cerca de los usuarios.

---

## Cookies y CORS

- **Cookies**: pequeños datos que el servidor pide guardar al navegador y que este reenvía en cada petición. Se usan para mantener la sesión. Atributos de seguridad: `HttpOnly` (JavaScript no puede leerla), `Secure` (solo por HTTPS) y `SameSite`.
- **CORS**: por seguridad, el navegador no deja que una web de `a.com` lea respuestas de una API en `b.com`, salvo que `b.com` lo autorice con cabeceras como `Access-Control-Allow-Origin`.

!> CORS lo impone el **navegador**, no el servidor. Por eso una petición funciona con `curl` o Postman y falla en el navegador. La solución está en las cabeceras del servidor, no en el frontend.

---

## Resumen

- HTTP/1.1: una petición tras otra; HTTP/2: multiplexación; HTTP/3: QUIC sobre UDP.
- `Cache-Control`, `ETag` y `304` evitan descargas repetidas; CDN acerca el contenido.
- Cookies con `HttpOnly`, `Secure`, `SameSite`; CORS lo aplica el navegador.

=== rd-tls ===

## La idea: un sobre lacrado y con remitente verificado

Sin cifrado, cualquiera en la misma red (la Wi-Fi de un aeropuerto, por ejemplo) puede leer y modificar lo que envías. **TLS** (la «S» de HTTPS) da tres garantías:

- **Confidencialidad**: nadie más puede leer el contenido.
- **Integridad**: nadie puede modificarlo sin que se note.
- **Autenticidad**: estás hablando de verdad con `tubanco.com` y no con un impostor.

---

## Dos tipos de cifrado, juntos

**Simétrico** (AES): la misma clave cifra y descifra. Muy rápido, pero ¿cómo acuerdan la clave dos desconocidos sin que nadie la vea?

**Asimétrico** (RSA, curvas elípticas): un par de claves. Lo que cifra la **pública** solo lo descifra la **privada**. Resuelve el problema de compartir claves, pero es lento.

TLS combina ambos:

1. Con criptografía asimétrica, cliente y servidor **acuerdan una clave de sesión** secreta (intercambio Diffie-Hellman).
2. Con esa clave, cifran todo lo demás de forma **simétrica** y rápida.

---

## Certificados: el DNI del servidor

¿Cómo sabes que la clave pública es realmente de `tubanco.com`? Por su **certificado**: un documento que dice «esta clave pertenece a tubanco.com», **firmado** por una **Autoridad Certificadora** (CA) en la que tu navegador confía.

El navegador comprueba:

1. Que la firma es de una CA de confianza.
2. Que no ha caducado.
3. Que el nombre coincide con el que visitas.

Si algo falla, verás el aviso de «la conexión no es privada».

> **Let's Encrypt** emite certificados gratuitos y automáticos; gracias a ella HTTPS es hoy la norma.

---

## El saludo de TLS 1.3

```text
Cliente ──► «Hola: estos cifrados sé, y mi parte de la clave»
Servidor ◄─ «Usemos este, mi parte de la clave y mi certificado»
Cliente:    verifica el certificado, calcula la clave de sesión
Ambos  ◄──► datos cifrados con la clave de sesión
```

TLS 1.3 completa el saludo en **un solo viaje de ida y vuelta**.

- **HSTS**: cabecera que obliga al navegador a usar siempre HTTPS con ese dominio.
- **mTLS**: también el cliente presenta certificado; se usa entre microservicios.

---

## Resumen

- TLS = confidencialidad + integridad + autenticidad.
- Asimétrico para acordar la clave; simétrico para los datos.
- El certificado, firmado por una CA, demuestra la identidad del servidor.
- HTTPS siempre; HSTS para forzarlo.

?> «¿Cómo funciona HTTPS?» es una pregunta de entrevista muy frecuente. Explica las dos claves, el certificado y la CA.

=== rd-route ===

## La idea: el servicio de mensajería

Para que tu paquete llegue de Madrid a Tokio, cada oficina de mensajería solo necesita saber **a qué oficina enviarlo a continuación**. Nadie conoce la ruta completa. Internet funciona igual.

Dos tipos de aparatos clave:

- **Switch**: conecta los equipos de **una misma red local** (tu casa, una oficina). Sabe en qué puerto está cada dispositivo gracias a su **dirección MAC**.
- **Router**: conecta **redes distintas** y decide hacia dónde reenviar cada paquete según su **dirección IP**.

---

## Dentro de tu red local

Cuando conectas tu portátil al Wi-Fi:

1. **DHCP**: tu equipo pide «dame una configuración» y el router le asigna IP, máscara, **puerta de enlace** (*gateway*, el router) y servidores DNS.
2. Para enviar algo a otro equipo de la red, necesita su MAC. **ARP** pregunta a todos: «¿quién tiene la IP 192.168.1.20?», y ese equipo responde con su MAC.
3. Si el destino está **fuera** de tu red, el paquete se envía a la puerta de enlace.

---

## Las tablas de rutas

Cada router tiene una **tabla de rutas**: «para tal red, envía por tal salida». Si hay varias que coinciden, gana la **más específica** (el prefijo más largo):

```python
import ipaddress

rutas = {"10.0.0.0/8": "salida A", "10.1.0.0/16": "salida B", "0.0.0.0/0": "internet"}
destino = ipaddress.ip_address("10.1.2.3")
coinciden = [ipaddress.ip_network(r) for r in rutas if destino in ipaddress.ip_network(r)]
mejor = max(coinciden, key=lambda red: red.prefixlen)
print(rutas[str(mejor)])
```

```out
salida B
```

`0.0.0.0/0` es la **ruta por defecto**: todo lo que no coincide con nada más, a internet.

Cada router resta 1 al **TTL** del paquete; al llegar a 0 se descarta. Así un paquete atrapado en un bucle no da vueltas para siempre.

---

## NAT: muchos detrás de una IP

Tu casa tiene una sola IP pública, pero muchos dispositivos con IPs privadas. El router hace **NAT** (*Network Address Translation*): al salir, cambia la IP privada por la pública y anota en una tabla qué conexión es de quién (usando puertos). Al volver la respuesta, la entrega al dispositivo correcto.

```text
192.168.1.20:51000 ──► [router NAT] ──► 85.10.1.4:40001 ──► internet
```

Por eso, desde internet, nadie puede iniciar una conexión directa con tu portátil: el router no sabría a quién entregarla (salvo que configures una «redirección de puertos»).

**Protocolos de enrutamiento**: **OSPF** dentro de una organización y **BGP** entre los miles de redes que forman internet.

---

## Resumen

- **Switch**: red local, por MAC. **Router**: entre redes, por IP.
- DHCP asigna la configuración; ARP traduce IP → MAC.
- Las rutas eligen el prefijo más específico; 0.0.0.0/0 es la ruta por defecto.
- NAT permite que muchos dispositivos compartan una IP pública.

=== rd-tools ===

## La idea: un detective con herramientas

Cuando «no funciona la conexión», hay que encontrar **en qué capa** falla. Cada herramienta mira una capa distinta, así que se usan **de abajo arriba**.

---

## Las herramientas

```bash
ip addr                    # ¿tengo IP? (ipconfig en Windows)
ip route                   # ¿cuál es mi puerta de enlace?
ping 8.8.8.8               # ¿llego a internet? (ICMP)
traceroute ejemplo.com     # ¿por dónde pasan los paquetes? (tracert)
dig ejemplo.com            # ¿se resuelve el nombre?
nc -zv ejemplo.com 443     # ¿está abierto el puerto?
curl -v https://ejemplo.com  # ¿qué responde la aplicación?
ss -tulpn                  # ¿qué puertos escucha MI máquina?
tcpdump -i eth0 port 53    # ver los paquetes (Wireshark en gráfico)
```

---

## Un diagnóstico paso a paso

«No puedo abrir `api.empresa.com`»:

1. `ping 8.8.8.8` responde → hay internet (capas 1–3 bien).
2. `ping api.empresa.com` dice «unknown host» → **falla el DNS**. ¿El registro existe? ¿Está bien escrito?
3. Si el nombre se resuelve pero `nc -zv api.empresa.com 443` no conecta → el **puerto** está cerrado o un **firewall** lo bloquea.
4. Si conecta pero `curl -v` devuelve 502 → la red funciona; el problema es la **aplicación** o lo que hay detrás del proxy.

---

## Lo mismo desde Python

Comprobar si un puerto acepta conexiones es útil en scripts de salud o de despliegue:

```python
import socket

def puerto_abierto(host, puerto, espera=1.0):
    try:
        with socket.create_connection((host, puerto), timeout=espera):
            return True
    except OSError:
        return False

servidor = socket.socket()
servidor.bind(("127.0.0.1", 0))
servidor.listen()
puerto = servidor.getsockname()[1]
print(puerto_abierto("127.0.0.1", puerto))
servidor.close()
print(puerto_abierto("127.0.0.1", puerto))
```

```out
True
False
```

---

## Resumen

| Pregunta | Herramienta |
|---|---|
| ¿Tengo IP y ruta? | `ip addr`, `ip route` |
| ¿Llego? | `ping`, `traceroute` |
| ¿Se resuelve el nombre? | `dig`, `nslookup` |
| ¿Está abierto el puerto? | `nc -zv`, `ss -tulpn` |
| ¿Qué responde? | `curl -v` |
| ¿Qué pasa en el cable? | `tcpdump`, Wireshark |

?> en entrevistas de SRE o DevOps es habitual un escenario de «no funciona X»: describe tu diagnóstico capa a capa con estas herramientas.

=== rd-seg ===

## La idea: un edificio con zonas de seguridad

Un edificio de oficinas no deja que cualquier visitante entre en la sala de servidores. Hay **recepción**, **zonas comunes**, **zonas restringidas** y **puertas con tarjeta**. Las redes se diseñan igual: **segmentadas**, para que si un atacante entra en una zona, no llegue a todo lo demás.

---

## VLAN: redes separadas en el mismo cableado

Una **VLAN** divide un mismo switch físico en varias redes lógicas aisladas, como si fueran cables distintos.

```text
Switch físico
├── VLAN 10: oficina
├── VLAN 20: invitados (solo internet)
├── VLAN 30: servidores
└── VLAN 40: cámaras e impresoras (IoT)
```

Un dispositivo de invitados o una cámara con un fallo de seguridad no puede hablar con los servidores, salvo que un router o firewall entre VLANs lo permita.

---

## DMZ y firewalls

La **DMZ** (zona desmilitarizada) es una red intermedia donde se ponen los servicios **expuestos a internet** (la web pública, el correo). Si alguien compromete un servidor de la DMZ, sigue sin acceso directo a la red interna.

```text
Internet ─► [firewall] ─► DMZ (web, proxy)
                │
                └──► [firewall] ─► red interna (BD, empleados)
```

Un **firewall** filtra el tráfico con reglas: origen, destino, puerto y protocolo.

- **Stateful**: recuerda las conexiones establecidas y deja pasar sus respuestas automáticamente.
- Principio: **denegar por defecto** y abrir solo lo necesario.

```text
PERMITIR  internet → web:443
PERMITIR  web → base_de_datos:5432
DENEGAR   todo lo demás
```

---

## VPN y Zero Trust

Una **VPN** crea un **túnel cifrado** a través de internet: para que un empleado en casa entre en la red de la empresa, o para unir dos oficinas.

El modelo moderno es **Zero Trust** («confianza cero»): no confiar en nada **por estar dentro** de la red. Cada acceso se verifica (identidad del usuario, estado del dispositivo, permisos) aunque venga de la oficina.

Principios que lo acompañan:

- **Mínimo privilegio**: cada persona o servicio accede solo a lo imprescindible.
- **Defensa en profundidad**: varias capas de protección, no una sola.

!> La base de datos **nunca** debería tener una IP pública accesible desde internet. Solo la aplicación necesita llegar a ella.

---

## Resumen

- **Segmentar** limita el daño de una intrusión.
- **VLAN**: redes lógicas aisladas; **DMZ**: servicios públicos separados de la red interna.
- **Firewall**: denegar por defecto, permitir lo mínimo.
- **VPN** para acceso remoto cifrado; **Zero Trust**: verificar siempre.

=== rd-cloud ===

## La idea: tu propio centro de datos, virtual

En la nube (AWS, Azure, Google Cloud) no tienes cables ni switches: los creas con unos clics o con código. Pero los conceptos son los mismos que en una red física.

La pieza base es la **VPC** (*Virtual Private Cloud*): tu red privada aislada dentro de la nube, con su propio rango de IPs (por ejemplo `10.0.0.0/16`).

---

## Subredes públicas y privadas

Dentro de la VPC creas **subredes**, normalmente repartidas en varias **zonas de disponibilidad** (centros de datos separados de la misma región):

```text
VPC 10.0.0.0/16
├── Subred pública  10.0.1.0/24  → balanceador
│      (ruta a un Internet Gateway)
└── Subred privada  10.0.2.0/24  → servidores, BD
       (sale a internet por un NAT Gateway)
```

- **Pública**: tiene ruta a un **Internet Gateway**; sus recursos pueden ser accesibles desde internet.
- **Privada**: sin acceso entrante desde internet; si necesita salir (para descargar actualizaciones), lo hace a través de un **NAT Gateway**.

---

## Firewalls de la nube

- **Security groups**: firewall **stateful** asociado a cada instancia. Ejemplo: «el servidor web acepta 443 desde cualquier sitio; la base de datos acepta 5432 **solo desde el security group de la aplicación**».
- **NACLs**: reglas sin estado a nivel de subred; una segunda capa.

Otras piezas habituales:

- **Balanceadores**: L4 (reparte conexiones TCP) o L7 (entiende HTTP y enruta por ruta: `/api` → un servicio, `/img` → otro).
- **Peering / Transit Gateway**: conectar VPCs entre sí.
- **VPN / Direct Connect**: conectar la VPC con la oficina o el centro de datos propio.
- **WAF**: filtra ataques web (inyección, bots) antes de que lleguen a tu aplicación.

---

## Diseñar bien desde el principio

- Elige un rango CIDR que **no se solape** con tu oficina ni con otras VPC: si no, no podrás conectarlas.
- Despliega en **al menos dos zonas** para sobrevivir a la caída de un centro de datos.
- Bases de datos siempre en subredes **privadas**.

```python
import ipaddress

vpc = ipaddress.ip_network("10.0.0.0/16")
oficina = ipaddress.ip_network("192.168.0.0/16")
print(vpc.overlaps(oficina))
print([str(s) for s in list(vpc.subnets(new_prefix=24))[:3]])
```

```out
False
['10.0.0.0/24', '10.0.1.0/24', '10.0.2.0/24']
```

!> El tráfico que **sale** de la nube (*egress*) se cobra. Una arquitectura que mueve muchos datos entre regiones o hacia internet puede costar una fortuna.

---

## Resumen

- **VPC** = tu red privada en la nube; subredes públicas y privadas en varias zonas.
- Internet Gateway (entrada/salida) y NAT Gateway (solo salida).
- **Security groups** como firewall por instancia.
- Rangos sin solapamiento; bases de datos en privado; cuidado con el egress.

=== rd-rt ===

## La idea: que el servidor hable primero

HTTP clásico es «el cliente pregunta, el servidor responde». Pero un chat, una cotización en bolsa o un juego necesitan que **el servidor avise** en cuanto pasa algo, sin esperar a que le pregunten.

---

## Las opciones, de menos a más

- **Polling**: el cliente pregunta cada X segundos «¿hay algo nuevo?». Simple, pero desperdicia peticiones y añade retraso.
- **Long polling**: el cliente pregunta y el servidor **no responde hasta que hay algo** (o pasa un tiempo). Mejor, pero cada mensaje cuesta una petición.
- **Server-Sent Events (SSE)**: una conexión HTTP abierta por la que el servidor envía eventos **en un solo sentido**. Ideal para notificaciones, progreso, feeds en vivo. Se reconecta solo.
- **WebSocket**: conexión persistente **bidireccional**: cliente y servidor envían cuando quieren. Ideal para chats, juegos, edición colaborativa.

```text
Polling:    C→S ¿algo?  C→S ¿algo?  C→S ¿algo?
SSE:        C→S abre    S→C evento  S→C evento
WebSocket:  C⇄S en ambos sentidos, cuando quieran
```

---

## Más allá del navegador

- **gRPC**: llamadas entre servicios usando HTTP/2 y **Protocol Buffers** (un formato binario compacto y tipado). Muy eficiente entre microservicios y admite *streaming* en ambos sentidos.
- **MQTT**: mensajería ligera de tipo publicar/suscribir, pensada para dispositivos con poca batería y mala conexión (IoT).
- **WebRTC**: audio, vídeo y datos **directamente entre navegadores**, sobre UDP. Necesita ayuda para atravesar NAT: **STUN** (descubre tu IP pública) y **TURN** (un servidor que retransmite cuando no hay conexión directa).

---

## Latencia frente a ancho de banda

Dos medidas que se confunden:

- **Latencia**: cuánto tarda un dato en ir y volver (ms). Una carretera **corta**.
- **Ancho de banda**: cuántos datos caben por segundo (Mbps). Una carretera **ancha**.

Un juego en línea envía pocos datos pero necesita **latencia baja** y estable (poco *jitter*). Un streaming 4K necesita **mucho ancho de banda**, y algo de latencia no importa porque precarga.

> Por física, la luz tarda unos 70 ms en ir y volver entre Europa y América. Ningún servidor puede bajar de ahí: por eso se despliega cerca de los usuarios.

---

## Resumen

| Necesidad | Tecnología |
|---|---|
| Notificaciones del servidor | SSE |
| Chat, juego, colaboración | WebSocket |
| Entre microservicios | gRPC |
| Dispositivos IoT | MQTT |
| Vídeo entre navegadores | WebRTC |

?> en entrevistas de diseño de sistemas (chat, notificaciones, colaboración) elegir y justificar WebSocket frente a SSE o polling es una decisión clave.
