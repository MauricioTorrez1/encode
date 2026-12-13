=== iv-metodo ===

## Cómo es una entrevista técnica

Las empresas tecnológicas (Google, Meta, Amazon, Microsoft, startups y consultoras) suelen seguir un proceso parecido:

1. **Filtro inicial**: una llamada con reclutamiento sobre tu experiencia.
2. **Prueba técnica**: un problema de programación en línea o en vivo (45–60 min).
3. **Rondas finales** (*onsite*): 3–5 entrevistas de algoritmos, **diseño de sistemas** (para perfiles con experiencia) y **conductuales** (cómo trabajas en equipo).

En las rondas de código no solo evalúan si llegas a la solución. Evalúan **cómo piensas**: si aclaras el problema, si comunicas, si encuentras algo mejor que la fuerza bruta, si tu código es limpio y si lo pruebas.

> Una solución perfecta en silencio puntúa peor que una buena solución bien explicada.

---

## El método en 7 pasos

Usa siempre el mismo guion. Te da calma y demuestra método:

1. **Entender**: repite el problema con tus palabras. Pregunta por las dudas: ¿puede venir vacío?, ¿hay negativos?, ¿números repetidos?, ¿qué tamaño tiene la entrada?
2. **Ejemplos**: haz un ejemplo pequeño a mano, incluido un caso raro.
3. **Fuerza bruta**: describe la solución más obvia, aunque sea lenta, y di su complejidad.
4. **Optimizar**: busca qué trabajo se repite. ¿Un diccionario? ¿Ordenar? ¿Dos punteros?
5. **Codificar**: escribe código claro, con nombres buenos, explicando en voz alta.
6. **Probar**: recorre tu código con el ejemplo y con los casos límite.
7. **Complejidad**: di la complejidad de tiempo y de espacio.

---

## Qué decir cuando te atascas

Atascarse es normal; lo que cuenta es cómo reaccionas:

- **Piensa en voz alta**: «Estoy pensando si ordenar ayuda, porque…».
- **Vuelve a los ejemplos**: resuélvelo a mano y fíjate en qué haces tú.
- **Recorre la lista de patrones**: ¿hash?, ¿dos punteros?, ¿ventana?, ¿búsqueda binaria?, ¿BFS/DFS?, ¿programación dinámica?
- **Acepta pistas**: el entrevistador quiere que avances. Usar una pista bien es una buena señal.

!> El peor error: quedarte callado varios minutos o empezar a programar sin haber entendido el problema.

---

## Cómo usar esta ruta

Cada lección enseña un **patrón**: una forma de pensar que resuelve una familia entera de problemas. Primero lo entenderás con ejemplos y luego lo practicarás con problemas de cinco niveles:

| Nivel | Qué significa |
|---|---|
| **Fácil** | Aplicar el patrón directamente |
| **Media** | El patrón con un giro |
| **Difícil** | Típico de una entrevista exigente |
| **Experto** | Combinar ideas; nivel de las empresas top |
| **Casi imposible** | Los problemas más temidos; no te frustres si no salen |

Los problemas tienen **pistas progresivas**: pide una, intenta de nuevo, y solo mira la solución al final. Los tests son reales: tu código se ejecuta en Python dentro del navegador, y algunos tests usan entradas grandes para rechazar soluciones demasiado lentas.

?> practica explicando en voz alta, como si alguien te escuchara. Es raro al principio, pero es exactamente lo que harás en la entrevista.

=== iv-complejidad ===

## Por qué te preguntan la complejidad

Tras escribir tu solución, casi siempre oirás: «¿Cuál es la complejidad de tiempo y espacio?». Quieren saber si entiendes **cómo se comporta tu código con millones de datos**.

- **Tiempo**: cuántos pasos hace en función del tamaño de la entrada *n*.
- **Espacio**: cuánta memoria **extra** usa (sin contar la entrada).

> Repaso rápido: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). Si no lo recuerdas bien, repasa la lección «Complejidad: Big-O» de Fundamentos.

---

## Cómo calcularla en tu código

Mira los bucles y las operaciones que usas:

