// Ruta Entrevistas · Unidades 3-4: dos punteros, ventana deslizante, pilas y búsqueda binaria.
import { lesson, mc, problem, tf, unit } from '../../dsl'

export default [
  unit('iv3', 'Dos punteros y ventana deslizante', 'intermedio', 'Recorrer una sola vez moviendo dos índices con una regla inteligente.', [
    lesson('iv-two', 'Dos punteros', '', [
      mc('En una lista ordenada buscas dos números que sumen 10. La suma actual es 12. ¿Qué puntero mueves?', ['El derecho, hacia la izquierda', 'El izquierdo, hacia la derecha', 'Los dos', 'Ninguno: no hay solución'], 'Para bajar la suma hay que cambiar el número grande por uno menor.'),
      tf('La técnica de dos punteros desde los extremos para buscar una suma funciona aunque la lista no esté ordenada.', false, 'La regla «demasiado grande → mueve la derecha» solo es válida si la lista está ordenada.'),
      problem({
        q: 'Escribe `es_palindromo(s)`: True si el texto se lee igual al derecho y al revés, considerando solo letras y números y sin distinguir mayúsculas. Ej.: `"Anita lava la tina!"` → True.',
        level: 1,
        starter: `
          def es_palindromo(s):
              pass`,
        solution: `
          def es_palindromo(s):
              izq, der = 0, len(s) - 1
              while izq < der:
                  if not s[izq].isalnum():
                      izq += 1
                  elif not s[der].isalnum():
                      der -= 1
                  elif s[izq].lower() != s[der].lower():
                      return False
                  else:
                      izq += 1
                      der -= 1
              return True`,
        tests: [['es_palindromo("Anita lava la tina!")', 'True'], ['es_palindromo("python")', 'False'], ['es_palindromo("")', 'True'], ['es_palindromo(".,")', 'True'], ['es_palindromo("0P")', 'False']],
        hints: ['Pon un puntero al inicio y otro al final.', 'Si uno de los dos apunta a algo que no es letra ni número (`.isalnum()`), sáltalo.', 'Compara en minúsculas y acerca los punteros.'],
        why: 'O(n) de tiempo y O(1) de espacio. Limpiar el texto y compararlo con su reverso también vale, pero usa O(n) de memoria.',
      }),
      problem({
        q: 'Escribe `dos_suma_ordenada(nums, objetivo)`: la lista está **ordenada**; devuelve la tupla `(i, j)` con `i < j` de los índices de los dos números que suman el objetivo. Usa O(1) de memoria extra.',
        level: 2,
        starter: `
          def dos_suma_ordenada(nums, objetivo):
              pass`,
        solution: `
          def dos_suma_ordenada(nums, objetivo):
              izq, der = 0, len(nums) - 1
              while izq < der:
                  s = nums[izq] + nums[der]
                  if s == objetivo:
                      return (izq, der)
                  if s < objetivo:
                      izq += 1
                  else:
                      der -= 1`,
        tests: [['dos_suma_ordenada([2, 7, 11, 15], 9)', '(0, 1)'], ['dos_suma_ordenada([1, 3, 4, 6, 8, 11], 10)', '(2, 3)'], ['dos_suma_ordenada([-3, -1, 0, 2], -4)', '(0, 1)'], ['dos_suma_ordenada(list(range(300000)), 599997)', '(299998, 299999)']],
        hints: ['Aprovecha que está ordenada: empieza con un puntero en cada extremo.', 'Si la suma es pequeña, mueve el izquierdo; si es grande, el derecho.'],
        why: 'O(n) de tiempo y O(1) de espacio. A diferencia de la versión con diccionario, aquí no necesitas memoria extra gracias al orden.',
      }),
      problem({
        q: 'Escribe `tres_suma(nums)`: devuelve todos los tripletes **distintos** `[a, b, c]` de la lista que suman 0 (cada triplete ordenado de menor a mayor; el orden de la lista resultado no importa).',
        level: 3,
        starter: `
          def tres_suma(nums):
              pass`,
        solution: `
          def tres_suma(nums):
              nums = sorted(nums)
              res = []
              for i in range(len(nums) - 2):
                  if i > 0 and nums[i] == nums[i - 1]:
                      continue
                  izq, der = i + 1, len(nums) - 1
                  while izq < der:
                      s = nums[i] + nums[izq] + nums[der]
                      if s < 0:
                          izq += 1
                      elif s > 0:
                          der -= 1
                      else:
                          res.append([nums[i], nums[izq], nums[der]])
                          izq += 1
                          while izq < der and nums[izq] == nums[izq - 1]:
                              izq += 1
              return res`,
        tests: [['sorted(tres_suma([-1, 0, 1, 2, -1, -4]))', '[[-1, -1, 2], [-1, 0, 1]]'], ['tres_suma([0, 1, 1])', '[]'], ['tres_suma([0, 0, 0, 0])', '[[0, 0, 0]]'], ['len(tres_suma(list(range(-300, 300))))', 'len([1 for a in range(-300, 300) for b in range(a + 1, 300) if b < -a - b < 300])']],
        hints: ['Ordena la lista primero.', 'Fija el primer número `nums[i]` y busca con dos punteros dos números a su derecha que sumen `-nums[i]`.', 'Para no repetir tripletes, salta los valores iguales consecutivos (tanto para `i` como para el puntero izquierdo).'],
        why: 'Ordenar es O(n log n) y, para cada i, los dos punteros son O(n): O(n²) en total. La fuerza bruta con tres bucles es O(n³).',
      }),
      problem({
        q: 'Escribe `mas_agua(alturas)`: cada número es la altura de una pared. Elige dos paredes que, junto con el suelo, formen el recipiente que más agua contenga. Devuelve esa cantidad (ancho × la menor de las dos alturas).',
        level: 3,
        starter: `
          def mas_agua(alturas):
              pass`,
        solution: `
          def mas_agua(alturas):
              izq, der = 0, len(alturas) - 1
              mejor = 0
              while izq < der:
                  alto = min(alturas[izq], alturas[der])
                  mejor = max(mejor, alto * (der - izq))
                  if alturas[izq] < alturas[der]:
                      izq += 1
                  else:
                      der -= 1
              return mejor`,
        tests: [['mas_agua([1, 8, 6, 2, 5, 4, 8, 3, 7])', '49'], ['mas_agua([1, 1])', '1'], ['mas_agua([4, 3, 2, 1, 4])', '16'], ['mas_agua(list(range(1, 100001)))', '2500000000']],
        hints: ['Empieza con el recipiente más ancho: las paredes de los dos extremos.', 'El agua la limita la pared más baja. ¿Qué pasa si mueves la pared más alta hacia dentro?', 'Mover la más alta nunca mejora (el ancho baja y la altura sigue limitada por la baja). Mueve siempre la más baja.'],
        why: 'Cada paso descarta una pared que ya no puede formar un recipiente mejor: O(n) de tiempo y O(1) de espacio.',
      }),
      problem({
        q: 'Escribe `agua_atrapada(alturas)`: el terreno es un perfil de barras de altura dada (ancho 1). Tras llover, ¿cuántas unidades de agua quedan atrapadas entre las barras?',
        level: 5,
        starter: `
          def agua_atrapada(alturas):
              pass`,
        solution: `
          def agua_atrapada(alturas):
              izq, der = 0, len(alturas) - 1
              max_izq = max_der = agua = 0
              while izq < der:
                  if alturas[izq] < alturas[der]:
                      max_izq = max(max_izq, alturas[izq])
                      agua += max_izq - alturas[izq]
                      izq += 1
                  else:
                      max_der = max(max_der, alturas[der])
                      agua += max_der - alturas[der]
                      der -= 1
              return agua`,
        tests: [['agua_atrapada([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])', '6'], ['agua_atrapada([4, 2, 0, 3, 2, 5])', '9'], ['agua_atrapada([])', '0'], ['agua_atrapada([3, 2, 1])', '0'], ['agua_atrapada([5] + [0] * 100000 + [5])', '500000']],
        hints: ['Sobre cada barra se acumula: `min(la más alta a su izquierda, la más alta a su derecha) - su altura`.', 'Calcular esos máximos para cada barra con dos listas auxiliares da una solución O(n) con O(n) de memoria.', 'Con dos punteros: avanza siempre por el lado cuya barra es más baja. En ese lado, el máximo de su propio lado es el que limita el agua.'],
        why: 'Versión de dos punteros: O(n) de tiempo y O(1) de espacio. Es uno de los problemas «difíciles» más famosos; entender por qué basta con el máximo del lado más bajo es la clave.',
      }),
    ]),

    lesson('iv-window', 'Ventana deslizante', '', [
      mc('En la subcadena más larga sin repetir, llega una letra que ya está en la ventana. ¿Qué haces?', ['Mover el borde izquierdo hasta sacar la letra repetida', 'Empezar una ventana nueva desde cero en la siguiente letra', 'Ignorar la letra', 'Mover el borde derecho hacia atrás'], 'La ventana se encoge desde la izquierda; nunca retrocede el derecho.'),
      mc('¿Por qué la ventana deslizante es O(n) aunque tenga un `while` dentro de un `for`?', ['Porque cada puntero solo avanza y como mucho recorre la lista una vez', 'Porque el while nunca se ejecuta', 'Porque Python optimiza los bucles', 'No lo es: es O(n²)'], 'El trabajo total del while está acotado por n: análisis amortizado.'),
      problem({
        q: 'Escribe `mejor_ganancia(precios)`: `precios[i]` es el precio de una acción el día `i`. Compras un día y vendes otro posterior. Devuelve la máxima ganancia posible (0 si no se puede ganar).',
        level: 1,
        starter: `
          def mejor_ganancia(precios):
              pass`,
        solution: `
          def mejor_ganancia(precios):
              minimo = float("inf")
              mejor = 0
              for p in precios:
                  minimo = min(minimo, p)
                  mejor = max(mejor, p - minimo)
              return mejor`,
        tests: [['mejor_ganancia([7, 1, 5, 3, 6, 4])', '5'], ['mejor_ganancia([7, 6, 4, 3, 1])', '0'], ['mejor_ganancia([])', '0'], ['mejor_ganancia(list(range(200000)))', '199999']],
        hints: ['Para vender hoy con la mayor ganancia, lo ideal es haber comprado al precio más bajo visto hasta ayer.', 'Recorre una vez guardando el mínimo visto y la mejor ganancia.'],
        why: 'Una pasada: O(n) de tiempo y O(1) de espacio. Probar todos los pares compra-venta sería O(n²).',
      }),
      problem({
        q: 'Escribe `mas_larga_sin_repetir(s)`: la longitud de la subcadena más larga sin caracteres repetidos.',
        level: 3,
        starter: `
          def mas_larga_sin_repetir(s):
              pass`,
        solution: `
          def mas_larga_sin_repetir(s):
              ultimo = {}
              izq = mejor = 0
              for der, c in enumerate(s):
                  if c in ultimo and ultimo[c] >= izq:
                      izq = ultimo[c] + 1
                  ultimo[c] = der
                  mejor = max(mejor, der - izq + 1)
              return mejor`,
        tests: [['mas_larga_sin_repetir("abcabcbb")', '3'], ['mas_larga_sin_repetir("bbbbb")', '1'], ['mas_larga_sin_repetir("pwwkew")', '3'], ['mas_larga_sin_repetir("")', '0'], ['mas_larga_sin_repetir("abba")', '2'], ['mas_larga_sin_repetir("ab" * 50000)', '2']],
        hints: ['Mantén una ventana `[izq, der]` sin repetidos.', 'Guarda en un diccionario la última posición donde viste cada carácter.', 'Si el carácter ya está dentro de la ventana, salta `izq` justo después de su última aparición.'],
        why: 'Cada carácter se procesa una vez: O(n) de tiempo y O(k) de espacio (k = alfabeto).',
      }),
      problem({
        q: 'Escribe `reemplazo_mas_largo(s, k)`: puedes cambiar como mucho `k` letras de `s` por cualquier otra. Devuelve la longitud de la subcadena más larga formada por una única letra repetida que puedes conseguir.',
        level: 4,
        starter: `
          def reemplazo_mas_largo(s, k):
              pass`,
        solution: `
          from collections import defaultdict

          def reemplazo_mas_largo(s, k):
              cuenta = defaultdict(int)
              izq = max_frecuencia = mejor = 0
              for der, c in enumerate(s):
                  cuenta[c] += 1
                  max_frecuencia = max(max_frecuencia, cuenta[c])
                  while (der - izq + 1) - max_frecuencia > k:
                      cuenta[s[izq]] -= 1
                      izq += 1
                  mejor = max(mejor, der - izq + 1)
              return mejor`,
        tests: [['reemplazo_mas_largo("ABAB", 2)', '4'], ['reemplazo_mas_largo("AABABBA", 1)', '4'], ['reemplazo_mas_largo("", 3)', '0'], ['reemplazo_mas_largo("ABCDE", 0)', '1'], ['reemplazo_mas_largo("AB" * 50000, 50000)', '100000']],
        hints: ['En una ventana, ¿cuántas letras hay que cambiar para que todas sean iguales?', 'Las que no son la letra más frecuente: `tamaño - frecuencia_máxima`. La ventana es válida si eso es ≤ k.', 'Amplía la ventana y, cuando deje de ser válida, encógela desde la izquierda actualizando los conteos.'],
        why: 'O(n) de tiempo. El detalle sutil: no hace falta recalcular la frecuencia máxima al encoger, porque solo una frecuencia mayor puede mejorar la respuesta.',
      }),
      problem({
        q: 'Escribe `ventana_minima(s, t)`: la subcadena más corta de `s` que contiene todas las letras de `t` (con sus repeticiones). Si no existe, devuelve `""`. Si hay varias del mismo largo, la primera.',
        level: 5,
        starter: `
          def ventana_minima(s, t):
              pass`,
        solution: `
          from collections import Counter

          def ventana_minima(s, t):
              if not t or not s:
                  return ""
              falta = Counter(t)
              pendientes = len(t)
              izq = 0
              mejor = (float("inf"), 0, 0)
              for der, c in enumerate(s):
                  if falta[c] > 0:
                      pendientes -= 1
                  falta[c] -= 1
                  while pendientes == 0:
                      if der - izq + 1 < mejor[0]:
                          mejor = (der - izq + 1, izq, der + 1)
                      falta[s[izq]] += 1
                      if falta[s[izq]] > 0:
                          pendientes += 1
                      izq += 1
              return s[mejor[1]:mejor[2]] if mejor[0] != float("inf") else ""`,
        tests: [['ventana_minima("ADOBECODEBANC", "ABC")', '"BANC"'], ['ventana_minima("a", "a")', '"a"'], ['ventana_minima("a", "aa")', '""'], ['ventana_minima("aaflslflsldkalskaaa", "aaa")', '"aaa"'], ['len(ventana_minima("x" * 100000 + "abc", "cba"))', '3']],
        hints: ['Amplía la ventana hasta que contenga todo `t`; luego encógela desde la izquierda mientras siga conteniéndolo.', 'Lleva un contador de cuántas letras de `t` faltan (con repeticiones) para no recorrer el diccionario en cada paso.', 'Cada vez que la ventana es válida, compárala con la mejor; al sacar una letra necesaria, vuelve a faltar algo.'],
        why: 'Cada puntero recorre `s` una vez: O(|s| + |t|). Es el problema de ventana más difícil habitual en entrevistas.',
      }),
    ]),
  ]),

  unit('iv4', 'Pilas y búsqueda binaria', 'intermedio', 'Pilas para lo pendiente, pila monótona para «el siguiente mayor», y búsqueda binaria sobre datos y sobre respuestas.', [
    lesson('iv-stack', 'Pilas y pila monótona', '', [
      mc('Validas `"([)]"` con una pila. ¿Dónde falla?', ['Al leer `)`: la cima es `[`, no `(`', 'Al leer `[`', 'Al final, porque la pila queda vacía', 'No falla: es válida'], 'Cada cierre debe coincidir con el último abierto.'),
      mc('¿Qué guarda la pila monótona en el problema de «días hasta más calor»?', ['Índices de días que aún esperan un día más caluroso', 'Todas las temperaturas ordenadas', 'Solo la temperatura máxima', 'Los días ya resueltos'], 'Los pendientes quedan en orden decreciente de temperatura.'),
      problem({
        q: 'Escribe `parentesis_validos(s)`: True si cada `(`, `[` y `{` se cierra con su pareja y en el orden correcto.',
        level: 1,
        starter: `
          def parentesis_validos(s):
              pass`,
        solution: `
          def parentesis_validos(s):
              pareja = {")": "(", "]": "[", "}": "{"}
              pila = []
              for c in s:
                  if c in "([{":
                      pila.append(c)
                  elif c in pareja:
                      if not pila or pila.pop() != pareja[c]:
                          return False
              return not pila`,
        tests: [['parentesis_validos("()[]{}")', 'True'], ['parentesis_validos("([)]")', 'False'], ['parentesis_validos("((")', 'False'], ['parentesis_validos("")', 'True'], ['parentesis_validos("}")', 'False']],
        hints: ['Guarda los que se abren en una pila.', 'Al cerrar, la cima debe ser su pareja. Al final, la pila debe quedar vacía.'],
        why: 'O(n) de tiempo y O(n) de espacio en el peor caso.',
      }),
      problem({
        q: 'Escribe la clase `PilaMin` con `push(x)`, `pop()`, `top()` y `minimo()`, todas en O(1).',
        level: 2,
        starter: `
          class PilaMin:
              def __init__(self):
                  pass

              def push(self, x):
                  pass

              def pop(self):
                  pass

              def top(self):
                  pass

              def minimo(self):
                  pass`,
        solution: `
          class PilaMin:
              def __init__(self):
                  self.pila = []

              def push(self, x):
                  m = min(x, self.pila[-1][1]) if self.pila else x
                  self.pila.append((x, m))

              def pop(self):
                  return self.pila.pop()[0]

              def top(self):
                  return self.pila[-1][0]

              def minimo(self):
                  return self.pila[-1][1]`,
        prelude: `
          def probar_pila_min(operaciones):
              p = PilaMin()
              salida = []
              for op in operaciones:
                  if op[0] == "push":
                      p.push(op[1])
                  elif op[0] == "pop":
                      salida.append(p.pop())
                  elif op[0] == "top":
                      salida.append(p.top())
                  else:
                      salida.append(p.minimo())
              return salida`,
        tests: [['probar_pila_min([("push", -2), ("push", 0), ("push", -3), ("min",), ("pop",), ("top",), ("min",)])', '[-3, -3, 0, -2]'], ['probar_pila_min([("push", 5), ("push", 5), ("pop",), ("min",)])', '[5, 5]']],
        hints: ['El problema es saber el mínimo tras hacer `pop`.', 'Guarda junto a cada elemento el mínimo de la pila **en ese momento**.'],
        why: 'Cada elemento lleva su mínimo: todas las operaciones O(1) y O(n) de espacio.',
      }),
      problem({
        q: 'Escribe `evaluar_rpn(tokens)`: evalúa una expresión en notación polaca inversa. Ej.: `["2", "1", "+", "3", "*"]` = (2 + 1) × 3 = 9. La división es entera y trunca hacia cero.',
        level: 2,
        starter: `
          def evaluar_rpn(tokens):
              pass`,
        solution: `
          def evaluar_rpn(tokens):
              pila = []
              for t in tokens:
                  if t in "+-*/" and len(t) == 1:
                      b, a = pila.pop(), pila.pop()
                      if t == "+":
                          pila.append(a + b)
                      elif t == "-":
                          pila.append(a - b)
                      elif t == "*":
                          pila.append(a * b)
                      else:
                          pila.append(int(a / b))
                  else:
                      pila.append(int(t))
              return pila[0]`,
        tests: [['evaluar_rpn(["2", "1", "+", "3", "*"])', '9'], ['evaluar_rpn(["4", "13", "5", "/", "+"])', '6'], ['evaluar_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"])', '22'], ['evaluar_rpn(["-7", "2", "/"])', '-3']],
        hints: ['Los números se apilan; cada operador saca los dos últimos.', 'Cuidado con el orden: el primero que sacas es el operando **derecho**.', 'La división debe truncar hacia cero: `int(a / b)`, no `a // b` (que redondea hacia abajo con negativos).'],
        why: 'O(n) de tiempo y espacio. Es la base de cómo evalúan expresiones las calculadoras y los intérpretes.',
      }),
      problem({
        q: 'Escribe `dias_hasta_calor(temps)`: para cada día, cuántos días hay que esperar a uno **más caluroso**; 0 si no llega nunca. Debe ser O(n).',
        level: 3,
        starter: `
          def dias_hasta_calor(temps):
              pass`,
        solution: `
          def dias_hasta_calor(temps):
              res = [0] * len(temps)
              pila = []
              for i, t in enumerate(temps):
                  while pila and temps[pila[-1]] < t:
                      j = pila.pop()
                      res[j] = i - j
                  pila.append(i)
              return res`,
        tests: [['dias_hasta_calor([73, 74, 75, 71, 69, 72, 76, 73])', '[1, 1, 4, 2, 1, 1, 0, 0]'], ['dias_hasta_calor([30, 40, 50, 60])', '[1, 1, 1, 0]'], ['dias_hasta_calor([])', '[]'], ['sum(dias_hasta_calor(list(range(100000, 0, -1)) + [100001]))', 'sum(range(1, 100001))']],
        hints: ['Mirar hacia delante desde cada día es O(n²).', 'Guarda en una pila los índices de los días que aún no han encontrado uno más caluroso.', 'Cuando llega un día más caluroso que la cima, resuelve la cima (`i - j`) y repite.'],
        why: 'Cada índice entra y sale una vez de la pila: O(n) de tiempo y espacio.',
      }),
      problem({
        q: 'Escribe `rectangulo_mayor(alturas)`: las alturas forman un histograma de barras de ancho 1. Devuelve el área del rectángulo más grande que cabe dentro.',
        level: 5,
        starter: `
          def rectangulo_mayor(alturas):
              pass`,
        solution: `
          def rectangulo_mayor(alturas):
              pila = []
              mejor = 0
              for i, h in enumerate(alturas + [0]):
                  inicio = i
                  while pila and pila[-1][1] > h:
                      j, alto = pila.pop()
                      mejor = max(mejor, alto * (i - j))
                      inicio = j
                  pila.append((inicio, h))
              return mejor`,
        tests: [['rectangulo_mayor([2, 1, 5, 6, 2, 3])', '10'], ['rectangulo_mayor([2, 4])', '4'], ['rectangulo_mayor([])', '0'], ['rectangulo_mayor([1, 1, 1, 1])', '4'], ['rectangulo_mayor(list(range(1, 50001)))', '625025000']],
        hints: ['Para cada barra, el rectángulo que la usa como altura se extiende hasta la primera barra más baja a cada lado.', 'Usa una pila monótona creciente de (índice de inicio, altura).', 'Cuando llega una barra más baja, saca las más altas: cada una «termina» ahí, y su ancho va desde su inicio hasta la posición actual. La nueva barra hereda el inicio de la última que sacaste.'],
        why: 'Cada barra entra y sale una vez: O(n). Añadir un 0 al final fuerza a vaciar la pila.',
      }),
    ]),

    lesson('iv-bsearch', 'Búsqueda binaria', '', [
      mc('¿Cuántos pasos necesita aproximadamente una búsqueda binaria en mil millones de elementos?', ['30', '1 000', '1 000 000', '500 millones'], '2³⁰ ≈ mil millones: unos 30 pasos.'),
      mc('¿Qué condición necesitas para «buscar sobre la respuesta» con búsqueda binaria?', ['Que si un valor sirve, todos los mayores (o menores) también sirvan', 'Que la lista esté vacía', 'Que la respuesta sea par', 'Que no haya negativos'], 'Esa monotonía permite descartar la mitad en cada paso.'),
      problem({
        q: 'Escribe `buscar_insercion(nums, x)`: `nums` está ordenada. Devuelve el índice de `x` si está, o el índice donde habría que insertarlo para mantener el orden. En O(log n).',
        level: 1,
        starter: `
          def buscar_insercion(nums, x):
              pass`,
        solution: `
          def buscar_insercion(nums, x):
              lo, hi = 0, len(nums)
              while lo < hi:
                  medio = (lo + hi) // 2
                  if nums[medio] >= x:
                      hi = medio
                  else:
                      lo = medio + 1
              return lo`,
        tests: [['buscar_insercion([1, 3, 5, 6], 5)', '2'], ['buscar_insercion([1, 3, 5, 6], 2)', '1'], ['buscar_insercion([1, 3, 5, 6], 7)', '4'], ['buscar_insercion([], 3)', '0'], ['buscar_insercion(list(range(0, 2000000, 2)), 777777)', '388889']],
        hints: ['Busca el primer índice cuyo valor sea ≥ x.', 'Usa `lo = 0`, `hi = len(nums)` y la plantilla `while lo < hi`.'],
        why: 'O(log n). Es exactamente lo que hace `bisect.bisect_left` de Python.',
      }),
      problem({
        q: 'Escribe `buscar_en_matriz(m, x)`: cada fila de `m` está ordenada y el primer número de cada fila es mayor que el último de la anterior. Devuelve True si `x` está. En O(log(filas × columnas)).',
        level: 2,
        starter: `
          def buscar_en_matriz(m, x):
              pass`,
        solution: `
          def buscar_en_matriz(m, x):
              if not m or not m[0]:
                  return False
              filas, cols = len(m), len(m[0])
              lo, hi = 0, filas * cols - 1
              while lo <= hi:
                  medio = (lo + hi) // 2
                  v = m[medio // cols][medio % cols]
                  if v == x:
                      return True
                  if v < x:
                      lo = medio + 1
                  else:
                      hi = medio - 1
              return False`,
        tests: [['buscar_en_matriz([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3)', 'True'], ['buscar_en_matriz([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13)', 'False'], ['buscar_en_matriz([], 1)', 'False'], ['buscar_en_matriz([[5]], 5)', 'True']],
        hints: ['Si «aplanas» la matriz, es una sola lista ordenada.', 'El índice plano `k` corresponde a la fila `k // columnas` y la columna `k % columnas`.'],
        why: 'Búsqueda binaria sobre filas × columnas posiciones virtuales: O(log(f·c)) y O(1) de espacio.',
      }),
      problem({
        q: 'Escribe `minimo_rotado(nums)`: una lista ordenada sin repetidos fue rotada (p. ej. `[4, 5, 6, 7, 0, 1, 2]`). Devuelve el mínimo en O(log n).',
        level: 3,
        starter: `
          def minimo_rotado(nums):
              pass`,
        solution: `
          def minimo_rotado(nums):
              lo, hi = 0, len(nums) - 1
              while lo < hi:
                  medio = (lo + hi) // 2
                  if nums[medio] > nums[hi]:
                      lo = medio + 1
                  else:
                      hi = medio
              return nums[lo]`,
        tests: [['minimo_rotado([4, 5, 6, 7, 0, 1, 2])', '0'], ['minimo_rotado([3, 4, 5, 1, 2])', '1'], ['minimo_rotado([11, 13, 15, 17])', '11'], ['minimo_rotado([2, 1])', '1'], ['minimo_rotado(list(range(500000, 1000000)) + list(range(500000)))', '0']],
        hints: ['Compara el elemento del medio con el del extremo derecho.', 'Si `nums[medio] > nums[hi]`, el punto de giro (el mínimo) está a la derecha del medio.', 'Si no, el mínimo está en la mitad izquierda, incluido el medio.'],
        why: 'Cada paso descarta la mitad: O(log n). Recorrer toda la lista sería O(n).',
      }),
      problem({
        q: 'Escribe `velocidad_minima(montones, h)`: cada hora comes como mucho `v` plátanos de un solo montón (si quedan menos, terminas ese montón y esperas a la hora siguiente). Devuelve el menor `v` entero que te permite terminar en `h` horas o menos.',
        level: 3,
        starter: `
          def velocidad_minima(montones, h):
              pass`,
        solution: `
          def velocidad_minima(montones, h):
              lo, hi = 1, max(montones)
              while lo < hi:
                  v = (lo + hi) // 2
                  horas = sum((m + v - 1) // v for m in montones)
                  if horas <= h:
                      hi = v
                  else:
                      lo = v + 1
              return lo`,
        tests: [['velocidad_minima([3, 6, 7, 11], 8)', '4'], ['velocidad_minima([30, 11, 23, 4, 20], 5)', '30'], ['velocidad_minima([30, 11, 23, 4, 20], 6)', '23'], ['velocidad_minima([1000000000], 2)', '500000000']],
        hints: ['Si con velocidad `v` terminas a tiempo, con cualquier velocidad mayor también.', 'Busca con búsqueda binaria la menor `v` en el rango `[1, max(montones)]`.', 'Las horas para un montón `m` a velocidad `v` son `ceil(m / v)` = `(m + v - 1) // v`.'],
        why: 'O(n · log M), con M el montón más grande. Probar todas las velocidades una a una sería O(n · M).',
      }),
      problem({
        q: 'Escribe `mediana_dos(a, b)`: `a` y `b` están ordenadas. Devuelve la mediana de todos sus elementos juntos (como float). El objetivo es O(log(min(len(a), len(b)))) sin mezclarlas.',
        level: 5,
        starter: `
          def mediana_dos(a, b):
              pass`,
        solution: `
          def mediana_dos(a, b):
              if len(a) > len(b):
                  a, b = b, a
              m, n = len(a), len(b)
              total_izq = (m + n + 1) // 2
              lo, hi = 0, m
              inf = float("inf")
              while lo <= hi:
                  i = (lo + hi) // 2
                  j = total_izq - i
                  a_izq = a[i - 1] if i > 0 else -inf
                  a_der = a[i] if i < m else inf
                  b_izq = b[j - 1] if j > 0 else -inf
                  b_der = b[j] if j < n else inf
                  if a_izq <= b_der and b_izq <= a_der:
                      if (m + n) % 2:
                          return float(max(a_izq, b_izq))
                      return (max(a_izq, b_izq) + min(a_der, b_der)) / 2
                  if a_izq > b_der:
                      hi = i - 1
                  else:
                      lo = i + 1`,
        tests: [['mediana_dos([1, 3], [2])', '2.0'], ['mediana_dos([1, 2], [3, 4])', '2.5'], ['mediana_dos([], [1])', '1.0'], ['mediana_dos([0, 0], [0, 0])', '0.0'], ['mediana_dos(list(range(0, 2000000, 2)), list(range(1, 2000000, 2)))', '999999.5']],
        hints: ['Mezclar las dos listas es O(m + n). Para O(log) hay que **partir** cada lista en una mitad izquierda y otra derecha.', 'Elige cuántos elementos `i` tomas de `a` para la mitad izquierda; de `b` tomas `j = (m + n + 1) // 2 - i`. Busca `i` con búsqueda binaria sobre la lista más corta.', 'La partición es correcta cuando `a[i-1] <= b[j]` y `b[j-1] <= a[i]` (usa ±infinito en los bordes). Entonces la mediana sale de los extremos de la partición.'],
        why: 'Búsqueda binaria sobre la lista más corta: O(log(min(m, n))). Es considerado uno de los problemas más difíciles de las entrevistas clásicas.',
      }),
    ]),
  ]),
]
