=== py-vars ===

## La idea: etiquetas con nombre

Un programa necesita **recordar datos**: la edad de un usuario, un precio, un nombre. Para eso usa **variables**.

En Python, una variable es como una **etiqueta** que pegas a un valor. Escribes el nombre, un `=` y el valor:

```
edad = 30
nombre = "Ada"
print(nombre, edad)
```

```out
Ada 30
```

> El `=` no significa «es igual» como en matemáticas: significa «**guarda** el valor de la derecha con el nombre de la izquierda».

Puedes cambiar el valor cuando quieras: `edad = 31` despega la etiqueta y la pega al nuevo valor.

---

## Los tipos básicos

Cada valor tiene un **tipo**, que indica qué clase de dato es y qué puedes hacer con él:

| Tipo | Qué es | Ejemplo |
|---|---|---|
| `int` | Número entero | `30`, `-7` |
| `float` | Número con decimales | `9.99`, `0.5` |
| `str` | Texto (*string*) | `"hola"` |
| `bool` | Verdadero o falso | `True`, `False` |
| `None` | «Nada», ausencia de valor | `None` |

Python averigua el tipo solo; puedes consultarlo con `type()`:

```
print(type(30), type(9.99), type("hola"), type(True))
```

```out
<class 'int'> <class 'float'> <class 'str'> <class 'bool'>
```

---

## Operaciones con números

```
print(7 + 2, 7 - 2, 7 * 2)
print(7 / 2)    # división normal: siempre float
print(7 // 2)   # división entera
print(7 % 2)    # resto
print(2 ** 10)  # potencia
```

```out
9 5 14
3.5
3
1
1024
```

> El resto `%` es más útil de lo que parece: `n % 2 == 0` te dice si un número es par.

---

## Convertir entre tipos

Python no mezcla tipos por su cuenta: sumar texto y número es un error.

```
edad = 30
print("Tengo " + str(edad) + " años")
print(int("42") + 1)
print(float("3.5") * 2)
```

```out
Tengo 30 años
43
7.0
```

!> `"3" + 4` da error (`TypeError`). Python es de tipado **dinámico** (no declaras tipos) pero **fuerte** (no los convierte a escondidas).

---

## Resumen

- Una variable es un nombre que apunta a un valor: `nombre = valor`.
- Tipos básicos: `int`, `float`, `str`, `bool`, `None`.
- `/` da decimales; `//` división entera; `%` resto; `**` potencia.
- Convierte con `int()`, `float()` y `str()`.

?> en entrevistas en Python te pueden preguntar la diferencia entre `/` y `//`, o qué significa que Python sea de tipado dinámico pero fuerte.

=== py-str ===

## La idea: texto como una fila de letras

Un **string** (`str`) es texto entre comillas: `"hola"` o `'hola'`. Por dentro es una **secuencia de caracteres**, cada uno con su posición (**índice**), empezando en **0**:

```text
 texto:   P   y   t   h   o   n
 índice:  0   1   2   3   4   5
 negativo:-6 -5  -4  -3  -2  -1
```

```
lenguaje = "Python"
print(lenguaje[0], lenguaje[-1], len(lenguaje))
```

```out
P n 6
```

Los índices negativos cuentan desde el final: `-1` es el último.

---

## Trocear: slicing

`texto[inicio:fin]` devuelve un trozo desde `inicio` **hasta antes de** `fin`:

```
s = "encode"
print(s[0:3])    # e n c
print(s[2:])     # desde el 2 hasta el final
print(s[:2])     # hasta antes del 2
print(s[::-1])   # al revés
```

```out
enc
code
en
edocne
```

> Truco mental: el índice de `fin` **no** se incluye. `s[0:3]` tiene 3 − 0 = 3 caracteres.

---

## f-strings: meter valores en el texto

La forma moderna de construir texto con variables es el **f-string**: pon una `f` delante y las variables entre llaves.

```
nombre = "Ada"
edad = 36
print(f"{nombre} tiene {edad} años")
print(f"El doble es {edad * 2}")
print(f"Precio: {9.5:.2f} €")
```

```out
Ada tiene 36 años
El doble es 72
Precio: 9.50 €
```

`:.2f` formatea con dos decimales.

---

## Métodos útiles

Los strings traen funciones incorporadas (**métodos**) que se llaman con un punto:

```
s = "  Hola Mundo  "
print(s.strip())              # quita espacios de los extremos
print(s.strip().lower(), s.strip().upper())
print("a,b,c".split(","))     # trocea en una lista
print("-".join(["2026", "01", "15"]))
print("Mundo" in s, s.count("o"))
print(s.strip().replace("Mundo", "Python"))
```

```out
Hola Mundo
hola mundo HOLA MUNDO
['a', 'b', 'c']
2026-01-15
True 2
Hola Python
```

!> Los strings son **inmutables**: `s.upper()` no cambia `s`, devuelve un string nuevo. Si quieres guardarlo: `s = s.upper()`.

---

## Resumen

- Índices desde 0; negativos desde el final.
- `s[a:b]` incluye `a` y excluye `b`; `s[::-1]` invierte.
- f-strings: `f"{variable}"`.
- `strip`, `lower`, `upper`, `split`, `join`, `replace`, `in`.
- Los strings no se modifican: los métodos devuelven uno nuevo.

?> invertir un string, contar vocales o comprobar palíndromos son ejercicios de calentamiento clásicos en entrevistas.

=== py-cond ===

## La idea: elegir un camino

Un programa necesita **tomar decisiones**: si el usuario es mayor de edad, si la contraseña es correcta, si hay stock. Para eso está `if`.

```
edad = 20
if edad >= 18:
    print("Puedes entrar")
print("Fin")
```

```out
Puedes entrar
Fin
```

La línea con `if` termina en **dos puntos** `:`, y lo que depende de ella va **sangrado** (4 espacios). La sangría no es decorativa: así sabe Python qué está dentro del `if`.

---

## if, elif, else

Para varias opciones, encadena `elif` («si no, si…») y termina con `else` («en cualquier otro caso»). Python comprueba de arriba abajo y ejecuta **solo el primer** bloque que se cumpla:

```
nota = 7
if nota >= 9:
    print("Sobresaliente")
elif nota >= 7:
    print("Notable")
elif nota >= 5:
    print("Aprobado")
else:
    print("Suspenso")
```

```out
Notable
```

Aunque `nota >= 5` también es verdad, no se ejecuta: ya entró en `nota >= 7`.

---

## Comparar y combinar

| Operador | Significa |
|---|---|
| `==` / `!=` | igual / distinto |
| `<` `<=` `>` `>=` | menor, menor o igual… |
| `and` | las dos condiciones |
| `or` | al menos una |
| `not` | lo contrario |