```python
def ejemplo(nums):
    total = 0
    for x in nums:          # n vueltas
        total += x          #   O(1) cada una
    nums.sort()             # O(n log n)
    vistos = set(nums)      # O(n) de tiempo y de espacio
    return total
```

Tiempo: O(n) + O(n log n) + O(n) → nos quedamos con el mayor: **O(n log n)**. Espacio: el `set` guarda hasta n elementos → **O(n)**.

!> Las operaciones «escondidas» cuentan: `x in lista` es O(n), `lista.pop(0)` es O(n), `texto + otro` crea una copia, `sorted()` es O(n log n).

---

## Costes que debes saber de memoria

| Operación | list | dict / set |
|---|---|---|
| Acceder por índice / clave | O(1) | O(1) |
| ¿Contiene `x`? | **O(n)** | **O(1)** |
| Añadir al final | O(1) | O(1) |
| Insertar o quitar al inicio | **O(n)** | — |
| Ordenar | O(n log n) | — |

Otras: búsqueda binaria O(log n); `heapq.heappush/heappop` O(log n); `deque.popleft()` O(1).

---

## El truco de las restricciones

El enunciado suele decir cuántos datos pueden llegar. Eso **te dice qué complejidad buscan**, porque un ordenador hace unos 10⁷–10⁸ operaciones simples por segundo:

| Tamaño de n | Complejidad esperada |
|---|---|
| n ≤ 10 | O(n!) o O(2ⁿ): probar todo |
| n ≤ 20 | O(2ⁿ): backtracking |
| n ≤ 1 000 | O(n²) vale |
| n ≤ 100 000 | O(n log n) u O(n) |
| n ≤ 10⁹ | O(log n) u O(1) |

?> si te dicen «n puede llegar a 10⁵», ya sabes que O(n²) no es la respuesta final: busca O(n log n) u O(n).

---

## Resumen

- Tiempo = pasos; espacio = memoria extra.
- Bucles anidados multiplican; seguidos suman; quédate con el mayor término.
- `in` en lista es O(n); en set o dict es O(1).
- Las restricciones del enunciado te dicen qué complejidad buscar.

=== iv-hash ===

## La idea: cambiar memoria por velocidad

Muchísimos problemas tienen una solución obvia con **dos bucles** (comparar cada elemento con todos los demás: O(n²)) y una solución brillante con **un diccionario o un set** (O(n)).

La idea es siempre la misma: **mientras recorres los datos, recuerda lo que ya viste** en una estructura con búsqueda O(1). Así, en lugar de volver a buscar, preguntas.

> Gastas memoria (O(n) de espacio) para ahorrar muchísimo tiempo. Es el intercambio más rentable de las entrevistas.

---

## Patrón 1: ¿ya lo vi?

¿Hay algún número repetido?

```python
def tiene_repetidos(nums):
    vistos = set()
    for n in nums:
        if n in vistos:      # O(1)
            return True
        vistos.add(n)
    return False

print(tiene_repetidos([3, 1, 4, 1]), tiene_repetidos([1, 2, 3]))
```

```out
True False
```

Fuerza bruta: comparar cada par, O(n²). Con un set: una pasada, **O(n)**.

---

## Patrón 2: contar frecuencias

Para saber cuántas veces aparece cada cosa, usa un diccionario (o `Counter`):

```python
from collections import Counter

conteo = Counter("banana")
print(conteo["a"], conteo["n"])
print(conteo.most_common(1))
```

```out
3 2
[('a', 3)]
```

Sirve para anagramas («¿tienen las mismas letras?»), el elemento más frecuente, los k más frecuentes…

---

## Patrón 3: buscar el complemento

¿Hay dos números que sumen el objetivo? Para cada número `x`, lo que necesitas es `objetivo - x`. En vez de buscarlo recorriendo la lista, **pregunta al diccionario** si ya apareció:

```python
def dos_suma(nums, objetivo):
    vistos = {}                      # valor → índice
    for i, x in enumerate(nums):
        if objetivo - x in vistos:
            return (vistos[objetivo - x], i)
        vistos[x] = i

print(dos_suma([3, 8, 11, 5], 13))
```

