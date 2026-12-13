=== fu-bin ===

## La idea: todo son interruptores

Un ordenador está hecho de millones de **interruptores** diminutos (transistores). Cada uno solo tiene dos estados: **apagado (0)** o **encendido (1)**. A cada uno de esos valores se le llama **bit**.

Con un solo bit puedes responder una pregunta de sí/no. Con varios bits juntos puedes representar números, letras, colores… cualquier cosa.

> Piensa en una fila de bombillas. Con 3 bombillas puedes hacer 8 combinaciones distintas (apagadas todas, la primera encendida, etc.). Cada combinación puede significar un número.

---

## Contar en binario

En decimal (base 10) cada posición vale 10 veces más que la de su derecha: unidades, decenas, centenas…

En binario (base 2) cada posición vale **el doble**:

| Posición | 8 | 4 | 2 | 1 |
|---|---|---|---|---|
| Bits | 1 | 0 | 1 | 1 |

Se suman las posiciones que tienen un 1: **8 + 2 + 1 = 11**. Así que `1011` en binario es `11` en decimal.

Para ir al revés (decimal → binario), busca las potencias de 2 que suman tu número. Ejemplo con **13**:

1. ¿Cabe el 8? Sí → bit 1, quedan 5.
2. ¿Cabe el 4? Sí → bit 1, queda 1.
3. ¿Cabe el 2? No → bit 0.
4. ¿Cabe el 1? Sí → bit 1.

Resultado: `1101`.

---

## ¿Cuántos valores caben?

Cada bit que añades **duplica** las combinaciones posibles:

- 1 bit → 2 valores (0, 1)
- 2 bits → 4 valores
- 8 bits → 256 valores (de 0 a 255)
- n bits → **2ⁿ** valores

Un grupo de **8 bits** se llama **byte**. Por eso un byte guarda un número de 0 a 255, y por eso ves tanto el 255 en informática (por ejemplo en colores RGB: `rgb(255, 0, 0)` es rojo puro).

> Un kilobyte (KiB) son 1024 bytes, no 1000: 1024 = 2¹⁰.

---

## Hexadecimal: binario abreviado

Escribir `11111111` es incómodo. El **hexadecimal** (base 16) usa 16 símbolos: `0-9` y luego `A=10, B=11, C=12, D=13, E=14, F=15`.

El truco: **un dígito hex equivale exactamente a 4 bits**. Así un byte son siempre 2 dígitos hex:

```text
1111 1111  →  F F  →  0xFF  = 255
1010 0011  →  A 3  →  0xA3  = 163
```

El prefijo `0x` indica que el número está en hexadecimal. Lo verás en colores web (`#FF8800`), direcciones de memoria, hashes de git (`a3f9c21`) y mensajes de error.

```python
print(bin(13))       # a binario
print(hex(255))      # a hexadecimal
print(int("ff", 16)) # de hexadecimal a decimal
```

```out
0b1101
0xff
255
```

---

## Números negativos y desbordamiento

¿Cómo se guarda un `-1` si solo hay ceros y unos? Casi todos los ordenadores usan **complemento a dos**: el bit de más a la izquierda indica el signo. Con 8 bits, `-1` es `11111111`. No necesitas calcularlo a mano, pero sí entender la consecuencia:

**Desbordamiento (overflow)**: si un número no cabe en sus bits, «da la vuelta», como el cuentakilómetros de un coche viejo que pasa de 999999 a 000000.

```python
byte = 255
byte = (byte + 1) & 0xFF  # solo 8 bits
print(byte)
```

```out
0
```

!> Un juego famoso (Pac-Man) se rompe en el nivel 256 porque el número de nivel se guardaba en un solo byte.

---

## Resumen

- Un **bit** es un 0 o un 1. Un **byte** son 8 bits (0–255).
- Con **n bits** hay **2ⁿ** combinaciones.
- En binario cada posición vale el doble que la anterior: 1, 2, 4, 8, 16…
- **Hexadecimal**: 1 dígito = 4 bits; `0xFF` = 255.
- Si un número no cabe en sus bits, se **desborda**.

?> te pueden pedir convertir números de cabeza, contar bits a 1 o usar operaciones de bits. Practica en el gimnasio «Binario y hex» y «Operaciones de bits».

=== fu-types ===

## La idea: los bytes no significan nada solos

La memoria solo guarda bytes. El byte `01000001` puede ser el número **65** o la letra **A**: depende de **cómo decidas leerlo**. Eso es un **tipo de dato**: una regla para interpretar bytes.

> Es como la partitura y el texto: las mismas manchas de tinta significan cosas distintas según si las lees como música o como palabras.

Los tipos básicos que usarás en todos los lenguajes son: **enteros**, **números con decimales**, **texto**, **booleanos** (verdadero/falso) y **nulo** (ausencia de valor).

---

## Enteros: tienen un tamaño

En muchos lenguajes (Java, Go, Rust, C) un entero ocupa un número fijo de bits, y por eso tiene un **máximo**:

| Tipo | Bits | Rango aproximado |
|---|---|---|
| `int8` / `byte` | 8 | −128 a 127 |
| `int32` / `int` | 32 | ±2 100 millones |
| `int64` / `long` | 64 | ±9 trillones |

Si te pasas del máximo, el número se **desborda** (en Java vuelve al negativo más grande; en Rust el programa se detiene en modo debug).

Python es la excepción: sus enteros crecen todo lo que haga falta.

```python
print(2 ** 100)
```

```out
1267650600228229401496703205376
```

---

## Decimales: son aproximados

Los números con decimales (`float`, `double`) usan el estándar **IEEE 754**, que guarda el número en binario con una precisión limitada. Muchos decimales sencillos, como `0.1`, **no tienen representación exacta** en binario (igual que 1/3 = 0,3333… no la tiene en decimal).

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)
```

```out
0.30000000000000004
False
True
```

!> Nunca compares decimales con `==`. Redondea o comprueba que la diferencia sea muy pequeña (`abs(a - b) < 1e-9`).

> Para **dinero** usa enteros en céntimos (`1999` en vez de `19.99`) o un tipo decimal exacto (`Decimal` en Python, `BigDecimal` en Java).

---

## Texto: números con un mapa

Para guardar texto, cada carácter se convierte en un número usando una tabla llamada **Unicode** (la `A` es el 65, la `ñ` es el 241, 😀 es el 128512).

Después, ese número se guarda en bytes con una **codificación**. La más usada es **UTF-8**, que usa entre 1 y 4 bytes por carácter:

```python
for c in ["A", "ñ", "€", "😀"]:
    print(c, ord(c), len(c.encode("utf-8")))
```

```out
A 65 1
ñ 241 2
€ 8364 3
😀 128512 4
```

!> Por eso a veces ves textos rotos como `MaÃ±ana`: alguien guardó en UTF-8 y lo leyó con otra codificación.

---

## Booleanos y nulo

- **Booleano**: solo `true` o `false`. Es el resultado de cualquier comparación (`edad >= 18`).
- **Nulo** (`None`, `null`, `nil`): significa «no hay valor». Es útil, pero es la causa de errores clásicos como *NullPointerException*: intentar usar algo que no existe.

```python
edad = 20
print(edad >= 18, type(edad >= 18))
usuario = None
print(usuario is None)
```

```out
True <class 'bool'>
True
```

---

## Resumen

- Un **tipo** es la regla para interpretar bytes.
- Los **enteros** tienen un rango y pueden desbordarse (salvo en Python).
- Los **decimales** son aproximados: no los compares con `==` y no los uses para dinero.
- El **texto** es Unicode guardado en **UTF-8** (1–4 bytes por carácter).
- **Nulo** significa «no hay valor»; úsalo con cuidado.

?> es clásico preguntar por qué `0.1 + 0.2 != 0.3` o cómo guardarías importes de dinero.

=== fu-mem ===

## La idea: dos cajones distintos

Cuando un programa se ejecuta, necesita sitio para guardar sus datos. Tiene dos zonas principales de memoria, y cada una funciona de forma muy distinta:

- **El stack (la pila)**: como una **pila de platos**. Solo pones o quitas platos de arriba. Es rapidísimo y ordenado.
- **El heap (el montón)**: como un **almacén**. Puedes guardar cosas de cualquier tamaño donde haya hueco, pero hay que apuntar dónde está cada cosa y acordarse de liberar el sitio.

> No te preocupes si no lo viste en clase: casi nadie lo explica bien. Vamos paso a paso.

---

## El stack: la pila de llamadas

Cada vez que llamas a una función, el programa pone un **plato** nuevo en la pila: un **marco** (*frame*) con sus variables locales. Cuando la función termina, quita ese plato y todo lo que contenía desaparece.

```python
def doble(n):
    resultado = n * 2
    return resultado

def main():
    x = 5
    print(doble(x))

main()
```

```out
10
```

Así evoluciona la pila mientras se ejecuta:

```text
1) Empieza main()
┌──────────────┐
│ main: x = 5  │
└──────────────┘

2) main llama a doble(5)
┌──────────────────┐
│ doble: n = 5     │ ← cima
│   resultado = 10 │
├──────────────────┤
│ main: x = 5      │
└──────────────────┘

3) doble termina y se quita
┌──────────────┐
│ main: x = 5  │
└──────────────┘
```

Cuando `doble` termina, su plato se quita: `n` y `resultado` ya no existen.

---

## El heap: el almacén de objetos

Hay datos que no sabes de qué tamaño serán (una lista que crece, un texto que escribe el usuario) o que deben **sobrevivir** a la función que los creó. Esos van al **heap**.

En el stack solo queda una **referencia**: una dirección que dice «el objeto está en tal sitio del almacén».

```python
def crear_lista():
    datos = [1, 2, 3]   # la lista vive en el heap
    return datos        # devolvemos la referencia

mi_lista = crear_lista()
print(mi_lista)
```

```out
[1, 2, 3]
```

La función terminó y su plato del stack se borró, pero la lista **sigue viva** en el heap porque `mi_lista` aún apunta a ella.

---

## Las referencias en la práctica

Como en el stack guardas una referencia (una dirección), **dos variables pueden apuntar al mismo objeto**. Este es uno de los errores más frecuentes al empezar:

```python
a = [1, 2]
b = a          # copia la referencia, no la lista
b.append(3)
print(a)
```

```out
[1, 2, 3]
```

```text
 stack        heap
 a ──┐
     ├──►  [1, 2, 3]
 b ──┘