```
edad, tiene_entrada = 25, False
print(edad >= 18 and tiene_entrada)
print(edad >= 18 or tiene_entrada)
print(not tiene_entrada)
print(10 < edad < 30)      # se pueden encadenar
```

```out
False
True
True
True
```

!> `=` guarda un valor; `==` compara. Escribir `if x = 5:` es un error de sintaxis.

---

## Verdadero y falso «implícito»

En un `if` puedes poner cualquier valor, no solo `True`/`False`. Python considera **falsos** (*falsy*): `0`, `0.0`, `""` (texto vacío), `[]`, `{}`, `None` y `False`. **Todo lo demás** es verdadero.

```
carrito = []
if carrito:
    print("Hay productos")
else:
    print("Carrito vacío")
```

```out
Carrito vacío
```

**Expresión condicional** (en una línea): `valor_si_si if condicion else valor_si_no`.

```
edad = 15
print("adulto" if edad >= 18 else "menor")
```

```out
menor
```

---

## Resumen

- `if condición:` + bloque sangrado; `elif` y `else` para más casos.
- Solo se ejecuta el **primer** bloque cuya condición es verdadera.
- `and`, `or`, `not`; `==` compara, `=` asigna.
- Vacíos y cero son falsos; lo demás es verdadero.

=== py-loops ===

## La idea: repetir sin copiar

Si quieres saludar a 100 usuarios, no escribes 100 `print`: usas un **loop**. Python tiene dos:

- **`for`**: recorre los elementos de algo (una lista, un texto, un rango de números).
- **`while`**: repite **mientras** se cumpla una condición.

```
for nombre in ["Ana", "Luis", "Eva"]:
    print("Hola,", nombre)
```

```out
Hola, Ana
Hola, Luis
Hola, Eva
```

En cada vuelta, `nombre` toma el siguiente valor de la lista.

---

## range: contar

`range(inicio, fin, paso)` genera números desde `inicio` **hasta antes de** `fin`:

```
for i in range(3):
    print(i, end=" ")
print()
for i in range(2, 11, 4):
    print(i, end=" ")
print()
for i in range(3, 0, -1):
    print(i, end=" ")
```

```out
0 1 2 
2 6 10 
3 2 1 
```

Acumular un total es el patrón más común:

```
total = 0
for n in range(1, 6):
    total += n          # total = total + n
print(total)
```

```out
15
```

---

## while: mientras algo sea verdad

```
saldo = 100
meses = 0
while saldo < 200:
    saldo *= 1.1
    meses += 1
print(meses, round(saldo, 2))
```

```out
8 214.36
```

!> Si la condición nunca deja de cumplirse, el loop es **infinito** y el programa se cuelga. Asegúrate de que algo dentro del loop acerque la condición a ser falsa.

---

## break, continue y compañía

- `break` sale del loop inmediatamente.
- `continue` salta a la siguiente vuelta.
- `enumerate(lista)` te da índice y valor a la vez.
- `zip(a, b)` recorre dos listas en paralelo.

```
for i, letra in enumerate("abc"):
    print(i, letra)
for nombre, edad in zip(["Ana", "Luis"], [31, 25]):
    print(nombre, edad)
for n in range(10):
    if n % 2 == 0:
        continue
    if n > 6:
        break
    print(n, end=" ")
```

```out
0 a
1 b
2 c
Ana 31
Luis 25
1 3 5 
```

---

## Resumen

- `for x in algo:` recorre; `while condición:` repite.
- `range(inicio, fin, paso)` no incluye `fin`.
- `break` sale, `continue` salta a la siguiente vuelta.
- `enumerate` da índice + valor; `zip` recorre en paralelo.

?> los errores «de uno» (empezar o terminar un índice antes o después de la cuenta) son los bugs más típicos con loops. Prueba siempre con listas de 0 y 1 elementos.

=== py-func ===

## La idea: recetas reutilizables

Una **función** es una receta con nombre: le das ingredientes (**parámetros**) y te devuelve un resultado (**return**). La escribes una vez y la usas todas las veces que quieras.

```
def area_rectangulo(ancho, alto):
    return ancho * alto

print(area_rectangulo(3, 4))
print(area_rectangulo(10, 2))
```

```out
12
20
```

- `def` define la función.
- `ancho` y `alto` son los **parámetros**.
- `3` y `4` son los **argumentos** que le pasas al llamarla.
- `return` devuelve el resultado y **termina** la función.

---

## Valores por defecto y argumentos con nombre

```
def saludar(nombre, saludo="Hola"):
    return f"{saludo}, {nombre}!"

print(saludar("Ada"))
print(saludar("Linus", "Buenas"))
print(saludar(saludo="Hey", nombre="Grace"))
```

```out
Hola, Ada!
Buenas, Linus!
Hey, Grace!
```

Con nombre (`saludo="Hey"`) el orden no importa y el código se lee mejor.

---

## Sin return devuelve None

Si una función no tiene `return`, devuelve `None`. Es un error común confundir **imprimir** con **devolver**:

```
def doble_mal(n):
    print(n * 2)        # solo lo muestra

def doble_bien(n):
    return n * 2        # lo devuelve para usarlo

resultado = doble_mal(5)
print(resultado)
print(doble_bien(5) + 1)
```

```out
10
None
11
```

---

## Variables locales y argumentos variables

Las variables creadas dentro de una función son **locales**: solo existen ahí dentro.

Con `*args` recibes cualquier número de argumentos (en una tupla) y con `**kwargs`, argumentos con nombre (en un diccionario):

```
def sumar(*numeros):
    return sum(numeros)

def ficha(**datos):
    return ", ".join(f"{k}={v}" for k, v in datos.items())

print(sumar(1, 2, 3, 4))
print(ficha(nombre="Ada", lenguaje="Python"))
```

```out
10
nombre=Ada, lenguaje=Python
```

!> Nunca uses una lista vacía como valor por defecto (`def f(x=[])`): se crea **una sola vez** y se comparte entre todas las llamadas. Usa `x=None` y crea la lista dentro.

---

## Resumen

- `def nombre(parámetros):` y `return resultado`.
- Valores por defecto y argumentos con nombre hacen el código más claro.
- Sin `return`, la función devuelve `None`.
- `*args` y `**kwargs` para número variable de argumentos.

?> escribe funciones pequeñas con nombres claros también en las entrevistas: separar la lógica en funciones auxiliares se valora mucho.

=== py-list ===

## La idea: una fila de cajas

Una **lista** guarda varios valores en orden, en una sola variable. Se escribe entre corchetes y puede crecer y cambiar (**es mutable**).