```out
(1, 3)
```

---

## Patrón 4: agrupar por una clave

Para agrupar cosas «equivalentes», calcula una **clave canónica** que sea igual para todas las del grupo. Por ejemplo, dos palabras son anagramas si al ordenar sus letras obtienes lo mismo:

```python
from collections import defaultdict

grupos = defaultdict(list)
for palabra in ["roma", "amor", "gato", "toga"]:
    clave = "".join(sorted(palabra))
    grupos[clave].append(palabra)
print(list(grupos.values()))
```

```out
[['roma', 'amor'], ['gato', 'toga']]
```

?> cuando veas «encuentra pares», «duplicados», «frecuencia», «agrupa» o «¿existe…?», tu primer pensamiento debe ser un diccionario o un set.

=== iv-prefix ===

## La idea: sumas acumuladas

Imagina que te preguntan muchas veces «¿cuánto suman los elementos del 3 al 7?». Sumarlos cada vez cuesta O(n) por pregunta.

La **suma de prefijos** precalcula, para cada posición, la suma de todo lo anterior:

```text
nums:     [ 3,  1,  4,  1,  5]
prefijo:  [0, 3,  4,  8,  9, 14]
```

`prefijo[i]` es la suma de los primeros `i` elementos. Entonces la suma de `nums[a..b]` es **`prefijo[b+1] - prefijo[a]`**: una resta, O(1).

---

## Cómo se calcula

```python
nums = [3, 1, 4, 1, 5]
prefijo = [0]
for x in nums:
    prefijo.append(prefijo[-1] + x)

def suma_rango(a, b):
    return prefijo[b + 1] - prefijo[a]

print(prefijo)
print(suma_rango(1, 3))   # 1 + 4 + 1
```

```out
[0, 3, 4, 8, 9, 14]
6
```

> Precalculas una vez en O(n) y luego cada pregunta cuesta O(1).

---

## Prefijos + diccionario: el combo ganador

¿Cuántos tramos seguidos suman exactamente `k`? La suma de un tramo es `prefijo_actual - prefijo_anterior`. Queremos que eso sea `k`, es decir, buscamos un **prefijo anterior igual a `prefijo_actual - k`**. ¡Es el patrón del complemento!

```python
from collections import defaultdict

def tramos_que_suman(nums, k):
    vistos = defaultdict(int)
    vistos[0] = 1              # el prefijo vacío
    actual = total = 0
    for x in nums:
        actual += x
        total += vistos[actual - k]
        vistos[actual] += 1
    return total

print(tramos_que_suman([1, 2, 3], 3))
```

```out
2
```

Los dos tramos son `[1, 2]` y `[3]`. Funciona incluso con números negativos, donde otras técnicas fallan.

---

## La misma idea con productos

Prefijos y **sufijos** (lo que hay después) también funcionan con multiplicaciones. Para cada posición, «el producto de todos los demás» es **(producto de los de la izquierda) × (producto de los de la derecha)**:

```text
nums:       [1,  2,  3,  4]
izquierda:  [1,  1,  2,  6]
derecha:    [24, 12, 4,  1]
resultado:  [24, 12, 8,  6]
```

?> cuando un problema hable de «sumas de subarreglos», «tramos contiguos» o «todos menos uno», piensa en prefijos.

=== iv-two ===

## La idea: dos dedos sobre la lista

En lugar de comparar cada par de elementos (O(n²)), pones **dos punteros** (dos índices) y los mueves con una regla inteligente. Cada paso descarta posibilidades, así que recorres la lista **una sola vez**: O(n).

Hay dos variantes principales:

- **Desde los extremos hacia el centro**: un puntero al inicio y otro al final. Típico en listas **ordenadas** y palíndromos.
- **Lento y rápido**: los dos empiezan al inicio y uno avanza más que el otro. Típico para eliminar duplicados o detectar ciclos.

---

## Extremos: ¿es palíndromo?

Un palíndromo se lee igual al derecho y al revés. Compara el primer carácter con el último, el segundo con el penúltimo… y acerca los punteros:

