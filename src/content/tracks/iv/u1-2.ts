// Ruta Entrevistas · Unidades 1-2: método, complejidad, hashing y prefijos.
import { lesson, match, mc, num, order, problem, tf, unit } from '../../dsl'

export default [
  unit('iv1', 'El método', 'basico', 'Cómo funciona una entrevista técnica, cómo pensar en voz alta y cómo analizar la complejidad de tu solución.', [
    lesson('iv-metodo', 'Cómo resolver un problema en una entrevista', '', [
      order('Ordena el método para resolver un problema en una entrevista', [
        'Entender el problema y hacer preguntas', 'Probar ejemplos a mano', 'Describir la fuerza bruta y su complejidad',
        'Buscar una solución más eficiente', 'Escribir el código explicándolo', 'Probar con ejemplos y casos límite', 'Decir la complejidad final',
      ]),
      mc('Te piden «encuentra el número que más se repite». ¿Qué pregunta de aclaración es más útil?', ['¿Qué devuelvo si hay empate o si la lista está vacía?', '¿En qué lenguaje está escrito el enunciado?', '¿Cuánto dura la entrevista?', '¿Puedo usar internet?'], 'Los casos límite y los empates cambian el código. Preguntarlo demuestra rigor.'),
      mc('Llevas dos minutos sin ver la solución óptima. ¿Qué es lo mejor?', ['Explicar la fuerza bruta y razonar en voz alta cómo mejorarla', 'Quedarte callado hasta que se te ocurra', 'Decir que no sabes y pasar', 'Escribir código al azar'], 'Una fuerza bruta correcta y bien explicada ya puntúa, y da pie a optimizar.'),
      tf('En una entrevista técnica solo importa que el código final funcione.', false, 'También se evalúa la comunicación, el análisis de casos límite, la limpieza del código y la complejidad.'),
      problem({
        q: 'Escribe `mayor_diferencia(nums)`: devuelve la diferencia entre el mayor y el menor número de la lista. Si la lista tiene menos de 2 elementos, devuelve 0.',
        level: 1,
        starter: `
          def mayor_diferencia(nums):
              pass`,
        solution: `
          def mayor_diferencia(nums):
              if len(nums) < 2:
                  return 0
              return max(nums) - min(nums)`,
        tests: [['mayor_diferencia([3, 9, 1, 7])', '8'], ['mayor_diferencia([5])', '0'], ['mayor_diferencia([])', '0'], ['mayor_diferencia([-4, -1, -9])', '8']],
        hints: ['Primero cubre el caso límite: ¿qué pasa con 0 o 1 elementos?', 'La diferencia máxima siempre es mayor − menor. Python tiene `max()` y `min()`.'],
        why: 'Recorrer la lista para hallar el máximo y el mínimo es O(n) de tiempo y O(1) de espacio. Lo importante aquí era el caso límite.',
      }),
      problem({
        q: 'Escribe `es_anagrama(a, b)`: True si las dos palabras usan exactamente las mismas letras con la misma frecuencia (distingue mayúsculas).',
        level: 1,
        starter: `
          def es_anagrama(a, b):
              pass`,
        solution: `
          from collections import Counter

          def es_anagrama(a, b):
              return Counter(a) == Counter(b)`,
        tests: [['es_anagrama("roma", "amor")', 'True'], ['es_anagrama("gato", "gata")', 'False'], ['es_anagrama("aab", "abb")', 'False'], ['es_anagrama("", "")', 'True']],
        hints: ['Dos palabras son anagramas si cada letra aparece el mismo número de veces en ambas.', 'Cuenta las letras de cada palabra (con un diccionario o `collections.Counter`) y compara los conteos.'],
        why: 'Contar letras es O(n). Ordenar ambas palabras y compararlas también funciona, pero es O(n log n).',
      }),
    ]),

    lesson('iv-complejidad', 'Analizar la complejidad', '', [
      mc('¿Qué complejidad de tiempo tienen dos bucles `for` anidados que recorren la misma lista de tamaño n?', ['O(n²)', 'O(n)', 'O(2n)', 'O(log n)'], 'Bucles anidados sobre la misma entrada se multiplican: n × n.'),
      mc('¿Complejidad de `if x in mi_lista:` dentro de un bucle de n vueltas, con la lista de tamaño n?', ['O(n²): cada `in` en lista recorre la lista', 'O(n): `in` es O(1)', 'O(log n)', 'O(1)'], '`in` en una lista es O(n). Con un `set` sería O(1) y el total, O(n).'),
      mc('Una función ordena la lista y luego la recorre una vez. ¿Complejidad?', ['O(n log n)', 'O(n)', 'O(n²)', 'O(n + log n)'], 'O(n log n) + O(n): domina el término mayor.'),
      match('Empareja el tamaño de la entrada con la complejidad que suele buscarse', [
        ['n ≤ 20', 'O(2ⁿ): probar combinaciones'],
        ['n ≤ 1 000', 'O(n²) es aceptable'],
        ['n ≤ 100 000', 'O(n log n) u O(n)'],
        ['n ≤ 10⁹', 'O(log n): ni siquiera puedes recorrerlo'],
      ]),
      num('Una solución hace n² operaciones. Con n = 100 000, ¿cuántos miles de millones de operaciones son? (10¹⁰ = 10 mil millones)', 10, '100 000² = 10¹⁰ = 10 mil millones: demasiado lento (decenas de segundos o más).'),
      problem({
        q: 'Escribe `contiene_duplicado(nums)`: True si algún valor aparece al menos dos veces. Debe funcionar con 200 000 números en menos de un segundo.',
        level: 2,
        starter: `
          def contiene_duplicado(nums):
              pass`,
        solution: `
          def contiene_duplicado(nums):
              vistos = set()
              for n in nums:
                  if n in vistos:
                      return True
                  vistos.add(n)
              return False`,
        tests: [['contiene_duplicado([1, 2, 3, 1])', 'True'], ['contiene_duplicado([1, 2, 3])', 'False'], ['contiene_duplicado([])', 'False'], ['contiene_duplicado(list(range(200000)))', 'False'], ['contiene_duplicado(list(range(200000)) + [7])', 'True']],
        hints: ['Comparar cada par de números es O(n²): con 200 000 números son 40 mil millones de comparaciones.', '¿Qué estructura te dice en O(1) si ya viste un número?', 'Recorre la lista guardando cada número en un `set`; antes de guardarlo, mira si ya estaba.'],
        why: 'Con un set la solución es O(n) de tiempo y O(n) de espacio. Alternativa: `len(set(nums)) != len(nums)`.',
      }),
    ]),
  ]),

  unit('iv2', 'Arrays y hashing', 'basico', 'El patrón más rentable: recordar lo que ya viste en un diccionario o un set para pasar de O(n²) a O(n).', [
    lesson('iv-hash', 'Hashing: recordar lo que ya viste', '', [
      mc('Quieres saber si dos números de una lista suman 10. ¿Qué es más eficiente?', ['Recorrer una vez guardando en un set lo visto y preguntar por 10 − x', 'Dos bucles anidados', 'Ordenar y luego probar todos los pares', 'Probar todos los subconjuntos'], 'Con un set, cada pregunta es O(1): O(n) en total.'),
      mc('¿Qué clave usarías para agrupar palabras que son anagramas?', ['Las letras de la palabra ordenadas', 'La longitud de la palabra', 'La primera letra', 'La palabra al revés'], 'Todos los anagramas comparten las mismas letras ordenadas: «roma» y «amor» → «amor».'),
      problem({
        q: 'Escribe `dos_suma(nums, objetivo)`: devuelve una tupla `(i, j)` con `i < j` de los índices de los dos números que suman `objetivo`. Siempre hay exactamente una solución. Hazlo en O(n).',
        level: 2,
        starter: `
          def dos_suma(nums, objetivo):
              pass`,
        solution: `
          def dos_suma(nums, objetivo):
              vistos = {}
              for i, x in enumerate(nums):
                  if objetivo - x in vistos:
                      return (vistos[objetivo - x], i)
                  vistos[x] = i`,
        tests: [['dos_suma([2, 7, 11, 15], 9)', '(0, 1)'], ['dos_suma([3, 2, 4], 6)', '(1, 2)'], ['dos_suma([3, 3], 6)', '(0, 1)'], ['dos_suma(list(range(100000)), 199997)', '(99998, 99999)']],
        hints: ['Para cada número `x`, el número que te falta es `objetivo - x`.', 'Guarda en un diccionario cada valor visto junto a su índice.', 'Antes de guardar `x`, pregunta si `objetivo - x` ya está en el diccionario.'],
        why: 'Una pasada con un diccionario: O(n) de tiempo y O(n) de espacio. La fuerza bruta con dos bucles es O(n²).',
      }),
      problem({
        q: 'Escribe `agrupar_anagramas(palabras)`: devuelve una lista de grupos (listas) con las palabras que son anagramas entre sí. El orden no importa.',
        level: 2,
        starter: `
          def agrupar_anagramas(palabras):
              pass`,
        solution: `
          from collections import defaultdict

          def agrupar_anagramas(palabras):
              grupos = defaultdict(list)
              for p in palabras:
                  grupos["".join(sorted(p))].append(p)
              return list(grupos.values())`,
        tests: [['sorted(sorted(g) for g in agrupar_anagramas(["roma", "amor", "gato", "mora", "toga", "sol"]))', '[["amor", "mora", "roma"], ["gato", "toga"], ["sol"]]'], ['agrupar_anagramas([])', '[]'], ['sorted(sorted(g) for g in agrupar_anagramas(["a", "a"]))', '[["a", "a"]]']],
        hints: ['Necesitas una «firma» que sea igual para todos los anagramas.', 'Ordenar las letras de una palabra da esa firma: `"".join(sorted(p))`.', 'Usa un diccionario firma → lista de palabras.'],
        why: 'Con m palabras de longitud k: O(m · k log k). Se puede bajar a O(m · k) usando como firma el conteo de las 26 letras.',
      }),
      problem({
        q: 'Escribe `top_k_frecuentes(nums, k)`: devuelve los `k` números que más se repiten (en cualquier orden). La respuesta es única.',
        level: 3,
        starter: `
          def top_k_frecuentes(nums, k):
              pass`,
        solution: `
          from collections import Counter

          def top_k_frecuentes(nums, k):
              cubetas = [[] for _ in range(len(nums) + 1)]
              for valor, veces in Counter(nums).items():
                  cubetas[veces].append(valor)
              resultado = []
              for veces in range(len(cubetas) - 1, 0, -1):
                  for valor in cubetas[veces]:
                      resultado.append(valor)
                      if len(resultado) == k:
                          return resultado
              return resultado`,
        tests: [['sorted(top_k_frecuentes([1, 1, 1, 2, 2, 3], 2))', '[1, 2]'], ['top_k_frecuentes([7], 1)', '[7]'], ['sorted(top_k_frecuentes([4, 4, 5, 5, 5, 6, 6, 6, 6], 2))', '[5, 6]']],
        hints: ['Primero cuenta cuántas veces aparece cada número.', 'Ordenar por frecuencia funciona (O(n log n)). ¿Puedes evitar ordenar?', 'Una frecuencia nunca supera n: crea «cubetas» donde `cubetas[f]` guarde los números que aparecen f veces y recórrelas de mayor a menor.'],
        why: 'Con *bucket sort* por frecuencia: O(n). Con ordenar o con un heap de tamaño k: O(n log n) u O(n log k).',
      }),
      problem({
        q: 'Escribe `secuencia_mas_larga(nums)`: devuelve la longitud de la secuencia de enteros consecutivos más larga (en cualquier orden en la lista). Ej.: `[100, 4, 200, 1, 3, 2]` → 4 (1, 2, 3, 4). Hazlo en O(n).',
        level: 3,
        starter: `
          def secuencia_mas_larga(nums):
              pass`,
        solution: `
          def secuencia_mas_larga(nums):
              conjunto = set(nums)
              mejor = 0
              for x in conjunto:
                  if x - 1 not in conjunto:
                      largo = 1
                      while x + largo in conjunto:
                          largo += 1
                      mejor = max(mejor, largo)
              return mejor`,
        tests: [['secuencia_mas_larga([100, 4, 200, 1, 3, 2])', '4'], ['secuencia_mas_larga([])', '0'], ['secuencia_mas_larga([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])', '9'], ['secuencia_mas_larga(list(range(200000, 0, -1)))', '200000']],
        hints: ['Ordenar resolvería el problema en O(n log n). Busca algo mejor con un set.', 'Una secuencia **empieza** en `x` solo si `x - 1` no está en el conjunto.', 'Desde cada inicio, avanza mientras `x + 1`, `x + 2`… estén en el set. Cada número se visita como mucho dos veces.'],
        why: 'Solo se cuentan secuencias desde su inicio, así que el `while` interno recorre cada número una sola vez en total: O(n).',
      }),
    ]),

    lesson('iv-prefix', 'Sumas de prefijos', '', [
      mc('Con `prefijo = [0, 3, 4, 8, 9, 14]` (de `nums = [3, 1, 4, 1, 5]`), ¿cuánto suma `nums[2..4]`?', ['10', '14', '9', '6'], 'prefijo[5] − prefijo[2] = 14 − 4 = 10 (4 + 1 + 5).'),
      mc('¿Por qué la técnica «prefijos + diccionario» funciona con números negativos y la ventana deslizante no?', ['Porque no supone que añadir elementos aumente la suma', 'Porque los diccionarios ordenan los números', 'Porque ignora los negativos', 'Sí funcionan las dos igual'], 'La ventana deslizante necesita que la suma crezca al ampliar la ventana; con negativos eso no se cumple.'),
      problem({
        q: 'Escribe la clase `SumaRango` que recibe una lista y responde muchas consultas `suma(a, b)` (suma de los elementos entre los índices `a` y `b`, ambos incluidos) en O(1) cada una.',
        level: 2,
        starter: `
          class SumaRango:
              def __init__(self, nums):
                  pass

              def suma(self, a, b):
                  pass`,
        solution: `
          class SumaRango:
              def __init__(self, nums):
                  self.prefijo = [0]
                  for x in nums:
                      self.prefijo.append(self.prefijo[-1] + x)

              def suma(self, a, b):
                  return self.prefijo[b + 1] - self.prefijo[a]`,
        tests: [['SumaRango([3, 1, 4, 1, 5]).suma(1, 3)', '6'], ['SumaRango([3, 1, 4, 1, 5]).suma(0, 4)', '14'], ['SumaRango([-2, 0, 3, -5, 2, -1]).suma(2, 5)', '-1'], ['SumaRango([7]).suma(0, 0)', '7']],
        hints: ['Precalcula en el constructor una lista donde la posición `i` guarde la suma de los primeros `i` elementos.', 'La suma de `a..b` es `prefijo[b + 1] - prefijo[a]`.'],
        why: 'Construir los prefijos es O(n) una sola vez; cada consulta es O(1).',
      }),
      problem({
        q: 'Escribe `producto_excepto(nums)`: devuelve una lista donde la posición `i` es el producto de todos los números **excepto** `nums[i]`. Sin usar división y en O(n).',
        level: 3,
        starter: `
          def producto_excepto(nums):
              pass`,
        solution: `
          def producto_excepto(nums):
              n = len(nums)
              res = [1] * n
              izquierda = 1
              for i in range(n):
                  res[i] = izquierda
                  izquierda *= nums[i]
              derecha = 1
              for i in range(n - 1, -1, -1):
                  res[i] *= derecha
                  derecha *= nums[i]
              return res`,
        tests: [['producto_excepto([1, 2, 3, 4])', '[24, 12, 8, 6]'], ['producto_excepto([2, 0, 5])', '[0, 10, 0]'], ['producto_excepto([0, 0, 3])', '[0, 0, 0]'], ['producto_excepto([-1, 1, 0, -3, 3])', '[0, 0, 9, 0, 0]']],
        hints: ['El producto de «todos menos `i`» = (producto de los de su izquierda) × (producto de los de su derecha).', 'Haz una pasada de izquierda a derecha guardando el producto acumulado, y otra de derecha a izquierda.', 'Puedes usar la propia lista de resultado para la primera pasada y una sola variable para la segunda: espacio extra O(1).'],
        why: 'Dos pasadas: O(n) de tiempo y O(1) de espacio extra (sin contar la salida). La división falla con ceros, por eso se prohíbe.',
      }),
      problem({
        q: 'Escribe `subarreglos_suma_k(nums, k)`: cuenta cuántos tramos contiguos de la lista suman exactamente `k`. Puede haber negativos. Debe ser O(n).',
        level: 4,
        starter: `
          def subarreglos_suma_k(nums, k):
              pass`,
        solution: `
          from collections import defaultdict

          def subarreglos_suma_k(nums, k):
              vistos = defaultdict(int)
              vistos[0] = 1
              actual = total = 0
              for x in nums:
                  actual += x
                  total += vistos[actual - k]
                  vistos[actual] += 1
              return total`,
        tests: [['subarreglos_suma_k([1, 1, 1], 2)', '2'], ['subarreglos_suma_k([1, 2, 3], 3)', '2'], ['subarreglos_suma_k([1, -1, 0], 0)', '3'], ['subarreglos_suma_k([], 0)', '0'], ['subarreglos_suma_k([1] * 30000, 30000)', '1']],
        hints: ['La suma de un tramo es la diferencia entre dos sumas de prefijos.', 'Si el prefijo actual es `P`, un tramo que termina aquí suma `k` cuando existe un prefijo anterior igual a `P - k`.', 'Guarda en un diccionario cuántas veces ha aparecido cada prefijo. Empieza con `{0: 1}` para contar los tramos que empiezan en la posición 0.'],
        why: 'Una pasada con un diccionario de prefijos: O(n) de tiempo y espacio. La fuerza bruta prueba los O(n²) tramos.',
      }),
    ]),
  ]),
]