```
numeros = [3, 1, 4]
numeros.append(1)        # añadir al final
numeros.insert(0, 9)     # insertar en la posición 0
print(numeros, len(numeros))
print(numeros[0], numeros[-1])
```

```out
[9, 3, 1, 4, 1] 5
9 1
```

Los índices funcionan como en los strings: desde 0, y negativos desde el final.

---

## Quitar, buscar y ordenar

```
frutas = ["pera", "uva", "kiwi", "uva"]
frutas.remove("uva")          # quita la primera "uva"
ultima = frutas.pop()         # quita y devuelve la última
print(frutas, ultima)
print("kiwi" in frutas, frutas.index("kiwi"))

nums = [5, 2, 8, 1]
print(sorted(nums))           # lista NUEVA ordenada
print(nums)                   # la original no cambia
nums.sort(reverse=True)       # ordena la ORIGINAL
print(nums)
```

```out
['pera', 'kiwi'] uva
True 1
[1, 2, 5, 8]
[5, 2, 8, 1]
[8, 5, 2, 1]
```

!> `lista.sort()` devuelve `None`. Escribir `lista = lista.sort()` borra tu lista.

---

## Slicing

Igual que con strings, `lista[a:b]` devuelve un trozo **nuevo**:

```
n = [10, 20, 30, 40, 50]
print(n[1:3], n[:2], n[-2:], n[::2])
```

```out
[20, 30] [10, 20] [40, 50] [10, 30, 50]
```

---

## Cuidado: dos nombres, una lista

Asignar una lista a otra variable **no la copia**: ambos nombres apuntan a la misma lista (recuerda la lección de memoria de Fundamentos).

```
a = [1, 2]
b = a           # mismo objeto
c = a.copy()    # copia independiente
b.append(3)
print(a, c)
```

```out
[1, 2, 3] [1, 2]
```

---

## Resumen

| Quiero… | Código |
|---|---|
| Añadir | `append(x)`, `insert(i, x)` |
| Quitar | `remove(x)`, `pop()`, `pop(i)` |
| Buscar | `x in lista`, `index(x)` |
| Ordenar | `sorted(lista)` (nueva) / `lista.sort()` (in situ) |
| Copiar | `lista.copy()` o `lista[:]` |

?> recuerda los costes: `append` y acceso por índice son O(1); `in`, `insert(0, x)` y `pop(0)` son O(n).

=== py-dict ===

## La idea: una agenda

Un **diccionario** (`dict`) guarda pares **clave → valor**, como una agenda donde buscas por nombre y obtienes el teléfono. Buscar por clave es instantáneo (O(1)), da igual cuántos datos haya.

```
usuario = {"nombre": "Ada", "edad": 36}
print(usuario["nombre"])
usuario["email"] = "ada@ejemplo.com"   # añadir
usuario["edad"] = 37                   # modificar
print(usuario)
```

```out
Ada
{'nombre': 'Ada', 'edad': 37, 'email': 'ada@ejemplo.com'}
```

---

## Leer con seguridad y recorrer

```
precios = {"cafe": 2.5, "te": 1.8}
print(precios.get("zumo"))          # None en vez de error
print(precios.get("zumo", 0))       # con valor por defecto
print("cafe" in precios)
for producto, precio in precios.items():
    print(producto, precio)
```

```out
None
0
True
cafe 2.5
te 1.8
```

!> `precios["zumo"]` lanza `KeyError` si no existe. Usa `.get()` cuando la clave puede faltar.

---

## Contar con un diccionario

Uno de los usos más frecuentes en la vida real y en entrevistas:

```
votos = ["si", "no", "si", "si", "no"]
cuenta = {}
for v in votos:
    cuenta[v] = cuenta.get(v, 0) + 1
print(cuenta)
```

```out
{'si': 3, 'no': 2}
```

---

## Sets: colecciones sin repetidos

Un **set** es como un diccionario solo de claves: guarda elementos **únicos** y comprueba la pertenencia en O(1).

```
visitantes = {"ana", "luis", "ana"}
print(sorted(visitantes), len(visitantes))
a = {1, 2, 3}
b = {2, 3, 4}
print(a | b, a & b, a - b)
```

```out
['ana', 'luis'] 2
{1, 2, 3, 4} {2, 3} {1}
```

`|` unión, `&` intersección, `-` diferencia.

> El orden de un set puede variar: no dependas de él. Los diccionarios, en cambio, conservan el orden de inserción.

---

## Resumen

- `dict`: clave → valor, acceso O(1). `.get()` evita errores.
- `.items()` para recorrer clave y valor.
- `set`: elementos únicos, `in` en O(1), operaciones de conjuntos.
- Las claves deben ser inmutables (strings, números, tuplas).

=== py-tuple ===

## La idea: datos que van juntos

Una **tupla** es como una lista, pero **inmutable**: una vez creada, no cambia. Se escribe con paréntesis:

```
punto = (3, 4)
color = (255, 128, 0)
print(punto[0], len(color))
```

```out
3 3
```

Se usa para datos que forman una unidad y no deberían cambiar: coordenadas, un color RGB, una fecha `(2026, 1, 15)`.

> Al ser inmutables, las tuplas pueden ser **claves de un diccionario** o elementos de un set; las listas no.

---

## Desempaquetar

Puedes repartir los elementos de una tupla (o lista) en varias variables de golpe:

```
x, y = (3, 4)
print(x, y)

a, b = 1, 2
a, b = b, a           # intercambio sin variable auxiliar
print(a, b)

primero, *resto = [10, 20, 30, 40]
print(primero, resto)
```

```out
3 4
2 1
10 [20, 30, 40]
```

---

## Devolver varios valores

Una función puede devolver varios valores separados por comas: en realidad devuelve una tupla, que puedes desempaquetar.

```
def estadisticas(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

minimo, maximo, media = estadisticas([4, 8, 15, 16])
print(minimo, maximo, media)
```

```out
4 16 10.75
```

Y en los loops, el desempaquetado hace el código mucho más legible:

```
for nombre, edad in [("Ana", 31), ("Luis", 25)]:
    print(f"{nombre}: {edad}")
```

```out
Ana: 31
Luis: 25
```

---

## Resumen

- Tupla = lista inmutable: `(a, b)`.
- Desempaquetado: `x, y = punto`, `a, b = b, a`, `primero, *resto = lista`.
- Las funciones devuelven varios valores como tupla.
- Las tuplas pueden ser claves de diccionario.

=== py-comp ===

## La idea: construir listas en una línea

Muchas veces creas una lista nueva a partir de otra: los cuadrados, los que cumplen algo, los nombres en mayúsculas. Con un loop normal:

```
cuadrados = []
for n in range(5):
    cuadrados.append(n * n)
print(cuadrados)
```