```python
def es_palindromo(texto):
    izq, der = 0, len(texto) - 1
    while izq < der:
        if texto[izq] != texto[der]:
            return False
        izq += 1
        der -= 1
    return True

print(es_palindromo("reconocer"), es_palindromo("python"))
```

```out
True False
```

---

## Extremos en una lista ordenada

¿Qué dos números de una lista **ordenada** suman 10?

```text
[1, 3, 4, 6, 8, 11]      suma = 1 + 11 = 12 → demasiado: mueve der ←
 i               d
[1, 3, 4, 6, 8, 11]      suma = 1 + 8 = 9  → poco: mueve izq →
 i            d
[1, 3, 4, 6, 8, 11]      suma = 3 + 8 = 11 → demasiado: mueve der ←
    i         d
[1, 3, 4, 6, 8, 11]      suma = 3 + 6 = 9  → poco: mueve izq →
    i      d
[1, 3, 4, 6, 8, 11]      suma = 4 + 6 = 10 ✓
       i   d
```

La regla funciona **porque está ordenada**: si la suma es demasiado grande, el único modo de reducirla es bajar el número de la derecha.

```python
def par_que_suma(nums, objetivo):
    izq, der = 0, len(nums) - 1
    while izq < der:
        s = nums[izq] + nums[der]
        if s == objetivo:
            return (nums[izq], nums[der])
        if s < objetivo:
            izq += 1
        else:
            der -= 1

print(par_que_suma([1, 3, 4, 6, 8, 11], 10))
```

```out
(4, 6)
```

---

## Lento y rápido: compactar

Eliminar los duplicados de una lista ordenada **sin crear otra lista**: el puntero `lento` marca dónde escribir el siguiente valor nuevo; el `rapido` explora.

```python
def compactar(nums):
    lento = 0
    for rapido in range(1, len(nums)):
        if nums[rapido] != nums[lento]:
            lento += 1
            nums[lento] = nums[rapido]
    return nums[:lento + 1]

print(compactar([1, 1, 2, 3, 3, 3, 4]))
```

```out
[1, 2, 3, 4]
```

?> si el problema habla de una lista **ordenada**, de **pares** o **tripletes**, de **palíndromos** o de modificar «en el sitio» (sin memoria extra), piensa en dos punteros.

=== iv-window ===

## La idea: una ventana que se desliza

Muchos problemas preguntan por el **mejor tramo contiguo**: la subcadena más larga sin repetir letras, el tramo de suma máxima de tamaño k, la ventana más pequeña que contiene algo…

La fuerza bruta prueba todos los tramos: O(n²) o peor. La **ventana deslizante** mantiene un tramo `[izq, der]` y lo mueve:

- **Amplías** moviendo `der` a la derecha.
- **Encoges** moviendo `izq` a la derecha cuando la ventana deja de cumplir la condición.

Cada puntero solo avanza, así que el total es **O(n)**.

---

## Ventana de tamaño fijo

Suma máxima de 3 elementos seguidos. En vez de sumar cada tramo desde cero, **añades el que entra y restas el que sale**:

```python
def suma_maxima(nums, k):
    ventana = sum(nums[:k])
    mejor = ventana
    for der in range(k, len(nums)):
        ventana += nums[der] - nums[der - k]
        mejor = max(mejor, ventana)
    return mejor

print(suma_maxima([2, 1, 5, 1, 3, 2], 3))
```

```out
9
```

El tramo ganador es `[5, 1, 3]`.

---

## Ventana de tamaño variable

La subcadena más larga **sin letras repetidas**. Ampliamos con cada letra; si la letra ya está en la ventana, encogemos desde la izquierda hasta quitarla.

```text
"abcabcbb"
 [abc]      → largo 3
  [bca]     → entra 'a' repetida: sale la 'a' de la izquierda
   [cab]
    [abc]
```

```python
def mas_larga(s):
    en_ventana = set()
    izq = mejor = 0
    for der, letra in enumerate(s):
        while letra in en_ventana:
            en_ventana.remove(s[izq])
            izq += 1
        en_ventana.add(letra)
        mejor = max(mejor, der - izq + 1)
    return mejor

print(mas_larga("abcabcbb"), mas_larga("bbbb"))
```

