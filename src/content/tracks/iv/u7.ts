// Ruta Entrevistas · Unidad 7: backtracking y programación dinámica.
import { lesson, mc, order, problem, tf, unit } from '../../dsl'

export default [
  unit('iv7', 'Backtracking y programación dinámica', 'experto', 'Explorar todas las opciones con orden, y reutilizar subproblemas para que lo exponencial pase a ser polinómico.', [
    lesson('iv-back', 'Backtracking', '', [
      mc('Generas subconjuntos y guardas `res.append(actual)` (sin copiar). ¿Qué pasa al final?', ['Todas las entradas son la misma lista, normalmente vacía', 'Funciona igual', 'Da un error de sintaxis', 'Solo se guarda el último'], 'Guardas una referencia a una lista que luego modificas. Usa `actual[:]`.'),
      mc('¿Cuántas permutaciones tiene una lista de 10 elementos distintos?', ['10! = 3 628 800', '2¹⁰ = 1 024', '10² = 100', '100'], 'Por eso estos problemas solo se piden con n pequeño.'),
      problem({
        q: 'Escribe `subconjuntos(nums)`: devuelve todos los subconjuntos (sin repetir) de una lista de números distintos. El orden no importa.',
        level: 2,
        starter: `
          def subconjuntos(nums):
              pass`,
        solution: `
          def subconjuntos(nums):
              res, actual = [], []

              def explorar(i):
                  if i == len(nums):
                      res.append(actual[:])
                      return
                  actual.append(nums[i])
                  explorar(i + 1)
                  actual.pop()
                  explorar(i + 1)

              explorar(0)
              return res`,
        tests: [['sorted(sorted(s) for s in subconjuntos([1, 2, 3]))', '[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]'], ['subconjuntos([])', '[[]]'], ['len(subconjuntos(list(range(12))))', '4096']],
        hints: ['Para cada elemento hay dos decisiones: incluirlo o no.', 'Escribe `explorar(i)`: decide sobre `nums[i]` y llama a `explorar(i + 1)` en ambos casos.', 'Cuando `i == len(nums)` tienes un subconjunto completo: guarda una **copia**.'],
        why: 'Hay 2ⁿ subconjuntos y copiar cada uno cuesta hasta n: O(n · 2ⁿ).',
      }),
      problem({
        q: 'Escribe `permutaciones(nums)`: todas las ordenaciones posibles de una lista de números distintos. El orden del resultado no importa.',
        level: 3,
        starter: `
          def permutaciones(nums):
              pass`,
        solution: `
          def permutaciones(nums):
              res, actual = [], []
              usado = [False] * len(nums)

              def explorar():
                  if len(actual) == len(nums):
                      res.append(actual[:])
                      return
                  for i, x in enumerate(nums):
                      if not usado[i]:
                          usado[i] = True
                          actual.append(x)
                          explorar()
                          actual.pop()
                          usado[i] = False

              explorar()
              return res`,
        tests: [['sorted(permutaciones([1, 2, 3]))', '[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]'], ['permutaciones([7])', '[[7]]'], ['len(permutaciones(list(range(7))))', '5040']],
        hints: ['En cada posición puedes poner cualquier número que aún no hayas usado.', 'Lleva un registro de los usados (una lista de booleanos o un set).', 'Elige, explora y **deshaz**: quita el número y márcalo como libre al volver.'],
        why: 'n! permutaciones, cada una de tamaño n: O(n · n!).',
      }),
      problem({
        q: 'Escribe `suma_combinaciones(candidatos, objetivo)`: todas las combinaciones de `candidatos` (distintos y positivos) que suman `objetivo`. Cada número se puede usar **varias veces**. Cada combinación ordenada de menor a mayor y sin repetir combinaciones.',
        level: 3,
        starter: `
          def suma_combinaciones(candidatos, objetivo):
              pass`,
        solution: `
          def suma_combinaciones(candidatos, objetivo):
              candidatos = sorted(candidatos)
              res, actual = [], []

              def explorar(inicio, resto):
                  if resto == 0:
                      res.append(actual[:])
                      return
                  for i in range(inicio, len(candidatos)):
                      c = candidatos[i]
                      if c > resto:
                          break
                      actual.append(c)
                      explorar(i, resto - c)
                      actual.pop()

              explorar(0, objetivo)
              return res`,
        tests: [['sorted(suma_combinaciones([2, 3, 6, 7], 7))', '[[2, 2, 3], [7]]'], ['sorted(suma_combinaciones([2, 3, 5], 8))', '[[2, 2, 2, 2], [2, 3, 3], [3, 5]]'], ['suma_combinaciones([2], 1)', '[]']],
        hints: ['Para no repetir combinaciones como [2, 3] y [3, 2], decide siempre en orden: desde el índice actual en adelante.', 'Como puedes reutilizar un número, al bajar en la recursión pasa el **mismo** índice `i`, no `i + 1`.', 'Ordena los candidatos: en cuanto uno sea mayor que lo que falta, corta el bucle (poda).'],
        why: 'Exponencial en el peor caso, pero la poda elimina muchísimas ramas en la práctica.',
      }),
      problem({
        q: 'Escribe `n_reinas(n)`: ¿de cuántas formas se pueden colocar `n` reinas en un tablero de n×n sin que ninguna ataque a otra (misma fila, columna o diagonal)?',
        level: 4,
        starter: `
          def n_reinas(n):
              pass`,
        solution: `
          def n_reinas(n):
              cols, diag1, diag2 = set(), set(), set()

              def colocar(fila):
                  if fila == n:
                      return 1
                  total = 0
                  for c in range(n):
                      if c in cols or fila - c in diag1 or fila + c in diag2:
                          continue
                      cols.add(c); diag1.add(fila - c); diag2.add(fila + c)
                      total += colocar(fila + 1)
                      cols.remove(c); diag1.remove(fila - c); diag2.remove(fila + c)
                  return total

              return colocar(0)`,
        tests: [['n_reinas(1)', '1'], ['n_reinas(4)', '2'], ['n_reinas(6)', '4'], ['n_reinas(8)', '92']],
        hints: ['Coloca una reina por fila; en cada fila prueba todas las columnas.', 'Para saber en O(1) si una casilla está atacada, guarda en sets las columnas ocupadas y las dos diagonales.', 'En una diagonal «\\» todas las casillas tienen el mismo `fila - columna`; en una «/», el mismo `fila + columna`.'],
        why: 'Backtracking con poda: mucho menos que nⁿ, aunque sigue siendo exponencial. Los sets dan comprobaciones O(1).',
      }),
      problem({
        q: 'Escribe `resolver_sudoku(tablero)`: recibe 9 strings de 9 caracteres (dígitos o `"."` para vacío) y devuelve el sudoku resuelto en el mismo formato. Tiene solución única.',
        level: 5,
        starter: `
          def resolver_sudoku(tablero):
              pass`,
        solution: `
          def resolver_sudoku(tablero):
              t = [list(fila) for fila in tablero]
              filas = [set() for _ in range(9)]
              cols = [set() for _ in range(9)]
              cajas = [set() for _ in range(9)]
              vacias = []
              for f in range(9):
                  for c in range(9):
                      v = t[f][c]
                      if v == ".":
                          vacias.append((f, c))
                      else:
                          filas[f].add(v); cols[c].add(v); cajas[f // 3 * 3 + c // 3].add(v)

              def resolver(k):
                  if k == len(vacias):
                      return True
                  f, c = vacias[k]
                  b = f // 3 * 3 + c // 3
                  for v in "123456789":
                      if v in filas[f] or v in cols[c] or v in cajas[b]:
                          continue
                      t[f][c] = v
                      filas[f].add(v); cols[c].add(v); cajas[b].add(v)
                      if resolver(k + 1):
                          return True
                      filas[f].remove(v); cols[c].remove(v); cajas[b].remove(v)
                  t[f][c] = "."
                  return False

              resolver(0)
              return ["".join(fila) for fila in t]`,
        tests: [['resolver_sudoku(["53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1", "7...2...6", ".6....28.", "...419..5", "....8..79"])', '["534678912", "672195348", "198342567", "859761423", "426853791", "713924856", "961537284", "287419635", "345286179"]'], ['resolver_sudoku(["534678912", "672195348", "198342567", "859761423", "426853791", "713924856", "961537284", "287419635", "34528617."])[8]', '"345286179"']],
        hints: ['Recorre las casillas vacías una a una y prueba los dígitos del 1 al 9.', 'Para comprobar en O(1) si un dígito es válido, mantén un set por fila, por columna y por caja de 3×3 (la caja de `(f, c)` es `f // 3 * 3 + c // 3`).', 'Si ningún dígito vale, deshaz y devuelve False para que la casilla anterior pruebe otro. Cuando no quedan casillas vacías, has terminado.'],
        why: 'Backtracking con poda por restricciones. Mejora clave en la vida real: empezar por la casilla con menos opciones posibles.',
      }),
    ]),

    lesson('iv-dp1', 'Programación dinámica 1D', '', [
      order('Ordena los pasos para diseñar una solución de programación dinámica', ['Definir qué significa dp[i] en una frase', 'Encontrar la recurrencia a partir de estados más pequeños', 'Fijar los casos base', 'Rellenar la tabla en orden y devolver la posición de la respuesta']),
      mc('¿Cuándo es buena idea la programación dinámica?', ['Cuando la fuerza bruta repite muchos subproblemas idénticos', 'Cuando los datos ya están ordenados', 'Cuando la respuesta es siempre 0 o 1', 'Siempre que haya un bucle'], 'Subproblemas solapados + estructura óptima = DP.'),
      tf('En la escalera de 1 o 2 pasos, formas(n) = formas(n−1) + formas(n−2).', true, 'El último paso vino del escalón n−1 o del n−2.'),
      problem({
        q: 'Escribe `formas_escalera(n)`: ¿de cuántas formas puedes subir `n` escalones dando pasos de 1 o 2? Debe ser rápido para n = 80.',
        level: 1,
        starter: `
          def formas_escalera(n):
              pass`,
        solution: `
          def formas_escalera(n):
              a, b = 1, 1
              for _ in range(n):
                  a, b = b, a + b
              return a`,
        tests: [['formas_escalera(1)', '1'], ['formas_escalera(2)', '2'], ['formas_escalera(5)', '8'], ['formas_escalera(80)', '37889062373143906']],
        hints: ['Para llegar al escalón n, el último paso vino del n−1 o del n−2.', 'Solo necesitas los dos valores anteriores en cada momento.'],
        why: 'O(n) de tiempo y O(1) de espacio. La recursión sin caché sería O(2ⁿ).',
      }),
      problem({
        q: 'Escribe `robar(casas)`: cada número es el dinero de una casa en una calle. No puedes robar dos casas vecinas. ¿Cuánto puedes conseguir como máximo?',
        level: 2,
        starter: `
          def robar(casas):
              pass`,
        solution: `
          def robar(casas):
              antes, ahora = 0, 0
              for dinero in casas:
                  antes, ahora = ahora, max(ahora, antes + dinero)
              return ahora`,
        tests: [['robar([1, 2, 3, 1])', '4'], ['robar([2, 7, 9, 3, 1])', '12'], ['robar([])', '0'], ['robar([5])', '5'], ['robar([2, 1, 1, 2])', '4']],
        hints: ['En cada casa hay dos opciones: robarla o no.', 'Si la robas, sumas su dinero a lo mejor hasta dos casas antes; si no, te quedas con lo mejor hasta la casa anterior.', 'Solo necesitas los dos últimos valores de la tabla.'],
        why: 'O(n) de tiempo y O(1) de espacio.',
      }),
      problem({
        q: 'Escribe `cambio_minimo(monedas, total)`: el menor número de monedas que suman `total` (puedes usar cada moneda las veces que quieras), o −1 si es imposible.',
        level: 3,
        starter: `
          def cambio_minimo(monedas, total):
              pass`,
        solution: `
          def cambio_minimo(monedas, total):
              INF = float("inf")
              dp = [0] + [INF] * total
              for t in range(1, total + 1):
                  for m in monedas:
                      if m <= t and dp[t - m] + 1 < dp[t]:
                          dp[t] = dp[t - m] + 1
              return dp[total] if dp[total] != INF else -1`,
        tests: [['cambio_minimo([1, 2, 5], 11)', '3'], ['cambio_minimo([2], 3)', '-1'], ['cambio_minimo([1, 3, 4], 6)', '2'], ['cambio_minimo([7], 0)', '0'], ['cambio_minimo([1, 5, 10, 25], 3000)', '120']],
        hints: ['Tomar siempre la moneda más grande falla: con [1, 3, 4] y 6 daría 4+1+1, pero 3+3 es mejor.', 'Define `dp[t]` = mínimo de monedas para sumar `t`.', 'Para cada `t`, prueba cada moneda `m`: `dp[t] = min(dp[t], dp[t - m] + 1)`. `dp[0] = 0`.'],
        why: 'O(total × número de monedas) de tiempo y O(total) de espacio.',
      }),
      problem({
        q: 'Escribe `subsecuencia_creciente(nums)`: la longitud de la subsecuencia **estrictamente creciente** más larga (no tiene por qué ser contigua). Ej.: `[10, 9, 2, 5, 3, 7, 101, 18]` → 4 (2, 3, 7, 18).',
        level: 3,
        starter: `
          def subsecuencia_creciente(nums):
              pass`,
        solution: `
          from bisect import bisect_left

          def subsecuencia_creciente(nums):
              colas = []
              for x in nums:
                  i = bisect_left(colas, x)
                  if i == len(colas):
                      colas.append(x)
                  else:
                      colas[i] = x
              return len(colas)`,
        tests: [['subsecuencia_creciente([10, 9, 2, 5, 3, 7, 101, 18])', '4'], ['subsecuencia_creciente([0, 1, 0, 3, 2, 3])', '4'], ['subsecuencia_creciente([7, 7, 7])', '1'], ['subsecuencia_creciente([])', '0'], ['subsecuencia_creciente(list(range(3000)))', '3000']],
        hints: ['DP clásica: `dp[i]` = la más larga que **termina** en `i` = 1 + el máximo `dp[j]` con `j < i` y `nums[j] < nums[i]`. Eso es O(n²).', 'Para O(n log n): mantén una lista `colas` donde `colas[k]` es el menor final posible de una subsecuencia creciente de largo k + 1.', 'Para cada número, busca con búsqueda binaria dónde va en `colas`: si está al final, la alargas; si no, sustituyes (un final más pequeño siempre es mejor).'],
        why: 'La versión con búsqueda binaria es O(n log n). La DP cuadrática también es válida en una entrevista si explicas la mejora.',
      }),
      problem({
        q: 'Escribe `se_puede_partir(s, diccionario)`: True si `s` se puede dividir en una secuencia de palabras del diccionario (se pueden repetir). Ej.: `"leetcode"` con `["leet", "code"]` → True.',
        level: 3,
        starter: `
          def se_puede_partir(s, diccionario):
              pass`,
        solution: `
          def se_puede_partir(s, diccionario):
              palabras = set(diccionario)
              largo_max = max(map(len, palabras), default=0)
              dp = [True] + [False] * len(s)
              for i in range(1, len(s) + 1):
                  for j in range(max(0, i - largo_max), i):
                      if dp[j] and s[j:i] in palabras:
                          dp[i] = True
                          break
              return dp[len(s)]`,
        tests: [['se_puede_partir("leetcode", ["leet", "code"])', 'True'], ['se_puede_partir("applepenapple", ["apple", "pen"])', 'True'], ['se_puede_partir("catsandog", ["cats", "dog", "sand", "and", "cat"])', 'False'], ['se_puede_partir("", ["a"])', 'True'], ['se_puede_partir("a" * 3000 + "b", ["a", "aa", "aaa"])', 'False']],
        hints: ['Define `dp[i]` = ¿se puede partir el prefijo de longitud `i`?', '`dp[i]` es verdadero si existe un `j < i` con `dp[j]` verdadero y `s[j:i]` en el diccionario.', 'Optimización: `j` solo necesita retroceder tanto como la palabra más larga del diccionario.'],
        why: 'O(n · L) comprobaciones (L = palabra más larga), cada una con un slice de hasta L caracteres. Sin la tabla, el backtracking es exponencial (último test).',
      }),
      problem({
        q: 'Escribe `formas_decodificar(s)`: un mensaje se codificó con A=1, B=2, …, Z=26. Dado un string de dígitos, ¿de cuántas formas se puede decodificar? Ej.: `"226"` → 3 (BZ, VF, BBF). `"06"` → 0.',
        level: 4,
        starter: `
          def formas_decodificar(s):
              pass`,
        solution: `
          def formas_decodificar(s):
              if not s:
                  return 0
              antes, ahora = 1, 1 if s[0] != "0" else 0
              for i in range(1, len(s)):
                  nuevo = 0
                  if s[i] != "0":
                      nuevo += ahora
                  if 10 <= int(s[i - 1:i + 1]) <= 26:
                      nuevo += antes
                  antes, ahora = ahora, nuevo
              return ahora`,
        tests: [['formas_decodificar("12")', '2'], ['formas_decodificar("226")', '3'], ['formas_decodificar("06")', '0'], ['formas_decodificar("10")', '1'], ['formas_decodificar("2101")', '1'], ['formas_decodificar("1" * 40)', '165580141']],
        hints: ['Como en la escalera: el último «paso» decodifica 1 dígito o 2 dígitos.', 'Un dígito vale si no es `"0"`; dos dígitos valen si forman un número entre 10 y 26.', 'Los ceros son la trampa: `"0"` solo puede ir como parte de `"10"` o `"20"`.'],
        why: 'O(n) de tiempo y O(1) de espacio. Es la escalera con condiciones: la dificultad está en los casos con ceros.',
      }),
    ]),

    lesson('iv-dp2', 'Programación dinámica 2D', '', [
      mc('En la LCS, si `a[i-1] == b[j-1]`, ¿cuánto vale `dp[i][j]`?', ['dp[i-1][j-1] + 1', 'max(dp[i-1][j], dp[i][j-1])', 'dp[i-1][j] + 1', '0'], 'El carácter común se añade a la mejor solución sin ninguno de los dos.'),
      mc('¿Cuál es la distancia de edición entre «gato» y «pato»?', ['1', '2', '0', '4'], 'Basta con cambiar una letra.'),
      problem({
        q: 'Escribe `caminos_unicos(filas, cols)`: ¿de cuántas formas puedes ir de la esquina superior izquierda a la inferior derecha moviéndote solo a la derecha o hacia abajo?',
        level: 2,
        starter: `
          def caminos_unicos(filas, cols):
              pass`,
        solution: `
          def caminos_unicos(filas, cols):
              fila = [1] * cols
              for _ in range(1, filas):
                  for c in range(1, cols):
                      fila[c] += fila[c - 1]
              return fila[-1]`,
        tests: [['caminos_unicos(3, 7)', '28'], ['caminos_unicos(3, 2)', '3'], ['caminos_unicos(1, 1)', '1'], ['caminos_unicos(18, 18)', '2333606220']],
        hints: ['A cada celda solo se llega desde arriba o desde la izquierda.', '`dp[f][c] = dp[f-1][c] + dp[f][c-1]`, con la primera fila y la primera columna a 1.', 'Basta con una sola fila que vas actualizando.'],
        why: 'O(filas × columnas) de tiempo y O(columnas) de espacio. También tiene fórmula combinatoria: C(f+c−2, f−1).',
      }),
      problem({
        q: 'Escribe `lcs(a, b)`: la longitud de la subsecuencia común más larga de dos textos.',
        level: 3,
        starter: `
          def lcs(a, b):
              pass`,
        solution: `
          def lcs(a, b):
              prev = [0] * (len(b) + 1)
              for i in range(1, len(a) + 1):
                  cur = [0] * (len(b) + 1)
                  for j in range(1, len(b) + 1):
                      if a[i - 1] == b[j - 1]:
                          cur[j] = prev[j - 1] + 1
                      else:
                          cur[j] = max(prev[j], cur[j - 1])
                  prev = cur
              return prev[-1]`,
        tests: [['lcs("abcde", "ace")', '3'], ['lcs("abc", "abc")', '3'], ['lcs("abc", "def")', '0'], ['lcs("", "abc")', '0'], ['lcs("abcba" * 40, "bcab" * 40)', '120']],
        hints: ['`dp[i][j]` = LCS de los primeros `i` caracteres de `a` y los primeros `j` de `b`.', 'Si los caracteres coinciden, `dp[i-1][j-1] + 1`; si no, `max(dp[i-1][j], dp[i][j-1])`.', 'Para ahorrar memoria, solo necesitas la fila anterior.'],
        why: 'O(n · m) de tiempo y O(m) de espacio con dos filas.',
      }),
      problem({
        q: 'Escribe `distancia_edicion(a, b)`: el mínimo de operaciones (insertar, borrar o sustituir un carácter) para convertir `a` en `b`.',
        level: 4,
        starter: `
          def distancia_edicion(a, b):
              pass`,
        solution: `
          def distancia_edicion(a, b):
              prev = list(range(len(b) + 1))
              for i in range(1, len(a) + 1):
                  cur = [i] + [0] * len(b)
                  for j in range(1, len(b) + 1):
                      if a[i - 1] == b[j - 1]:
                          cur[j] = prev[j - 1]
                      else:
                          cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1])
                  prev = cur
              return prev[-1]`,
        tests: [['distancia_edicion("horse", "ros")', '3'], ['distancia_edicion("intention", "execution")', '5'], ['distancia_edicion("", "abc")', '3'], ['distancia_edicion("gato", "pato")', '1'], ['distancia_edicion("kitten", "sitting")', '3']],
        hints: ['`dp[i][j]` = operaciones para convertir los primeros `i` caracteres de `a` en los primeros `j` de `b`.', 'Casos base: convertir `i` caracteres en vacío cuesta `i` borrados; vacío en `j` caracteres, `j` inserciones.', 'Si las letras coinciden, `dp[i-1][j-1]`. Si no: `1 + min(borrar = dp[i-1][j], insertar = dp[i][j-1], sustituir = dp[i-1][j-1])`.'],
        why: 'O(n · m) de tiempo y O(m) de espacio. Es el algoritmo de Levenshtein, usado en correctores y comparación de ADN.',
      }),
      problem({
        q: 'Escribe `coincide(s, p)`: implementa expresiones regulares con `.` (cualquier carácter) y `*` (cero o más repeticiones del carácter **anterior**). El patrón debe cubrir **todo** el texto. Ej.: `coincide("aab", "c*a*b")` → True.',
        level: 5,
        starter: `
          def coincide(s, p):
              pass`,
        solution: `
          def coincide(s, p):
              n, m = len(s), len(p)
              dp = [[False] * (m + 1) for _ in range(n + 1)]
              dp[0][0] = True
              for j in range(2, m + 1):
                  if p[j - 1] == "*":
                      dp[0][j] = dp[0][j - 2]
              for i in range(1, n + 1):
                  for j in range(1, m + 1):
                      if p[j - 1] == "*":
                          dp[i][j] = dp[i][j - 2]
                          if p[j - 2] in (s[i - 1], "."):
                              dp[i][j] = dp[i][j] or dp[i - 1][j]
                      elif p[j - 1] in (s[i - 1], "."):
                          dp[i][j] = dp[i - 1][j - 1]
              return dp[n][m]`,
        tests: [['coincide("aa", "a")', 'False'], ['coincide("aa", "a*")', 'True'], ['coincide("ab", ".*")', 'True'], ['coincide("aab", "c*a*b")', 'True'], ['coincide("mississippi", "mis*is*p*.")', 'False'], ['coincide("", "a*b*")', 'True'], ['coincide("a" * 30 + "b", "a*a*a*a*a*a*c")', 'False']],
        hints: ['`dp[i][j]` = ¿coinciden los primeros `i` caracteres del texto con los primeros `j` del patrón?', 'Si `p[j-1]` es una letra o `.`, coincide si el carácter del texto encaja y `dp[i-1][j-1]`.', 'Si `p[j-1]` es `*`, hay dos opciones: usar cero repeticiones (`dp[i][j-2]`) o, si el carácter anterior del patrón encaja con `s[i-1]`, consumir ese carácter y quedarte en el mismo `*` (`dp[i-1][j]`).'],
        why: 'O(n · m) de tiempo y espacio. Sin DP, la recursión es exponencial (último test). Es de los problemas más difíciles habituales.',
      }),
      problem({
        q: 'Escribe `reventar_globos(nums)`: cada globo tiene un número. Al reventar el globo `i` ganas `izquierda × nums[i] × derecha`, donde izquierda y derecha son sus vecinos **actuales** (fuera de los bordes cuenta como 1). Revientas todos. ¿Cuánto puedes ganar como máximo?',
        level: 5,
        starter: `
          def reventar_globos(nums):
              pass`,
        solution: `
          def reventar_globos(nums):
              v = [1] + [x for x in nums if x > 0] + [1]
              n = len(v)
              dp = [[0] * n for _ in range(n)]
              for largo in range(2, n):
                  for izq in range(0, n - largo):
                      der = izq + largo
                      dp[izq][der] = max(
                          v[izq] * v[k] * v[der] + dp[izq][k] + dp[k][der]
                          for k in range(izq + 1, der)
                      )
              return dp[0][n - 1]`,
        tests: [['reventar_globos([3, 1, 5, 8])', '167'], ['reventar_globos([1, 5])', '10'], ['reventar_globos([])', '0'], ['reventar_globos([7])', '7']],
        hints: ['Pensar en qué globo revientas **primero** es un caos, porque cambia los vecinos. Piensa en cuál revientas **el último** dentro de un tramo.', 'Añade un 1 en cada extremo. `dp[izq][der]` = lo máximo reventando todos los globos **estrictamente entre** `izq` y `der`.', 'Si `k` es el último en reventar entre `izq` y `der`, sus vecinos en ese momento son `izq` y `der`: `v[izq] * v[k] * v[der] + dp[izq][k] + dp[k][der]`. Rellena por tramos de longitud creciente.'],
        why: 'DP por intervalos: O(n³) de tiempo y O(n²) de espacio. La idea de «el último en reventar» es la clave y no es nada evidente: de ahí su fama.',
      }),
    ]),
  ]),
]