```out
[0, 1, 4, 9, 16]
```

Una **comprehension** hace lo mismo en una línea que se lee casi como una frase: «n al cuadrado, para cada n en el rango».

```
print([n * n for n in range(5)])
```

```out
[0, 1, 4, 9, 16]
```

---

## Con filtro

Añade un `if` al final para quedarte solo con algunos:

```
numeros = [3, 8, 1, 6, 7, 2]
pares = [n for n in numeros if n % 2 == 0]
print(pares)
nombres = ["ana", "luis", "eva"]
print([n.capitalize() for n in nombres if len(n) == 3])
```

```out
[8, 6, 2]
['Ana', 'Eva']
```

La estructura es: **`[expresión for elemento in colección if condición]`**.

---

## Diccionarios y sets

La misma idea funciona con llaves:

```
palabras = ["go", "rust", "java"]
largos = {p: len(p) for p in palabras}
print(largos)
iniciales = {p[0] for p in ["ana", "alba", "bea"]}
print(sorted(iniciales))
```

```out
{'go': 2, 'rust': 4, 'java': 4}
['a', 'b']
```

Y con paréntesis obtienes una **expresión generadora**, que no crea la lista en memoria (útil para sumar millones de elementos):

```
print(sum(n * n for n in range(1, 1001)))
```

```out
333833500
```

!> Si tu comprehension necesita varias condiciones anidadas o no cabe en una línea, vuelve a un loop normal: la legibilidad gana.

---

## Resumen

- `[expr for x in coleccion if condicion]` crea una lista.
- `{k: v for ...}` crea un diccionario; `{x for ...}` un set.
- `(expr for ...)` es perezosa: no ocupa memoria.

=== py-err ===

## La idea: cuando algo sale mal

Los programas fallan: un archivo no existe, el usuario escribe letras donde esperabas un número, la red se cae. Cuando pasa algo así, Python **lanza una excepción**: detiene lo que estaba haciendo y muestra un error.

```text
>>> int("hola")
ValueError: invalid literal for int() with base 10: 'hola'
```

Si no haces nada, el programa termina. Pero puedes **capturar** la excepción y reaccionar.

---

## try / except

```
texto = "hola"
try:
    numero = int(texto)
    print("Número:", numero)
except ValueError:
    print("Eso no es un número")
print("El programa sigue")
```

```out
Eso no es un número
El programa sigue
```

Python intenta el bloque `try`. Si ocurre un `ValueError`, salta al `except` y continúa.

Bloques opcionales:

- `else`: se ejecuta solo si **no** hubo error.
- `finally`: se ejecuta **siempre** (útil para cerrar recursos).

```
try:
    resultado = 10 / 2
except ZeroDivisionError:
    print("división por cero")
else:
    print("resultado:", resultado)
finally:
    print("fin")
```

```out
resultado: 5.0
fin
```

---

## Las excepciones más comunes

| Excepción | Cuándo ocurre |
|---|---|
| `ValueError` | Valor con el tipo correcto pero inválido: `int("hola")` |
| `TypeError` | Operación entre tipos incompatibles: `"3" + 4` |
| `KeyError` | Clave que no existe en un diccionario |
| `IndexError` | Índice fuera de la lista |
| `ZeroDivisionError` | Dividir entre cero |
| `FileNotFoundError` | El archivo no existe |
| `AttributeError` | Método o atributo inexistente |

!> Nunca escribas `except:` a secas ni `except Exception: pass`. Ocultan todos los errores, incluidos tus propios bugs. Captura solo lo que sabes manejar.

---

## Lanzar tus propias excepciones

Cuando tu función recibe algo inválido, **lanza** un error claro con `raise`:

```
def retirar(saldo, cantidad):
    if cantidad > saldo:
        raise ValueError(f"Saldo insuficiente: tienes {saldo}")
    return saldo - cantidad

try:
    retirar(50, 80)
except ValueError as e:
    print("Error:", e)
```

```out
Error: Saldo insuficiente: tienes 50
```

> Puedes crear tus propias excepciones: `class SaldoInsuficiente(Exception): pass`. Así quien llama puede capturarlas de forma específica.

---

## Resumen

- `try` / `except Tipo` captura errores concretos.
- `else` si no hubo error, `finally` siempre.
- `raise ValueError("mensaje")` para señalar entradas inválidas.
- No ocultes errores con un `except` genérico.

=== py-files ===

## La idea: guardar datos para después

Las variables se pierden al cerrar el programa. Para que los datos **sobrevivan**, se guardan en **archivos**. Python abre un archivo con `open()` y lo cierra cuando terminas.

La forma correcta es con `with`: cierra el archivo automáticamente, incluso si ocurre un error.

```
with open("notas.txt", "w", encoding="utf-8") as f:
    f.write("primera línea\n")
    f.write("segunda línea\n")

with open("notas.txt", encoding="utf-8") as f:
    for linea in f:
        print(linea.strip())
```

```out
primera línea
segunda línea
```

---

## Modos de apertura

| Modo | Significa |
|---|---|
| `"r"` | Leer (por defecto) |
| `"w"` | Escribir: **borra** el contenido anterior |
| `"a"` | Añadir al final |
| `"x"` | Crear: falla si ya existe |
| `"b"` | Binario (imágenes, PDF): `"rb"`, `"wb"` |

!> Indica siempre `encoding="utf-8"` al trabajar con texto: si no, en Windows los acentos pueden estropearse.

---

## JSON: el formato universal

**JSON** es el formato de texto con el que se comunican casi todas las APIs y muchas configuraciones. El módulo `json` convierte entre JSON y estructuras de Python:

```
import json

datos = {"nombre": "Ada", "lenguajes": ["Python", "Go"], "activa": True}
texto = json.dumps(datos)                  # Python → texto JSON
print(texto)
recuperado = json.loads(texto)             # texto JSON → Python
print(recuperado["lenguajes"][1])
```

```out
{"nombre": "Ada", "lenguajes": ["Python", "Go"], "activa": true}
Go
```

Con archivos: `json.dump(datos, f)` y `json.load(f)`.

---

## Rutas con pathlib

`pathlib` maneja rutas de forma cómoda y portable entre sistemas:

```
from pathlib import Path

ruta = Path("proyecto") / "src" / "main.py"
print(ruta.name, ruta.suffix, ruta.parent)
```

```out
main.py .py proyecto/src
```

Métodos útiles: `ruta.exists()`, `ruta.read_text()`, `ruta.write_text("...")`, `Path(".").glob("*.py")`.

---

## Resumen