```out
3 1
```

---

## La plantilla

Casi todos los problemas de ventana variable siguen esta forma:

```text
izq = 0
para cada der:
    añadir s[der] a la ventana
    mientras la ventana no sea válida:
        quitar s[izq]; izq += 1
    actualizar la mejor respuesta
```

!> La ventana deslizante necesita que la condición sea «monótona»: que ampliar la ventana solo pueda empeorarla (o solo mejorarla). Con sumas y números negativos eso falla; usa prefijos.

?> palabras clave: «subcadena», «subarreglo contiguo», «la más larga/corta que…», «como mucho k distintos».

=== iv-stack ===

## La idea: recordar lo pendiente

Una **pila** guarda cosas pendientes y siempre te devuelve **la más reciente**. Es perfecta cuando lo último que abriste es lo primero que debes cerrar.

```python
pila = []
pila.append("(")   # push
pila.append("[")
print(pila[-1])    # mirar la cima
print(pila.pop())  # sacar la cima
print(pila)
```

```out
[
[
['(']
```

---

## Paréntesis equilibrados

Cada vez que se abre un paréntesis, se guarda. Cada vez que se cierra, debe coincidir con el **último** abierto:

```text
"( [ ] { } )"
(      pila: (
[      pila: ( [
]      cierra [ ✓  pila: (
{      pila: ( {
}      cierra { ✓  pila: (
)      cierra ( ✓  pila vacía → válido
```

Si al cerrar la pila está vacía, o la cima no coincide, o al final quedan abiertos → no es válido.

---

## Pila monótona: el siguiente mayor

Problema: para cada día, ¿cuántos días hay que esperar a que haga **más calor**? La fuerza bruta mira hacia delante desde cada día: O(n²).

La **pila monótona** guarda los días que **aún esperan** respuesta, con temperaturas decrecientes. Cuando llega un día más caluroso, **resuelve** todos los de la pila más fríos que él:

```python
def esperar(temps):
    res = [0] * len(temps)
    pila = []                       # índices pendientes
    for i, t in enumerate(temps):
        while pila and temps[pila[-1]] < t:
            j = pila.pop()
            res[j] = i - j
        pila.append(i)
    return res

print(esperar([73, 74, 75, 71, 69, 72, 76, 73]))
```

```out
[1, 1, 4, 2, 1, 1, 0, 0]
```

Cada índice entra y sale de la pila una sola vez: **O(n)**.

?> «el siguiente mayor/menor», «cuánto esperar hasta», «el rectángulo más grande» → pila monótona. «Paréntesis», «deshacer», «expresiones» → pila normal.

=== iv-bsearch ===

## La idea: partir por la mitad

La **búsqueda binaria** descarta la mitad del espacio de búsqueda en cada paso: con un millón de elementos basta con ~20 pasos.

Funciona en dos situaciones:

1. Buscar un valor en una lista **ordenada**.
2. Buscar la **respuesta** a un problema donde, si un valor «sirve», todos los mayores también sirven (o al revés). A esto se le llama **buscar sobre la respuesta**.

---

## La plantilla segura

Los errores típicos son de uno (bucles infinitos, saltarse el último elemento). Esta plantilla busca **el primer índice que cumple una condición**:

```python
def primero_que_cumple(lo, hi, cumple):
    # devuelve el menor x en [lo, hi] con cumple(x) True
    while lo < hi:
        medio = (lo + hi) // 2
        if cumple(medio):
            hi = medio         # puede ser la respuesta
        else:
            lo = medio + 1     # seguro que no lo es
    return lo

nums = [1, 3, 5, 7, 9, 11]
print(primero_que_cumple(0, len(nums), lambda i: i == len(nums) or nums[i] >= 7))
```

```out
3
```

Devuelve la posición del primer número ≥ 7.

---

## Buscar sobre la respuesta