```

Si quieres una copia independiente, hay que pedirla: `b = a.copy()`.

---

## ¿Quién limpia el almacén?

El stack se limpia solo. El heap no: alguien tiene que liberar los objetos que ya no se usan.

| Lenguaje | Quién libera el heap |
|---|---|
| C | Tú, a mano (`free`) |
| Python, Java, Go | El **recolector de basura** |
| Rust | El compilador, con reglas de **propiedad** |

El **recolector de basura** (*garbage collector*) busca de vez en cuando objetos a los que ya no apunta nadie y los borra.

!> Aun con recolector puede haber **fugas de memoria**: si guardas objetos en una lista global que nunca vacías, siguen «apuntados» y nunca se liberan.

---

## Cuando la pila se desborda

La pila es **pequeña** (unos pocos MB). Si una función se llama a sí misma sin parar, los platos se apilan hasta que no caben más: es un **stack overflow** (de ahí el nombre de la famosa web).

```python
def infinita(n):
    return infinita(n + 1)

try:
    infinita(0)
except RecursionError:
    print("la pila se llenó")
```

```out
la pila se llenó
```

---

## Resumen

| | **Stack** | **Heap** |
|---|---|---|
| Qué guarda | Variables locales, llamadas | Objetos de tamaño variable |
| Cómo se organiza | Pila: el último entra, el primero sale | Almacén con huecos |
| Velocidad | Muy rápida | Más lenta |
| Limpieza | Automática al salir de la función | Recolector, propiedad o a mano |
| Error típico | Stack overflow | Fuga de memoria |

?> te pueden preguntar dónde vive cada variable, qué es una fuga de memoria o por qué una recursión muy profunda falla.

=== fu-comp ===

## La idea: traducir tu código

La CPU solo entiende **código máquina**: instrucciones binarias muy simples («suma estos dos registros», «salta a esta dirección»). Tú escribes en un lenguaje legible para humanos. Alguien tiene que **traducir**.

Hay dos formas de traducir, como con un libro en otro idioma:

- **Traducir el libro entero antes de leerlo**: eso es un **compilador**.
- **Llevar a un intérprete que te traduce frase a frase mientras lees**: eso es un **intérprete**.

---

## Lenguajes compilados

Un **compilador** lee todo tu programa, lo revisa y genera un archivo ejecutable con código máquina. Después ejecutas ese archivo directamente.

```text
main.go ──[go build]──► programa (binario)
                              │
                              ▼
                             CPU
```

- **Ventajas**: muy rápido al ejecutarse; muchos errores aparecen **antes** de ejecutar; un solo archivo para distribuir.
- **Inconvenientes**: hay que compilar de nuevo para cada sistema (Windows, Linux, Mac); el ciclo editar→probar es algo más lento.
- **Ejemplos**: C, C++, Go, Rust.

---

## Lenguajes interpretados

Un **intérprete** lee tu código y lo ejecuta sobre la marcha, línea a línea.

```text
main.py ──► [intérprete python] ──► CPU
```

- **Ventajas**: empiezas a probar al instante; el mismo código funciona en cualquier sistema que tenga el intérprete.
- **Inconvenientes**: más lento; muchos errores solo aparecen cuando esa línea se ejecuta.
- **Ejemplos**: Python, Ruby, JavaScript (aunque los motores modernos también compilan por dentro).

```python
print("esta línea sí se ejecuta")
if False:
    print(variable_que_no_existe)
```

```out
esta línea sí se ejecuta
```

El error de la segunda parte nunca se descubre porque esa línea no llega a ejecutarse.

---

## El camino intermedio: bytecode y JIT

Java (y C#, Kotlin) combinan ambas ideas:

1. `javac` compila tu código a **bytecode**: un código intermedio, independiente del sistema.
2. La **JVM** (máquina virtual de Java) ejecuta ese bytecode en cualquier sistema.
3. Mientras corre, el **JIT** (*just-in-time*) detecta las partes que más se usan y las compila a código máquina optimizado.

```text
Main.java ─[javac]─► Main.class ─► JVM + JIT ─► CPU
```

Por eso Java dice «escríbelo una vez, ejecútalo en cualquier lugar», y por eso un programa Java suele ir más rápido tras «calentarse» unos segundos.

---

## Tipado estático y dinámico

Es otra pregunta distinta: **¿cuándo se comprueban los tipos?**

- **Estático** (Java, Go, Rust): el tipo de cada variable se conoce al compilar. `edad = "hola"` en una variable `int` no compila.
- **Dinámico** (Python): el tipo va con el valor y se comprueba al ejecutar.

```python
x = 5
x = "ahora soy texto"   # válido en Python
print(type(x).__name__)
```

```out
str
```

> Lo estático atrapa errores antes; lo dinámico es más flexible para prototipos. Python moderno añade *type hints* para tener lo mejor de ambos.

---

## Resumen

| Modelo | Ejemplos | Se traduce… |
|---|---|---|
| Compilado | Go, Rust, C | Todo antes de ejecutar |
| Interpretado | Python | Línea a línea al ejecutar |
| Bytecode + JIT | Java, C# | A bytecode, y en caliente a máquina |

?> una pregunta frecuente es la diferencia entre compilado e interpretado, o qué hace la JVM. Explica la idea del traductor y menciona velocidad, portabilidad y cuándo aparecen los errores.

=== fu-files ===

## La idea: hablar con el ordenador por escrito

La **terminal** (o consola, o shell) es una forma de usar el ordenador escribiendo órdenes en lugar de hacer clic. Parece antigua, pero los desarrolladores la usan a diario: es más rápida, se puede automatizar y es lo único disponible cuando te conectas a un servidor.

Cada orden tiene la forma:

```bash
comando  -opciones  argumentos
ls       -la        proyecto/
```

> En Mac y Linux abre la app *Terminal*. En Windows usa *Git Bash* o *WSL* para tener los mismos comandos.

---

## Dónde estoy y qué hay aquí

Siempre estás «dentro» de una carpeta: el **directorio actual**.

```bash
pwd            # print working directory: ¿dónde estoy?
ls             # lista lo que hay aquí
ls -l          # en formato largo (tamaño, fecha, permisos)
ls -a          # incluye los ocultos (los que empiezan por .)
ls -la         # las dos cosas a la vez
```

Ejemplo de lo que verías:

```text
$ pwd
/home/ana/proyectos/encode
$ ls
README.md  package.json  src
```

---

## Moverse entre carpetas

```bash
cd src          # entra en la carpeta src
cd ..           # sube a la carpeta padre
cd ~            # va a tu carpeta personal (home)
cd -            # vuelve a la carpeta anterior
cd /etc         # ruta absoluta: empieza en la raíz /
```

Dos tipos de ruta:

- **Absoluta**: empieza en `/` (la raíz). Funciona estés donde estés: `/home/ana/notas.txt`.
- **Relativa**: parte de donde estás: `src/main.py`, `../README.md`.

Símbolos especiales: `.` es «aquí», `..` es «la carpeta de arriba» y `~` es «mi carpeta personal».

> Pulsa **Tab** para autocompletar nombres y **↑** para recuperar órdenes anteriores. Te ahorrará miles de errores de escritura.

---

## Crear, copiar, mover y borrar

```bash
mkdir notas            # crea una carpeta
mkdir -p a/b/c         # crea varias anidadas
touch idea.txt         # crea un archivo vacío
cp idea.txt copia.txt  # copia
mv copia.txt notas/    # mueve a otra carpeta
mv viejo.txt nuevo.txt # o renombra
rm idea.txt            # borra un archivo
rm -r notas            # borra una carpeta y su contenido
cat README.md          # muestra el contenido
less archivo.log       # lo muestra paginado (q para salir)
```

!> `rm` **no usa papelera**: lo borrado desaparece. Y `rm -rf` borra todo sin preguntar. Lee dos veces antes de pulsar Enter.

---

## Resumen

| Quiero… | Comando |
|---|---|
| Saber dónde estoy | `pwd` |
| Ver qué hay | `ls -la` |
| Entrar / subir | `cd carpeta` / `cd ..` |
| Crear carpeta / archivo | `mkdir -p` / `touch` |
| Copiar / mover | `cp` / `mv` |
| Borrar | `rm` (`-r` para carpetas) |
| Leer un archivo | `cat` / `less` |

?> en entrevistas para backend o DevOps es habitual que te pidan moverte por un servidor por SSH: dominar estos comandos da mucha soltura.

=== fu-pipes ===

## La idea: tuberías de agua

En Unix, cada programa es como un **grifo con una entrada y una salida**. La filosofía es tener **programas pequeños que hacen una sola cosa bien** y conectarlos entre sí como tuberías.

- La **salida estándar** (*stdout*) es lo que un programa imprime.
- La **entrada estándar** (*stdin*) es lo que recibe.
- La **salida de errores** (*stderr*) es un canal aparte para los errores.

El símbolo `|` (**pipe**, «tubería») conecta la salida de un comando con la entrada del siguiente.

---

## El pipe paso a paso

```bash
cat access.log | grep "404" | wc -l
```

Se lee de izquierda a derecha:

1. `cat access.log` saca todas las líneas del archivo.
2. `grep "404"` deja pasar solo las que contienen «404».
3. `wc -l` cuenta cuántas líneas le llegaron.

Resultado: cuántas peticiones dieron error 404. Ningún programa por separado hace eso, pero juntos sí.

> Puedes leer un pipe como una frase: «muéstrame el log, quédate con los 404 y cuéntalos».

---

## Redirigir a archivos

En lugar de mostrar el resultado en pantalla, puedes enviarlo a un archivo:

```bash
echo "hola" > saludo.txt     # crea o SOBRESCRIBE
echo "adiós" >> saludo.txt   # AÑADE al final
sort < nombres.txt           # usa el archivo como entrada
npm test 2> errores.log      # solo los errores
npm test > todo.log 2>&1     # salida y errores juntos
```

!> `>` borra el contenido anterior del archivo sin avisar. Si quieres añadir, usa `>>`.

---

## Buscar con grep y find

**`grep`** busca texto **dentro** de archivos:

```bash
grep "TODO" app.py           # líneas con TODO
grep -rn "TODO" src/         # recursivo, con número de línea
grep -i "error" app.log      # sin distinguir mayúsculas
grep -v "DEBUG" app.log      # las que NO contienen DEBUG
```

**`find`** busca **archivos** por nombre, tamaño o fecha:

```bash
find . -name "*.py"          # todos los .py desde aquí
find . -size +100M           # archivos de más de 100 MB
find . -mtime -1             # modificados en el último día
```

---

## Una receta real

¿Qué IPs visitan más tu web? Cada línea del log empieza por la IP:

```bash
cut -d" " -f1 access.log | sort | uniq -c | sort -rn | head -3
```

1. `cut -d" " -f1`: quédate con la primera columna (la IP).
2. `sort`: ordena, así las IPs iguales quedan juntas.
3. `uniq -c`: cuenta las repeticiones consecutivas.
4. `sort -rn`: ordena por número, de mayor a menor.
5. `head -3`: muestra las tres primeras.

```text
  1520 203.0.113.7
   940 198.51.100.4
   311 192.0.2.10
