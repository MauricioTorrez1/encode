// Ruta Entrevistas · Unidades 8-9: greedy, intervalos, bits, tries, union-find, diseño y entrevistas no técnicas.
import { lesson, match, mc, order, problem, tf, unit } from '../../dsl'

export default [
  unit('iv8', 'Greedy, bits, tries y union-find', 'experto', 'Técnicas especializadas que aparecen constantemente en las rondas de código de las empresas grandes.', [
    lesson('iv-greedy', 'Greedy e intervalos', '', [
      mc('Monedas [1, 3, 4] y total 6. ¿Qué da la estrategia voraz «toma siempre la mayor»?', ['3 monedas (4+1+1), pero el óptimo es 2 (3+3)', '2 monedas, el óptimo', '6 monedas', 'No da ninguna solución'], 'Un contraejemplo pequeño basta para descartar greedy: aquí hace falta DP.'),
      mc('¿Cuál suele ser el primer paso en un problema de intervalos?', ['Ordenarlos por inicio (o por fin)', 'Convertirlos a binario', 'Meterlos en un set', 'Invertirlos'], 'Tras ordenar, cada intervalo solo interactúa con sus vecinos.'),
      problem({
        q: 'Escribe `puede_llegar(saltos)`: empiezas en la posición 0 y `saltos[i]` es el salto **máximo** desde la posición `i`. Devuelve True si puedes llegar a la última posición.',
        level: 2,
        starter: `
          def puede_llegar(saltos):
              pass`,
        solution: `
          def puede_llegar(saltos):
              alcance = 0
              for i, s in enumerate(saltos):
                  if i > alcance:
                      return False
                  alcance = max(alcance, i + s)
              return True`,
        tests: [['puede_llegar([2, 3, 1, 1, 4])', 'True'], ['puede_llegar([3, 2, 1, 0, 4])', 'False'], ['puede_llegar([0])', 'True'], ['puede_llegar([1] * 100000)', 'True']],
        hints: ['No hace falta probar todos los caminos.', 'Recorre las posiciones llevando el alcance máximo al que puedes llegar.', 'Si alguna vez la posición actual supera el alcance, te has quedado atrapado.'],
        why: 'Una pasada: O(n) de tiempo y O(1) de espacio.',
      }),
      problem({
        q: 'Escribe `fusionar_intervalos(intervalos)`: fusiona los intervalos `[inicio, fin]` que se solapen (o se toquen) y devuelve la lista resultante ordenada.',
        level: 2,
        starter: `
          def fusionar_intervalos(intervalos):
              pass`,
        solution: `
          def fusionar_intervalos(intervalos):
              res = []
              for ini, fin in sorted(intervalos):
                  if res and ini <= res[-1][1]:
                      res[-1][1] = max(res[-1][1], fin)
                  else:
                      res.append([ini, fin])
              return res`,
        tests: [['fusionar_intervalos([[1, 3], [2, 6], [8, 10], [15, 18]])', '[[1, 6], [8, 10], [15, 18]]'], ['fusionar_intervalos([[1, 4], [4, 5]])', '[[1, 5]]'], ['fusionar_intervalos([])', '[]'], ['fusionar_intervalos([[1, 10], [2, 3], [4, 5]])', '[[1, 10]]']],
        hints: ['Ordena por inicio.', 'Cada intervalo solo puede solaparse con el último del resultado.', 'Si se solapa, amplía el final del último con `max`; si no, añádelo.'],
        why: 'Ordenar domina: O(n log n) de tiempo y O(n) de espacio.',
      }),
      problem({
        q: 'Escribe `salas_necesarias(reuniones)`: cada reunión es `[inicio, fin)` (una que acaba a las 10 libera la sala para otra que empieza a las 10). ¿Cuántas salas hacen falta como mínimo?',
        level: 3,
        starter: `
          def salas_necesarias(reuniones):
              pass`,
        solution: `
          import heapq

          def salas_necesarias(reuniones):
              fines = []
              for ini, fin in sorted(reuniones):
                  if fines and fines[0] <= ini:
                      heapq.heapreplace(fines, fin)
                  else:
                      heapq.heappush(fines, fin)
              return len(fines)`,
        tests: [['salas_necesarias([[0, 30], [5, 10], [15, 20]])', '2'], ['salas_necesarias([[7, 10], [2, 4]])', '1'], ['salas_necesarias([])', '0'], ['salas_necesarias([[1, 10], [10, 20]])', '1'], ['salas_necesarias([[i, i + 1000] for i in range(10000)])', '1000']],
        hints: ['Ordena las reuniones por inicio.', 'Mantén un heap con la hora de fin de cada sala ocupada.', 'Si la sala que antes queda libre (la cima del heap) ya terminó, reutilízala; si no, abre una sala nueva.'],
        why: 'O(n log n) de tiempo y O(n) de espacio. La técnica de eventos +1/−1 da el mismo resultado.',
      }),
      problem({
        q: 'Escribe `estacion_inicio(gasolina, coste)`: hay estaciones en círculo; en la `i` cargas `gasolina[i]` y para ir a la siguiente gastas `coste[i]`. Empiezas con el depósito vacío. Devuelve el índice desde el que puedes dar la vuelta completa (es único), o −1.',
        level: 3,
        starter: `
          def estacion_inicio(gasolina, coste):
              pass`,
        solution: `
          def estacion_inicio(gasolina, coste):
              if sum(gasolina) < sum(coste):
                  return -1
              inicio = deposito = 0
              for i in range(len(gasolina)):
                  deposito += gasolina[i] - coste[i]
                  if deposito < 0:
                      inicio = i + 1
                      deposito = 0
              return inicio`,
        tests: [['estacion_inicio([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])', '3'], ['estacion_inicio([2, 3, 4], [3, 4, 3])', '-1'], ['estacion_inicio([5], [4])', '0'], ['estacion_inicio([1] * 99999 + [100001], [2] * 100000)', '99999']],
        hints: ['Si la gasolina total es menor que el coste total, es imposible.', 'Si partiendo de A te quedas sin gasolina al llegar a B, ninguna estación entre A y B sirve como inicio.', 'Recorre una vez: cuando el depósito sea negativo, el inicio candidato pasa a ser la siguiente estación.'],
        why: 'Una pasada: O(n) de tiempo y O(1) de espacio. Probar cada inicio sería O(n²).',
      }),
      problem({
        q: 'Escribe `saltos_minimos(saltos)`: como en «puede_llegar», pero ahora siempre es posible llegar. Devuelve el **mínimo número de saltos** para llegar a la última posición.',
        level: 4,
        starter: `
          def saltos_minimos(saltos):
              pass`,
        solution: `
          def saltos_minimos(saltos):
              total = fin_tramo = alcance = 0
              for i in range(len(saltos) - 1):
                  alcance = max(alcance, i + saltos[i])
                  if i == fin_tramo:
                      total += 1
                      fin_tramo = alcance
              return total`,
        tests: [['saltos_minimos([2, 3, 1, 1, 4])', '2'], ['saltos_minimos([2, 3, 0, 1, 4])', '2'], ['saltos_minimos([0])', '0'], ['saltos_minimos([1] * 100000)', '99999']],
        hints: ['Piensa en BFS por niveles: el nivel k son las posiciones alcanzables con k saltos.', 'Recorre las posiciones del tramo actual calculando hasta dónde se llega con un salto más.', 'Al terminar el tramo actual, das un salto y el nuevo tramo acaba en el alcance máximo calculado.'],
        why: 'BFS implícito en una pasada: O(n) de tiempo y O(1) de espacio.',
      }),
    ]),

    lesson('iv-bits', 'Manipulación de bits', '', [
      mc('¿Cuánto vale `5 ^ 5 ^ 3`?', ['3', '5', '0', '13'], 'XOR anula los pares iguales: 5 ^ 5 = 0, y 0 ^ 3 = 3.'),
      mc('¿Qué hace `n & (n - 1)`?', ['Apaga el bit a 1 más bajo de n', 'Duplica n', 'Cuenta los bits de n', 'Invierte todos los bits'], 'Si el resultado es 0, n era una potencia de 2.'),
      problem({
        q: 'Escribe `numero_solo(nums)`: todos los números aparecen dos veces excepto uno. Encuéntralo en O(n) de tiempo y O(1) de memoria.',
        level: 1,
        starter: `
          def numero_solo(nums):
              pass`,
        solution: `
          def numero_solo(nums):
              res = 0
              for x in nums:
                  res ^= x
              return res`,
        tests: [['numero_solo([2, 2, 1])', '1'], ['numero_solo([4, 1, 2, 1, 2])', '4'], ['numero_solo([7])', '7'], ['numero_solo([-3, 5, 5])', '-3']],
        hints: ['¿Qué pasa al hacer XOR de un número consigo mismo?', 'Haz XOR de todos: las parejas se anulan y queda el solitario.'],
        why: 'O(n) de tiempo y O(1) de espacio. Con un set también funciona, pero usa O(n) de memoria.',
      }),
      problem({
        q: 'Escribe `numero_faltante(nums)`: la lista contiene `n` números distintos del rango 0..n; falta exactamente uno. Encuéntralo con O(1) de memoria.',
        level: 2,
        starter: `
          def numero_faltante(nums):
              pass`,
        solution: `
          def numero_faltante(nums):
              res = len(nums)
              for i, x in enumerate(nums):
                  res ^= i ^ x
              return res`,
        tests: [['numero_faltante([3, 0, 1])', '2'], ['numero_faltante([0, 1])', '2'], ['numero_faltante([9, 6, 4, 2, 3, 5, 7, 0, 1])', '8'], ['numero_faltante([0])', '1']],
        hints: ['Opción 1: la suma de 0..n es n(n+1)/2; resta la suma de la lista.', 'Opción 2 con XOR: haz XOR de todos los índices 0..n y de todos los valores; todo se anula menos el que falta.'],
        why: 'Ambas son O(n) de tiempo y O(1) de espacio. En lenguajes con enteros de tamaño fijo, XOR evita el desbordamiento de la suma.',
      }),
      problem({
        q: 'Escribe `contar_bits(n)`: devuelve una lista donde la posición `i` (de 0 a n) es el número de bits a 1 de `i`. Hazlo en O(n), sin contar los bits de cada número desde cero.',
        level: 2,
        starter: `
          def contar_bits(n):
              pass`,
        solution: `
          def contar_bits(n):
              res = [0] * (n + 1)
              for i in range(1, n + 1):
                  res[i] = res[i >> 1] + (i & 1)
              return res`,
        tests: [['contar_bits(2)', '[0, 1, 1]'], ['contar_bits(5)', '[0, 1, 1, 2, 1, 2]'], ['contar_bits(0)', '[0]'], ['sum(contar_bits(100000))', 'sum(bin(i).count("1") for i in range(100001))']],
        hints: ['`i >> 1` es `i` sin su último bit, y ese valor ya lo calculaste antes.', '`bits(i) = bits(i >> 1) + (i & 1)`: programación dinámica con bits.'],
        why: 'O(n): cada valor se obtiene en O(1) a partir de uno anterior.',
      }),
      problem({
        q: 'Escribe `invertir_bits(n)`: `n` es un entero sin signo de **32 bits**. Devuelve el número que resulta de invertir el orden de sus 32 bits.',
        level: 3,
        starter: `
          def invertir_bits(n):
              pass`,
        solution: `
          def invertir_bits(n):
              res = 0
              for _ in range(32):
                  res = (res << 1) | (n & 1)
                  n >>= 1
              return res`,
        tests: [['invertir_bits(0b00000010100101000001111010011100)', '0b00111001011110000010100101000000'], ['invertir_bits(1)', '2 ** 31'], ['invertir_bits(0)', '0'], ['invertir_bits(2 ** 32 - 1)', '2 ** 32 - 1']],
        hints: ['Repite 32 veces: toma el último bit de `n` con `n & 1`.', 'Empuja ese bit al resultado: `res = (res << 1) | bit`, y desplaza `n` a la derecha.'],
        why: 'Siempre 32 iteraciones, sea cual sea n: O(1) de tiempo y de espacio.',
      }),
      problem({
        q: 'Escribe `sumar_sin_mas(a, b)`: suma dos enteros de **32 bits con signo** sin usar `+` ni `-`. Devuelve el resultado como entero de Python con signo.',
        level: 4,
        starter: `
          def sumar_sin_mas(a, b):
              pass`,
        solution: `
          def sumar_sin_mas(a, b):
              mascara = 0xFFFFFFFF
              a &= mascara
              b &= mascara
              while b:
                  acarreo = ((a & b) << 1) & mascara
                  a = (a ^ b) & mascara
                  b = acarreo
              return a if a <= 0x7FFFFFFF else ~(a ^ mascara)`,
        tests: [['sumar_sin_mas(1, 2)', '3'], ['sumar_sin_mas(-2, 3)', '1'], ['sumar_sin_mas(-5, -7)', '-12'], ['sumar_sin_mas(0, 0)', '0'], ['sumar_sin_mas(123456, 654321)', '777777']],
        hints: ['`a ^ b` suma los bits sin acarreo; `(a & b) << 1` es el acarreo.', 'Repite (suma parcial, acarreo) hasta que el acarreo sea 0.', 'Python tiene enteros infinitos: limita todo a 32 bits con una máscara `0xFFFFFFFF` y, al final, convierte a negativo si el bit 31 está encendido.'],
        why: 'Como mucho 32 iteraciones: O(1). Es exactamente como suma un circuito de la CPU. La parte difícil en Python son los negativos.',
      }),
    ]),

    lesson('iv-trie', 'Tries y union-find', '', [
      mc('¿Cuánto cuesta comprobar si existe un prefijo de longitud L en un trie con un millón de palabras?', ['O(L)', 'O(1 000 000)', 'O(L · 1 000 000)', 'O(log L)'], 'Solo recorres un nodo por letra del prefijo.'),
      mc('En union-find, `unir(a, b)` devuelve False porque ya estaban en el mismo grupo. ¿Qué significa al añadir la arista a–b?', ['Que esa arista crea un ciclo', 'Que el grafo está vacío', 'Que a y b no existen', 'Nada importante'], 'Ya había un camino entre a y b, así que la nueva arista cierra un ciclo.'),
      problem({
        q: 'Escribe la clase `Trie` con `insertar(palabra)`, `buscar(palabra)` (True si la palabra **completa** fue insertada) y `empieza_con(prefijo)`.',
        level: 3,
        prelude: `
          def probar_trie(operaciones):
              t = Trie()
              salida = []
              for op, arg in operaciones:
                  if op == "insertar":
                      t.insertar(arg)
                  elif op == "buscar":
                      salida.append(t.buscar(arg))
                  else:
                      salida.append(t.empieza_con(arg))
              return salida`,
        starter: `
          class Trie:
              def __init__(self):
                  pass

              def insertar(self, palabra):
                  pass

              def buscar(self, palabra):
                  pass

              def empieza_con(self, prefijo):
                  pass`,
        solution: `
          class Trie:
              def __init__(self):
                  self.raiz = {}

              def insertar(self, palabra):
                  nodo = self.raiz
                  for c in palabra:
                      nodo = nodo.setdefault(c, {})
                  nodo["$"] = True

              def _bajar(self, texto):
                  nodo = self.raiz
                  for c in texto:
                      if c not in nodo:
                          return None
                      nodo = nodo[c]
                  return nodo

              def buscar(self, palabra):
                  nodo = self._bajar(palabra)
                  return nodo is not None and "$" in nodo

              def empieza_con(self, prefijo):
                  return self._bajar(prefijo) is not None`,
        tests: [['probar_trie([("insertar", "apple"), ("buscar", "apple"), ("buscar", "app"), ("prefijo", "app"), ("insertar", "app"), ("buscar", "app")])', '[True, False, True, True]'], ['probar_trie([("buscar", "a"), ("prefijo", "")])', '[False, True]']],
        hints: ['Cada nodo puede ser un diccionario letra → nodo hijo.', 'Marca el final de una palabra con una clave especial (por ejemplo `"$"`).', '`buscar` y `empieza_con` recorren igual; solo cambia si exigen la marca de fin.'],
        why: 'Cada operación es O(L), con L la longitud de la palabra.',
      }),
      problem({
        q: 'Escribe `componentes(n, aristas)`: hay `n` nodos (0 a n−1) y una lista de aristas no dirigidas `[a, b]`. Devuelve cuántos grupos conectados hay.',
        level: 3,
        starter: `
          def componentes(n, aristas):
              pass`,
        solution: `
          def componentes(n, aristas):
              padre = list(range(n))

              def encontrar(x):
                  while padre[x] != x:
                      padre[x] = padre[padre[x]]
                      x = padre[x]
                  return x

              grupos = n
              for a, b in aristas:
                  ra, rb = encontrar(a), encontrar(b)
                  if ra != rb:
                      padre[ra] = rb
                      grupos -= 1
              return grupos`,
        tests: [['componentes(5, [[0, 1], [1, 2], [3, 4]])', '2'], ['componentes(5, [[0, 1], [1, 2], [2, 3], [3, 4]])', '1'], ['componentes(3, [])', '3'], ['componentes(100000, [[i, i + 1] for i in range(0, 99999, 2)])', '50000']],
        hints: ['Empieza con n grupos, uno por nodo.', 'Cada arista que une dos grupos **distintos** reduce el número de grupos en uno.', 'Usa union-find con compresión de caminos para que `encontrar` sea casi O(1).'],
        why: 'Casi O(n + aristas) gracias a la compresión de caminos. Un DFS desde cada nodo no visitado también es O(n + aristas).',
      }),
      problem({
        q: 'Escribe `arista_redundante(aristas)`: un árbol de `n` nodos (numerados de 1 a n) recibió **una** arista extra que crea un ciclo. Devuelve la arista que puedes quitar para volver a tener un árbol; si hay varias, la que aparece **última** en la lista.',
        level: 3,
        starter: `
          def arista_redundante(aristas):
              pass`,
        solution: `
          def arista_redundante(aristas):
              padre = list(range(len(aristas) + 1))

              def encontrar(x):
                  while padre[x] != x:
                      padre[x] = padre[padre[x]]
                      x = padre[x]
                  return x

              for a, b in aristas:
                  ra, rb = encontrar(a), encontrar(b)
                  if ra == rb:
                      return [a, b]
                  padre[ra] = rb`,
        tests: [['arista_redundante([[1, 2], [1, 3], [2, 3]])', '[2, 3]'], ['arista_redundante([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]])', '[1, 4]'], ['arista_redundante([[1, 2], [2, 1]])', '[2, 1]']],
        hints: ['Añade las aristas una a una con union-find.', 'La primera arista que une dos nodos que **ya** estaban en el mismo grupo cierra el ciclo.', 'Como añades en orden, esa es justamente la última del ciclo en la lista.'],
        why: 'Casi O(n) con union-find: cada arista hace dos búsquedas casi constantes gracias a la compresión de caminos.',
      }),
      problem({
        q: 'Escribe `buscar_palabras(tablero, palabras)`: `tablero` es una lista de strings (cuadrícula de letras). Una palabra se forma con letras de celdas **adyacentes** (horizontal o vertical), sin repetir celda. Devuelve, ordenadas alfabéticamente y sin repetir, las palabras de la lista que aparecen en el tablero.',
        level: 5,
        starter: `
          def buscar_palabras(tablero, palabras):
              pass`,
        solution: `
          def buscar_palabras(tablero, palabras):
              raiz = {}
              for p in palabras:
                  nodo = raiz
                  for c in p:
                      nodo = nodo.setdefault(c, {})
                  nodo["$"] = p
              filas, cols = len(tablero), len(tablero[0])
              grid = [list(f) for f in tablero]
              encontradas = set()

              def explorar(f, c, nodo):
                  letra = grid[f][c]
                  sig = nodo.get(letra)
                  if sig is None:
                      return
                  if "$" in sig:
                      encontradas.add(sig["$"])
                  grid[f][c] = "#"
                  for nf, nc in ((f + 1, c), (f - 1, c), (f, c + 1), (f, c - 1)):
                      if 0 <= nf < filas and 0 <= nc < cols and grid[nf][nc] != "#":
                          explorar(nf, nc, sig)
                  grid[f][c] = letra

              for f in range(filas):
                  for c in range(cols):
                      explorar(f, c, raiz)
              return sorted(encontradas)`,
        tests: [['buscar_palabras(["oaan", "etae", "ihkr", "iflv"], ["oath", "pea", "eat", "rain"])', '["eat", "oath"]'], ['buscar_palabras(["ab", "cd"], ["abcb"])', '[]'], ['buscar_palabras(["ab", "cd"], ["ab", "abdc", "ca", "acdb"])', '["ab", "abdc", "acdb", "ca"]'], ['buscar_palabras(["a"], ["a", "a"])', '["a"]']],
        hints: ['Buscar cada palabra por separado con backtracking repite muchísimo trabajo cuando hay muchas palabras.', 'Mete todas las palabras en un **trie** y haz un único backtracking desde cada celda, bajando por el trie a la vez.', 'Si la letra actual no es hija del nodo del trie, corta: ninguna palabra empieza así. Marca la celda como usada mientras exploras y restáurala al volver.'],
        why: 'El trie permite podar en cuanto un camino no es prefijo de ninguna palabra. Combina backtracking, tries y cuadrículas: uno de los más difíciles.',
      }),
    ]),
  ]),

  unit('iv9', 'Diseño y entrevista completa', 'experto', 'Diseñar clases eficientes, la ronda de diseño de sistemas y la entrevista conductual.', [
    lesson('iv-lru', 'Diseñar estructuras eficientes', '', [
      mc('¿Qué dos estructuras combina una caché LRU para tener `get` y `put` en O(1)?', ['Un diccionario y una lista doblemente enlazada', 'Dos listas normales', 'Un heap y un set', 'Un árbol y una pila'], 'El diccionario da acceso por clave; la lista mantiene el orden de uso.'),
      tf('`OrderedDict` de Python permite mover una clave al final en O(1).', true, 'Por eso es ideal para implementar una LRU.'),
      problem({
        q: 'Escribe la clase `CacheLRU(capacidad)` con `get(clave)` (devuelve el valor o −1) y `put(clave, valor)`. Al superar la capacidad, expulsa la clave **usada hace más tiempo** (leer o escribir cuenta como uso). Todo en O(1).',
        level: 4,
        prelude: `
          def probar_lru(capacidad, operaciones):
              c = CacheLRU(capacidad)
              salida = []
              for op in operaciones:
                  if op[0] == "get":
                      salida.append(c.get(op[1]))
                  else:
                      c.put(op[1], op[2])
              return salida`,
        starter: `
          class CacheLRU:
              def __init__(self, capacidad):
                  pass

              def get(self, clave):
                  pass

              def put(self, clave, valor):
                  pass`,
        solution: `
          from collections import OrderedDict

          class CacheLRU:
              def __init__(self, capacidad):
                  self.capacidad = capacidad
                  self.datos = OrderedDict()

              def get(self, clave):
                  if clave not in self.datos:
                      return -1
                  self.datos.move_to_end(clave)
                  return self.datos[clave]

              def put(self, clave, valor):
                  self.datos[clave] = valor
                  self.datos.move_to_end(clave)
                  if len(self.datos) > self.capacidad:
                      self.datos.popitem(last=False)`,
        tests: [['probar_lru(2, [("put", 1, 1), ("put", 2, 2), ("get", 1), ("put", 3, 3), ("get", 2), ("put", 4, 4), ("get", 1), ("get", 3), ("get", 4)])', '[1, -1, -1, 3, 4]'], ['probar_lru(1, [("put", 2, 1), ("get", 2), ("put", 3, 2), ("get", 2), ("get", 3)])', '[1, -1, 2]'], ['probar_lru(2, [("put", 1, 1), ("put", 1, 5), ("get", 1)])', '[5]']],
        hints: ['Necesitas saber en O(1) qué clave es la menos usada recientemente.', 'Usa un `OrderedDict`: el orden de las claves es el orden de uso.', 'En cada `get` o `put`, mueve la clave al final; al pasarte de capacidad, expulsa la primera con `popitem(last=False)`.'],
        why: 'Todas las operaciones O(1). En la entrevista menciona que, por dentro, es un diccionario más una lista doblemente enlazada, y que podrías implementarla a mano.',
      }),
      problem({
        q: 'Escribe la clase `AlmacenTemporal` con `guardar(clave, valor, t)` y `obtener(clave, t)`: devuelve el valor guardado para esa clave con el mayor instante `≤ t`, o `""` si no hay. Los `t` de cada clave llegan en orden creciente. `obtener` debe ser O(log n).',
        level: 3,
        prelude: `
          def probar_almacen(operaciones):
              a = AlmacenTemporal()
              salida = []
              for op in operaciones:
                  if op[0] == "guardar":
                      a.guardar(op[1], op[2], op[3])
                  else:
                      salida.append(a.obtener(op[1], op[2]))
              return salida`,
        starter: `
          class AlmacenTemporal:
              def __init__(self):
                  pass

              def guardar(self, clave, valor, t):
                  pass

              def obtener(self, clave, t):
                  pass`,
        solution: `
          from bisect import bisect_right
          from collections import defaultdict

          class AlmacenTemporal:
              def __init__(self):
                  self.tiempos = defaultdict(list)
                  self.valores = defaultdict(list)

              def guardar(self, clave, valor, t):
                  self.tiempos[clave].append(t)
                  self.valores[clave].append(valor)

              def obtener(self, clave, t):
                  i = bisect_right(self.tiempos[clave], t)
                  return self.valores[clave][i - 1] if i else ""`,
        tests: [['probar_almacen([("guardar", "foo", "bar", 1), ("obtener", "foo", 1), ("obtener", "foo", 3), ("guardar", "foo", "bar2", 4), ("obtener", "foo", 4), ("obtener", "foo", 5)])', '["bar", "bar", "bar2", "bar2"]'], ['probar_almacen([("obtener", "x", 10), ("guardar", "x", "a", 5), ("obtener", "x", 4)])', '["", ""]']],
        hints: ['Para cada clave, guarda la lista de instantes (ya llegan ordenados) y la de valores.', 'Para `obtener`, busca con búsqueda binaria la última posición con instante ≤ t (`bisect_right` - 1).'],
        why: '`guardar` es O(1) y `obtener` O(log n). Es un patrón real: versiones de configuración, históricos de precios.',
      }),
      problem({
        q: 'Escribe la clase `ContadorVisitas` con `visita(t)` y `recientes(t)`: cuántas visitas hubo en los últimos 300 segundos, es decir, en el intervalo `(t − 300, t]`. Los instantes llegan en orden creciente.',
        level: 3,
        prelude: `
          def probar_contador(operaciones):
              c = ContadorVisitas()
              salida = []
              for op, t in operaciones:
                  if op == "visita":
                      c.visita(t)
                  else:
                      salida.append(c.recientes(t))
              return salida`,
        starter: `
          class ContadorVisitas:
              def __init__(self):
                  pass

              def visita(self, t):
                  pass

              def recientes(self, t):
                  pass`,
        solution: `
          from collections import deque

          class ContadorVisitas:
              def __init__(self):
                  self.cola = deque()

              def visita(self, t):
                  self.cola.append(t)

              def recientes(self, t):
                  while self.cola and self.cola[0] <= t - 300:
                      self.cola.popleft()
                  return len(self.cola)`,
        tests: [['probar_contador([("visita", 1), ("visita", 2), ("visita", 3), ("recientes", 4), ("visita", 300), ("recientes", 300), ("recientes", 301)])', '[3, 4, 3]'], ['probar_contador([("recientes", 1)])', '[0]']],
        hints: ['Las visitas antiguas nunca vuelven a contar: puedes descartarlas.', 'Guarda los instantes en una cola; al consultar, saca por la izquierda los que ya no entran en la ventana.'],
        why: 'Cada visita entra y sale una vez: O(1) amortizado. Es la idea de los limitadores de peticiones (*rate limiters*).',
      }),
    ]),

    lesson('iv-sysdesign', 'La ronda de diseño de sistemas', '', [
      order('Ordena las fases de una entrevista de diseño de sistemas', ['Aclarar requisitos funcionales y no funcionales', 'Estimar la escala: usuarios, peticiones y datos', 'Definir la API', 'Dibujar el diseño de alto nivel', 'Profundizar en el cuello de botella principal', 'Resumir compromisos y posibles mejoras']),
      mc('Te piden «diseña Instagram». ¿Qué haces en los primeros minutos?', ['Preguntar qué funciones entran (fotos, feed, likes…) y la escala esperada', 'Dibujar Kubernetes con 20 microservicios', 'Elegir PostgreSQL o MongoDB', 'Escribir el código del feed'], 'Sin requisitos no hay forma de justificar las decisiones.'),
      match('Empareja cada problema con la pieza de diseño que lo resuelve', [
        ['Muchas lecturas del mismo dato', 'Caché (Redis) o CDN'],
        ['Picos de trabajo lento', 'Cola de mensajes y workers'],
        ['Demasiados datos para una base de datos', 'Particionado (sharding)'],
        ['Notificaciones en tiempo real', 'WebSockets'],
      ]),
      mc('¿Cuál es la mejor forma de justificar una caché en la entrevista?', ['«Hay unas 100 lecturas por escritura; acepto que el dato tenga segundos de antigüedad a cambio de mucha menos carga»', '«Porque todas las empresas usan Redis»', '«Porque es más moderno»', '«Porque lo dice el libro»'], 'Habla de compromisos con números.'),
      tf('En una entrevista de diseño de sistemas hay una única respuesta correcta que el entrevistador espera.', false, 'Se evalúa el razonamiento, los compromisos y la comunicación; diseños distintos pueden ser igual de buenos.'),
      mc('Te quedan 10 minutos y aún no has hablado de qué pasa si cae la base de datos. ¿Qué haces?', ['Mencionar réplicas, failover y backups, aunque sea brevemente', 'Ignorarlo: nadie lo preguntará', 'Empezar de nuevo el diseño', 'Decir que nunca falla'], 'Mostrar que piensas en fallos es una señal fuerte de experiencia.'),
    ]),

    lesson('iv-behavior', 'La entrevista conductual', '', [
      order('Ordena las partes del método STAR', ['Situación: el contexto en una o dos frases', 'Tarea: tu responsabilidad', 'Acción: lo que hiciste tú, con detalle', 'Resultado: qué pasó, con números, y qué aprendiste']),
      mc('Te preguntan por un error que cometiste. ¿Qué respuesta es mejor?', ['Un error real, cómo lo arreglaste y qué cambiaste para que no se repita', '«Soy demasiado perfeccionista»', '«Nunca he cometido errores importantes»', 'Un error causado por un compañero'], 'Buscan responsabilidad y aprendizaje, no perfección.'),
      mc('¿Por qué conviene decir «yo» en vez de «nosotros» al contar la Acción?', ['Porque evalúan tu contribución concreta', 'Porque el trabajo en equipo está mal visto', 'Por gramática', 'No importa'], 'Puedes reconocer al equipo, pero deja claro qué hiciste tú.'),
      match('Empareja cada pregunta con la cualidad que evalúa', [
        ['«Un desacuerdo técnico con un compañero»', 'Comunicación y resolución de conflictos'],
        ['«Algo que lideraste sin ser el jefe»', 'Iniciativa y liderazgo'],
        ['«Un plazo imposible»', 'Priorización bajo presión'],
        ['«Algo que aprendiste rápido»', 'Capacidad de aprendizaje'],
      ]),
      mc('Al final te preguntan «¿tienes alguna pregunta?». ¿Qué es mejor?', ['Hacer 2–3 preguntas preparadas sobre el equipo, los retos o cómo miden el éxito', 'Decir que no', 'Preguntar solo por las vacaciones', 'Preguntar si ya estás contratado'], 'Demuestra interés genuino y te da información para decidir.'),
      tf('Es buena idea preparar 6–8 historias reales que puedas adaptar a distintas preguntas.', true, 'Así no improvisas y tus respuestas tienen detalles y resultados concretos.'),
    ]),
  ]),
]