- Usa siempre `with open(...) as f:`.
- `"r"` leer, `"w"` sobrescribir, `"a"` añadir.
- `json.dumps/loads` para texto; `json.dump/load` para archivos.
- `pathlib.Path` para rutas.

=== py-mod ===

## La idea: no reinventar la rueda

Un **módulo** es simplemente un archivo `.py` con funciones y clases que puedes reutilizar. Python trae cientos incorporados (la «librería estándar») y hay cientos de miles más en **PyPI**, el repositorio público de paquetes.

```
import math
from collections import Counter
from datetime import date

print(math.sqrt(16), math.pi > 3)
print(Counter("banana").most_common(1))
print(date(2026, 1, 15).strftime("%d/%m/%Y"))
```

```out
4.0 True
[('a', 3)]
15/01/2026
```

- `import math` importa el módulo completo: usas `math.sqrt`.
- `from collections import Counter` importa solo una pieza.
- `import numpy as np` le pone un alias.

---

## Tus propios módulos

Si tienes `utilidades.py` con una función `limpiar()`, desde otro archivo de la misma carpeta haces `from utilidades import limpiar`.

Una carpeta con módulos es un **paquete**. Un proyecto típico:

```text
mi_proyecto/
├── pyproject.toml
├── src/
│   └── mi_app/
│       ├── __init__.py
│       ├── main.py
│       └── utilidades.py
└── tests/
    └── test_utilidades.py
```

El truco del `if __name__ == "__main__":` ejecuta código solo cuando lanzas el archivo directamente, no cuando otro lo importa:

```python
def main():
    print("arrancando")

if __name__ == "__main__":
    main()
```

---

## Entornos virtuales

Cada proyecto necesita sus propias versiones de librerías. Si el proyecto A usa `requests 2.28` y el B `requests 2.32`, instalarlas a nivel global las pisaría. La solución es un **entorno virtual**: una carpeta con su propio Python y sus propias librerías.

```bash
python -m venv .venv            # crear
source .venv/bin/activate       # activar (Windows: .venv\Scripts\activate)
pip install requests            # instalar dentro del entorno
pip freeze > requirements.txt   # guardar las versiones
pip install -r requirements.txt # reproducir en otra máquina
```

!> No subas la carpeta `.venv` a git: añádela a `.gitignore`. Lo que se sube es la lista de dependencias.

> La herramienta moderna **uv** hace todo esto mucho más rápido (`uv init`, `uv add requests`, `uv run main.py`) y usa `pyproject.toml`.

---

## Resumen

- `import modulo`, `from modulo import algo`, `import modulo as alias`.
- Paquete = carpeta de módulos; `if __name__ == "__main__":` para el punto de entrada.
- Un **entorno virtual** por proyecto; dependencias en `requirements.txt` o `pyproject.toml`.

=== py-oop ===

## La idea: moldes para crear objetos

Una **clase** es un molde que define qué **datos** (atributos) y qué **acciones** (métodos) tiene un tipo de cosa. Cada objeto creado con ese molde es una **instancia**.

```
class Perro:
    def __init__(self, nombre, edad):
        self.nombre = nombre        # atributos
        self.edad = edad

    def ladrar(self):               # método
        return f"{self.nombre} dice ¡guau!"

rex = Perro("Rex", 3)
luna = Perro("Luna", 5)
print(rex.ladrar(), luna.edad)
```

```out
Rex dice ¡guau! 5
```

- `__init__` es el **constructor**: se ejecuta al crear el objeto.
- `self` es «este objeto concreto»; todos los métodos lo reciben primero.

---

## Estado que cambia

Los métodos pueden modificar los atributos del objeto:

```
class Cuenta:
    def __init__(self, titular):
        self.titular = titular
        self.saldo = 0

    def depositar(self, cantidad):
        if cantidad <= 0:
            raise ValueError("La cantidad debe ser positiva")
        self.saldo += cantidad

    def __str__(self):
        return f"{self.titular}: {self.saldo} €"

c = Cuenta("Ada")
c.depositar(100)
c.depositar(50)
print(c)
```

```out
Ada: 150 €
```

La validación dentro de `depositar` protege el objeto: nadie puede dejar el saldo en un estado incorrecto si usa sus métodos.

---

## Herencia

Una clase puede **heredar** de otra: recibe todo lo de la madre y puede añadir o cambiar cosas. `super()` llama a la versión de la madre.

```
class Animal:
    def __init__(self, nombre):
        self.nombre = nombre

    def hablar(self):
        return "..."

class Gato(Animal):
    def hablar(self):                # sobrescribe el método
        return "miau"

class Leon(Gato):
    def hablar(self):
        return super().hablar().upper() + "!"

for a in [Animal("x"), Gato("Tom"), Leon("Simba")]:
    print(a.nombre, a.hablar())
```

```out
x ...
Tom miau
Simba MIAU!
```

---

## Propiedades

`@property` expone un método como si fuera un atributo: útil para valores calculados o para validar al asignar.

```
class Circulo:
    def __init__(self, radio):
        self.radio = radio

    @property
    def area(self):
        return round(3.14159 * self.radio ** 2, 2)

c = Circulo(2)
print(c.area)
```

```out
12.57
```

!> Olvidar `self` como primer parámetro de un método es el error más común: `TypeError: ... takes 0 positional arguments but 1 was given`.

---

## Resumen

- `class` define el molde; `__init__` inicializa; `self` es la instancia.
- Los métodos encapsulan y validan los cambios de estado.
- Herencia con `class Hija(Madre)`; `super()` llama a la madre.
- `@property` para atributos calculados.

=== py-dunder ===

## La idea: que tus objetos hablen Python

¿Por qué `len(lista)` funciona, o `a + b` con números y también con strings? Porque Python llama por debajo a **métodos especiales** con doble guion bajo (*dunder*): `len(x)` llama a `x.__len__()`, `a + b` a `a.__add__(b)`.

Si los defines en tus clases, tus objetos funcionan con la sintaxis normal de Python.

| Sintaxis | Llama a |
|---|---|
| `print(x)`, `str(x)` | `__str__` |
| representación en consola | `__repr__` |
| `a + b` | `__add__` |
| `a == b` | `__eq__` |
| `a < b` | `__lt__` |
| `len(x)` | `__len__` |
| `x[i]` | `__getitem__` |
| `y in x` | `__contains__` |

---

## Un ejemplo completo

```
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, otro):
        return Vector(self.x + otro.x, self.y + otro.y)

    def __eq__(self, otro):
        return (self.x, self.y) == (otro.x, otro.y)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v = Vector(1, 2) + Vector(3, 4)
print(v, v == Vector(4, 6))
```

```out
Vector(4, 6) True
```

---

## dataclasses: menos código repetitivo