```

Otras piezas útiles: `head`/`tail` (principio y final), `tail -f` (sigue un log en directo), `wc -l` (cuenta líneas), `xargs` (convierte líneas en argumentos) y `jq` (procesa JSON).

---

## Resumen

- `|` conecta la salida de un comando con la entrada del siguiente.
- `>` sobrescribe, `>>` añade, `2>` redirige errores.
- `grep` busca texto; `find` busca archivos.
- `sort | uniq -c | sort -rn` es la receta clásica para contar.

?> en entrevistas de SRE o backend te pueden dar un log y pedirte, con comandos, cuántos errores hubo o qué IP hizo más peticiones.

=== fu-perm ===

## La idea: quién puede hacer qué

En Linux y Mac cada archivo tiene un **dueño**, un **grupo** y unos **permisos**. Es como las llaves de un edificio: el dueño tiene una llave, el grupo de vecinos otra, y los visitantes otra, cada una con distintos accesos.

Tres tipos de permiso:

- **r** (*read*): leer.
- **w** (*write*): modificar.
- **x** (*execute*): ejecutar (o entrar, si es una carpeta).

---

## Leer los permisos

Con `ls -l` verás algo así:

```text
-rwxr-xr--  1 ana  devs  2048  script.sh
```

Se lee en bloques de tres después del primer carácter:

| Bloque | Para quién | Significa |
|---|---|---|
| `rwx` | Dueño (ana) | Leer, escribir y ejecutar |
| `r-x` | Grupo (devs) | Leer y ejecutar |
| `r--` | Otros | Solo leer |

El primer carácter indica el tipo: `-` archivo, `d` carpeta.

---

## Permisos en números

Cada permiso tiene un valor: **r = 4, w = 2, x = 1**. Se suman por bloque:

```text
rwx = 4+2+1 = 7
r-x = 4+0+1 = 5
r-- = 4+0+0 = 4
→ chmod 754 script.sh
```

Los más comunes:

- `755`: programas y carpetas (el dueño todo; los demás, leer y ejecutar).
- `644`: archivos normales (el dueño lee y escribe; los demás, solo leen).
- `600`: privados, como claves SSH (solo el dueño).

```bash
chmod +x script.sh    # añade permiso de ejecución
chmod 600 ~/.ssh/id_ed25519
```

!> `chmod 777` («todo para todos») casi nunca es la solución: abre el archivo a cualquiera.

---

## Procesos

Un **proceso** es un programa en ejecución. Cada uno tiene un número: el **PID**.

```bash
ps aux | grep node    # busca procesos de node
top                   # monitor en vivo (htop es más bonito)
kill 4321             # pide al proceso que termine
kill -9 4321          # lo obliga a terminar (último recurso)
npm run dev &         # lo lanza en segundo plano
```

**Ctrl+C** interrumpe el programa que está en primer plano.

Cuando un comando termina deja un **código de salida**: `0` significa éxito; cualquier otro número, error. Los scripts y la integración continua se basan en eso.

```bash
ls carpeta-que-no-existe
echo $?     # distinto de 0: hubo un error
```

---

## Variables de entorno

Son valores de configuración que viven **fuera del código** y que leen los programas al arrancar:

```bash
export API_KEY="abc123"
echo $API_KEY
echo $PATH
```

`PATH` es especial: es la lista de carpetas donde la shell busca los comandos. Si escribes `python` y dice *command not found*, probablemente su carpeta no está en `PATH`.

```python
import os
os.environ["MODO"] = "desarrollo"
print(os.environ.get("MODO"), os.environ.get("NO_EXISTE", "valor por defecto"))
```

```out
desarrollo valor por defecto
```

> Las contraseñas y claves de API van en variables de entorno o archivos `.env` que **no** se suben a git.

---

## Resumen

- Permisos **r/w/x** para **dueño / grupo / otros**; en números, r=4, w=2, x=1.
- `chmod 755`, `644` y `600` cubren casi todos los casos.
- Un proceso tiene un **PID**; `kill` lo termina; el código de salida `0` es éxito.
- La configuración y los secretos van en **variables de entorno**.

?> en entrevistas de DevOps es típico preguntar qué significa `chmod 644` o cómo encontrarías el proceso que ocupa un puerto.

=== fu-bigo ===

## La idea: ¿cómo crece el trabajo?

Imagina que buscas el nombre «Zoe» en una lista de invitados:

- Si la lista tiene 10 nombres, lo encuentras rápido.
- Si tiene 10 millones, tardas muchísimo más.

**Big-O** no mide segundos (eso depende del ordenador). Mide **cómo crece el número de pasos cuando crece la entrada**, a la que llamamos **n**. Es la forma en que los programadores comparan algoritmos.

> Big-O responde: «si duplico los datos, ¿cuánto más tarda mi programa?».

---

## O(1): constante

El trabajo **no depende** del tamaño de los datos.

```python
nombres = ["Ana", "Luis", "Eva", "Zoe"]
print(nombres[2])   # ir directo a la posición 2
```

```out
Eva
```

Da igual que la lista tenga 4 o 4 millones de elementos: acceder a una posición concreta es un solo paso. Lo mismo pasa al buscar en un diccionario (`dict`) por su clave.

---

## O(n): lineal

El trabajo crece **en proporción** a n: el doble de datos, el doble de pasos.

```python
def buscar(lista, objetivo):
    pasos = 0
    for x in lista:
        pasos += 1
        if x == objetivo:
            return pasos
    return pasos

print(buscar(list(range(100)), 99))
print(buscar(list(range(1000)), 999))
```

```out
100
1000
```

Recorrer una lista entera, sumar sus elementos o buscar algo sin orden: todo es O(n).

---

## O(n²): cuadrático

Aparece con **bucles anidados**: por cada elemento, recorres todos otra vez.

```python
def hay_repetidos(lista):
    pasos = 0
    for i in range(len(lista)):
        for j in range(len(lista)):
            pasos += 1
    return pasos

print(hay_repetidos([1] * 10))
print(hay_repetidos([1] * 100))
```

```out
100
10000
```

Con 10 veces más datos, **100 veces** más pasos. Con un millón de elementos serían un billón de pasos: horas o días.

!> El error más común en entrevistas: resolver con dos bucles anidados (O(n²)) algo que con un diccionario se hace en O(n).

---

## O(log n): logarítmico

En cada paso **descartas la mitad** de lo que queda. Es como buscar una palabra en un diccionario de papel: abres por la mitad, decides si está antes o después, y repites.

```python
pasos = 0
n = 1_000_000
while n > 1:
    n //= 2
    pasos += 1
print(pasos)
```

```out
19
```

¡Solo 19 pasos para un millón de elementos! Es la **búsqueda binaria**, y solo funciona si los datos están **ordenados**.

---

## La escala completa

Para **n = 1 000 000**, aproximadamente:

| Big-O | Nombre | Pasos | Ejemplo |
|---|---|---|---|
| O(1) | Constante | 1 | Acceso por índice o clave |
| O(log n) | Logarítmico | 20 | Búsqueda binaria |
| O(n) | Lineal | 10⁶ | Recorrer una lista |
| O(n log n) | Casi lineal | 2·10⁷ | Ordenar |
| O(n²) | Cuadrático | 10¹² | Bucles anidados |
| O(2ⁿ) | Exponencial | imposible | Probar todas las combinaciones |

Reglas para calcularlo:

1. **Ignora las constantes**: 3n pasos sigue siendo O(n).
2. **Bucles seguidos se suman** (n + n = O(n)); **anidados se multiplican** (n × n = O(n²)).
3. Quédate con el **término más grande**: n² + n es O(n²).
4. Normalmente se analiza el **peor caso**.

También existe la **complejidad espacial**: cuánta memoria extra usa tu algoritmo, con la misma notación.

---

## Resumen

- Big-O describe **cómo crece** el trabajo con el tamaño de la entrada.
- Del mejor al peor: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).
- Bucles anidados multiplican; bucles seguidos suman.

?> en **todas** las entrevistas técnicas, tras resolver un problema te preguntarán «¿cuál es la complejidad temporal y espacial?». Practica decirlo en voz alta.

=== fu-lists ===

## La idea: cómo ordenar tus cosas

Una **estructura de datos** es una forma de organizar información para que ciertas operaciones sean rápidas. Elegir bien la estructura suele importar más que lo bien que programes el resto.

En esta lección veremos cuatro estructuras lineales (los elementos van uno detrás de otro):

- **Array** (lista dinámica): como los asientos numerados de un cine.
- **Lista enlazada**: como una búsqueda del tesoro, donde cada pista te dice dónde está la siguiente.
- **Pila**: una pila de platos.
- **Cola**: la fila del supermercado.

---

## Array: asientos numerados

Los elementos están **juntos en memoria**, uno al lado del otro. Como sabes dónde empieza y cuánto ocupa cada uno, puedes saltar directo a la posición 1000: **acceso O(1)**.

```text
índice:  0    1    2    3
       ┌────┬────┬────┬────┐
       │ 10 │ 20 │ 30 │ 40 │
       └────┴────┴────┴────┘
```

El problema es **insertar al principio o en medio**: hay que desplazar todos los de la derecha, como cuando alguien se cuela en la fila del cine y todos se corren un asiento. Eso es **O(n)**.

Añadir al **final** es rápido: O(1) en promedio (las listas dinámicas reservan espacio extra).

En Python es `list`; en Java, `ArrayList`; en Go, slice; en Rust, `Vec`.

---

## Lista enlazada: la búsqueda del tesoro

Cada elemento (**nodo**) guarda su valor y una **flecha** al siguiente. No están juntos en memoria.

```text
[10|•]──►[20|•]──►[30|•]──►None
```

- Para llegar al tercero, hay que pasar por el primero y el segundo: **acceso O(n)**.
- Pero si ya estás en un nodo, insertar o quitar el siguiente es solo cambiar una flecha: **O(1)**.

```python
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente

lista = Nodo(10, Nodo(20, Nodo(30)))
actual = lista
while actual:
    print(actual.valor, end=" ")
    actual = actual.siguiente
```

```out
10 20 30
```

> En el día a día casi siempre usarás arrays. Las listas enlazadas aparecen mucho en **entrevistas**.

---

## Pila (stack): el último en entrar sale primero

Solo puedes poner (**push**) y quitar (**pop**) por arriba. A eso se le llama **LIFO** (*Last In, First Out*).

```python
pila = []
pila.append("abrir archivo")
pila.append("escribir")
pila.append("borrar línea")
print(pila.pop())   # deshacer lo último
print(pila)
```

```out
borrar línea
['abrir archivo', 'escribir']
```

Usos reales: el botón **Deshacer**, el botón **Atrás** del navegador, comprobar si los paréntesis están equilibrados y la propia **pila de llamadas** del programa.

---

## Cola (queue): el primero en llegar sale primero

Se añade por un extremo y se saca por el otro: **FIFO** (*First In, First Out*), como la fila del súper.

```python
from collections import deque