Problema: tienes montones de plátanos y `h` horas. Cada hora comes como mucho `v` plátanos de un montón. ¿Cuál es la **velocidad mínima** para terminar a tiempo?

La clave: si con velocidad `v` terminas, con cualquier velocidad mayor también. Eso es una condición **monótona**, así que puedes hacer búsqueda binaria **sobre v**:

```python
import math

def horas(montones, v):
    return sum(math.ceil(m / v) for m in montones)

def velocidad_minima(montones, h):
    lo, hi = 1, max(montones)
    while lo < hi:
        v = (lo + hi) // 2
        if horas(montones, v) <= h:
            hi = v
        else:
            lo = v + 1
    return lo

print(velocidad_minima([3, 6, 7, 11], 8))
```

```out
4
```

---

## Listas rotadas

Una lista ordenada que alguien «giró»: `[4, 5, 6, 7, 0, 1, 2]`. Al partirla por la mitad, **una de las dos mitades siempre está ordenada**, y eso te dice hacia dónde seguir.

Para encontrar el mínimo: si `nums[medio] > nums[der]`, el punto de giro está a la derecha; si no, está en la izquierda (incluido el medio).

?> palabras clave: «ordenado», «rotado», «mínimo valor que…», «máximo valor tal que…», y restricciones como n ≤ 10⁹ que impiden recorrer todo.

=== iv-linked ===

## La idea: cadenas de nodos

Una **lista enlazada** es una cadena de nodos; cada uno guarda un valor y una referencia al siguiente (`next`). La lista se maneja por su primer nodo: la **cabeza**.

```text
cabeza
  ↓
[1|•]──►[2|•]──►[3|•]──►None
```

En las entrevistas, la dificultad no es el algoritmo sino **no perder referencias**: si cambias un `next` sin haber guardado antes a dónde apuntaba, pierdes el resto de la lista.

> Dibuja siempre las flechas en papel antes y después de cada cambio.

---

## Recorrer e invertir

Para invertir, recorres la lista girando cada flecha. Necesitas tres referencias: el anterior, el actual y el siguiente (que guardas antes de girar).

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def invertir(cabeza):
    anterior = None
    actual = cabeza
    while actual:
        siguiente = actual.next   # 1. guarda el resto
        actual.next = anterior    # 2. gira la flecha
        anterior = actual         # 3. avanza
        actual = siguiente
    return anterior

nodo = invertir(ListNode(1, ListNode(2, ListNode(3))))
while nodo:
    print(nodo.val, end=" ")
    nodo = nodo.next
```

```out
3 2 1
```

---

## El nodo ficticio (*dummy*)

Muchos problemas (fusionar listas, borrar nodos) tienen casos especiales cuando cambia la cabeza. El truco: crea un **nodo falso** delante de la cabeza. Así la cabeza real es un nodo «normal» más, y al final devuelves `dummy.next`.

```text
dummy ──► [1] ──► [2] ──► [3]
```

---

## Punteros lento y rápido

Dos punteros que avanzan a distinta velocidad resuelven varios problemas clásicos:

- **Detectar un ciclo** (algoritmo de Floyd, «la liebre y la tortuga»): el rápido avanza 2, el lento 1. Si hay ciclo, el rápido acaba alcanzando al lento; si no, llega a `None`.
- **Encontrar el medio**: cuando el rápido llega al final, el lento está en el medio.
- **El n-ésimo desde el final**: adelanta un puntero n pasos y luego mueve los dos a la vez.

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def tiene_ciclo(cabeza):
    lento = rapido = cabeza
    while rapido and rapido.next:
        lento = lento.next
        rapido = rapido.next.next
        if lento is rapido:
            return True
    return False

a = ListNode(1, ListNode(2, ListNode(3)))
a.next.next.next = a.next          # 3 vuelve a apuntar a 2
print(tiene_ciclo(a))
```

```out
True
```

?> los problemas de listas enlazadas casi siempre tienen solución O(n) de tiempo y O(1) de espacio; si usas una lista auxiliar, te pedirán que lo hagas sin ella.

=== iv-tree ===

## La idea: pensar en recursión