Escribir `__init__`, `__repr__` y `__eq__` para cada clase de datos es tedioso. `@dataclass` los genera por ti a partir de las anotaciones:

```
from dataclasses import dataclass, field

@dataclass
class Producto:
    nombre: str
    precio: float
    etiquetas: list = field(default_factory=list)

p = Producto("café", 2.5)
print(p)
print(p == Producto("café", 2.5))
```

```out
Producto(nombre='café', precio=2.5, etiquetas=[])
True
```

- `@dataclass(frozen=True)` hace los objetos inmutables (y utilizables como claves de diccionario).
- `@dataclass(order=True)` añade comparaciones `<`, `>`.

!> En una dataclass, los valores por defecto mutables (listas, dicts) se declaran con `field(default_factory=list)`, nunca con `= []`.

---

## Resumen

- Los métodos `__dunder__` conectan tus clases con la sintaxis de Python.
- `__repr__` para debuggear, `__eq__` para comparar, `__add__`, `__len__`…
- `@dataclass` genera automáticamente el código repetitivo de las clases de datos.

=== py-iter ===

## La idea: dar los valores de uno en uno

Cuando haces `for x in algo`, Python pide a `algo` **el siguiente valor** una y otra vez hasta que se acaba. Cualquier cosa que sepa dar valores así es **iterable**: listas, strings, diccionarios, archivos…

Un **generador** es una función que produce valores **de uno en uno, solo cuando se piden**, usando `yield` en lugar de `return`:

```
def cuenta_atras(n):
    while n > 0:
        yield n          # entrega n y se PAUSA aquí
        n -= 1

for x in cuenta_atras(3):
    print(x)
```

```out
3
2
1
```

---

## Por qué son útiles: memoria

Una lista guarda **todos** sus elementos en memoria. Un generador solo guarda **dónde va**. Para procesar un archivo de 50 GB línea a línea, o una secuencia infinita, los generadores son imprescindibles.

```
def pares():
    n = 0
    while True:          # infinito, pero no pasa nada
        yield n
        n += 2

gen = pares()
print(next(gen), next(gen), next(gen))
```

```out
0 2 4
```

`next()` pide el siguiente valor manualmente.

---

## Expresiones generadoras

Como una list comprehension, pero con paréntesis: no construye la lista.

```
import sys

lista = [n * n for n in range(100000)]
generador = (n * n for n in range(100000))
print(sys.getsizeof(lista) > 100000, sys.getsizeof(generador) < 1000)
print(sum(generador))
```

```out
True True
333328333350000
```

!> Un generador **se agota**: después de recorrerlo una vez, no vuelve a dar valores. Si necesitas recorrerlo dos veces, conviértelo en lista o créalo de nuevo.

```
g = (c for c in "ab")
print(list(g), list(g))
```

```out
['a', 'b'] []
```

---

## Resumen

- Iterable = algo que da valores de uno en uno.
- `yield` convierte una función en generador: pausa y reanuda.
- Los generadores ahorran memoria y permiten secuencias infinitas.
- Se agotan tras recorrerse una vez.

=== py-deco ===

## La idea: funciones que reciben y devuelven funciones

En Python las funciones son **valores**, como los números: se pueden guardar en variables, pasar a otras funciones y devolver.

```
def gritar(texto):
    return texto.upper() + "!"

def aplicar(funcion, valor):
    return funcion(valor)

accion = gritar          # sin paréntesis: la función, no su resultado
print(aplicar(accion, "hola"))
```

```out
HOLA!
```

---

## Closures: funciones con memoria

Una función definida dentro de otra **recuerda** las variables de la función exterior, aunque esta ya haya terminado. Eso es una **closure**:

```
def multiplicador(factor):
    def multiplicar(x):
        return x * factor     # recuerda factor
    return multiplicar

doble = multiplicador(2)
triple = multiplicador(3)
print(doble(10), triple(10))
```

```out
20 30
```

---

## Decoradores: envolver una función

Un **decorador** es una función que recibe una función y devuelve otra que la **envuelve**, añadiendo algo antes o después (medir tiempo, registrar llamadas, comprobar permisos, cachear…).

```
import functools

def registrar(func):
    @functools.wraps(func)
    def envoltura(*args, **kwargs):
        print(f"→ llamando a {func.__name__}{args}")
        resultado = func(*args, **kwargs)
        print(f"← devolvió {resultado}")
        return resultado
    return envoltura

@registrar
def sumar(a, b):
    return a + b

sumar(2, 3)
```

```out
→ llamando a sumar(2, 3)
← devolvió 5
```

`@registrar` encima de `def sumar` es exactamente lo mismo que escribir `sumar = registrar(sumar)`.

> `functools.wraps` conserva el nombre y la documentación de la función original.

---

## Decoradores que ya usas

- `@property`, `@staticmethod`, `@classmethod` en clases.
- `@dataclass` para clases de datos.
- `@functools.lru_cache` para memoizar resultados.
- En frameworks web: `@app.get("/usuarios")` (FastAPI, Flask).

```
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(100))
```

```out
354224848179261915075
```

---

## Resumen

- Las funciones son valores: se pasan y se devuelven.
- Una **closure** recuerda las variables del ámbito donde nació.
- Un **decorador** envuelve una función: `@deco` = `f = deco(f)`.

=== py-types ===

## La idea: documentar qué tipo espera cada cosa

Python no obliga a declarar tipos, pero puedes **anotarlos**. No cambian cómo se ejecuta el programa, pero:

- Documentan el código: quien lo lee sabe qué recibe y devuelve cada función.
- Los editores autocompletan mejor.
- Herramientas como **mypy** o **pyright** detectan errores **antes** de ejecutar.

```
def saludar(nombre: str, veces: int = 1) -> str:
    return ", ".join([f"Hola {nombre}"] * veces)

print(saludar("Ada", 2))
```

```out
Hola Ada, Hola Ada
```

---

## Anotaciones comunes

```python
edad: int = 30
precios: list[float] = [9.99, 4.5]
stock: dict[str, int] = {"cafe": 3}
punto: tuple[int, int] = (3, 4)
email: str | None = None           # puede ser texto o None

from typing import Callable
operacion: Callable[[int, int], int] = lambda a, b: a + b
```

- `X | None` indica un valor **opcional**: quien lo use debe contemplar el `None`.
- `list[int]`, `dict[str, float]`, `tuple[int, ...]` describen colecciones.

---

## Python no las comprueba al ejecutar

```
def doble(x: int) -> int:
    return x * 2

print(doble("ja"))   # funciona: "ja" * 2
```

```out
jaja
```

Las anotaciones solo las revisan las herramientas. Si ejecutas `mypy` sobre ese código, te avisará: *Argument 1 to "doble" has incompatible type "str"; expected "int"*.

