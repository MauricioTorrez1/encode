"""Conecta src/content/theory/<ruta>.md con src/content/tracks/<ruta>.ts mediante withTheory.

Uso: python3 scripts/hook-theory.py <ruta>
"""
import re
import sys

name = sys.argv[1]
p = f'src/content/tracks/{name}.ts'
s = open(p).read()
if 'withTheory' in s:
    sys.exit(f'{name}: ya conectada')
m = re.search(r"import \{([^}]*)\} from '\.\./dsl'", s)
names = sorted({x.strip() for x in m.group(1).split(',') if x.strip()} | {'withTheory'})
s = s.replace(m.group(0), f"import theory from '../theory/{name}.md?raw'\nimport {{ {', '.join(names)} }} from '../dsl'")
s = re.sub(r"export default track\(", "export default withTheory(track(", s, count=1)
s = s.rstrip()
assert s.endswith('])'), 'el archivo debe terminar en ])'
s = s[:-2] + ']), theory)\n'
open(p, 'w').write(s)
print(f'{name}: teoría conectada')