fila = deque()
fila.append("Ana")
fila.append("Luis")
fila.append("Eva")
print(fila.popleft())   # atiende al primero
print(list(fila))
```

```out
Ana
['Luis', 'Eva']
```

Usos reales: tareas pendientes en un servidor, la cola de impresión, mensajes entre servicios y el recorrido **en anchura** (BFS) de grafos.

!> En Python no uses `lista.pop(0)` para una cola: es O(n) porque desplaza todo. Usa `deque`, que es O(1) en ambos extremos.

---

## Resumen

| Estructura | Acceso | Insertar / quitar | Úsala para… |
|---|---|---|---|
| Array | O(1) | O(1) al final, O(n) en medio | Casi todo |
| Lista enlazada | O(n) | O(1) con el nodo | Entrevistas, colas internas |
| Pila | Solo la cima | O(1) | Deshacer, paréntesis |
| Cola | Solo los extremos | O(1) | Tareas en orden de llegada |

?> problemas clásicos: invertir una lista enlazada, validar paréntesis con una pila, implementar una cola con dos pilas.

=== fu-hash ===

## La idea: el guardarropa

En un guardarropa no buscas tu abrigo entre todos: te dan un **número** y vas directo al gancho. Una **tabla hash** funciona igual:

1. Tomas la **clave** (por ejemplo, `"ana"`).
2. Una **función hash** la convierte en un número.
3. Ese número indica en qué **casilla** está el valor.

Resultado: buscar, insertar y borrar en **O(1)** de media, da igual que haya 10 o 10 millones de elementos.

En Python es `dict` (y `set`); en Java, `HashMap`/`HashSet`; en Go, `map`; en Rust, `HashMap`.

---

## Cómo funciona por dentro

```text
"ana"  ─hash→ 7  ─→ casilla 7 = 30
"luis" ─hash→ 2  ─→ casilla 2 = 25
```

```python
edades = {"ana": 30, "luis": 25}
edades["eva"] = 41        # insertar: O(1)
print(edades["luis"])     # buscar: O(1)
print("zoe" in edades)    # ¿existe?: O(1)
```

```out
25
False
```

¿Y si dos claves caen en la misma casilla? Es una **colisión**. La tabla la resuelve guardando ambas en esa casilla (en una pequeña lista) o buscando otra libre. Mientras haya pocas, todo sigue siendo O(1).

!> Las claves deben ser **inmutables**: si cambiaran, su hash cambiaría y no se encontrarían. Por eso en Python una tupla puede ser clave, pero una lista no.

---

## Set: solo las claves

Un **set** es una tabla hash sin valores: sirve para saber si algo **ya está**, y elimina duplicados automáticamente.

```python
visitas = ["ana", "luis", "ana", "eva", "luis"]
unicos = set(visitas)
print(len(unicos))
print("eva" in unicos)
```

```out
3
True
```

---

## El truco que resuelve medio examen

Muchos problemas que parecen necesitar dos bucles (O(n²)) se resuelven en O(n) con un diccionario. Ejemplo: **¿qué dos números suman 9?**

```python
nums = [2, 7, 11, 15]
objetivo = 9
vistos = {}                  # valor → posición
for i, n in enumerate(nums):
    falta = objetivo - n
    if falta in vistos:      # ¿ya vi el que me falta?
        print(vistos[falta], i)
    vistos[n] = i
```

```out
0 1
```

En lugar de comparar cada número con todos los demás, **recordamos lo que ya vimos** y preguntamos en O(1) si está el complemento.

> Patrones con hash: **contar frecuencias**, **detectar duplicados**, **agrupar** (por ejemplo, anagramas) y **buscar complementos**.

---

## Resumen

- Una tabla hash convierte la clave en una posición: búsqueda **O(1) de media**.
- `dict` guarda clave → valor; `set` solo guarda claves únicas.
- Las claves deben ser **inmutables**.
- Si tu solución tiene dos bucles anidados buscando algo, prueba con un diccionario.

?> «Two Sum» es probablemente la pregunta de entrevista más famosa del mundo, y se resuelve exactamente como acabas de ver.

=== fu-tree ===

## La idea: jerarquías y redes

No todo es una fila. Hay datos con **forma de árbol** (carpetas dentro de carpetas, un organigrama) y datos con **forma de red** (amigos en una red social, ciudades unidas por carreteras).

- Un **árbol** tiene una **raíz** arriba y cada nodo tiene **hijos**. No hay ciclos.
- Un **grafo** son **nodos** unidos por **aristas**, sin jerarquía; puede tener ciclos.

> Un árbol es un tipo especial de grafo: conectado y sin ciclos.

---

## Árbol binario de búsqueda (BST)

Cada nodo tiene como mucho dos hijos, y cumple una regla: **los menores a la izquierda, los mayores a la derecha**.

```text
        8
      /   \
     3     10
    / \      \
   1   6      14
```

Para buscar el 6: empiezas en 8 → 6 es menor, vas a la izquierda → llegas a 3 → 6 es mayor, vas a la derecha → ¡encontrado! Como en la búsqueda binaria, cada paso **descarta media rama**: **O(log n)** si el árbol está equilibrado.

!> Si insertas datos ya ordenados (1, 2, 3, 4…), el árbol se convierte en una línea y buscar vuelve a ser O(n). Por eso existen árboles que se **auto-equilibran** (AVL, rojo-negro).

---

## Recorrer un árbol

Recorrer en **orden** (*inorden*: izquierda, nodo, derecha) un BST devuelve los valores **ordenados**:

```python
class Nodo:
    def __init__(self, v, izq=None, der=None):
        self.v, self.izq, self.der = v, izq, der

def inorden(n):
    if n is None:
        return []
    return inorden(n.izq) + [n.v] + inorden(n.der)

raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6)), Nodo(10, None, Nodo(14)))
print(inorden(raiz))
```

```out
[1, 3, 6, 8, 10, 14]
```

Fíjate en que la función se llama a sí misma: los árboles y la **recursión** van de la mano.

---

## Grafos: cómo se guardan

La forma más común es una **lista de adyacencia**: un diccionario donde cada nodo tiene la lista de sus vecinos.

```text
  A ── B
  │    │
  C ── D
```

```python
grafo = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
}
print(grafo["A"])
```

```out
['B', 'C']
```

---

## BFS y DFS: dos formas de explorar

- **BFS** (en anchura): explora **por niveles**, primero los vecinos, luego los vecinos de los vecinos. Usa una **cola**. Encuentra el **camino más corto** (en número de pasos).
- **DFS** (en profundidad): sigue un camino hasta el fondo y luego retrocede. Usa una **pila** (o recursión). Útil para detectar ciclos o explorar todo.

```python
from collections import deque

grafo = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"], "D": [], "E": []}
visitados = ["A"]
cola = deque(["A"])
while cola:
    nodo = cola.popleft()
    for v in grafo[nodo]:
        if v not in visitados:
            visitados.append(v)
            cola.append(v)
print(visitados)
```

```out
['A', 'B', 'C', 'D', 'E']
```

> Otras estructuras útiles: el **heap** (saca siempre el menor en O(log n), ideal para colas de prioridad) y el **trie** (árbol de letras para autocompletar).

---

## Resumen

- **Árbol**: jerarquía sin ciclos. **BST**: menores a la izquierda, mayores a la derecha; búsqueda O(log n) si está equilibrado.
- **Grafo**: nodos y aristas; se guarda como lista de adyacencia.
- **BFS** usa una cola y da el camino más corto; **DFS** usa una pila o recursión.

?> árboles y grafos son el tema estrella de las entrevistas en empresas grandes: recorridos, profundidad máxima, número de islas, camino más corto.

=== fu-sort ===

## La idea: ordenar para encontrar

Buscar en datos **desordenados** obliga a mirarlos todos (O(n)). Si están **ordenados**, puedes usar búsqueda binaria (O(log n)). Por eso ordenar es una de las operaciones más importantes de la informática.

> Piensa en una guía telefónica: si estuviera desordenada, sería inútil.

---

## Búsqueda binaria paso a paso

Buscamos el **23** en una lista ordenada:

```text
[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
 izq          medio=16             der
```

1. El medio es 16. Como 23 > 16, descartamos la mitad izquierda.
2. Quedan `[23, 38, 56, 72, 91]`; el medio es 56. Como 23 < 56, descartamos la derecha.
3. Quedan `[23, 38]`; el medio es 23. ¡Encontrado!

```python
def buscar(nums, x):
    izq, der = 0, len(nums) - 1
    while izq <= der:
        medio = (izq + der) // 2
        if nums[medio] == x:
            return medio
        if nums[medio] < x:
            izq = medio + 1
        else:
            der = medio - 1
    return -1

print(buscar([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 23))
```

```out
5
```

---

## Ordenar: la forma lenta

**Bubble sort**: recorre la lista intercambiando vecinos desordenados, una y otra vez, hasta que no quede nada por intercambiar. Los grandes «flotan» hacia el final como burbujas.

```python
nums = [5, 1, 4, 2]
for i in range(len(nums)):
    for j in range(len(nums) - 1 - i):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
print(nums)
```

```out
[1, 2, 4, 5]
```

Dos bucles anidados → **O(n²)**. Fácil de entender, pero inservible con muchos datos.

---

## Ordenar: la forma rápida (divide y vencerás)

**Merge sort**:

1. **Divide** la lista en dos mitades.
2. **Ordena** cada mitad (repitiendo lo mismo, hasta tener listas de un elemento).
3. **Mezcla** las dos mitades ordenadas, tomando siempre el menor de los dos primeros.

```text
[5, 1, 4, 2]
[5, 1]   [4, 2]      dividir
[5][1]   [4][2]
[1, 5]   [2, 4]      mezclar
[1, 2, 4, 5]
```

Hay log n niveles de división y en cada nivel se mezclan n elementos: **O(n log n)**. Es lo mejor posible para un ordenamiento que compara elementos.

**Quicksort** elige un **pivote** y separa menores y mayores. Es muy rápido en la práctica (O(n log n) de media), pero con pivotes desafortunados cae a O(n²).

---

## En la práctica

Nunca escribirás tu propio sort en el trabajo: usarás el del lenguaje, que es O(n log n) y está muy optimizado (Python usa **Timsort**).

```python
usuarios = [("ana", 31), ("luis", 25), ("eva", 31)]
print(sorted(usuarios, key=lambda u: u[1]))
```

```out
[('luis', 25), ('ana', 31), ('eva', 31)]
```

Fíjate: `ana` y `eva` tienen la misma edad y conservan su orden original. Eso es un ordenamiento **estable**.

---

## Resumen

| Algoritmo | Complejidad | Nota |
|---|---|---|
| Búsqueda lineal | O(n) | Sin requisitos |
| Búsqueda binaria | O(log n) | Datos ordenados |
| Bubble / inserción | O(n²) | Solo para aprender |
| Merge sort | O(n log n) | Estable y predecible |
| Quicksort | O(n log n) medio | O(n²) en el peor caso |

?> la búsqueda binaria aparece muchísimo en entrevistas, a veces disfrazada: «encuentra el primer día en que falló el build» o «la raíz cuadrada entera de un número».

=== fu-rec ===

## La idea: resolver con una versión más pequeña

Una función **recursiva** se llama a sí misma para resolver una versión **más pequeña** del mismo problema.

> Es como las muñecas rusas: abres una y dentro hay otra igual pero más pequeña, hasta llegar a la última, que ya no se abre.

Toda recursión necesita dos partes:

1. **Caso base**: el problema es tan pequeño que la respuesta es obvia (la muñeca que no se abre).
2. **Paso recursivo**: reduces el problema y confías en que la función resuelva el resto.

---

## Un ejemplo paso a paso

El factorial: 4! = 4 × 3 × 2 × 1. Fíjate en que **4! = 4 × 3!**.

```python
def factorial(n):
    if n <= 1:              # caso base
        return 1
    return n * factorial(n - 1)   # paso recursivo

print(factorial(4))
```

```out
24
```

Así se resuelve:

```text
factorial(4)
= 4 * factorial(3)
= 4 * 3 * factorial(2)
= 4 * 3 * 2 * factorial(1)
= 4 * 3 * 2 * 1      ← caso base
= 24
```

Cada llamada espera a la siguiente en la **pila de llamadas**. Sin caso base, se llenaría la pila (stack overflow).

---

## Cuando la recursión se vuelve lenta

Fibonacci: cada número es la suma de los dos anteriores (0, 1, 1, 2, 3, 5, 8…).

```python
llamadas = 0
def fib(n):
    global llamadas
    llamadas += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(20), llamadas)
```

```out
6765 21891
```

¡Casi 22 000 llamadas para fib(20)! `fib(18)` se calcula muchas veces, `fib(17)` todavía más… El trabajo crece de forma **exponencial**.

---

## Programación dinámica: recordar resultados

La solución: **no calcules dos veces lo mismo**. Guarda cada resultado la primera vez (*memoización*).

```python
from functools import lru_cache

llamadas = 0
@lru_cache(maxsize=None)
def fib(n):
    global llamadas
    llamadas += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(20), llamadas)
