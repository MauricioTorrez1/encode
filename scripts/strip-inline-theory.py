"""Elimina la teoría en línea de las lecciones que ya tienen teoría en src/content/theory/<ruta>.md.

Uso: python3 scripts/strip-inline-theory.py <ruta>   (p. ej. fund)
"""
import re
import sys

name = sys.argv[1]
ts_path = f'src/content/tracks/{name}.ts'
md = open(f'src/content/theory/{name}.md').read()
ids = set(re.findall(r'^=== ([\w-]+) ===', md, re.M))
src = open(ts_path).read()
out, i, stripped = [], 0, 0
pat = re.compile(r"lesson\('([\w-]+)', '((?:\\'|[^'])*)', `")
while True:
    m = pat.search(src, i)
    if not m:
        out.append(src[i:])
        break
    start = m.end() - 1          # posición de la comilla invertida inicial
    j = start + 1
    while True:                  # buscar la comilla invertida de cierre (no escapada)
        if src[j] == '\\':
            j += 2
            continue
        if src[j] == '`':
            break
        j += 1
    if m.group(1) in ids:
        out.append(src[i:start] + "''")
        stripped += 1
    else:
        out.append(src[i:j + 1])
    i = j + 1
open(ts_path, 'w').write(''.join(out))
print(f'{name}: {stripped} de {len(ids)} lecciones sin teoría en línea')