Un árbol binario es un nodo con un **hijo izquierdo** y un **hijo derecho**, y cada hijo es, a su vez, un árbol. Por eso casi todos los problemas de árboles se resuelven igual:

1. **Caso base**: el árbol vacío (`None`).
2. **Pregunta** la respuesta a los dos subárboles (recursión).
3. **Combina** esas respuestas con el nodo actual.

```text
        3
       / \
      9   20
         /  \
        15   7
```

> No intentes seguir mentalmente toda la recursión. Confía en que la llamada para el hijo devuelve lo correcto, y piensa solo en cómo combinar.

---

## Ejemplo: la profundidad

La profundidad de un árbol es 1 (el nodo actual) más la profundidad del hijo más profundo:

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def profundidad(nodo):
    if nodo is None:
        return 0
    return 1 + max(profundidad(nodo.left), profundidad(nodo.right))

raiz = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(profundidad(raiz))
```

```out
3
```

---

## DFS y BFS en árboles

- **DFS** (recursión): preorden (nodo, izq, der), **inorden** (izq, nodo, der) y postorden (izq, der, nodo). El inorden de un **BST** sale ordenado.
- **BFS** (por niveles): una **cola** con los nodos del nivel actual.

```python
from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def por_niveles(raiz):
    if not raiz:
        return []
    res, cola = [], deque([raiz])
    while cola:
        nivel = []
        for _ in range(len(cola)):    # solo los de este nivel
            n = cola.popleft()
            nivel.append(n.val)
            if n.left: cola.append(n.left)
            if n.right: cola.append(n.right)
        res.append(nivel)
    return res

raiz = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(por_niveles(raiz))
```

```out
[[3], [9, 20], [15, 7]]
```

---

## Pasar información hacia abajo

A veces la recursión necesita **contexto** de los antepasados. Por ejemplo, para validar un BST no basta con comparar cada nodo con sus hijos: todo el subárbol izquierdo debe ser menor que el nodo. Se pasan **límites** hacia abajo:

```text
validar(nodo, mínimo, máximo)
  izquierda → validar(left, mínimo, nodo.val)
  derecha   → validar(right, nodo.val, máximo)
```

!> El error clásico: comprobar solo `left.val < nodo.val < right.val`. Un nieto puede romper la regla aunque cada padre e hijo la cumplan.

?> en árboles, di siempre la complejidad: O(n) de tiempo (visitas cada nodo) y O(h) de espacio por la pila de recursión, donde h es la altura.

=== iv-heap ===

## La idea: siempre a mano el más pequeño

Un **heap** (montículo) es una estructura que te da el elemento **más pequeño** en O(1) y permite insertar y sacar en **O(log n)**. Es la implementación de una **cola de prioridad**: como la sala de urgencias, donde se atiende primero al más grave, no al que llegó antes.

En Python se usa el módulo `heapq` sobre una lista normal:

```python
import heapq

h = []
for x in [5, 1, 8, 3]:
    heapq.heappush(h, x)
print(h[0])              # el mínimo
print(heapq.heappop(h))  # sácalo
print(heapq.heappop(h))
```

```out
1
1
3
```

> `heapq` es un heap **mínimo**. Para un heap máximo, guarda los números en negativo.

---

## Patrón: los k mayores

Para quedarte con los k mayores de un millón de números no hace falta ordenarlos todos (O(n log n)). Mantén un heap mínimo de tamaño k: si llega uno mayor que el mínimo del heap, sustituyes.

```python
import heapq

def k_mayores(nums, k):
    h = []
    for x in nums:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)     # expulsa el más pequeño
    return sorted(h, reverse=True)

print(k_mayores([3, 1, 5, 12, 2, 11], 3))
```

```out
[12, 11, 5]
```

Coste: O(n log k), mucho mejor que ordenar todo cuando k es pequeño.

---

## Patrón: mezclar listas ordenadas

Para fusionar k listas ordenadas, mete en el heap el primer elemento de cada lista. Sacas el menor, y metes el siguiente de su misma lista. El heap siempre tiene como mucho k elementos.

```python
import heapq