> En equipos profesionales, mypy o pyright se ejecutan en la integración continua (CI): un error de tipos bloquea el merge igual que un test fallido.

---

## Generics y protocolos

- **TypeVar** para funciones que funcionan con cualquier tipo pero mantienen la relación: «devuelve el mismo tipo que recibe».
- **Protocol** para tipado estructural (*duck typing* comprobado): «cualquier objeto con un método `volar()`».

```python
from typing import Protocol

class Volador(Protocol):
    def volar(self) -> str: ...

def despegar(cosa: Volador) -> str:
    return cosa.volar()
```

---

## Resumen

- Anota parámetros y retorno: `def f(x: int) -> str:`.
- `list[int]`, `dict[str, int]`, `X | None`.
- Python no las comprueba al ejecutar: usa mypy o pyright.

=== py-tools ===

## La idea: la librería estándar ya lo tiene

Antes de escribir algo complicado, comprueba si Python ya lo trae. Tres módulos resuelven una enorme cantidad de problemas: `collections`, `itertools` y `functools`.

---

## collections

```
from collections import Counter, defaultdict, deque, namedtuple

print(Counter("abracadabra").most_common(2))

grupos = defaultdict(list)          # crea la lista sola si falta la clave
for palabra in ["ana", "alba", "bea"]:
    grupos[palabra[0]].append(palabra)
print(dict(grupos))

cola = deque([1, 2, 3])
cola.appendleft(0)
cola.pop()
print(list(cola))

Punto = namedtuple("Punto", "x y")
p = Punto(3, 4)
print(p.x + p.y)
```

```out
[('a', 5), ('b', 2)]
{'a': ['ana', 'alba'], 'b': ['bea']}
[0, 1, 2]
7
```

---

## Ordenar y elegir con key

`sorted`, `min` y `max` aceptan una función `key` que dice **por qué** comparar:

```
usuarios = [("ana", 31), ("luis", 25), ("eva", 40)]
print(sorted(usuarios, key=lambda u: u[1]))
print(max(usuarios, key=lambda u: u[1])[0])
print(sorted(["Go", "rust", "Java"], key=str.lower))
```

```out
[('luis', 25), ('ana', 31), ('eva', 40)]
eva
['Go', 'Java', 'rust']
```

`any()` y `all()` evalúan condiciones sobre una colección y se detienen en cuanto saben la respuesta:

```
nums = [2, 4, 7]
print(any(n > 5 for n in nums), all(n % 2 == 0 for n in nums))
```

```out
True False
```

---

## itertools y functools

```
from itertools import chain, combinations, groupby, islice
from functools import reduce, partial

print(list(chain([1, 2], [3])))
print(list(combinations("abc", 2)))
print([(k, len(list(g))) for k, g in groupby("aaabbc")])
print(list(islice(range(100), 3)))
print(reduce(lambda a, b: a * b, [1, 2, 3, 4]))
potencia_de_2 = partial(pow, 2)
print(potencia_de_2(10))
```

```out
[1, 2, 3]
[('a', 'b'), ('a', 'c'), ('b', 'c')]
[('a', 3), ('b', 2), ('c', 1)]
[0, 1, 2]
24
1024
```

---

## Resumen

| Necesito… | Uso |
|---|---|
| Contar | `Counter` |
| Agrupar | `defaultdict(list)` |
| Queue eficiente | `deque` |
| Ordenar por un campo | `sorted(..., key=...)` |
| Combinaciones | `itertools.combinations` |
| Cachear | `functools.lru_cache` |

?> en entrevistas en Python, usar `Counter`, `defaultdict`, `deque` y `heapq` con soltura te ahorra minutos y demuestra dominio del lenguaje.

=== py-async ===

## La idea: no esperar de brazos cruzados

Imagina que pides 3 pizzas por teléfono. No llamas a la primera pizzería, esperas a que llegue la pizza, y luego llamas a la segunda: haces los 3 pedidos y esperas a la vez.

Con la red pasa igual: un request HTTP pasa casi todo su tiempo **esperando**. **asyncio** permite que, mientras una tarea espera, el programa avance con otras, todo en **un solo thread**.

```
import asyncio

async def pedir(pizza, minutos):
    await asyncio.sleep(minutos / 100)   # simula la espera
    return f"{pizza} lista"

async def main():
    resultados = await asyncio.gather(
        pedir("margarita", 3), pedir("barbacoa", 1), pedir("cuatro quesos", 2)
    )
    print(resultados)

asyncio.run(main())
```

```out
['margarita lista', 'barbacoa lista', 'cuatro quesos lista']
```

Tarda lo que la más lenta, no la suma de las tres.

---

## Las piezas

- `async def` define una **corrutina**: una función que puede pausarse.
- `await` pausa la corrutina hasta que lo esperado termine, **dejando trabajar a otras** mientras tanto.
- `asyncio.run(main())` arranca el **loop de eventos**, el «director» que reparte el turno.
- `asyncio.gather(...)` ejecuta varias a la vez y devuelve sus resultados en orden.

```
import asyncio

async def tarea(nombre, espera):
    await asyncio.sleep(espera)
    print(nombre, "terminó")

async def main():
    await asyncio.gather(tarea("lenta", 0.03), tarea("rápida", 0.01))

asyncio.run(main())
```

```out
rápida terminó
lenta terminó
```

---

## El gran error: bloquear el loop

Todo ocurre en **un solo thread**. Si dentro de una corrutina haces algo que **bloquea** (como `time.sleep` o una librería HTTP no asíncrona como `requests`), **todas** las demás tareas se paran.

!> Dentro de `async def` usa siempre versiones asíncronas: `await asyncio.sleep()`, clientes HTTP como `httpx.AsyncClient` o `aiohttp`, drivers de base de datos asíncronos.

> asyncio es ideal para **mucha entrada/salida** (miles de conexiones, scraping, servidores web como FastAPI). Para **cálculo intensivo** no ayuda: ahí necesitas procesos.

---

## Resumen

- `async def` crea corrutinas; `await` las pausa sin bloquear a las demás.
- `asyncio.gather` ejecuta varias a la vez.
- Un solo thread: nunca uses llamadas bloqueantes dentro.
- Ideal para E/S; inútil para cálculo pesado.

=== py-gil ===

## La idea: un solo micrófono

En CPython (el Python normal) existe el **GIL** (*Global Interpreter Lock*): un lock que solo deja a **un thread** ejecutar código Python a la vez. Es como una reunión con **un solo micrófono**: aunque haya varias personas, solo habla una cada vez.

Consecuencias:

