// Ruta Entrevistas · Unidades 5-6: listas enlazadas, árboles, heaps y grafos.
import { lesson, mc, problem, tf, unit } from '../../dsl'
import { ARBOL, LISTA } from './support'

const CICLO = `${LISTA}
def con_ciclo(valores, pos):
    """Lista enlazada cuyo último nodo apunta al nodo de índice pos (-1 = sin ciclo)."""
    cabeza = de_lista(valores)
    if pos < 0 or not cabeza:
        return cabeza
    nodos, n = [], cabeza
    while n:
        nodos.append(n)
        n = n.next
    nodos[-1].next = nodos[pos]
    return cabeza
`

export default [
  unit('iv5', 'Listas enlazadas y árboles', 'avanzado', 'Manipular referencias sin perderlas y pensar los árboles de forma recursiva.', [
    lesson('iv-linked', 'Listas enlazadas', '', [
      mc('Al invertir una lista, ¿qué debes guardar **antes** de cambiar `actual.next`?', ['`actual.next`, para no perder el resto de la lista', 'La cabeza original', 'El valor del nodo', 'Nada'], 'Si giras la flecha sin guardar a dónde apuntaba, pierdes el resto.'),
      mc('¿Para qué sirve un nodo ficticio (*dummy*) delante de la cabeza?', ['Para no tratar como caso especial que la cabeza cambie o se borre', 'Para ahorrar memoria', 'Para que la lista sea doble', 'Para ordenar la lista'], 'Al final se devuelve `dummy.next`.'),
      tf('El algoritmo de la liebre y la tortuga detecta un ciclo usando O(1) de memoria extra.', true, 'Solo usa dos punteros; guardar los nodos visitados en un set usaría O(n).'),
      problem({
        q: 'Escribe `invertir_lista(cabeza)`: invierte una lista enlazada y devuelve la nueva cabeza. Debe funcionar con 100 000 nodos (hazlo iterativo). `ListNode`, `de_lista` y `a_lista` ya están cargados.',
        level: 1,
        prelude: LISTA,
        starter: `
          def invertir_lista(cabeza):
              pass`,
        solution: `
          def invertir_lista(cabeza):
              anterior = None
              actual = cabeza
              while actual:
                  siguiente = actual.next
                  actual.next = anterior
                  anterior = actual
                  actual = siguiente
              return anterior`,
        tests: [['a_lista(invertir_lista(de_lista([1, 2, 3, 4])))', '[4, 3, 2, 1]'], ['a_lista(invertir_lista(de_lista([])))', '[]'], ['a_lista(invertir_lista(de_lista([7])))', '[7]'], ['a_lista(invertir_lista(de_lista(list(range(100000)))))[:3]', '[99999, 99998, 99997]']],
        hints: ['Usa tres variables: `anterior` (empieza en None), `actual` y `siguiente`.', 'En cada paso: guarda `actual.next`, haz que `actual.next` apunte a `anterior`, y avanza los dos.'],
        why: 'O(n) de tiempo y O(1) de espacio. La versión recursiva usa O(n) de pila y falla con listas muy largas.',
      }),
      problem({
        q: 'Escribe `fusionar_listas(a, b)`: dos listas enlazadas ordenadas; devuelve una sola lista ordenada reutilizando sus nodos.',
        level: 2,
        prelude: LISTA,
        starter: `
          def fusionar_listas(a, b):
              pass`,
        solution: `
          def fusionar_listas(a, b):
              dummy = cola = ListNode()
              while a and b:
                  if a.val <= b.val:
                      cola.next, a = a, a.next
                  else:
                      cola.next, b = b, b.next
                  cola = cola.next
              cola.next = a or b
              return dummy.next`,
        tests: [['a_lista(fusionar_listas(de_lista([1, 2, 4]), de_lista([1, 3, 4])))', '[1, 1, 2, 3, 4, 4]'], ['a_lista(fusionar_listas(de_lista([]), de_lista([0])))', '[0]'], ['a_lista(fusionar_listas(de_lista([]), de_lista([])))', '[]'], ['a_lista(fusionar_listas(de_lista(list(range(0, 100000, 2))), de_lista(list(range(1, 100000, 2)))))[-3:]', '[99997, 99998, 99999]']],
        hints: ['Crea un nodo ficticio y una variable `cola` que apunte al último nodo del resultado.', 'Mientras queden nodos en ambas, engancha el menor y avanza esa lista.', 'Al final, engancha lo que quede de la lista que no se haya acabado.'],
        why: 'O(n + m) de tiempo y O(1) de espacio extra, porque se reutilizan los nodos.',
      }),
      problem({
        q: 'Escribe `tiene_ciclo(cabeza)`: True si la lista tiene un ciclo (algún nodo vuelve a apuntar a uno anterior). Hazlo con O(1) de memoria. El test usa `con_ciclo(valores, pos)` para construir listas con ciclo.',
        level: 2,
        prelude: CICLO,
        starter: `
          def tiene_ciclo(cabeza):
              pass`,
        solution: `
          def tiene_ciclo(cabeza):
              lento = rapido = cabeza
              while rapido and rapido.next:
                  lento = lento.next
                  rapido = rapido.next.next
                  if lento is rapido:
                      return True
              return False`,
        tests: [['tiene_ciclo(con_ciclo([3, 2, 0, -4], 1))', 'True'], ['tiene_ciclo(con_ciclo([1, 2], 0))', 'True'], ['tiene_ciclo(con_ciclo([1], -1))', 'False'], ['tiene_ciclo(con_ciclo([], -1))', 'False'], ['tiene_ciclo(con_ciclo(list(range(100000)), 50000))', 'True']],
        hints: ['Guardar los nodos visitados en un set funciona, pero usa O(n) de memoria.', 'Usa dos punteros: uno avanza de uno en uno y otro de dos en dos.', 'Si hay un ciclo, el rápido acaba alcanzando al lento (`lento is rapido`). Si no, el rápido llega a None.'],
        why: 'Algoritmo de Floyd: O(n) de tiempo y O(1) de espacio.',
      }),
      problem({
        q: 'Escribe `eliminar_n_final(cabeza, n)`: elimina el n-ésimo nodo contando desde el final (n = 1 es el último) y devuelve la cabeza. Hazlo en una sola pasada.',
        level: 3,
        prelude: LISTA,
        starter: `
          def eliminar_n_final(cabeza, n):
              pass`,
        solution: `
          def eliminar_n_final(cabeza, n):
              dummy = ListNode(0, cabeza)
              rapido = lento = dummy
              for _ in range(n + 1):
                  rapido = rapido.next
              while rapido:
                  rapido = rapido.next
                  lento = lento.next
              lento.next = lento.next.next
              return dummy.next`,
        tests: [['a_lista(eliminar_n_final(de_lista([1, 2, 3, 4, 5]), 2))', '[1, 2, 3, 5]'], ['a_lista(eliminar_n_final(de_lista([1]), 1))', '[]'], ['a_lista(eliminar_n_final(de_lista([1, 2]), 2))', '[2]'], ['a_lista(eliminar_n_final(de_lista([1, 2]), 1))', '[1]']],
        hints: ['Si adelantas un puntero n pasos y luego mueves los dos a la vez, cuando el primero llegue al final, ¿dónde estará el segundo?', 'Usa un nodo ficticio para que borrar la cabeza no sea un caso especial.', 'Adelanta el rápido n + 1 pasos desde el ficticio: así el lento se queda justo **antes** del nodo a borrar.'],
        why: 'Una pasada con dos punteros: O(n) de tiempo y O(1) de espacio.',
      }),
      problem({
        q: 'Escribe `fusionar_k_listas(listas)`: recibe una lista de listas enlazadas ordenadas y devuelve una sola lista enlazada ordenada. Debe ser O(N log k), con N nodos en total.',
        level: 4,
        prelude: LISTA,
        starter: `
          def fusionar_k_listas(listas):
              pass`,
        solution: `
          import heapq

          def fusionar_k_listas(listas):
              heap = []
              for i, nodo in enumerate(listas):
                  if nodo:
                      heapq.heappush(heap, (nodo.val, i, nodo))
              dummy = cola = ListNode()
              while heap:
                  _, i, nodo = heapq.heappop(heap)
                  cola.next = nodo
                  cola = nodo
                  if nodo.next:
                      heapq.heappush(heap, (nodo.next.val, i, nodo.next))
              return dummy.next`,
        tests: [['a_lista(fusionar_k_listas([de_lista([1, 4, 5]), de_lista([1, 3, 4]), de_lista([2, 6])]))', '[1, 1, 2, 3, 4, 4, 5, 6]'], ['a_lista(fusionar_k_listas([]))', '[]'], ['a_lista(fusionar_k_listas([de_lista([]), de_lista([])]))', '[]'], ['a_lista(fusionar_k_listas([de_lista(list(range(i, 20000, 100))) for i in range(100)])) == list(range(20000))', 'True']],
        hints: ['Fusionar de dos en dos funciona, pero buscar el menor de k cabezas cada vez cuesta O(k).', 'Un heap te da el menor de k elementos en O(log k).', 'Mete en el heap la cabeza de cada lista como tupla `(valor, índice_de_lista, nodo)` (el índice desempata para no comparar nodos). Al sacar un nodo, mete su siguiente.'],
        why: 'Cada uno de los N nodos entra y sale del heap una vez: O(N log k) de tiempo y O(k) de espacio.',
      }),
    ]),

    lesson('iv-tree', 'Árboles binarios', '', [
      mc('Para validar un BST, ¿basta con comprobar que cada nodo es mayor que su hijo izquierdo y menor que el derecho?', ['No: hay que pasar límites mínimo y máximo hacia abajo', 'Sí, siempre', 'Solo si el árbol está equilibrado', 'Solo si no hay repetidos'], 'Un nieto puede romper la regla respecto a su abuelo.'),
      mc('¿Qué estructura usa el recorrido por niveles (BFS)?', ['Una cola', 'Una pila', 'Un heap', 'Un diccionario'], 'La cola respeta el orden de llegada: nivel por nivel.'),
      problem({
        q: 'Escribe `profundidad_maxima(raiz)`: el número de nodos del camino más largo desde la raíz hasta una hoja. `TreeNode`, `de_niveles` y `a_niveles` ya están cargados.',
        level: 1,
        prelude: ARBOL,
        starter: `
          def profundidad_maxima(raiz):
              pass`,
        solution: `
          def profundidad_maxima(raiz):
              if raiz is None:
                  return 0
              return 1 + max(profundidad_maxima(raiz.left), profundidad_maxima(raiz.right))`,
        tests: [['profundidad_maxima(de_niveles([3, 9, 20, None, None, 15, 7]))', '3'], ['profundidad_maxima(de_niveles([1, None, 2]))', '2'], ['profundidad_maxima(None)', '0']],
        hints: ['¿Cuál es la profundidad de un árbol vacío?', 'La profundidad de un nodo es 1 + la mayor de las de sus dos hijos.'],
        why: 'Visita cada nodo una vez: O(n) de tiempo y O(h) de espacio por la recursión.',
      }),
      problem({
        q: 'Escribe `invertir_arbol(raiz)`: intercambia los hijos izquierdo y derecho de todos los nodos (como un espejo) y devuelve la raíz.',
        level: 1,
        prelude: ARBOL,
        starter: `
          def invertir_arbol(raiz):
              pass`,
        solution: `
          def invertir_arbol(raiz):
              if raiz:
                  raiz.left, raiz.right = invertir_arbol(raiz.right), invertir_arbol(raiz.left)
              return raiz`,
        tests: [['a_niveles(invertir_arbol(de_niveles([4, 2, 7, 1, 3, 6, 9])))', '[4, 7, 2, 9, 6, 3, 1]'], ['a_niveles(invertir_arbol(de_niveles([2, 1, 3])))', '[2, 3, 1]'], ['invertir_arbol(None)', 'None']],
        hints: ['Invertir un árbol = intercambiar sus dos hijos e invertir cada uno.', 'Ojo al intercambiar: usa la asignación múltiple de Python o una variable temporal.'],
        why: 'O(n) de tiempo y O(h) de espacio. Famoso porque el creador de Homebrew contó que lo suspendió en una entrevista de Google.',
      }),
      problem({
        q: 'Escribe `es_bst(raiz)`: True si el árbol es un árbol binario de búsqueda válido (todo el subárbol izquierdo es estrictamente menor que el nodo y todo el derecho estrictamente mayor).',
        level: 3,
        prelude: ARBOL,
        starter: `
          def es_bst(raiz):
              pass`,
        solution: `
          def es_bst(raiz, minimo=float("-inf"), maximo=float("inf")):
              if raiz is None:
                  return True
              if not (minimo < raiz.val < maximo):
                  return False
              return es_bst(raiz.left, minimo, raiz.val) and es_bst(raiz.right, raiz.val, maximo)`,
        tests: [['es_bst(de_niveles([2, 1, 3]))', 'True'], ['es_bst(de_niveles([5, 1, 4, None, None, 3, 6]))', 'False'], ['es_bst(de_niveles([5, 4, 6, None, None, 3, 7]))', 'False'], ['es_bst(None)', 'True'], ['es_bst(de_niveles([1, 1]))', 'False']],
        hints: ['Comparar solo padre e hijo no basta: mira el tercer test.', 'Cada nodo debe estar dentro de un intervalo (mínimo, máximo) que heredan de sus antepasados.', 'Al bajar a la izquierda el máximo pasa a ser el valor del nodo; al bajar a la derecha, el mínimo.'],
        why: 'O(n) de tiempo y O(h) de espacio. Alternativa: el recorrido inorden debe salir estrictamente creciente.',
      }),
      problem({
        q: 'Escribe `por_niveles(raiz)`: devuelve los valores agrupados por nivel, de arriba abajo y de izquierda a derecha. Ej.: `[[3], [9, 20], [15, 7]]`.',
        level: 3,
        prelude: ARBOL,
        starter: `
          def por_niveles(raiz):
              pass`,
        solution: `
          def por_niveles(raiz):
              if not raiz:
                  return []
              res, cola = [], deque([raiz])
              while cola:
                  nivel = []
                  for _ in range(len(cola)):
                      n = cola.popleft()
                      nivel.append(n.val)
                      if n.left:
                          cola.append(n.left)
                      if n.right:
                          cola.append(n.right)
                  res.append(nivel)
              return res`,
        tests: [['por_niveles(de_niveles([3, 9, 20, None, None, 15, 7]))', '[[3], [9, 20], [15, 7]]'], ['por_niveles(de_niveles([1]))', '[[1]]'], ['por_niveles(None)', '[]'], ['por_niveles(de_niveles([1, 2, None, 3, None, 4]))', '[[1], [2], [3], [4]]']],
        hints: ['Usa una cola (`deque` ya está importado).', 'Al empezar cada nivel, `len(cola)` te dice cuántos nodos tiene ese nivel.'],
        why: 'BFS: O(n) de tiempo y O(ancho máximo) de espacio.',
      }),
      problem({
        q: 'Escribe `ancestro_comun(raiz, p, q)`: en un **BST**, devuelve el **valor** del ancestro común más bajo de los nodos con valores `p` y `q` (un nodo puede ser ancestro de sí mismo).',
        level: 2,
        prelude: ARBOL,
        starter: `
          def ancestro_comun(raiz, p, q):
              pass`,
        solution: `
          def ancestro_comun(raiz, p, q):
              nodo = raiz
              while nodo:
                  if p < nodo.val and q < nodo.val:
                      nodo = nodo.left
                  elif p > nodo.val and q > nodo.val:
                      nodo = nodo.right
                  else:
                      return nodo.val`,
        tests: [['ancestro_comun(de_niveles([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 2, 8)', '6'], ['ancestro_comun(de_niveles([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 2, 4)', '2'], ['ancestro_comun(de_niveles([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 3, 5)', '4']],
        hints: ['Aprovecha la propiedad del BST: si los dos valores son menores que el nodo, ambos están a la izquierda.', 'El primer nodo donde los caminos de `p` y `q` se separan (o que es uno de ellos) es la respuesta.'],
        why: 'Baja por un solo camino: O(h) de tiempo y O(1) de espacio en la versión iterativa.',
      }),
      problem({
        q: 'Escribe `camino_suma_maxima(raiz)`: un camino es cualquier secuencia de nodos conectados (no tiene por qué pasar por la raíz ni acabar en una hoja; cada nodo como mucho una vez). Devuelve la mayor suma posible de un camino no vacío. Puede haber negativos.',
        level: 5,
        prelude: ARBOL,
        starter: `
          def camino_suma_maxima(raiz):
              pass`,
        solution: `
          def camino_suma_maxima(raiz):
              mejor = float("-inf")

              def ganancia(nodo):
                  nonlocal mejor
                  if nodo is None:
                      return 0
                  izq = max(ganancia(nodo.left), 0)
                  der = max(ganancia(nodo.right), 0)
                  mejor = max(mejor, nodo.val + izq + der)
                  return nodo.val + max(izq, der)

              ganancia(raiz)
              return mejor`,
        tests: [['camino_suma_maxima(de_niveles([1, 2, 3]))', '6'], ['camino_suma_maxima(de_niveles([-10, 9, 20, None, None, 15, 7]))', '42'], ['camino_suma_maxima(de_niveles([-3]))', '-3'], ['camino_suma_maxima(de_niveles([2, -1]))', '2'], ['camino_suma_maxima(de_niveles([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1]))', '48']],
        hints: ['Distingue dos cosas: el mejor camino que **pasa** por un nodo (puede usar ambos hijos) y el mejor camino que **sube** desde un nodo hacia su padre (solo puede usar un hijo).', 'Escribe una función recursiva que devuelva la mejor ganancia «hacia arriba» y, de paso, actualice una variable global con el mejor camino «que pasa por aquí».', 'Si la ganancia de un hijo es negativa, es mejor no usarlo: `max(ganancia, 0)`.'],
        why: 'Un recorrido postorden: O(n) de tiempo y O(h) de espacio. La clave es separar lo que devuelves de lo que guardas como respuesta.',
      }),
    ]),
  ]),

  unit('iv6', 'Heaps y grafos', 'avanzado', 'Colas de prioridad para lo urgente y BFS, DFS y ordenación topológica para todo lo que está conectado.', [
    lesson('iv-heap', 'Heaps y colas de prioridad', '', [
      mc('¿Qué complejidad tiene obtener los k mayores de n números con un heap mínimo de tamaño k?', ['O(n log k)', 'O(n²)', 'O(k log n)', 'O(1)'], 'Cada uno de los n números hace como mucho una operación O(log k) en el heap.'),
      mc('`heapq` de Python es un heap mínimo. ¿Cómo lo usas como heap máximo?', ['Guardando los números en negativo', 'Llamando a `heapq.reverse()`', 'Ordenando la lista al revés antes', 'No se puede'], 'El mínimo de los negativos es el máximo de los originales.'),
      problem({
        q: 'Escribe `k_esimo_mayor(nums, k)`: devuelve el k-ésimo mayor elemento (en orden, no distinto). Ej.: el 2.º mayor de `[3, 2, 1, 5, 6, 4]` es 5. Hazlo sin ordenar toda la lista.',
        level: 2,
        starter: `
          def k_esimo_mayor(nums, k):
              pass`,
        solution: `
          import heapq

          def k_esimo_mayor(nums, k):
              h = []
              for x in nums:
                  heapq.heappush(h, x)
                  if len(h) > k:
                      heapq.heappop(h)
              return h[0]`,
        tests: [['k_esimo_mayor([3, 2, 1, 5, 6, 4], 2)', '5'], ['k_esimo_mayor([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)', '4'], ['k_esimo_mayor([1], 1)', '1'], ['k_esimo_mayor(list(range(200000)), 3)', '199997']],
        hints: ['Mantén un heap mínimo con los k mayores vistos hasta ahora.', 'Si el heap supera k elementos, saca el menor. Al final, la cima es el k-ésimo mayor.'],
        why: 'O(n log k) de tiempo y O(k) de espacio. Quickselect lo hace en O(n) de media.',
      }),
      problem({
        q: 'Escribe `k_cercanos(puntos, k)`: devuelve los `k` puntos `[x, y]` más cercanos al origen (0, 0). El orden no importa; la respuesta es única.',
        level: 3,
        starter: `
          def k_cercanos(puntos, k):
              pass`,
        solution: `
          import heapq

          def k_cercanos(puntos, k):
              return heapq.nsmallest(k, puntos, key=lambda p: p[0] * p[0] + p[1] * p[1])`,
        tests: [['sorted(k_cercanos([[1, 3], [-2, 2]], 1))', '[[-2, 2]]'], ['sorted(k_cercanos([[3, 3], [5, -1], [-2, 4]], 2))', '[[-2, 4], [3, 3]]'], ['sorted(k_cercanos([[0, 1], [1, 0]], 2))', '[[0, 1], [1, 0]]']],
        hints: ['Para comparar distancias no necesitas la raíz cuadrada: compara `x² + y²`.', 'Usa un heap de tamaño k (o `heapq.nsmallest` con una clave).'],
        why: 'Con un heap de tamaño k: O(n log k). Ordenar todo sería O(n log n).',
      }),
      problem({
        q: 'Escribe `tiempo_tareas(tareas, n)`: `tareas` es una lista de letras (cada tarea tarda 1 unidad). Entre dos tareas **iguales** debe haber al menos `n` unidades de separación (puedes estar inactivo). Devuelve el tiempo mínimo para hacerlas todas.',
        level: 4,
        starter: `
          def tiempo_tareas(tareas, n):
              pass`,
        solution: `
          from collections import Counter

          def tiempo_tareas(tareas, n):
              if not tareas:
                  return 0
              cuentas = Counter(tareas).values()
              maximo = max(cuentas)
              empatadas = sum(1 for c in cuentas if c == maximo)
              return max(len(tareas), (maximo - 1) * (n + 1) + empatadas)`,
        tests: [['tiempo_tareas(["A", "A", "A", "B", "B", "B"], 2)', '8'], ['tiempo_tareas(["A", "A", "A", "B", "B", "B"], 0)', '6'], ['tiempo_tareas(["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2)', '16'], ['tiempo_tareas([], 3)', '0'], ['tiempo_tareas(["A", "B", "C", "D"], 3)', '4']],
        hints: ['La tarea más frecuente manda: piensa en «huecos» entre sus repeticiones.', 'Si la más frecuente aparece `m` veces, hay `m - 1` bloques de tamaño `n + 1`, más una fila final con todas las tareas que empatan en frecuencia máxima.', 'Si hay tantas tareas que no hacen falta huecos, la respuesta es simplemente el número de tareas: toma el máximo de ambos valores.'],
        why: 'Contar es O(n) y la fórmula O(1). También se puede simular con un heap máximo en O(n log 26).',
      }),
      problem({
        q: 'Escribe la clase `MedianaFlujo` con `agregar(x)` y `mediana()`: recibe números uno a uno y en cualquier momento devuelve la mediana de todos los vistos (como float). `agregar` debe ser O(log n) y `mediana` O(1).',
        level: 5,
        prelude: `
          def probar_mediana(operaciones):
              m = MedianaFlujo()
              salida = []
              for op in operaciones:
                  if op == "?":
                      salida.append(m.mediana())
                  else:
                      m.agregar(op)
              return salida`,
        starter: `
          class MedianaFlujo:
              def __init__(self):
                  pass

              def agregar(self, x):
                  pass

              def mediana(self):
                  pass`,
        solution: `
          import heapq

          class MedianaFlujo:
              def __init__(self):
                  self.bajos = []
                  self.altos = []

              def agregar(self, x):
                  heapq.heappush(self.bajos, -x)
                  heapq.heappush(self.altos, -heapq.heappop(self.bajos))
                  if len(self.altos) > len(self.bajos):
                      heapq.heappush(self.bajos, -heapq.heappop(self.altos))

              def mediana(self):
                  if len(self.bajos) > len(self.altos):
                      return float(-self.bajos[0])
                  return (-self.bajos[0] + self.altos[0]) / 2`,
        tests: [['probar_mediana([1, 2, "?", 3, "?"])', '[1.5, 2.0]'], ['probar_mediana([5, "?", 15, "?", 1, "?", 3, "?"])', '[5.0, 10.0, 5.0, 4.0]'], ['probar_mediana([-1, "?", -2, "?"])', '[-1.0, -1.5]'], ['probar_mediana(list(range(50000)) + ["?"])', '[24999.5]']],
        hints: ['Ordenar en cada consulta es O(n log n): demasiado lento.', 'Divide los números en dos mitades: los **bajos** en un heap **máximo** y los **altos** en un heap **mínimo**. La mediana está en las cimas.', 'Al agregar, mete el número en los bajos, pasa la cima de los bajos a los altos, y si los altos quedan con más elementos, devuelve uno. Así los bajos tienen igual o un elemento más.'],
        why: '`agregar` hace un número constante de operaciones de heap: O(log n). `mediana` solo mira las cimas: O(1).',
      }),
    ]),

    lesson('iv-graph', 'Grafos: BFS, DFS y orden topológico', '', [
      mc('Buscas el número mínimo de movimientos en un laberinto donde cada movimiento cuesta lo mismo. ¿Qué algoritmo?', ['BFS', 'DFS', 'Ordenación topológica', 'Búsqueda binaria'], 'BFS explora por distancia creciente: lo primero que encuentra es lo más cercano.'),
      mc('En la ordenación topológica de Kahn, ¿cómo detectas que hay un ciclo?', ['Si al terminar no se han procesado todos los nodos', 'Si la cola empieza vacía siempre', 'Si un nodo tiene grado 0', 'No se puede detectar'], 'Los nodos de un ciclo nunca llegan a grado de entrada 0.'),
      problem({
        q: 'Escribe `num_islas(mapa)`: `mapa` es una lista de strings con `"1"` (tierra) y `"0"` (agua). Una isla es tierra conectada horizontal o verticalmente. Devuelve cuántas islas hay.',
        level: 3,
        starter: `
          def num_islas(mapa):
              pass`,
        solution: `
          def num_islas(mapa):
              if not mapa:
                  return 0
              filas, cols = len(mapa), len(mapa[0])
              vistos = set()
              islas = 0
              for f in range(filas):
                  for c in range(cols):
                      if mapa[f][c] == "1" and (f, c) not in vistos:
                          islas += 1
                          pila = [(f, c)]
                          vistos.add((f, c))
                          while pila:
                              x, y = pila.pop()
                              for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                                  if 0 <= nx < filas and 0 <= ny < cols and mapa[nx][ny] == "1" and (nx, ny) not in vistos:
                                      vistos.add((nx, ny))
                                      pila.append((nx, ny))
              return islas`,
        tests: [['num_islas(["11110", "11010", "11000", "00000"])', '1'], ['num_islas(["11000", "11000", "00100", "00011"])', '3'], ['num_islas([])', '0'], ['num_islas(["101", "010", "101"])', '5'], ['num_islas(["1" * 300] * 300)', '1']],
        hints: ['Recorre todas las celdas. Cuando encuentres tierra no visitada, has encontrado una isla nueva.', 'Desde ahí, explora toda la isla (DFS con una pila o BFS con una cola) marcando las celdas visitadas.', 'Usa una pila explícita en vez de recursión: las islas grandes pueden superar el límite de recursión de Python.'],
        why: 'Cada celda se visita una vez: O(filas × columnas) de tiempo y espacio.',
      }),
      problem({
        q: 'Escribe `puede_terminar(n, prerrequisitos)`: hay `n` cursos (0 a n−1); cada par `[a, b]` significa «para hacer `a` necesitas `b`». Devuelve True si es posible hacer todos los cursos.',
        level: 3,
        starter: `
          def puede_terminar(n, prerrequisitos):
              pass`,
        solution: `
          from collections import deque

          def puede_terminar(n, prerrequisitos):
              hijos = [[] for _ in range(n)]
              grado = [0] * n
              for a, b in prerrequisitos:
                  hijos[b].append(a)
                  grado[a] += 1
              cola = deque(i for i in range(n) if grado[i] == 0)
              hechos = 0
              while cola:
                  x = cola.popleft()
                  hechos += 1
                  for h in hijos[x]:
                      grado[h] -= 1
                      if grado[h] == 0:
                          cola.append(h)
              return hechos == n`,
        tests: [['puede_terminar(2, [[1, 0]])', 'True'], ['puede_terminar(2, [[1, 0], [0, 1]])', 'False'], ['puede_terminar(3, [])', 'True'], ['puede_terminar(4, [[1, 0], [2, 1], [3, 2], [1, 3]])', 'False'], ['puede_terminar(100000, [[i + 1, i] for i in range(99999)])', 'True']],
        hints: ['Es un grafo dirigido: es posible si y solo si **no tiene ciclos**.', 'Cuenta cuántos prerrequisitos pendientes tiene cada curso (grado de entrada).', 'Empieza por los cursos sin prerrequisitos; al «hacer» uno, resta 1 a los que dependen de él. Si al final hiciste todos, no había ciclo.'],
        why: 'Algoritmo de Kahn: O(V + E) de tiempo y espacio. DFS con colores (blanco, gris, negro) también detecta ciclos.',
      }),
      problem({
        q: 'Escribe `camino_corto(mapa)`: `mapa` es una lista de strings con `"."` (libre) y `"#"` (muro). Devuelve el número mínimo de pasos (arriba, abajo, izquierda, derecha) para ir de la esquina superior izquierda a la inferior derecha, o −1 si es imposible.',
        level: 3,
        starter: `
          def camino_corto(mapa):
              pass`,
        solution: `
          from collections import deque

          def camino_corto(mapa):
              filas, cols = len(mapa), len(mapa[0])
              if mapa[0][0] == "#" or mapa[-1][-1] == "#":
                  return -1
              vistos = {(0, 0)}
              cola = deque([(0, 0, 0)])
              while cola:
                  f, c, d = cola.popleft()
                  if (f, c) == (filas - 1, cols - 1):
                      return d
                  for nf, nc in ((f + 1, c), (f - 1, c), (f, c + 1), (f, c - 1)):
                      if 0 <= nf < filas and 0 <= nc < cols and mapa[nf][nc] == "." and (nf, nc) not in vistos:
                          vistos.add((nf, nc))
                          cola.append((nf, nc, d + 1))
              return -1`,
        tests: [['camino_corto(["..", ".."])', '2'], ['camino_corto(["..#", "#..", "#.."])', '4'], ['camino_corto([".#", "#."])', '-1'], ['camino_corto(["."])', '0'], ['camino_corto(["." * 300] * 300)', '598']],
        hints: ['Cada celda es un nodo; los movimientos son aristas de coste 1.', 'Con coste igual en todas las aristas, BFS encuentra el camino más corto.', 'Guarda en la cola `(fila, columna, distancia)` y marca las celdas como visitadas al meterlas.'],
        why: 'BFS: O(filas × columnas) de tiempo y espacio.',
      }),
      problem({
        q: 'Escribe `escalera_palabras(inicio, fin, diccionario)`: en cada paso cambias **una letra** y la palabra resultante debe estar en el diccionario. Devuelve cuántas palabras tiene la secuencia más corta de `inicio` a `fin` (incluidas ambas), o 0 si no existe.',
        level: 4,
        starter: `
          def escalera_palabras(inicio, fin, diccionario):
              pass`,
        solution: `
          from collections import defaultdict, deque

          def escalera_palabras(inicio, fin, diccionario):
              palabras = set(diccionario)
              if fin not in palabras:
                  return 0
              patrones = defaultdict(list)
              for p in palabras | {inicio}:
                  for i in range(len(p)):
                      patrones[p[:i] + "*" + p[i + 1:]].append(p)
              vistos = {inicio}
              cola = deque([(inicio, 1)])
              while cola:
                  p, d = cola.popleft()
                  if p == fin:
                      return d
                  for i in range(len(p)):
                      for vecino in patrones[p[:i] + "*" + p[i + 1:]]:
                          if vecino not in vistos:
                              vistos.add(vecino)
                              cola.append((vecino, d + 1))
              return 0`,
        tests: [['escalera_palabras("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"])', '5'], ['escalera_palabras("hit", "cog", ["hot", "dot", "dog", "lot", "log"])', '0'], ['escalera_palabras("a", "c", ["a", "b", "c"])', '2'], ['escalera_palabras("mar", "sol", ["mal", "sal", "sol", "mol"])', '4']],
        hints: ['Las palabras son nodos; dos palabras están conectadas si difieren en una letra. Buscas el camino más corto: BFS.', 'Comparar cada palabra con todas es lento. Agrupa las palabras por «patrón comodín»: `hot` encaja en `*ot`, `h*t` y `ho*`.', 'Dos palabras son vecinas si comparten un patrón. Precalcula un diccionario patrón → palabras y haz BFS.'],
        why: 'Con N palabras de longitud L: O(N · L²) para construir los patrones y recorrer. Comparar todas las parejas sería O(N² · L).',
      }),
      problem({
        q: 'Escribe `orden_alienigena(palabras)`: las palabras están ordenadas según el alfabeto de un idioma desconocido. Deduce un orden válido de **todas** las letras que aparecen y devuélvelo como string. Si las palabras son contradictorias, devuelve `""`. El test comprueba que tu orden sea válido.',
        level: 5,
        prelude: `
          def es_orden_valido(palabras, orden):
              letras = set("".join(palabras))
              if orden == "":
                  return None
              if set(orden) != letras or len(orden) != len(letras):
                  return False
              pos = {c: i for i, c in enumerate(orden)}
              clave = lambda p: [pos[c] for c in p]
              return all(clave(a) <= clave(b) for a, b in zip(palabras, palabras[1:]))`,
        starter: `
          def orden_alienigena(palabras):
              pass`,
        solution: `
          from collections import deque

          def orden_alienigena(palabras):
              hijos = {c: set() for p in palabras for c in p}
              grado = {c: 0 for c in hijos}
              for a, b in zip(palabras, palabras[1:]):
                  for x, y in zip(a, b):
                      if x != y:
                          if y not in hijos[x]:
                              hijos[x].add(y)
                              grado[y] += 1
                          break
                  else:
                      if len(a) > len(b):
                          return ""
              cola = deque(sorted(c for c in grado if grado[c] == 0))
              orden = []
              while cola:
                  c = cola.popleft()
                  orden.append(c)
                  for h in sorted(hijos[c]):
                      grado[h] -= 1
                      if grado[h] == 0:
                          cola.append(h)
              return "".join(orden) if len(orden) == len(grado) else ""`,
        tests: [['es_orden_valido(["wrt", "wrf", "er", "ett", "rftt"], orden_alienigena(["wrt", "wrf", "er", "ett", "rftt"]))', 'True'], ['es_orden_valido(["z", "x"], orden_alienigena(["z", "x"]))', 'True'], ['orden_alienigena(["z", "x", "z"])', '""'], ['orden_alienigena(["abc", "ab"])', '""'], ['es_orden_valido(["ab", "adc"], orden_alienigena(["ab", "adc"]))', 'True']],
        hints: ['Compara cada par de palabras **consecutivas**: la primera letra en la que difieren te da una regla «x va antes que y».', 'Esas reglas forman un grafo dirigido entre letras. Un orden válido es una ordenación topológica; si hay ciclo, devuelve "".', 'Caso trampa: si una palabra es prefijo de la anterior (`"abc"` antes de `"ab"`), la entrada es imposible. Y no olvides incluir letras sin ninguna regla.'],
        why: 'Construir las reglas es O(C), con C el total de caracteres, y el orden topológico O(letras + reglas). Combina cadenas, grafos y casos límite: por eso es temido.',
      }),
    ]),
  ]),
]