listas = [[1, 4, 7], [2, 5], [3, 6, 9]]
print(list(heapq.merge(*listas)))
```

```out
[1, 2, 3, 4, 5, 6, 7, 9]
```

?> pistas para usar un heap: «los k mayores/menores/más cercanos/más frecuentes», «la mediana de un flujo de datos», «procesar siempre lo más urgente», «fusionar k cosas ordenadas».

=== iv-graph ===

## La idea: todo puede ser un grafo

Muchos problemas son grafos disfrazados: una cuadrícula (cada celda conectada con sus vecinas), cursos con prerrequisitos, palabras que difieren en una letra, ciudades y vuelos.

Antes de programar, pregúntate:

1. ¿Qué son los **nodos**?
2. ¿Qué son las **aristas** (conexiones)?
3. ¿Busco **recorrer todo**, el **camino más corto** o un **orden**?

---

## Cuadrículas: contar islas

En una cuadrícula de tierra (`"1"`) y agua (`"0"`), cada celda es un nodo conectado con arriba, abajo, izquierda y derecha. Una **isla** es un grupo conectado de tierra.

Recorre la cuadrícula; cada vez que encuentres tierra no visitada, has encontrado una isla nueva: explórala entera (DFS o BFS) marcando sus celdas como visitadas.

```python
def contar_islas(mapa):
    filas, cols = len(mapa), len(mapa[0])
    vistos = set()
    def explorar(f, c):
        pila = [(f, c)]
        while pila:
            f, c = pila.pop()
            if (f, c) in vistos or not (0 <= f < filas and 0 <= c < cols) or mapa[f][c] == "0":
                continue
            vistos.add((f, c))
            pila += [(f + 1, c), (f - 1, c), (f, c + 1), (f, c - 1)]
    islas = 0
    for f in range(filas):
        for c in range(cols):
            if mapa[f][c] == "1" and (f, c) not in vistos:
                islas += 1
                explorar(f, c)
    return islas

print(contar_islas(["110", "010", "001"]))
```

```out
2
```

---

## Camino más corto: BFS

En un grafo **sin pesos**, BFS visita los nodos por distancia: primero los que están a 1 paso, luego a 2… El primer momento en que llegas al destino es el camino más corto.

```text
cola ← (inicio, 0)
mientras la cola no esté vacía:
    nodo, distancia ← sacar
    si nodo es el destino: devuelve distancia
    para cada vecino no visitado:
        marcar visitado; meter (vecino, distancia + 1)
```

!> Marca los nodos como visitados **al meterlos** en la cola, no al sacarlos; si no, el mismo nodo puede entrar muchas veces.

> Si las aristas tienen pesos distintos (kilómetros, minutos), BFS no basta: se usa **Dijkstra**, que es BFS con un heap.

---

## Orden con dependencias: ordenación topológica

«Para hacer el curso B necesitas el A». Es un grafo **dirigido**. Un orden válido existe si **no hay ciclos**.

Algoritmo de **Kahn**:

1. Cuenta cuántos prerrequisitos tiene cada nodo (**grado de entrada**).
2. Mete en una cola los que tienen 0.
3. Saca uno, añádelo al orden y resta 1 a quienes dependían de él; si alguno llega a 0, a la cola.
4. Si al final no salieron todos, hay un ciclo.

```python
from collections import deque

def orden(n, prereqs):
    hijos = [[] for _ in range(n)]
    grado = [0] * n
    for curso, previo in prereqs:
        hijos[previo].append(curso)
        grado[curso] += 1
    cola = deque(i for i in range(n) if grado[i] == 0)
    res = []
    while cola:
        x = cola.popleft()
        res.append(x)
        for h in hijos[x]:
            grado[h] -= 1
            if grado[h] == 0:
                cola.append(h)
    return res if len(res) == n else []

print(orden(4, [(1, 0), (2, 0), (3, 1), (3, 2)]))
```

```out
[0, 1, 2, 3]
```

?> pistas: «islas», «regiones», «conectados» → DFS/BFS; «mínimo número de pasos» → BFS; «prerrequisitos», «orden de compilación», «dependencias» → ordenación topológica.