- **Threads** para tareas de **cálculo** (CPU): no van más rápido, porque se turnan el micrófono.
- **Threads** para tareas que **esperan** (red, disco): sí ayudan, porque mientras un thread espera **suelta el micrófono** y otro trabaja.
- **Procesos**: cada uno es un Python independiente con **su propio** GIL, así que sí trabajan en paralelo en varios núcleos.

---

## ¿Qué uso en cada caso?

| Tipo de trabajo | Herramienta |
|---|---|
| Muchos requests de red, archivos | `ThreadPoolExecutor` o asyncio |
| Miles de conexiones simultáneas | asyncio |
| Cálculo pesado (imágenes, números) | `ProcessPoolExecutor` / `multiprocessing` |
| Cálculo numérico con arrays | NumPy (trabaja en C, fuera del GIL) |

```
from concurrent.futures import ThreadPoolExecutor

def cuadrado(n):
    return n * n

with ThreadPoolExecutor(max_workers=4) as pool:
    print(list(pool.map(cuadrado, [1, 2, 3, 4])))
```

```out
[1, 4, 9, 16]
```

`pool.map` reparte el trabajo y devuelve los resultados en el orden de entrada. Cambiar a `ProcessPoolExecutor` es casi idéntico.

---

## Race conditions

Aunque solo un thread ejecute a la vez, el cambio de turno puede ocurrir **a mitad** de una operación como `total += 1` (leer, sumar, escribir). Si varios threads comparten datos, protégelos con un `Lock`:

```
import threading

total = 0
candado = threading.Lock()

def sumar():
    global total
    for _ in range(10000):
        with candado:
            total += 1

hilos = [threading.Thread(target=sumar) for _ in range(4)]
for h in hilos:
    h.start()
for h in hilos:
    h.join()
print(total)
```

```out
40000
```

> Desde Python 3.13 existe una versión experimental **sin GIL** (*free-threaded*), pero el Python habitual sigue teniéndolo.

---

## Resumen

- El GIL deja ejecutar Python a un solo thread a la vez.
- Threads o asyncio para **esperas**; procesos para **cálculo**.
- Protege los datos compartidos con `Lock`.

?> pregunta frecuente en entrevistas de Python: «¿por qué los threads no aceleran un cálculo en Python?». La respuesta es el GIL.

=== py-test ===

## La idea: pytest, tests sin ceremonia

**pytest** es la herramienta de tests estándar en Python. Un test es una función que empieza por `test_` y usa `assert`:

```python
# test_calculadora.py
from calculadora import sumar

def test_suma_basica():
    assert sumar(2, 3) == 5

def test_suma_negativos():
    assert sumar(-1, -1) == -2
```

```bash
pytest            # busca y ejecuta todos los test_*.py
pytest -v         # con detalle
pytest -k suma    # solo los que contienen "suma"
```

Si un `assert` falla, pytest te muestra exactamente qué valores tenía cada lado.

---

## Comprobar errores y parametrizar

```python
import pytest

def test_division_por_cero():
    with pytest.raises(ZeroDivisionError):
        1 / 0

@pytest.mark.parametrize("entrada, esperado", [
    (2, 4),
    (3, 9),
    (-4, 16),
])
def test_cuadrado(entrada, esperado):
    assert entrada ** 2 == esperado
```

`parametrize` genera **un test por cada fila**: si falla uno, sabes exactamente con qué datos.

---

## Fixtures: preparar el escenario

Una **fixture** prepara datos o recursos que varios tests necesitan, y pytest la inyecta por nombre:

```python
import pytest

@pytest.fixture
def carrito():
    return {"items": [], "total": 0}

def test_carrito_vacio(carrito):
    assert carrito["total"] == 0
```

Pueden también **limpiar** al terminar (con `yield`): crear una base de datos temporal, usarla y borrarla.

---

## Mocks: sustituir lo externo

Si tu función llama a una API de pagos, no quieres cobrar de verdad en cada test. `unittest.mock` sustituye esa pieza por una falsa:

```
from unittest.mock import Mock

pasarela = Mock()
pasarela.cobrar.return_value = {"estado": "ok"}

def procesar_pedido(pasarela, total):
    return pasarela.cobrar(total)["estado"]

print(procesar_pedido(pasarela, 50))
pasarela.cobrar.assert_called_once_with(50)
print("se llamó correctamente")
```

```out
ok
se llamó correctamente
```

---

## Resumen

- Funciones `test_*` con `assert`; se ejecutan con `pytest`.
- `pytest.raises` comprueba errores; `parametrize` multiplica casos.
- Las **fixtures** preparan y limpian el escenario.
- **Mock** para dependencias externas.

=== py-perf ===

## La idea: mide antes de optimizar

La regla de oro: **no adivines dónde está la lentitud, mídela**. Casi siempre el cuello de botella está donde no esperabas.

```python
import cProfile
cProfile.run("mi_funcion()")      # qué funciones consumen más tiempo
```

```
import timeit

lista = list(range(10000))
conjunto = set(lista)
t_lista = timeit.timeit(lambda: 9999 in lista, number=1000)
t_set = timeit.timeit(lambda: 9999 in conjunto, number=1000)
print(t_set < t_lista)
```

```out
True
```

---

## Las mejoras que más rinden

1. **La estructura de datos correcta**: `in` en un `set` es O(1); en una `list`, O(n). Suele ser la mejora más grande.
2. **Funciones incorporadas**: `sum`, `min`, `max`, `sorted`, `"".join` están escritas en C.
3. **Unir textos con `join`**, no con `+=` dentro de un loop.
4. **Generadores** para datos grandes, en lugar de listas enormes.
5. **Cachear** cálculos repetidos con `functools.lru_cache`.
6. **NumPy** para cálculo numérico: opera sobre arrays enteros en C.

```
partes = [str(i) for i in range(5)]
print("-".join(partes))
```

```out
0-1-2-3-4
```

---

## Memoria

- `__slots__` en una clase elimina el diccionario interno de cada objeto: útil con millones de instancias.
- Generadores en vez de listas cuando solo recorres los datos una vez.
- `sys.getsizeof(x)` te dice cuánto ocupa un objeto (sin contar lo que referencia).

!> Optimizar código que no es el cuello de botella solo lo hace más difícil de leer. Primero que funcione y sea claro; luego mide; luego optimiza solo lo que importa.

---

## Resumen

- Mide con `timeit` y `cProfile` antes de optimizar.
- La estructura de datos adecuada es la mayor mejora.
- Usa funciones incorporadas, `join`, generadores y cache.
- Optimiza solo el cuello de botella.

?> «¿Cómo harías este código más rápido?» es una pregunta de seguimiento clásica. Responde con método: medir, identificar, cambiar de estructura o algoritmo, volver a medir.
