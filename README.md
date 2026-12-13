# encode

> Entrena tu mente de programador, un commit al día.

**encode** es una aplicación web (PWA, funciona sin conexión) para **aprender y entrenar a diario** las habilidades de un programador: lenguajes, git, redes, diseño de sistemas, fundamentos de computación e inglés técnico. Sin cuentas, sin anuncios y sin servidor: tu progreso vive en tu dispositivo.

## Qué incluye

| Ruta | Contenido |
|---|---|
| **Fundamentos** | Binario y memoria · terminal · algoritmos y estructuras · código limpio, tests, SOLID y patrones · HTTP, SQL, seguridad, concurrencia, Docker y CI/CD, regex |
| **Python** | `print` → asyncio, GIL, pytest y rendimiento |
| **Java** | Sintaxis → streams, concurrencia, JVM, Java moderno (sealed, records), Maven y JUnit |
| **Go** | Sintaxis → goroutines, channels, context, genéricos, testing y HTTP |
| **Rust** | Ownership → lifetimes, traits, iteradores, smart pointers, concurrencia y async |
| **Git** | `init` → ramas, merge con conflictos, rebase, remotos, reflog. **Con simulador de git y grafo de commits** |
| **Redes** | OSI, IP y subredes, DNS, TCP, HTTP/3, TLS, NAT, VLAN, redes en la nube, tiempo real |
| **Diseño de sistemas** | Estimaciones, caché, sharding, CAP, colas, APIs, microservicios, observabilidad y dos casos completos |
| **Inglés** | A1 → C1 centrado en el trabajo técnico: standups, code reviews, emails, entrevistas |
| **Entrevistas** | El método para entrevistas técnicas y los patrones de algoritmos (hashing, dos punteros, ventana deslizante, pilas, búsqueda binaria, listas, árboles, heaps, grafos, backtracking, programación dinámica, greedy, bits, tries, union-find), diseño de sistemas y entrevista conductual. **82 problemas de Fácil a Casi imposible** con pistas progresivas y tests reales |

Cada ruta se organiza en **unidades por nivel** (Básico → Intermedio → Avanzado → Experto) y un **jefe** al final de cada unidad (80 % para aprobar, también sirve para saltar la unidad).

**La teoría no da nada por sabido.** Cada lección se explica en **tarjetas** que se recorren paso a paso: la idea con una analogía cotidiana, cómo funciona por dentro, ejemplos de código con su **salida real**, los errores más comunes, qué te preguntarán en una entrevista y un resumen. En total, 179 lecciones y más de 800 tarjetas.

**Problemas de entrevista con 5 niveles**: Fácil, Media, Difícil, Experto y Casi imposible (los temidos *hard* de las empresas top: mediana de dos arrays, agua atrapada, expresiones regulares, orden alienígena…). Cada uno trae pistas que se revelan de una en una, tests que se ejecutan en tu navegador (algunos con entradas grandes que rechazan soluciones lentas) y la explicación de la complejidad.

### Entrenamiento diario

- **Reto diario**: 8 ejercicios mezclados (determinista por fecha).
- **Repaso espaciado** (SM-2 simplificado): vuelve lo que estás a punto de olvidar.
- **Kata del día** y 20 katas de Python con **tests reales ejecutados en tu navegador** (Pyodide).
- **Gimnasio** con ejercicios generados al vuelo: binario/hex, bits, subredes CIDR, `chmod`, HTTP y puertos, Big-O, verbos irregulares y traducciones **Rosetta** entre Python, Java, Go y Rust.
- **Mecanografía de código** (PPM y precisión) y **Rosetta**: el mismo concepto en los cuatro lenguajes.

### Sistema de juego

XP, niveles y rangos · estrellas · rachas con **protectores** (sin castigos: no hay vidas ni pérdida de progreso) · meta diaria ajustable · 3 misiones al día con cofre · ~50 logros · gemas y tienda (protectores, XP doble, colores) · tema claro/oscuro · sonidos, confeti y la mascota **Bit**.

## Cómo está construida la pedagogía

Predecir antes de escribir (PRIMM), problemas de Parsons, ejemplos con andamiaje decreciente, práctica de recuperación, repaso espaciado, intercalado de temas, dominio antes de avanzar, feedback explicado en cada respuesta y motivación sostenida por autonomía, competencia y propósito. Detalle y fuentes en [`docs/PLAN.md`](docs/PLAN.md).