```

```out
6765 21
```

De 21 891 llamadas a **21**. Eso es **programación dinámica**: dividir en subproblemas que se repiten y guardar sus resultados.

También se puede hacer **de abajo arriba** (*tabulación*), sin recursión:

```python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print(fib(90))
```

```out
2880067194370816120
```

---

## Cómo pensar un problema recursivo

1. ¿Cuál es el caso más pequeño que sé resolver sin pensar? → caso base.
2. Si alguien me resolviera el problema para un tamaño un poco menor, ¿cómo lo usaría? → paso recursivo.
3. ¿Se repiten subproblemas? → añade memoización.

!> El error más común es olvidar el caso base, o escribir uno que nunca se alcanza (por ejemplo, restar 2 y comprobar `n == 1` con n par).

---

## Resumen

- Recursión = caso base + paso recursivo con un problema más pequeño.
- Cada llamada ocupa espacio en la pila: sin caso base, stack overflow.
- Si los subproblemas se repiten, la **programación dinámica** los guarda y pasa de exponencial a lineal.

?> la programación dinámica es lo que más miedo da en las entrevistas de empresas grandes. La ruta **Entrevistas** la trabaja paso a paso, de fácil a casi imposible.

=== fu-clean ===

## La idea: el código se lee más de lo que se escribe

Escribes una función una vez, pero tú y tus compañeros la **leerán** decenas de veces: para arreglar un bug, añadir algo o entender qué hace. **Código limpio** es código que se entiende rápido y que se puede cambiar sin miedo.

> Escribe como si la persona que va a mantener tu código fuera un psicópata que sabe dónde vives. (Proverbio clásico de programadores.)

---

## Nombres que se explican solos

Compara:

```python
def f(l):
    t = 0
    for x in l:
        if x[1] > 18:
            t += 1
    return t
```

```python
def contar_adultos(usuarios):
    adultos = 0
    for nombre, edad in usuarios:
        if edad >= EDAD_ADULTA:
            adultos += 1
    return adultos
```

Hacen casi lo mismo, pero la segunda **se lee como una frase**. Reglas:

- Nombres que dicen **qué es** o **qué hace**: `dias_hasta_caducar`, no `d`.
- Funciones con **verbo**: `enviar_email`, `calcular_total`.
- Booleanos como pregunta: `es_valido`, `tiene_permiso`.
- **Sin números mágicos**: `EDAD_ADULTA = 18` en lugar de un `18` suelto.

---

## Funciones pequeñas que hacen una cosa

Si para describir una función necesitas la palabra «y» («valida el formulario **y** guarda en la base de datos **y** envía un email»), probablemente son tres funciones.

**Retornos tempranos** en vez de anidar:

```python
def precio_final(precio, es_socio):
    if precio <= 0:
        return 0
    if not es_socio:
        return precio
    return precio * 0.9

print(precio_final(100, True), precio_final(100, False), precio_final(-5, True))
```

```out
90.0 100 0
```

Cada caso se resuelve y sale. Sin `if` dentro de `if` dentro de `if`.

---

## Principios con nombre propio

- **DRY** (*Don't Repeat Yourself*): si copias y pegas la misma lógica, extráela a una función. Si mañana cambia, la cambias en un solo sitio.
- **YAGNI** (*You Aren't Gonna Need It*): no construyas cosas «por si acaso». Añádelas cuando hagan falta.
- **KISS** (*Keep It Simple*): la solución más sencilla que funcione suele ser la mejor.

**Comentarios**: explican el **porqué**, no el **qué**.

```python
# Mal: suma 1 a i
i += 1

# Bien: la API cuenta las páginas desde 1, no desde 0
pagina = i + 1
```

!> Un comentario que repite el código es ruido, y cuando el código cambia y el comentario no, miente.

---

## Resumen

- Nombres claros, funciones pequeñas, sin números mágicos.
- Retornos tempranos en lugar de `if` anidados.
- **DRY**, **YAGNI** y **KISS**.
- Comenta el porqué, no el qué.

?> en las entrevistas de código **también se evalúa la limpieza**: nombres claros y funciones auxiliares bien pensadas suman puntos aunque el algoritmo sea el mismo.

=== fu-test ===

## La idea: una red de seguridad

Un **test automático** es código que comprueba que otro código hace lo que debe. Los ejecutas con un comando y te dicen en segundos si algo se ha roto.

> Es como la red de un trapecista: no impide caer, pero hace que puedas intentar cosas difíciles (cambiar y mejorar el código) sin miedo.

Sin tests, cada cambio es una apuesta. Con tests, si rompes algo te enteras **antes** de que lo note un usuario.

---

## Un test por dentro: Preparar, Actuar, Comprobar

Todo test tiene tres partes (patrón **AAA**: *Arrange, Act, Assert*):

```python
def aplicar_descuento(precio, porcentaje):
    return round(precio * (1 - porcentaje / 100), 2)

def test_descuento_del_20():
    precio = 50                              # Preparar
    resultado = aplicar_descuento(precio, 20)  # Actuar
    assert resultado == 40                   # Comprobar

test_descuento_del_20()
print("test superado")
```

```out
test superado
```

Si `assert` falla, lanza un error y el test se marca en rojo. Herramientas como **pytest** (Python), **JUnit** (Java) o `go test` ejecutan cientos de tests y te muestran cuáles fallan.

---

## Prueba los casos límite

Los bugs viven en los bordes. Además del caso normal, prueba:

- Entrada **vacía**: lista vacía, texto vacío.
- **Un solo** elemento.
- **Cero** y **negativos**.
- Valores **enormes**.
- `None` / nulos y datos con formato incorrecto.

```python
def promedio(nums):
    return sum(nums) / len(nums) if nums else 0

print(promedio([2, 4, 6]))
print(promedio([]))
```

```out
4.0
0
```

Sin el `if nums`, la lista vacía provocaría una división entre cero.

---

## La pirámide de tests

```text
        ▲  End-to-end: pocos, lentos
       ▲▲▲  Integración: algunos
     ▲▲▲▲▲▲▲  Unitarios: muchos, rápidos
```

- **Unitarios**: una función o clase, aislada. Milisegundos.
- **Integración**: varias piezas juntas, por ejemplo tu código con una base de datos real.
- **End-to-end**: el sistema completo, como lo usaría una persona (por ejemplo, un navegador automatizado).

**Mocks**: cuando tu código llama a algo externo (una API de pagos, el reloj, el correo), en los tests lo sustituyes por un **doble** falso que responde lo que tú quieras. Así el test es rápido y no cobra dinero de verdad.

---

## TDD y cobertura

**TDD** (*Test-Driven Development*) es escribir el test **antes** que el código:

1. **Rojo**: escribe un test que falla.
2. **Verde**: escribe el código mínimo para que pase.
3. **Refactoriza**: mejora el código manteniendo los tests en verde.

La **cobertura** mide qué porcentaje de líneas ejecutan los tests.

!> 100 % de cobertura no significa cero bugs: puedes ejecutar una línea sin comprobar que su resultado sea correcto.

---

## Resumen

- Un test = Preparar, Actuar, Comprobar.
- Prueba los **casos límite**: vacío, uno, cero, negativos, enormes.
- Muchos unitarios, algunos de integración, pocos end-to-end.
- Usa **mocks** para lo externo.

?> en entrevistas, después de escribir tu solución, di en voz alta qué casos probarías. Demuestra madurez profesional.

=== fu-debug ===

## La idea: ser detective, no adivino

Depurar es encontrar **por qué** un programa no hace lo que esperas. El error de principiante es cambiar cosas al azar hasta que «funcione». El método profesional se parece al de un detective:

1. **Reproduce** el fallo de forma fiable.
2. **Aísla**: reduce el caso al mínimo que sigue fallando.
3. **Formula una hipótesis** («creo que la lista llega vacía») y **compruébala**.
4. **Corrige la causa**, no el síntoma.
5. **Añade un test** para que no vuelva.

---

## Leer un mensaje de error

Los errores no son tu enemigo: te dicen **qué** pasó y **dónde**. En Python, el *traceback* se lee **de abajo arriba**:

```text
Traceback (most recent call last):
  File "app.py", line 9, in <module>
    print(media(datos))
  File "app.py", line 4, in media
    return total / len(nums)
