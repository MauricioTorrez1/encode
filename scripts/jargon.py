#!/usr/bin/env python3
"""Cambia términos técnicos en español por la jerga que se usa en el trabajo (stack, branch, request...).

Solo toca texto: en los .md salta bloques de código (salvo ```prose) y `código en línea`;
en los .ts solo modifica strings entre comillas simples que parecen prosa (no tests ni código).
La ruta de Inglés queda fuera: allí las traducciones al español son parte del ejercicio.

Uso: python3 scripts/jargon.py            (aplica)
     python3 scripts/jargon.py --dry      (solo cuenta)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = [*sorted((ROOT / 'src/content/theory').glob('*.md')), *sorted((ROOT / 'src/content/tracks').glob('*.ts')),
         *sorted((ROOT / 'src/content/tracks/iv').glob('*.ts')), ROOT / 'src/content/katas.ts',
         ROOT / 'src/content/rosetta.ts', ROOT / 'src/engine/drills.ts']
FILES = [f for f in FILES if 'ingles' not in f.name]

W = r'[\wáéíóúñÁÉÍÓÚÑü]'


def cap(rep: str, src: str) -> str:
    return rep[0].upper() + rep[1:] if src[:1].isupper() and rep[:1].islower() else rep


R: list[tuple[re.Pattern, str]] = []


def add(pat: str, rep: str, flags=re.IGNORECASE):
    R.append((re.compile(r'(?<!' + W + r')' + pat + r'(?!' + W + r')', flags), rep))


# Artículos y determinantes femeninos → masculinos (para términos que cambian de género).
FEM2MASC_SG = [('de la', 'del'), ('a la', 'al'), ('toda la', 'todo el'), ('la propia', 'el propio'), ('la misma', 'el mismo'),
               ('la nueva', 'el nuevo'), ('la', 'el'), ('una', 'un'), ('esta', 'este'), ('esa', 'ese'), ('otra', 'otro'),
               ('nueva', 'nuevo'), ('misma', 'mismo'), ('propia', 'propio'), ('ninguna', 'ningún'), ('alguna', 'algún'),
               ('cualquier', 'cualquier'), ('cada', 'cada'), ('tu', 'tu'), ('su', 'su'), ('mi', 'mi'), ('primera', 'primer'),
               ('última', 'último'), ('siguiente', 'siguiente'), ('única', 'único'), ('aquella', 'aquel')]
FEM2MASC_PL = [('todas las', 'todos los'), ('de las', 'de los'), ('las', 'los'), ('unas', 'unos'), ('estas', 'estos'),
               ('esas', 'esos'), ('otras', 'otros'), ('muchas', 'muchos'), ('varias', 'varios'), ('pocas', 'pocos'),
               ('nuevas', 'nuevos'), ('todas', 'todos'), ('cuántas', 'cuántos'), ('demasiadas', 'demasiados'),
               ('algunas', 'algunos'), ('tantas', 'tantos'), ('ciertas', 'ciertos')]
ADJ_FEM2MASC = ['vacía', 'llena', 'nueva', 'pequeña', 'larga', 'lenta', 'rápida', 'compartida', 'concurrente', 'idempotente',
                'fallida', 'normal', 'única', 'propia', 'distinta', 'completa', 'entrante', 'original', 'repetida',
                'protegida', 'pendiente', 'tipada', 'sencilla', 'sistemática', 'asíncrona', 'síncrona', 'cifrada', 'HTTP', 'bloqueada', 'activa', 'previa', 'propia', 'mínima', 'típica', 'pura', 'cerrada', 'abierta', 'enviada', 'siguiente', 'anterior', 'cruda', 'segura']


def fem_to_masc(sg: str, pl: str, rep_sg: str, rep_pl: str):
    """Reglas para un sustantivo femenino que pasa a uno masculino (la pila → el stack)."""
    for a, b in FEM2MASC_PL:
        add(a + r'\s+(\*\*)?' + pl, b + r' \1' + rep_pl)
    for a, b in FEM2MASC_SG:
        add(a + r'\s+(\*\*)?' + sg, b + r' \1' + rep_sg)
    add(pl, rep_pl)
    add(sg, rep_sg)
    # Concordancia de adjetivos ya con el término nuevo (el stack vacía → el stack vacío).
    for adj in ADJ_FEM2MASC:
        masc = adj[:-1] + 'o' if adj.endswith('a') else adj
        add(re.escape(rep_sg) + r'(\*\*)?\s+' + adj, rep_sg + r'\1 ' + masc)
        add(re.escape(rep_pl) + r'(\*\*)?\s+' + adj + 's', rep_pl + r'\1 ' + masc + 's')
    for a, b in [('otra', 'otro'), ('otras', 'otros')]:
        add(re.escape(rep_sg) + r' tras ' + a, rep_sg + ' tras ' + b)


# --- Frases largas primero ---------------------------------------------------------------
add(r'prueba de humo', 'smoke test')
add(r'pruebas de humo', 'smoke tests')
fem_to_masc('pila de llamadas', 'pilas de llamadas', 'call stack', 'call stacks')
fem_to_masc('pila de recursión', 'pilas de recursión', 'stack de recursión', 'stacks de recursión')
add(r'desbordamiento de pila', 'stack overflow')
add(r'desbordar la pila', 'desbordar el stack')
fem_to_masc('pila monótona', 'pilas monótonas', 'monotonic stack', 'monotonic stacks')
add(r'cola de prioridad', 'priority queue')
add(r'colas de prioridad', 'priority queues')
add(r'cola de mensajes', 'message queue')
add(r'colas de mensajes', 'message queues')
add(r'cola de tareas', 'task queue')
add(r'colas de tareas', 'task queues')
add(r'búsqueda binaria', 'binary search')
add(r'búsquedas binarias', 'binary searches')
add(r'dos punteros', 'two pointers')
add(r'ventana deslizante', 'sliding window')
add(r'ventanas deslizantes', 'sliding windows')
add(r'lista enlazada', 'linked list')
add(r'listas enlazadas', 'linked lists')
add(r'sumas? de prefijos', 'prefix sums')
add(r'orden topológico', 'topological sort')
add(r'manipulación de bits', 'bit manipulation')
add(r'tablas? hash', 'hash table')
add(r'mapas? hash', 'hash map')
add(r'árbol de prefijos', 'trie')
add(r'árbol binario de búsqueda \(BST\)', 'BST (binary search tree)')
add(r'árbol binario de búsqueda', 'BST')
add(r'algoritmos? voraz', 'algoritmo greedy')
add(r'algoritmos voraces', 'algoritmos greedy')
add(r'voraz', 'greedy')
add(r'voraces', 'greedy')
add(r'vuelta atrás', 'backtracking')
add(r'casos límite', 'edge cases')
add(r'caso límite', 'edge case')
add(r'diseño de sistemas', 'system design')
add(r'entrevista conductual', 'entrevista behavioral')
add(r'entrevistas conductuales', 'entrevistas behavioral')
add(r'ronda conductual', 'ronda behavioral')
add(r'preguntas conductuales', 'preguntas behavioral')
add(r'recolector de basura', 'garbage collector')
add(r'recolectores de basura', 'garbage collectors')
add(r'condición de carrera', 'race condition')
add(r'condiciones de carrera', 'race conditions')
add(r'bloqueo mutuo', 'deadlock')
add(r'interbloqueo', 'deadlock')
add(r'volcado de hilos', 'thread dump')
add(r'volcado del heap', 'heap dump')
add(r'balanceadores? de carga', 'load balancer')
add(r'balanceo de carga', 'load balancing')
add(r'limitador(es)? de (tasa|peticiones|velocidad)', 'rate limiter')
add(r'limitación de (tasa|peticiones|velocidad)', 'rate limiting')
add(r'trazas distribuidas', 'distributed tracing')
add(r'ID de traza', 'trace ID')
add(r'identificador de traza', 'trace ID')
add(r'proxy inverso', 'reverse proxy')
add(r'proxies inversos', 'reverse proxies')
add(r'puerta de enlace', 'gateway')
add(r'carga útil', 'payload')
add(r'marcas? de tiempo', 'timestamp')
add(r'punto único de fallo', 'single point of failure')
add(r'puntos únicos de fallo', 'single points of failure')
add(r'clave primaria', 'primary key')
add(r'claves primarias', 'primary keys')
add(r'clave foránea', 'foreign key')
add(r'claves foráneas', 'foreign keys')
add(r'clave-valor', 'key-value')
add(r'clave de partición', 'partition key')
add(r'clave de idempotencia', 'idempotency key')
add(r'integración continua(?! \(CI\))', 'integración continua (CI)')
add(r'revisión de código', 'code review')
add(r'revisiones de código', 'code reviews')
add(r'solicitud de extracción', 'pull request')
add(r'punto de interrupción', 'breakpoint')
add(r'puntos de interrupción', 'breakpoints')
add(r'tiempo de espera', 'timeout')
add(r'en tiempo de ejecución', 'en runtime')
add(r'almacenamiento en caché', 'caching')
add(r'dobles de prueba', 'test doubles')
add(r'doble de prueba', 'test double')
add(r'pruebas unitarias', 'unit tests')
add(r'prueba unitaria', 'unit test')
add(r'test unitario', 'unit test')
add(r'tests unitarios', 'unit tests')
add(r'de forma unitaria', 'con unit tests')
add(r'pruebas de integración', 'tests de integración')
add(r'entorno de pruebas', 'entorno de staging')
add(r'más pruebas', 'más tests')
add(r'las pruebas', 'los tests')
add(r'código bajo prueba', 'código bajo test')
add(r'entrega continua(?! \(CD\))', 'entrega continua (CD)')
add(r'marco de trabajo', 'framework')
add(r'marcos de trabajo', 'frameworks')
add(r'hilos virtuales', 'virtual threads')
add(r'hilo virtual', 'virtual thread')
add(r'hilo principal', 'main thread')
add(r'pool de hilos', 'thread pool')
add(r'grupo de hilos', 'thread pool')

# --- Estructuras de datos -------------------------------------------------------------------
fem_to_masc('pila', 'pilas', 'stack', 'stacks')
add(r'colas', 'queues')
add(r'cola', 'queue')
add(r'montículos?', 'heap')
add(r'montón', 'heap')

# --- Concurrencia y memoria -----------------------------------------------------------------
add(r'hilos', 'threads')
add(r'hilo', 'thread')
add(r'candados', 'locks')
add(r'candado', 'lock')
add(r'búfer', 'buffer')
add(r'búferes', 'buffers')

# --- Web y sistemas ---------------------------------------------------------------------------
fem_to_masc('petición', 'peticiones', 'request', 'requests')
fem_to_masc('cabecera', 'cabeceras', 'header', 'headers')
fem_to_masc('tubería', 'tuberías', 'pipeline', 'pipelines')
add(r'(?<!que )(?<!se )(la|una|cada|esta|esa|otra|cualquier|primera|segunda|tercera|misma|nueva|la misma) consulta', r'\1 query')
add(r'(las|unas|estas|esas|otras|muchas|varias|pocas|cientos de|miles de|millones de|menos|\d+) consultas', r'\1 queries')
add(r'consulta (SQL|lenta|inicial|adicional|parametrizada|DNS)', r'query \1')
add(r'consultas (SQL|lentas|parametrizadas|DNS|adicionales|parecidas|bien hechas|que)', r'queries \1')
add(r'consultas por segundo', 'queries por segundo')
add(r'reintentos', 'retries')
add(r'reintento', 'retry')
add(r'balanceadores', 'load balancers')
add(r'balanceador', 'load balancer')
add(r'cachés', 'caches')
add(r'caché', 'cache')
add(r'trazas', 'traces')
add(r'traza', 'trace')
add(r'rendimiento', 'performance')
add(r'enrutadores', 'routers')
add(r'enrutador', 'router')
add(r'cortafuegos', 'firewall')
add(r'latidos', 'heartbeats')
add(r'latido', 'heartbeat')
add(r'sondeo', 'polling')
add(r'manejadores', 'handlers')
add(r'manejador', 'handler')
add(r'contrapresión', 'backpressure')

# --- Oficio -------------------------------------------------------------------------------
add(r'despliegues', 'deploys')
add(r'despliegue', 'deploy')
for es, en in [('desplegar', 'deployar'), ('desplegarlo', 'deployarlo'), ('desplegarla', 'deployarla'),
               ('desplegarse', 'deployarse'), ('despliega', 'deploya'), ('despliegan', 'deployan'),
               ('desplieguen', 'deployen'), ('despliegues', 'deploys'), ('desplegado', 'deployado'),
               ('desplegada', 'deployada'), ('desplegamos', 'deployamos'), ('despliegas', 'deployas')]:
    add(es, en)
add(r'depurador', 'debugger')
fem_to_masc('depuración', 'depuraciones', 'debugging', 'debuggings')
for es, en in [('depurar', 'debuggear'), ('depura', 'debuggea'), ('depuran', 'debuggean'), ('depuras', 'debuggeas')]:
    add(es, en)
add(r'bibliotecas', 'librerías')
add(r'biblioteca estándar', 'librería estándar')
add(r'(?<!a la )(?<!de la )biblioteca', 'librería')
add(r'bucles', 'loops')
add(r'bucle', 'loop')
add(r'(?<!métodos )(?<!tipos )(?<!son )(?<!` )(?<!clases )(?<!funciones )(?<!structs )(?<!errores )(?<!` )genéricos', 'generics')
add(r'Genéricos', 'Generics', 0)


PER_FILE = {
    # Git: ramas, fusiones, arreglos. Fuera de git, «rama» suele ser la de un árbol o un if.
    'git': [
        ('ramas', 'branches'), ('rama', 'branch'),
        ('fusionarla', 'mergearla'), ('fusionarlo', 'mergearlo'), ('fusionar', 'mergear'), ('fusionas', 'mergeas'),
        ('fusiona', 'mergea'), ('fusionan', 'mergean'), ('fusionado', 'mergeado'), ('fusionada', 'mergeada'),
        ('fusionadas', 'mergeadas'), ('fusionados', 'mergeados'), ('fusionó', 'mergeó'), ('fusionamos', 'mergeamos'),
        ('commit de fusión', 'merge commit'), ('commits de fusión', 'merge commits'),
        ('la fusión', 'el merge'), ('una fusión', 'un merge'), ('fusión', 'merge'),
        ('el arreglo', 'el fix'), ('ese arreglo', 'ese fix'), ('un arreglo', 'un fix'), ('arreglo', 'fix'),
        ('etiquetas', 'tags'), ('etiqueta', 'tag'),
    ],
    'rust': [
        ('dueños', 'owners'), ('dueño', 'owner'), ('préstamos', 'borrows'), ('préstamo', 'borrow'),
        ('canales', 'channels'), ('canal', 'channel'),
    ],
    'go': [('canales', 'channels'), ('canal', 'channel')],
    'sistemas': [('seguidores', 'followers'), ('seguidor', 'follower')],
}
GIT_LINE = re.compile(r'\b(git|commit|commits|merge|PR|PRs|main|rebase|pull request|push|CI)\b')


def per_file_rules(name: str):
    key = name.split('.')[0]
    rules = []
    for k, pairs in PER_FILE.items():
        if key == k:
            for es, en in pairs:
                rules.append((re.compile(r'(?<!' + W + r')' + es + r'(?!' + W + r')', re.IGNORECASE), en))
    return rules


GIT_RULES = [(re.compile(r'(?<!' + W + r')' + es + r'(?!' + W + r')', re.IGNORECASE), en) for es, en in PER_FILE['git']]

POST = [
    # Glosas repetidas tras traducir: «stack (*stack*)», «rate limiter (rate limiter)».
    (re.compile(r'\b([\w-]+(?: [\w-]+){0,2}) \(\*?\1\*?\)', re.I), r'\1'),
    (re.compile(r'\*\*([\w-]+(?: [\w-]+){0,2})\*\* \(\*?\1\*?\)', re.I), r'**\1**'),
]


GLOSS = {
    'pila': 'stack', 'pilas': 'stacks', 'cola': 'queue', 'colas': 'queues', 'hilo': 'thread', 'hilos': 'threads',
    'petición': 'request', 'peticiones': 'requests', 'cabecera': 'header', 'cabeceras': 'headers', 'rama': 'branch',
    'ramas': 'branches', 'búsqueda binaria': 'binary search', 'dos punteros': 'two pointers',
    'ventana deslizante': 'sliding window', 'lista enlazada': 'linked list', 'listas enlazadas': 'linked lists',
    'montículo': 'heap', 'montón': 'heap', 'el montón': 'heap', 'candado': 'lock', 'despliegue': 'deploy',
    'depuración': 'debugging', 'bucle': 'loop', 'bucles': 'loops', 'caché': 'cache', 'rendimiento': 'performance',
    'recolector de basura': 'garbage collector', 'reintento': 'retry', 'reintentos': 'retries',
    'balanceador de carga': 'load balancer', 'fusión': 'merge', 'pila de llamadas': 'call stack',
    'cola de prioridad': 'priority queue', 'tubería': 'pipeline', 'consulta': 'query', 'traza': 'trace',
    'trazas': 'traces', 'genéricos': 'generics', 'canal': 'channel', 'canales': 'channels', 'dueño': 'owner',
    'préstamo': 'borrowing', 'condición de carrera': 'race condition', 'casos límite': 'edge cases',
    'caso límite': 'edge case', 'arreglo': 'fix', 'voraz': 'greedy', 'etiqueta': 'tag', 'etiquetas': 'tags',
    'propiedad': 'ownership', 'limitador de peticiones': 'rate limiter', 'limitación de peticiones': 'rate limiting',
}
ZW = '\u200b'


def zw(s: str) -> str:
    return ' '.join(w[0] + ZW + w[1:] if w else w for w in s.split(' '))


def protect_glosses(p: str) -> str:
    for es in sorted(GLOSS, key=len, reverse=True):
        en = GLOSS[es]
        # «(la pila)», «(*pila*)»: la glosa en español se queda.
        p = re.sub(r'\((\*?)((?:la |el |las |los |una |un )?)(' + es + r')(\*?)\)',
                   lambda m: '(' + m.group(1) + m.group(2) + zw(m.group(3)) + m.group(4) + ')', p, flags=re.I)
        # «Pila (stack)» → «Stack (pila)»: el término de trabajo delante, la glosa en español detrás.
        p = re.sub(r'(?<![\wáéíóúñ])(' + es + r')(\*\*)? \((\*?)(' + re.escape(en) + r'|' + re.escape(en) + r's)(\*?)\)',
                   lambda m: cap(m.group(4), m.group(1)) + (m.group(2) or '') + ' (' + m.group(3) + zw(m.group(1).lower()) + m.group(5) + ')',
                   p, flags=re.I)
    return p


def translate(text: str, rules) -> str:
    # Protege el código en línea.
    parts = re.split(r'(`[^`]*`)', text)
    out = []
    for p in parts:
        if p.startswith('`') and p.endswith('`') and len(p) > 1:
            out.append(p)
            continue
        p = protect_glosses(p)
        for rx, rep in rules:
            def sub(m, rep=rep):
                return cap(m.expand(rep), m.group(0))
            p = rx.sub(sub, p)
        for rx, rep in POST:
            p = rx.sub(rep, p)
        out.append(p.replace(ZW, ''))
    return ''.join(out)


def rules_for(name: str, line: str):
    rules = per_file_rules(name) + R
    if not name.startswith('git') and GIT_LINE.search(line):
        rules = GIT_RULES + rules
    return rules


def do_md(path: Path) -> str:
    lines = path.read_text().split('\n')
    fence = None
    for i, line in enumerate(lines):
        m = re.match(r'^\s*```(\w*)', line)
        if m:
            fence = None if fence is not None else (m.group(1) or 'code')
            continue
        if fence is not None and fence != 'prose':
            continue
        if line.startswith('=== '):
            continue
        lines[i] = translate(line, rules_for(path.name, line))
    return '\n'.join(lines)


STR = re.compile(r"'((?:[^'\\\n]|\\.)*)'")


def looks_like_code(s: str) -> bool:
    if ' ' not in s and re.search(r'[-_/.=()]', s):
        return True  # ids, nombres de rama, expresiones
    if re.match(r'^[\w.]+\(.*\)$', s) or s[:1] in '"[{(' or re.match(r'^\d', s) or s.startswith(('git ', '$ ')):
        return True
    return False


def do_ts(path: Path) -> str:
    """Recorre el archivo carácter a carácter: traduce strings '...' con prosa; salta `templates` y comentarios."""
    src = path.read_text()
    out, i, n = [], 0, len(src)
    line_start = 0
    while i < n:
        c = src[i]
        if c == '\n':
            line_start = i + 1
        if src.startswith('//', i):
            j = src.find('\n', i)
            j = n if j < 0 else j
            out.append(src[i:j]); i = j
            continue
        if c == '`':
            j = i + 1
            while j < n and src[j] != '`':
                j += 2 if src[j] == '\\' else 1
            out.append(src[i:j + 1]); i = j + 1
            continue
        if c == '"':
            j = i + 1
            while j < n and src[j] != '"' and src[j] != '\n':
                j += 2 if src[j] == '\\' else 1
            out.append(src[i:j + 1]); i = j + 1
            continue
        if c == "'":
            j = i + 1
            while j < n and src[j] != "'" and src[j] != '\n':
                j += 2 if src[j] == '\\' else 1
            body = src[i + 1:j]
            line_end = src.find('\n', i)
            line = src[line_start:line_end if line_end >= 0 else n]
            if not looks_like_code(body):
                body = translate(body, rules_for(path.name, line))
            out.append("'" + body + "'"); i = j + 1
            continue
        out.append(c); i += 1
    return ''.join(out)


def main():
    dry = '--dry' in sys.argv
    changed = 0
    for f in FILES:
        if not f.exists():
            continue
        old = f.read_text()
        new = do_md(f) if f.suffix == '.md' else do_ts(f)
        if new != old:
            changed += 1
            if not dry:
                f.write_text(new)
            print(f'{f.relative_to(ROOT)}: modificado')
    print(f'{changed} archivos')


if __name__ == '__main__':
    main()