## Empezar

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # tests unitarios y de contenido
npm run build      # build de producción en dist/
```

Requiere Node 22+. `npm run dev` y `npm run build` copian el runtime de Pyodide a `public/pyodide` (también sirve sin conexión).

### Verificar el contenido con compiladores reales

```bash
npm run verify:content
```

Ejecuta **cada snippet** de `predict`, `fill`, `parsons`, `code`, Rosetta, katas, problemas de entrevista y **los ejemplos de la teoría** (más de 800) con `python3`, `java` (21+), `go` y `rustc`, y comprueba que la salida coincide con la declarada. Ningún ejemplo de código llega a producción sin pasar.

### Smoke test en navegador

```bash
npm run build && npx vite preview --port 4173 &
node scripts/smoke.mjs          # SHOTS=dir para guardar capturas
```

Recorre onboarding, lecciones, Pyodide (incluido un loop infinito), el simulador de git, gimnasio, pantallas y persistencia. Necesita Playwright (`NODE_PATH` global o `npm i -D playwright`).

## Estructura

```
src/content/    DSL, tipos, rutas (tracks/*.ts), teoría (theory/*.md), katas y Rosetta
src/engine/     Lógica pura y testeada: store, xp, racha, SRS, misiones, logros, sesiones, gimnasio
src/git/        Simulador de git (motor) + terminal y grafo
src/runners/    Python (Pyodide en un Worker), Go/Rust/Java (playgrounds en línea) y envoltorios de snippets
src/screens/    Pantallas · src/ui/ componentes y los 13 tipos de ejercicio
scripts/        Copia de Pyodide, verificación de contenido, smoke test
```

## Añadir contenido

**Vocabulario**: escribe como se habla en un equipo de desarrollo: *stack*, *heap*, *queue*, *branch*, *merge*, *request*, *header*, *deploy*, *debuggear*, *thread*, *lock*, *loop*, *edge cases*, *two pointers*… La primera vez que aparece un término puede llevar la glosa en español entre paréntesis («Stack (pila)»). `python3 scripts/jargon.py` aplica esta convención a la teoría y a los ejercicios sin tocar el código; la ruta de Inglés queda fuera porque sus traducciones son parte del ejercicio.

**Teoría** — en `src/content/theory/<ruta>.md`, una sección por lección:

````md
=== py-vars ===

## La idea: etiquetas con nombre

Explicación con una analogía…

---

## Cómo funciona

```
edad = 30
print(edad + 1)
```

```out
31
```

!> Error común: …

?> En una entrevista: …
````

- `---` separa tarjetas; `## Título` da nombre a cada una.
- Un bloque de código seguido de un bloque ```` ```out ```` se **ejecuta y se verifica**.
- `> ` idea clave, `!> ` error común, `?> ` consejo de entrevista; tablas Markdown y listas numeradas.

**Ejercicios** — en `src/content/tracks/*.ts` con un DSL compacto (`src/content/dsl.ts`):

```ts
lesson('py-vars', 'Variables y tipos', '', [
  predict(`print(7 // 2)`, '3', 'Explicación mostrada tras responder'),
  mc('¿Qué tipo tiene 10 / 2?', ['float', 'int', 'str'], 'La PRIMERA opción es la correcta; se barajan al mostrar'),
  fill(`x = ___ + 1`, ['41'], 'Los huecos son ___; usa ~~ para alternativas', '42'),
  problem({ q: '…', level: 3, starter, solution, tests: [['f(2)', '4']], hints: ['…', '…'], why: '…' }),
])
```

Tipos: `mc`, `tf`, `predict`, `fill`, `gap`, `parsons`, `bug`, `match`, `order`, `ask`, `num`, `code`, `problem`, `git`, `words`, `listen`. Tras editar, ejecuta `npm test` (estructura, calidad pedagógica, retos de git y corrector) y `npm run verify:content` (compiladores reales).

## Ejecución de código

- **Python** se ejecuta en tu navegador con Pyodide (WebAssembly) en un Web Worker con límite de 6 s.
- **Go, Rust y Java** se compilan en los playgrounds públicos (go.dev, play.rust-lang.org, Wandbox) cuando hay conexión. Si no hay servicio disponible, el ejercicio pasa a **autoevaluación** frente a la solución modelo.
- **Git** usa un simulador propio: practicas comandos reales sin riesgo.

## Despliegue

Los workflows de `.github/workflows` ejecutan CI y publican `dist/` en **GitHub Pages** al hacer push a `main` (activa *Settings → Pages → Source: GitHub Actions*). La app usa rutas relativas y *hash routing*, así que funciona igual bajo `/encode/` o en la raíz de un dominio.

## Hoja de ruta

Cuentas y sincronización, ligas reales, recordatorios push, katas multi-lenguaje con tests reales, interfaz en otros idiomas y reconocimiento de voz para pronunciación. Ver [`docs/PLAN.md`](docs/PLAN.md#11-fuera-de-alcance-en-v1-siguiente-iteración).

## Licencia

Ver [`LICENSE`](LICENSE).