ZeroDivisionError: division by zero
```

- **Última línea**: el tipo de error y su mensaje → división por cero.
- **Justo encima**: dónde ocurrió → línea 4, función `media`.
- **Más arriba**: quién llamó a quién hasta llegar ahí.

> Busca la primera línea que sea de **tu** código, no de una librería: casi siempre el problema está ahí.

---

## Herramientas

- **print / logs**: imprime los valores en puntos clave para ver qué está pasando. Sencillo y eficaz.
- **Logs con niveles**: `DEBUG` (detalle), `INFO` (eventos normales), `WARNING` (algo raro), `ERROR` (algo falló).
- **Depurador**: pausa el programa en una línea (*breakpoint*) y te deja inspeccionar todas las variables y avanzar paso a paso. En Python, escribe `breakpoint()`; en VS Code, haz clic a la izquierda del número de línea.
- **git bisect**: si algo funcionaba antes, encuentra el commit que lo rompió con búsqueda binaria.
- **El patito de goma**: explica tu código, línea a línea, a un patito (o a un compañero). Al verbalizarlo, muchas veces descubres el error tú solo.

---

## Un caso real

```python
def media(nums):
    total = 0
    for n in nums:
        total += n
    return total / len(nums)

print(media([4, 6]))
print(media([]))
```

La primera llamada funciona; la segunda falla con `ZeroDivisionError`. La **causa** no es la división: es que no se contempló la lista vacía. Arreglarlo con un `try/except` que oculte el error sería tapar el síntoma; lo correcto es decidir qué significa la media de nada:

```python
def media(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

print(media([4, 6]), media([]))
```

```out
5.0 0
```

---

## Resumen

- Reproduce → aísla → hipótesis → corrige la causa → test.
- Lee los errores de abajo arriba y busca la primera línea de tu código.
- Usa prints, logs, el depurador y `git bisect`.

?> en entrevistas te pueden dar un código con un bug y pedirte que lo encuentres explicando tu razonamiento. Habla en voz alta siguiendo estos pasos.

=== fu-oop ===

## La idea: modelar el mundo con objetos

La **programación orientada a objetos** (POO) organiza el código en **objetos** que juntan **datos** (atributos) y **comportamiento** (métodos).

Una **clase** es el molde; un **objeto** es algo hecho con ese molde.

> La clase `Coche` es el plano del coche. Tu coche rojo y el coche azul del vecino son dos objetos distintos hechos con el mismo plano.

```python
class Cuenta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, cantidad):
        self.saldo += cantidad

mia = Cuenta("Ana")
mia.depositar(100)
print(mia.titular, mia.saldo)
```

```out
Ana 100
```

---

## Los cuatro pilares

1. **Encapsulación**: el objeto protege sus datos y solo deja cambiarlos a través de sus métodos. Así nadie pone un saldo negativo «por fuera».
2. **Abstracción**: muestras lo esencial y escondes los detalles. Usas `coche.arrancar()` sin saber cómo funciona el motor.
3. **Herencia**: una clase hija reutiliza y especializa a una madre (`Perro` hereda de `Animal`).
4. **Polimorfismo**: el mismo mensaje produce respuestas distintas según el objeto.

```python
class Animal:
    def hablar(self):
        return "..."

class Perro(Animal):
    def hablar(self):
        return "Guau"

class Gato(Animal):
    def hablar(self):
        return "Miau"

for a in [Perro(), Gato()]:
    print(a.hablar())
```

```out
Guau
Miau
```

---

## SOLID (1/2)

**SOLID** son cinco principios para que el código orientado a objetos sea fácil de cambiar.

**S — Responsabilidad única.** Una clase debe tener un solo motivo para cambiar. Si `Informe` calcula datos, genera un PDF y lo envía por email, tiene tres motivos: sepáralo.

**O — Abierto/cerrado.** Debes poder **añadir** comportamiento sin **modificar** el código existente. Si para añadir un método de pago nuevo tienes que tocar un `if/elif` gigante, rompes este principio; mejor que cada método de pago sea su propia clase.

**L — Sustitución de Liskov.** Una subclase debe poder usarse donde se espera la clase madre **sin sorpresas**. Si `Pinguino` hereda de `Ave` y `volar()` lanza un error, el código que usa aves se rompe: el diseño está mal.

---

## SOLID (2/2)

**I — Segregación de interfaces.** Mejor varias interfaces pequeñas que una enorme. No obligues a una `Impresora` simple a implementar `enviar_fax()`.

**D — Inversión de dependencias.** Depende de **abstracciones**, no de implementaciones concretas. Tu servicio no debería crear dentro una conexión a PostgreSQL; debería **recibir** «algo que guarde usuarios». Así puedes cambiar la base de datos o pasar uno falso en los tests.

```python
class Servicio:
    def __init__(self, repositorio):   # lo recibe desde fuera
        self.repo = repositorio

    def saludar(self, id):
        return "Hola, " + self.repo.nombre(id)

class RepoDePrueba:
    def nombre(self, id):
        return "Ada"

print(Servicio(RepoDePrueba()).saludar(1))
```

```out
Hola, Ada
```

> **Composición mejor que herencia**: en vez de crear jerarquías profundas, construye objetos combinando otros más simples.

---

## Resumen

- Clase = molde; objeto = ejemplar.
- Encapsulación, abstracción, herencia y polimorfismo.
- **SOLID**: una responsabilidad, abierto a extensión, subclases sustituibles, interfaces pequeñas, depender de abstracciones.

?> te pueden pedir que expliques SOLID con ejemplos o que diseñes las clases de un sistema (un parking, una máquina expendedora). Piensa en responsabilidades antes que en código.

=== fu-pat ===

## La idea: soluciones con nombre

Un **patrón de diseño** es una solución probada a un problema que aparece una y otra vez. Conocerlos te da dos cosas: **ideas** para resolver problemas y un **vocabulario** común («aquí usaría un Observer») que todo el equipo entiende.

> No hay que memorizarlos todos. Basta con reconocer el problema que resuelve cada uno.

---

## Strategy: intercambiar el algoritmo

**Problema**: tienes varias formas de hacer lo mismo (calcular un descuento, ordenar, pagar) y quieres elegir una en tiempo de ejecución sin llenar el código de `if`.

**Solución**: cada forma es un objeto (o una función) intercambiable.

```python
def sin_descuento(precio):
    return precio

def black_friday(precio):
    return precio * 0.5

def cobrar(precio, estrategia):
    return estrategia(precio)

print(cobrar(80, sin_descuento), cobrar(80, black_friday))
```

```out
80 40.0
```

Añadir un descuento nuevo no obliga a tocar `cobrar`.

---

## Observer: avisar a los interesados

**Problema**: cuando ocurre algo (un pedido se paga), varias partes deben reaccionar (enviar email, actualizar stock, sumar puntos), pero no quieres que el módulo de pagos las conozca todas.

**Solución**: los interesados se **suscriben** y el emisor los avisa.

```python
suscriptores = []

def suscribir(funcion):
    suscriptores.append(funcion)

def pedido_pagado(id):
    for avisar in suscriptores:
        avisar(id)

suscribir(lambda id: print("email para pedido", id))
suscribir(lambda id: print("stock actualizado", id))
pedido_pagado(42)
```

```out
email para pedido 42
stock actualizado 42
```

Es la idea detrás de los eventos de JavaScript, los webhooks y las colas de mensajes.

---

## Otros que verás a diario

- **Factory**: centraliza la creación de objetos complejos (`crear_notificador("email")`).
- **Decorator**: añade comportamiento envolviendo algo sin modificarlo (los `@decoradores` de Python son exactamente eso).
- **Adapter**: hace que una interfaz encaje con otra, como un adaptador de enchufe.
- **Repository**: esconde el acceso a la base de datos tras métodos como `buscar_usuario(id)`.
- **Dependency Injection**: recibir las dependencias desde fuera (lo viste en SOLID).
- **Singleton**: una única instancia global.

!> El Singleton es estado global disfrazado: hace los tests difíciles. Úsalo muy poco.

---

## Resumen

| Patrón | Problema que resuelve |
|---|---|
| Strategy | Elegir entre algoritmos intercambiables |
| Observer | Avisar a varios cuando algo cambia |
| Factory | Centralizar la creación de objetos |
| Decorator | Añadir comportamiento sin modificar |
| Adapter | Hacer compatibles dos interfaces |

?> en entrevistas de diseño orientado a objetos (por ejemplo, «diseña un sistema de notificaciones») menciona el patrón que usarías y **por qué**: muestra criterio, no memoria.

=== fu-http ===

## La idea: pedir y responder

Cada vez que abres una web o una app carga datos, tu dispositivo (el **cliente**) envía una **petición** a un **servidor**, y el servidor devuelve una **respuesta**. El idioma que usan es **HTTP**.

> Es como pedir en un restaurante: dices qué quieres (petición), la cocina lo prepara y el camarero te trae el plato o te dice «no queda» (respuesta con un código).

HTTP es **sin estado**: cada petición es independiente. El servidor no «recuerda» la anterior a menos que le envíes algo que te identifique (una cookie o un token).

---

## Anatomía de una petición

```http
GET /api/usuarios/42 HTTP/1.1
Host: ejemplo.com
Authorization: Bearer abc123
Accept: application/json
```

- **Método** (`GET`): qué quieres hacer.
- **Ruta** (`/api/usuarios/42`): sobre qué recurso.
- **Cabeceras**: información extra (quién eres, qué formato aceptas).
- **Cuerpo** (opcional): los datos que envías, por ejemplo al crear algo.

Y la respuesta:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"id": 42, "nombre": "Ada"}
```

---

## Métodos: los verbos

| Método | Para qué | Ejemplo |
|---|---|---|
| `GET` | Leer | Ver el perfil 42 |
| `POST` | Crear | Registrar un usuario |
| `PUT` | Reemplazar entero | Guardar el perfil completo |
| `PATCH` | Modificar una parte | Cambiar solo el email |
| `DELETE` | Borrar | Eliminar la cuenta |

Una operación es **idempotente** si hacerla varias veces tiene el mismo efecto que hacerla una vez. `GET`, `PUT` y `DELETE` lo son; `POST` no (dos POST crean dos usuarios). Importa mucho cuando hay que **reintentar** una petición que falló por la red.

---

## Códigos de estado: cómo fue

El primer dígito te dice de quién es el problema:

- **2xx — Todo bien**: `200 OK`, `201 Created` (se creó algo), `204 No Content`.
- **3xx — Ve a otro sitio**: `301` (se mudó para siempre), `304` (no cambió, usa tu caché).
- **4xx — Error del cliente** (tú pediste algo mal): `400` datos mal formados, `401` no sabemos quién eres, `403` sabemos quién eres pero no tienes permiso, `404` no existe, `429` demasiadas peticiones.
- **5xx — Error del servidor** (no es culpa tuya): `500` fallo interno, `502`/`503`/`504` problemas con servidores intermedios o caídos.

> Truco: **4xx = «tú»**, **5xx = «yo»** (el servidor).

---

## APIs REST

Una **API REST** organiza las URLs alrededor de **recursos** (sustantivos en plural) y usa los métodos HTTP como verbos:

```text
GET    /usuarios          lista
GET    /usuarios/42       uno
POST   /usuarios          crear
PATCH  /usuarios/42       modificar
DELETE /usuarios/42       borrar
GET    /usuarios/42/pedidos
```

!> Evita URLs con verbos como `/obtenerUsuario?id=42` o `/borrarPedido`: el verbo ya lo da el método.

Buenas prácticas: responder en **JSON**, **paginar** listas largas (`?page=2&limit=20`), **versionar** (`/v1/...`) y devolver errores con un mensaje claro.

---

## Resumen

- Cliente pide, servidor responde; HTTP no guarda estado.
- Métodos: GET leer, POST crear, PUT/PATCH modificar, DELETE borrar.
- Códigos: 2xx bien, 3xx redirección, 4xx culpa del cliente, 5xx culpa del servidor.
- REST: recursos en plural y el verbo lo pone el método.

?> en entrevistas de backend son muy típicas: «¿diferencia entre 401 y 403?», «¿qué significa idempotente?» y «diseña la API REST de una tienda».

=== fu-sql ===

## La idea: hojas de cálculo que se hablan

Una **base de datos relacional** guarda la información en **tablas**, como hojas de cálculo: cada **fila** es un registro y cada **columna** un dato.

Tabla `usuarios`:

| id | nombre | edad | pais |
|---|---|---|---|
| 1 | Ana | 31 | MX |
| 2 | Luis | 17 | ES |
| 3 | Eva | 45 | MX |

**SQL** es el lenguaje para hablar con ella. Lo usan PostgreSQL, MySQL, SQLite, SQL Server… y lo usarás toda tu carrera.

---

## Leer datos: SELECT

```sql
SELECT nombre, edad
FROM usuarios
WHERE edad >= 18
ORDER BY edad DESC;
```

Se lee casi como inglés: «selecciona nombre y edad, de usuarios, donde la edad sea al menos 18, ordenado por edad de mayor a menor».

| nombre | edad |
|---|---|
| Eva | 45 |
| Ana | 31 |

Más filtros: `AND`, `OR`, `IN ('MX','ES')`, `BETWEEN 18 AND 30`, `LIKE 'A%'` (empieza por A) e `IS NULL`.

!> `WHERE edad = NULL` nunca funciona: `NULL` no es igual a nada. Se escribe `IS NULL`.

---

## Crear, cambiar y borrar

```sql
INSERT INTO usuarios (nombre, edad, pais)
VALUES ('Zoe', 28, 'AR');

UPDATE usuarios SET edad = 32 WHERE id = 1;

DELETE FROM usuarios WHERE id = 2;
```

!> Un `UPDATE` o `DELETE` **sin `WHERE`** afecta a **todas** las filas. Antes de ejecutarlo, prueba el mismo `WHERE` con un `SELECT` para ver qué filas tocarás.

---

## Contar y agrupar

Las **funciones de agregación** resumen muchas filas en un número: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.

```sql
SELECT pais, COUNT(*) AS total, AVG(edad) AS media
FROM usuarios
GROUP BY pais;
```

| pais | total | media |
|---|---|---|
| ES | 1 | 17 |
| MX | 2 | 38 |

- `GROUP BY` junta las filas con el mismo valor.
- `WHERE` filtra **filas antes** de agrupar.
- `HAVING` filtra **grupos después** de agrupar: `HAVING COUNT(*) > 1`.

---

## Pruébalo con código

Python trae SQLite incorporado, así que puedes practicar SQL sin instalar nada:

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE usuarios (nombre TEXT, edad INT, pais TEXT)")
db.executemany("INSERT INTO usuarios VALUES (?, ?, ?)",
               [("Ana", 31, "MX"), ("Luis", 17, "ES"), ("Eva", 45, "MX")])
for fila in db.execute("SELECT pais, COUNT(*) FROM usuarios GROUP BY pais"):
    print(fila)
```

```out
('ES', 1)
('MX', 2)
```

---

## Resumen

| Quiero… | SQL |
|---|---|
| Leer | `SELECT … FROM … WHERE … ORDER BY …` |
| Crear | `INSERT INTO … VALUES …` |
| Modificar | `UPDATE … SET … WHERE …` |
| Borrar | `DELETE FROM … WHERE …` |
| Resumir | `COUNT/SUM/AVG … GROUP BY … HAVING …` |

?> casi todas las entrevistas de backend o datos incluyen una consulta SQL: «el país con más usuarios», «usuarios sin pedidos», «el segundo salario más alto».

=== fu-sql2 ===

## La idea: tablas que se relacionan

En lugar de repetir los datos del usuario en cada pedido, se guardan en tablas separadas y se **relacionan** con un identificador:

`usuarios`

| id | nombre |
|---|---|
| 1 | Ana |
| 2 | Luis |

`pedidos`

| id | usuario_id | total |
|---|---|---|
| 10 | 1 | 50 |
| 11 | 1 | 20 |

`usuario_id` es una **clave foránea**: apunta al `id` (la **clave primaria**) de `usuarios`. Luis no tiene pedidos.

---

## JOIN: unir tablas

```sql
SELECT u.nombre, p.total
FROM usuarios u
INNER JOIN pedidos p ON p.usuario_id = u.id;
```

| nombre | total |
|---|---|
| Ana | 50 |
| Ana | 20 |

**INNER JOIN** solo devuelve filas con pareja en ambas tablas: Luis no aparece.

```sql
SELECT u.nombre, p.total
FROM usuarios u
LEFT JOIN pedidos p ON p.usuario_id = u.id;
```

| nombre | total |
|---|---|
| Ana | 50 |
| Ana | 20 |
| Luis | NULL |

**LEFT JOIN** devuelve **todas** las filas de la izquierda, aunque no tengan pareja (las columnas de la derecha quedan en `NULL`). Truco clásico: `WHERE p.id IS NULL` para encontrar usuarios **sin** pedidos.

---

## Índices: el índice de un libro

Para encontrar un tema en un libro de 800 páginas no las lees todas: vas al **índice** del final. Un **índice** en una base de datos es lo mismo: una estructura ordenada (normalmente un árbol B) que permite encontrar filas en O(log n) en vez de recorrer toda la tabla.

```sql
CREATE INDEX idx_pedidos_usuario ON pedidos(usuario_id);
```

- Acelera mucho las búsquedas por esa columna (`WHERE`, `JOIN`, `ORDER BY`).
- A cambio, ocupa espacio y hace un poco más lentas las escrituras (hay que actualizar el índice).

> Con `EXPLAIN` (o `EXPLAIN ANALYZE` en PostgreSQL) ves si una consulta usa un índice o recorre toda la tabla.

---

## Transacciones: todo o nada

Una transferencia bancaria son dos operaciones: restar de una cuenta y sumar a otra. Si el servidor se cae entre las dos, el dinero desaparece. Una **transacción** las agrupa:

```sql
BEGIN;
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
COMMIT;   -- o ROLLBACK si algo falló
```

Las bases de datos relacionales garantizan **ACID**:

- **A**tomicidad: se aplica todo o nada.
- **C**onsistencia: las reglas (claves, restricciones) siempre se cumplen.
- a**I**slamiento: las transacciones simultáneas no se pisan.
- **D**urabilidad: lo confirmado sobrevive a un apagón.

---

## El problema N+1

Un error muy común con ORMs: cargas 100 pedidos y luego, **uno a uno**, haces una consulta para obtener el usuario de cada pedido. Resultado: 1 + 100 = **101 consultas**.

!> Si tu página tarda y ves cientos de consultas parecidas en los logs, sospecha de un N+1. Se arregla con un `JOIN` o cargando todo de una vez (`WHERE id IN (...)`).

---

## Resumen

- Clave primaria identifica; clave foránea relaciona.
- `INNER JOIN` solo coincidencias; `LEFT JOIN` todo lo de la izquierda.
- Los **índices** aceleran lecturas a cambio de espacio y escrituras.
- **Transacciones ACID**: todo o nada.
- Evita el **N+1**.

?> preguntas clásicas: diferencia entre INNER y LEFT JOIN, qué es un índice y cuándo no crearlo, qué significa ACID.

=== fu-sec ===

## La idea: piensa como un atacante

La seguridad no es un añadido del final: es parte de escribir código. La pregunta clave es siempre «**¿qué pasa si alguien me envía algo malicioso?**».

Dos conceptos que se confunden mucho:

- **Autenticación**: ¿**quién** eres? (usuario y contraseña, Google, huella).
- **Autorización**: ¿**qué** puedes hacer? (¿puedes borrar este pedido?).

> En HTTP: 401 = no estás autenticado; 403 = estás autenticado pero no autorizado.

---

## Contraseñas: nunca en texto claro

Si guardas las contraseñas tal cual y alguien roba la base de datos, tiene todas las cuentas (y la gente repite contraseñas en otros sitios).

Se guarda un **hash**: una huella de una sola dirección. Al iniciar sesión, calculas el hash de lo que escribió el usuario y lo comparas.

```python
import hashlib

huella = hashlib.sha256(b"mi-clave").hexdigest()
print(len(huella), huella[:16])
```

```out
64 0f8cf6de6ba0b4e9
```

!> Para contraseñas **no** uses hashes rápidos como SHA-256 o MD5: un atacante prueba miles de millones por segundo. Usa algoritmos **lentos y con sal** como **bcrypt**, **scrypt** o **Argon2**. La sal es un valor aleatorio por usuario que impide usar tablas precalculadas.

---

## Inyección SQL

El ataque clásico: el usuario escribe código SQL donde esperabas un dato.

```python
nombre = "x' OR '1'='1"
consulta = "SELECT * FROM usuarios WHERE nombre = '" + nombre + "'"
print(consulta)
```

```out
SELECT * FROM usuarios WHERE nombre = 'x' OR '1'='1'
```

¡La condición siempre es verdadera y devuelve **todos** los usuarios! La solución es **nunca concatenar** datos del usuario en SQL. Usa **consultas parametrizadas**: la base de datos trata el valor como dato, nunca como código.

```python
import sqlite3

nombre = "x' OR '1'='1"
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE usuarios (nombre TEXT)")
db.execute("INSERT INTO usuarios VALUES ('ana')")
filas = db.execute("SELECT * FROM usuarios WHERE nombre = ?", (nombre,)).fetchall()
print(filas)
```

```out
[]
```

---

## Otros ataques del OWASP Top 10

- **XSS**: inyectar JavaScript en una página que verán otros usuarios (por ejemplo, en un comentario). Defensa: **escapar** todo lo que muestras en HTML y usar *Content Security Policy*.
- **CSRF**: una web maliciosa hace que tu navegador envíe una petición a otra web donde tienes sesión iniciada. Defensa: tokens anti-CSRF y cookies `SameSite`.
- **Control de acceso roto**: el usuario 5 cambia la URL a `/pedidos/6` y ve el pedido de otro. Defensa: **comprueba permisos en el servidor** en cada petición.
- **Secretos expuestos**: claves de API subidas a GitHub. Defensa: variables de entorno, `.gitignore` y gestores de secretos.

!> Ocultar un botón en la interfaz no es seguridad: cualquiera puede enviar la petición directamente.

---

## Sesiones, tokens y HTTPS

- **Sesión con cookie**: el servidor guarda la sesión y te da un identificador en una cookie.
- **Token JWT**: un texto **firmado** que contiene quién eres y caduca. El servidor verifica la firma sin guardar nada. Ojo: firmado **no es cifrado**; cualquiera puede leer su contenido.
- **OAuth / «Iniciar sesión con Google»**: delegas la autenticación en otro servicio sin compartir tu contraseña.
- **HTTPS** siempre: cifra el tráfico para que nadie en la red pueda leerlo ni modificarlo.

---

## Resumen

- Autenticación = quién eres; autorización = qué puedes hacer.
- Contraseñas con **bcrypt/Argon2**, nunca en claro ni con MD5.
- **Consultas parametrizadas** contra la inyección SQL.
- Escapa el HTML (XSS), usa tokens anti-CSRF y **comprueba permisos en el servidor**.
- Secretos fuera del código; HTTPS siempre.

?> en entrevistas de backend te preguntarán cómo guardar contraseñas, qué es una inyección SQL y cómo evitarla, y la diferencia entre autenticación y autorización.

=== fu-conc ===

## La idea: hacer varias cosas a la vez

Un cocinero que prepara una sopa no se queda mirando la olla mientras hierve: mientras tanto corta verduras. Eso es **concurrencia**: gestionar varias tareas que avanzan **solapadas**.

Si hay **dos** cocineros trabajando literalmente al mismo tiempo, eso es **paralelismo**: ejecución simultánea en varios núcleos de la CPU.

> Concurrencia es cómo **organizas** el trabajo; paralelismo es cómo lo **ejecutas**. Puedes tener concurrencia con un solo núcleo.

---

## Por qué importa: la espera

La mayor parte del tiempo, un servidor **espera**: a la base de datos, a la red, al disco. Si atiende las peticiones una por una, el procesador está ocioso casi siempre.

Herramientas para hacer varias cosas a la vez:

- **Hilos** (*threads*): varios flujos de ejecución dentro del mismo programa que comparten memoria.
- **Procesos**: programas separados con su propia memoria.
- **Asincronía** (`async/await`): un solo hilo que, mientras espera algo, atiende otras tareas.

---

## El peligro: la condición de carrera

Cuando dos hilos modifican el mismo dato a la vez, el resultado puede depender de quién llega primero. `contador += 1` parece una sola operación, pero son tres: **leer** el valor, **sumar** 1 y **escribir**.

```text
Hilo A: lee 5          Hilo B: lee 5
Hilo A: escribe 6      Hilo B: escribe 6
→ resultado 6, ¡debería ser 7!
```

La solución es un **candado** (*lock* o *mutex*): solo un hilo a la vez puede entrar en la zona crítica.

```python
import threading

contador = 0
candado = threading.Lock()

def sumar():
    global contador
    for _ in range(10000):
        with candado:
            contador += 1

hilos = [threading.Thread(target=sumar) for _ in range(4)]
for h in hilos:
    h.start()
for h in hilos:
    h.join()
print(contador)
```

```out
40000
```

---

## Deadlock: el abrazo mortal

Dos hilos, dos candados. El hilo A tiene el candado 1 y espera el 2; el hilo B tiene el 2 y espera el 1. Ninguno avanza nunca: es un **deadlock**.

```text
A: tiene 🔒1, espera 🔒2
B: tiene 🔒2, espera 🔒1
```

> La regla para evitarlo: todos los hilos toman los candados **siempre en el mismo orden**.

---

## En sistemas reales

- **Timeouts**: toda llamada por red debe tener un tiempo máximo de espera.
- **Reintentos con backoff exponencial**: si algo falla, reintenta esperando 1 s, 2 s, 4 s… para no saturar al servicio que ya sufre.
- **Idempotencia**: si reintentas un pago, no debe cobrarse dos veces.
- **Colas de mensajes**: un servicio deja trabajos en una cola y otros los procesan a su ritmo; así se absorben los picos de carga.

---

## Resumen

- Concurrencia = organizar tareas solapadas; paralelismo = ejecutarlas a la vez.
- Datos compartidos + varios hilos = **condición de carrera**; se protege con **candados**.
- **Deadlock**: espera circular; se evita con un orden fijo de candados.
- En red: timeouts, reintentos con backoff e idempotencia.

?> preguntas típicas: diferencia entre concurrencia y paralelismo, qué es una condición de carrera, cómo evitar un deadlock.

=== fu-ops ===

## La idea: «en mi máquina funciona»

Tu código funciona en tu portátil, pero en el servidor falla porque tiene otra versión de Python, falta una librería o la configuración es distinta. **Docker** resuelve eso empaquetando tu aplicación **con todo lo que necesita**.

> Un contenedor es como un contenedor de barco: dentro va la mercancía con su embalaje, y cualquier grúa del mundo sabe moverlo igual.

- **Imagen**: la plantilla (el sistema, las dependencias y tu código).
- **Contenedor**: una imagen en ejecución. De una imagen puedes lanzar muchos.

---

## Un Dockerfile

La receta para construir una imagen:

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "main.py"]
```

1. Parte de una imagen con Python.
2. Copia la lista de dependencias y las instala.
3. Copia tu código.
4. Indica qué ejecutar al arrancar.

```bash
docker build -t miapp .
docker run -p 8080:8000 miapp
```

> Se copian las dependencias **antes** que el código porque Docker guarda cada paso en caché: si solo cambias tu código, no reinstala todo.

---

## Varios servicios: Docker Compose

Una app real suele necesitar más piezas: la aplicación, una base de datos, una caché…

```yaml
services:
  app:
    build: .
    ports: ["8080:8000"]
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: secreto
```

`docker compose up` levanta todo con un solo comando, igual en tu portátil que en el de tu compañero.

---

## CI/CD: la cadena de montaje

**Integración continua (CI)**: cada vez que subes código, un servidor lo descarga, lo compila y ejecuta los tests automáticamente. Si algo falla, te avisa antes de que llegue a los demás.

**Entrega/despliegue continuo (CD)**: si todo pasa, se publica automáticamente.

```text
push → compilar → tests → imagen → desplegar
```

Herramientas: GitHub Actions (la que usa esta misma app), GitLab CI, Jenkins.

Estrategias para desplegar sin miedo:

- **Canary**: la versión nueva recibe primero solo un 5 % del tráfico.
- **Blue/green**: dos entornos idénticos; cambias el tráfico de uno a otro de golpe y puedes volver atrás al instante.
- **Rollback**: siempre debe ser fácil volver a la versión anterior.

---

## Resumen

- **Imagen** = plantilla; **contenedor** = imagen en ejecución.
- Un **Dockerfile** describe cómo construir la imagen; **Compose** levanta varios servicios.
- **CI** prueba cada cambio; **CD** lo publica.
- Despliega con canary o blue/green y ten siempre un rollback.

?> en entrevistas te pueden pedir que expliques qué pasa desde que haces `git push` hasta que el código está en producción.

=== fu-regex ===

## La idea: buscar por patrones

A veces no buscas un texto exacto sino un **patrón**: «cualquier número», «algo que parezca un email», «una fecha». Las **expresiones regulares** (*regex*) son un mini-lenguaje para describir esos patrones.

> `\d+` significa «uno o más dígitos». Con eso puedes sacar todos los números de un texto de una sola vez.

---

## Las piezas básicas

| Patrón | Significa | Coincide con |
|---|---|---|
| `abc` | El texto exacto | `abc` |
| `.` | Cualquier carácter | `a`, `7`, `!` |
| `\d` | Un dígito | `0`–`9` |
| `\w` | Letra, número o `_` | `a`, `Z`, `5` |
| `\s` | Espacio en blanco | espacio, tab |
| `[aeiou]` | Uno de esos | una vocal |
| `[^0-9]` | Cualquiera menos esos | no dígito |

---

## Cuántas veces

| Patrón | Significa |
|---|---|
| `*` | 0 o más veces |
| `+` | 1 o más veces |
| `?` | 0 o 1 vez (opcional) |
| `{3}` | Exactamente 3 |
| `{2,4}` | Entre 2 y 4 |
| `^` / `$` | Inicio / final del texto |

Ejemplo: una fecha `AAAA-MM-DD` es `\d{4}-\d{2}-\d{2}`.

```python
import re

print(re.findall(r"\d+", "tengo 3 gatos y 12 peces"))
print(bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", "2026-01-15")))
print(re.sub(r"\s+", " ", "mucho     espacio"))
```

```out
['3', '12']
True
mucho espacio
```

> En Python escribe las regex con `r"..."` (texto *raw*) para que las barras invertidas no se interpreten dos veces.

---

## Grupos: extraer partes

Los paréntesis `( )` capturan trozos del texto:

```python
import re

m = re.search(r"(\w+)@(\w+)\.com", "escribe a ada@encode.com")
print(m.group(1), m.group(2))
```

```out
ada encode
```

Y `|` significa «o»: `gato|perro`.

!> Las regex mal escritas pueden ser lentísimas con ciertos textos (*backtracking catastrófico*) y también ilegibles. Si una regex no cabe en una línea, considera escribir código normal.

---

## Resumen

- `\d` dígito, `\w` letra o número, `\s` espacio, `.` cualquiera.
- `*` 0+, `+` 1+, `?` opcional, `{n}` exacto, `^ $` inicio y final.
- `( )` captura grupos; `|` es «o».

?> te pueden pedir validar un formato (email, teléfono, matrícula) o extraer datos de un log. Siempre prueba tu regex con casos que deben fallar.
