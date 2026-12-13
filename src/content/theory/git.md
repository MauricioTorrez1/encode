=== git-first ===

## El problema que resuelve Git

¿Alguna vez guardaste archivos como `trabajo_final.docx`, `trabajo_final_v2.docx`, `trabajo_final_DEFINITIVO.docx`? Git resuelve eso, y mucho más:

- Guarda **todo el historial** de tu proyecto: qué cambió, cuándo, quién y por qué.
- Te deja **volver atrás** si algo se rompe.
- Permite que **muchas personas** trabajen en el mismo código sin pisarse.

Es la herramienta que usan prácticamente todos los equipos de software del mundo. **GitHub**, **GitLab** y **Bitbucket** son servicios web para alojar repositorios Git y colaborar; Git en sí funciona en tu ordenador, sin internet.

---

## Commits: fotos del proyecto

Un **commit** es una **instantánea** de todos tus archivos en un momento dado, con un mensaje que explica qué hiciste. El historial es una cadena de commits, cada uno apuntando al anterior:

```text
(A) ← (B) ← (C)   ← el más reciente
"inicio"  "añade login"  "arregla bug"
```

Cada commit tiene un identificador único (un **hash**) como `a3f9c21`.

---

## Las tres zonas

Esta es la idea más importante de Git. Tus cambios pasan por tres zonas:

```text
 Directorio      Staging          Repositorio
 de trabajo      (index)          (.git)
 ┌─────────┐ add ┌─────────┐ commit ┌─────────┐
 │ editas  │────►│ preparas│──────►│ guardas │
 └─────────┘     └─────────┘       └─────────┘
```

1. **Directorio de trabajo**: tus archivos, tal como los editas.
2. **Staging** (área de preparación): lo que **irá** en el próximo commit. Es como meter cosas en una caja antes de cerrarla.
3. **Repositorio**: la historia de commits, guardada en la carpeta oculta `.git`.

> ¿Por qué el paso intermedio? Porque a veces cambias 5 archivos pero quieres hacer 2 commits distintos, cada uno con su sentido.

---

## Tu primer repositorio

```bash
mkdir proyecto && cd proyecto
git init                         # crea la carpeta .git
echo "# Mi proyecto" > README.md
git status                       # README.md aparece como «untracked»
git add README.md                # lo mete en staging
git commit -m "Primer commit"    # guarda la instantánea
git log --oneline                # ver el historial
```

```text
a3f9c21 (HEAD -> main) Primer commit
```

La primera vez, Git te pedirá tu nombre y email (aparecerán en cada commit):

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

---

## Resumen

- Git guarda el historial de tu proyecto como una cadena de **commits**.
- Tres zonas: **trabajo → staging → repositorio**.
- `git init`, `git status`, `git add`, `git commit -m "..."`, `git log`.

> Practica en el simulador: escribe los comandos igual que en una terminal real y mira cómo cambia el grafo de commits.

=== git-stage ===

## La idea: preparar con cuidado

Imagina que arreglaste un bug y, de paso, empezaste una funcionalidad nueva que aún no está lista. Con el **staging** puedes guardar **solo** el fix en un commit y dejar lo demás para después.

Cada archivo está en uno de estos estados:

```text
 untracked ──add──► staged ──commit──► committed
                       ▲                   │
                       └──add── modified ◄─┘ (editas)
```

- **Untracked**: archivo nuevo que Git aún no sigue.
- **Modified**: cambió desde el último commit, pero no está preparado.
- **Staged**: preparado para el próximo commit.
- **Committed**: guardado.

---

## Leer git status

`git status` es tu brújula. Úsalo constantemente:

```text
On branch main
Changes to be committed:          ← en staging
        modified:   app.py

Changes not staged for commit:    ← modificado, sin preparar
        modified:   config.py

Untracked files:                  ← nuevos, sin seguir
        notas.txt
```

```bash
git add app.py           # prepara un archivo concreto
git add .                # prepara todo lo de esta carpeta
git add -p               # elige trozo a trozo qué preparar
git diff                 # qué cambió y NO está preparado
git diff --staged        # qué está preparado
```

---

## .gitignore: lo que nunca debe subirse

Algunos archivos no deben entrar nunca en el repositorio: dependencias descargadas, archivos compilados, configuraciones locales y, sobre todo, **secretos**. Se listan en un archivo `.gitignore`:

```text
node_modules/
.venv/
__pycache__/
*.log
.env
dist/
```

!> Si subes una contraseña o clave de API a un repositorio, considérala **comprometida** aunque luego la borres: sigue en el historial. Hay que revocarla y crear una nueva.

---

## Resumen

- Estados: untracked → staged → committed (y modified cuando editas).
- `git status` siempre; `git add archivo` o `git add .`.
- `git diff` (sin preparar) y `git diff --staged` (preparado).
- `.gitignore` para dependencias, compilados y secretos.

=== git-log ===

## La idea: leer la historia

El historial responde preguntas como «¿cuándo se rompió esto?», «¿por qué alguien cambió esta línea?» o «¿qué hice ayer?».

```bash
git log                          # historial completo
git log --oneline                # una línea por commit
git log --oneline --graph --all  # con dibujo de ramas
git log -5                       # los 5 últimos
git log --author="Ana"           # filtrar por autor
git log -- archivo.py            # commits que tocaron un archivo
```

```text
c41e7a2 (HEAD -> main) Arregla el cálculo del IVA
8b20f13 Añade carrito de compra
a3f9c21 Primer commit
```

---

## Ver qué cambió

```bash
git show c41e7a2          # cambios de un commit concreto
git diff a3f9c21 c41e7a2  # diferencias entre dos commits
git blame app.py          # quién cambió cada línea y en qué commit
```

`git diff` muestra las líneas quitadas con `-` y las añadidas con `+`:

```text
- total = precio * 1.16
+ total = precio * 1.21
```

> `git blame` no es para culpar a nadie: es para encontrar el **commit** y su mensaje, que te explicará el porqué del cambio.

---

## HEAD y las referencias relativas

**HEAD** es un puntero que indica «dónde estás ahora», normalmente el último commit de tu branch.

```text
a3f9c21 ← 8b20f13 ← c41e7a2
HEAD~2     HEAD~1     HEAD
```

- `HEAD~1` (o `HEAD^`) es el commit anterior; `HEAD~3`, tres atrás.
- Puedes usar un **prefijo** del hash (7 caracteres bastan) o el nombre de una branch.

---

## Corregir el último commit

¿Te equivocaste en el mensaje del último commit u olvidaste un archivo? Mientras **no lo hayas compartido**, puedes corregirlo:

```bash
git add archivo_olvidado.py
git commit --amend -m "Mensaje corregido"
```

!> `--amend` **reescribe** el commit (crea uno nuevo con otro hash). Si ya lo subiste y otros lo descargaron, no lo uses: crea un commit nuevo.

---

## Resumen

- `git log --oneline --graph --all` para ver la historia.
- `git show`, `git diff`, `git blame` para entender cambios.
- `HEAD` es dónde estás; `HEAD~n` va n commits atrás.
- `git commit --amend` corrige el último commit **no compartido**.

=== git-undo ===

## La idea: deshacer depende de dónde está el error

«Deshacer» en Git tiene distintos comandos según **en qué zona** está lo que quieres deshacer. Este mapa te salvará muchas veces:

| Situación | Comando |
|---|---|
| Rompí un archivo y no lo he preparado | `git restore archivo` |
| Preparé algo por error | `git restore --staged archivo` |
| El último commit sobra (no compartido) | `git reset` |
| Un commit ya compartido es erróneo | `git revert` |

---

## restore: el directorio y el staging

```bash
git restore app.py            # descarta los cambios de app.py
git restore --staged app.py   # lo saca del staging (conserva los cambios)
```

!> `git restore archivo` **borra tus cambios** sin papelera. Si dudas, guárdalos primero con `git stash`.

---

## reset: mover la branch hacia atrás

`git reset` mueve tu branch a un commit anterior. Las tres variantes deciden qué pasa con los cambios de los commits que «quitas»:

```text
              repositorio   staging    archivos
--soft         atrás         intactos   intactos
--mixed (def.) atrás         vaciado    intactos
--hard         atrás         vaciado    BORRADOS
```

```bash
git reset --soft HEAD~1   # deshace el commit; cambios quedan preparados
git reset HEAD~1          # deshace el commit; cambios sin preparar
git reset --hard HEAD~1   # deshace el commit y TIRA los cambios
```

> Uso típico de `--soft`: hiciste 3 commits pequeños y quieres juntarlos en uno. `git reset --soft HEAD~3` y luego un solo `git commit`.

---

## revert: deshacer sin reescribir la historia

Si el commit erróneo **ya está en el servidor** y tus compañeros lo tienen, no reescribas la historia: crea un commit nuevo que **invierte** sus cambios.

```text
antes:   A ── B ── C(malo)
revert:  A ── B ── C ── C'   (C' deshace C)
```

```bash
git revert c41e7a2
```

Así nadie tiene que reconciliar su copia. Es la forma segura de deshacer en branches compartidas como `main`.

---

## Resumen

- `restore` para el directorio de trabajo y el staging.
- `reset` (`--soft`, `--mixed`, `--hard`) para commits **locales**.
- `revert` para commits **compartidos**: no reescribe la historia.

?> pregunta clásica: «¿diferencia entre reset y revert?». Reset mueve la branch (reescribe historia); revert añade un commit que deshace otro (historia intacta).

=== git-branch ===

## La idea: universos paralelos

Una **branch** te permite trabajar en algo nuevo **sin tocar** la versión estable. Si el experimento sale bien, lo integras; si no, lo tiras.

Por dentro, una branch es solo un **puntero móvil a un commit**: un archivo con 40 caracteres. Por eso crear branches en Git es instantáneo y gratis.

```text
              main
               ↓
A ── B ── C ── D
           \
            E ── F
                 ↑
            feature/login
```

`main` y `feature/login` comparten la historia hasta `C` y luego divergen.

---

## Comandos básicos

```bash
git branch                       # lista las ramas (* = la actual)
git switch -c feature/login      # crea una rama y cambia a ella
git switch main                  # vuelve a main
git branch -d feature/login      # borra una rama ya fusionada
git branch -m nuevo-nombre       # renombra la rama actual
```

`git checkout` hace lo mismo que `switch` (y más cosas); `switch` se creó para que fuera más claro.

---

## Qué pasa al cambiar de branch

1. **HEAD** pasa a apuntar a la otra branch.
2. Git reescribe tus archivos para que coincidan con el último commit de esa branch.
3. Los commits nuevos avanzan **solo** la branch en la que estás.

!> Si tienes cambios sin guardar que chocan con la otra branch, Git no te deja cambiar. Haz commit, o guárdalos temporalmente con `git stash`.

---

## Buenas prácticas

- **Una branch por tarea**: `feature/carrito`, `fix/login-timeout`, `docs/readme`.
- **Branches cortas**: cuanto más vive una branch, más difícil es mergearla.
- **Actualízala a menudo** con los cambios de `main`.
- Borra las branches mergeadas para no acumular basura.

---

## Resumen

- Una branch = un puntero móvil a un commit.
- `git switch -c nueva`, `git switch rama`, `git branch -d rama`.
- Los commits avanzan solo la branch actual.
- Branches cortas, una por tarea.

=== git-merge ===

## La idea: juntar dos caminos

Cuando tu branch está lista, **mergeas** sus cambios en otra (normalmente en `main`). Desde la branch de destino:

```bash
git switch main
git merge feature/login
```

Hay dos situaciones posibles.

---

## Fast-forward: solo avanzar

Si `main` no ha cambiado desde que creaste tu branch, Git solo **mueve el puntero** hacia delante. No se crea ningún commit nuevo.

```text
antes:  A ── B           (main)
              \
               C ── D    (feature)

después: A ── B ── C ── D   (main, feature)
```

---

## Merge commit: unir dos historias

Si **ambas** branches avanzaron, Git crea un **merge commit** con dos padres:

```text
antes:  A ── B ── E          (main)
              \
               C ── D        (feature)

después: A ── B ── E ── M    (main)
              \        /
               C ── D
```

Si los cambios tocan archivos o zonas distintas, Git los combina solo.

---

## Conflictos

Si las dos branches cambiaron **las mismas líneas**, Git no sabe con cuál quedarse y te lo pregunta: es un **conflicto**. Marca el archivo así:

```text
<<<<<<< HEAD
precio = 10
=======
precio = 12
>>>>>>> feature/precios
```

- Entre `<<<<<<<` y `=======`: tu versión (la branch actual).
- Entre `=======` y `>>>>>>>`: la versión de la otra branch.

Para resolverlo:

1. Edita el archivo y deja **el resultado correcto** (puede ser una, otra o una mezcla), **borrando las marcas**.
2. `git add archivo` para marcarlo como resuelto.
3. `git commit` para terminar el merge.

¿Te arrepientes? `git merge --abort` vuelve a como estabas.

> Los conflictos no son errores: son Git pidiéndote que decidas algo que solo una persona puede decidir.

---

## Resumen

- `git merge rama` desde la branch destino.
- **Fast-forward** si el destino no avanzó; **merge commit** si ambos avanzaron.
- Conflicto: edita, quita las marcas, `git add`, `git commit` (o `git merge --abort`).

=== git-rebase ===

## La idea: reescribir sobre una base nueva

Estás en tu branch y `main` avanzó. En vez de mergear (merge commit), **rebase** **re-aplica** tus commits encima del último `main`, como si hubieras empezado tu trabajo justo ahora:

```text
antes:
A ── B ── E          (main)
      \
       C ── D        (feature)

git switch feature
git rebase main

después:
A ── B ── E          (main)
           \
            C' ── D' (feature)
```

El resultado es una historia **lineal**, sin merge commit. Luego, al hacer merge en `main`, es un fast-forward.

---

## Los commits cambian de identidad

`C'` y `D'` tienen el **mismo contenido y mensaje** que `C` y `D`, pero **otro hash**: son commits nuevos, porque su padre es distinto.

Eso es lo que hace a rebase peligroso en una situación concreta.

!> **Regla de oro**: no hagas rebase de commits que ya has **publicado** y que otras personas usan. Reescribirías su historia y tendrían que arreglar su copia a mano.

Rebase sí es perfecto para **tu branch local**, antes de compartirla o antes de abrir un pull request.

---

## Rebase interactivo: limpiar antes de compartir

```bash
git rebase -i HEAD~4
```

Abre una lista de tus últimos 4 commits y te deja:

- **squash**: juntar varios commits en uno («arregla typo» dentro de «añade login»).
- **reword**: cambiar un mensaje.
- **drop**: eliminar un commit.
- reordenar commits.

---

## ¿Merge o rebase?

| | Merge | Rebase |
|---|---|---|
| Historia | Real, con bifurcaciones | Lineal y limpia |
| Reescribe commits | No | Sí |
| Seguro en branches compartidas | Sí | No |
| Uso típico | Integrar en `main` | Actualizar tu branch local |

Muchos equipos combinan ambos: **rebase** para mantener su branch al día y **merge** (o *squash merge*) para integrar en `main`.

?> pregunta frecuente: «¿cuándo usarías rebase y cuándo merge?». Menciona la regla de oro.

=== git-pick ===

## Tres herramientas pequeñas

Además de commits, branches y merges, hay tres comandos que te sacan de apuros a diario.

---

## cherry-pick: copiar un commit suelto

Arreglaste un bug en tu branch de desarrollo, pero ese fix hace falta **ya** en producción, sin traer todo lo demás. `cherry-pick` copia **un commit concreto** a la branch actual:

```text
main:     A ── B
feature:  A ── C ── D(fix) ── E

git switch main
git cherry-pick D

main:     A ── B ── D'
```

```bash
git cherry-pick a3f9c21
```

Igual que en rebase, `D'` tiene el mismo cambio pero otro hash.

---

## stash: el cajón temporal

Estás a mitad de algo y te piden arreglar un bug urgente en otra branch. No quieres hacer commit de trabajo a medias. `stash` **aparta** tus cambios y deja el directorio limpio:

```bash
git stash            # guarda los cambios y limpia
git switch hotfix    # atiendes lo urgente
git switch -         # vuelves
git stash pop        # recuperas tus cambios
git stash list       # ver lo guardado
```

> Ponle nombre para recordarlo: `git stash push -m "login a medias"`.

---

## tag: marcar versiones

Un **tag** es un nombre fijo para un commit, normalmente una versión publicada. A diferencia de una branch, **nunca se mueve**.

```bash
git tag v1.0.0                       # etiqueta ligera
git tag -a v1.0.0 -m "Primera versión"  # etiqueta anotada (recomendada)
git push origin v1.0.0               # las etiquetas se suben aparte
```

El **versionado semántico** (`MAYOR.MENOR.PARCHE`): sube el MAYOR si rompes compatibilidad, el MENOR si añades funciones y el PARCHE si solo corriges errores.

---

## Resumen

- `cherry-pick`: copiar un commit concreto a otra branch.
- `stash` / `stash pop`: apartar cambios a medias.
- `tag`: nombre fijo para una versión; versionado semántico.

=== git-remote ===

## La idea: una copia en la nube

Hasta ahora todo era local. Para colaborar, el repositorio también vive en un servidor (GitHub, GitLab…). Esa copia se llama **remoto**, y por convención se llama **origin**.

```text
 Tu ordenador                  GitHub (origin)
 ┌───────────┐   push   ►     ┌───────────┐
 │ main      │                │ main      │
 │ origin/main│  ◄ fetch/pull │           │
 └───────────┘                └───────────┘
```

`origin/main` es tu **copia local de cómo estaba** `main` en el servidor la última vez que preguntaste.

---

## Los comandos

```bash
git clone https://github.com/usuario/proyecto.git  # descarga todo
git remote -v                     # ver los remotos configurados
git push -u origin main           # subir (la 1.ª vez, con -u)
git push                          # subidas siguientes
git fetch                         # descargar novedades SIN tocar tu trabajo
git pull                          # fetch + merge
git pull --rebase                 # fetch + rebase (historia lineal)
```

- **fetch** es seguro: solo actualiza `origin/main`; luego decides qué hacer.
- **pull** descarga e integra de una vez.

---

## Push rechazado

Si alguien subió cambios que tú no tienes, tu push se **rechaza**:

```text
 ! [rejected]   main -> main (fetch first)
hint: Updates were rejected because the remote contains work
hint: that you do not have locally.
```

La solución: primero integra sus cambios y luego sube.

```bash
git pull --rebase
git push
```

!> Nunca uses `git push --force` en una branch compartida para «resolverlo»: borrarías el trabajo de tus compañeros. En tu propia branch, tras un rebase, usa `--force-with-lease`, que falla si alguien más subió algo.

---

## Resumen

- **origin** es el remoto; `origin/main` es tu copia local de su estado.
- `clone`, `fetch`, `pull`, `push`.
- Push rechazado → `git pull --rebase` y vuelve a hacer push.
- Nunca `--force` en branches compartidas.

=== git-flow ===

## La idea: cómo trabaja un equipo

Git es la herramienta; el **flujo de trabajo** son las reglas que el equipo acuerda para usarla. El más común hoy es el **GitHub flow** con **pull requests**.

Un **pull request** (PR, o *merge request* en GitLab) es una propuesta: «he hecho estos cambios en mi branch, ¿los integramos en `main`?». Abre una conversación donde el equipo revisa el código y la CI ejecuta los tests.

---

## El ciclo de un PR

1. Actualiza `main` y crea una branch: `git switch -c feature/buscador`.
2. Haz commits pequeños y súbelos: `git push -u origin feature/buscador`.
3. Abre el PR en GitHub con una **descripción clara**: qué cambia, por qué y cómo probarlo.
4. La **CI** ejecuta tests y linters automáticamente.
5. Compañeros **revisan** el código y comentan.
6. Corriges lo necesario con nuevos commits.
7. Con aprobación y CI en verde, se **mergea**.
8. Se borra la branch.

---

## Formas de mergear un PR

- **Merge commit**: conserva todos los commits y añade uno de merge.
- **Squash and merge**: junta todos los commits del PR en **uno solo** en `main`. Historia limpia: un commit por funcionalidad.
- **Rebase and merge**: pone los commits encima de `main` sin merge commit.

---

## Otros modelos

- **Trunk-based development**: branches que viven horas, integración constante en `main`, y **feature flags** para ocultar lo que no está terminado. Lo usan Google y muchas empresas grandes.
- **Git Flow**: branches `develop`, `release/*` y `hotfix/*`. Más pesado; encaja con versiones planificadas (apps móviles, software instalable).

**Proteger `main`**: configura el repositorio para exigir PR, al menos una aprobación y CI en verde antes de mergear.

---

## Revisar código bien

- Revisa la **lógica y el diseño**, no solo el estilo (de eso se encarga el linter).
- Sé **concreto y amable**: «¿Qué pasa si la lista llega vacía?» en lugar de «esto está mal».
- Distingue lo **bloqueante** de lo **opcional** (marca lo menor con *nit:*).
- PRs **pequeños**: menos de 400 líneas se revisan mucho mejor.

?> en entrevistas te pueden preguntar cómo es tu flujo de trabajo en equipo o qué miras al revisar un PR. Tener una respuesta ordenada transmite experiencia.

=== git-commits ===

## La idea: un historial que se pueda leer

Dentro de seis meses, alguien (probablemente tú) leerá el historial para entender por qué se cambió algo. Un buen historial es **documentación gratuita**; uno malo («cambios», «fix», «asdf») no sirve de nada.

---

## Commits atómicos

Un commit debe contener **un solo cambio lógico**, completo, que compile y pase los tests.

- ✗ «Añade login, arregla el footer y actualiza dependencias»
- ✓ Tres commits separados.

Ventajas: es fácil de revisar, de revertir sin efectos secundarios y de encontrar con `git bisect`.

> Si no puedes describir el commit en una frase sin usar «y», probablemente son varios.

---

## Un buen mensaje

```text
Corrige el redondeo del total en el carrito

El total se calculaba con float y daba 19.999999 en
algunos casos. Ahora se trabaja en céntimos enteros.

Closes #142
```

1. **Resumen** de máximo ~50 caracteres, en **imperativo** («Corrige», no «Corregido» ni «Corrigiendo»).
2. Línea en blanco.
3. **Cuerpo** opcional explicando el **porqué** (el qué ya lo dice el código).
4. Referencia a la incidencia si existe.

---

## Conventional Commits

Muchos equipos usan un formato estándar que permite generar *changelogs* y versiones automáticamente:

```text
feat(carrito): permite aplicar cupones
fix: evita la división por cero en la media
docs: explica la instalación en Windows
refactor(api): extrae la validación a un módulo
test: añade casos para fechas vacías
chore: actualiza dependencias
feat!: cambia el formato de respuesta de /usuarios
```

El `!` indica un **cambio incompatible**: en versionado semántico implica subir la versión mayor.

---

## Resumen

- Un commit = un cambio lógico completo.
- Resumen corto en imperativo + cuerpo con el porqué.
- **Conventional Commits**: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`; `!` para cambios incompatibles.

=== git-rescue ===

## La idea: Git casi nunca pierde nada

¿Hiciste un `reset --hard` por error? ¿Borraste una branch? Calma: aunque un commit deje de verse en el historial, **sigue existiendo** dentro de `.git` durante semanas. Solo hay que encontrarlo.

---

## reflog: el diario de a dónde fuiste

`git reflog` registra **cada movimiento de HEAD** en tu repositorio: commits, cambios de branch, resets, rebases…

```text
$ git reflog
8b20f13 HEAD@{0}: reset: moving to HEAD~1
c41e7a2 HEAD@{1}: commit: trabajo importante
8b20f13 HEAD@{2}: commit: añade carrito
```

El commit «trabajo importante» (`c41e7a2`) ya no está en `git log`, pero sí aquí. Para volver:

```bash
git reset --hard HEAD@{1}       # vuelve a donde estabas
# o, si prefieres no mover tu rama:
git branch rescate c41e7a2      # crea una rama en ese commit
```

> El reflog es **local** (no se sube al servidor) y se limpia pasados unos 90 días.

---

## bisect: ¿qué commit rompió esto?

Algo funcionaba en la versión 1.0 y hoy no. Entre medias hay 500 commits. `git bisect` hace una **binary search**: te lleva al commit del medio, tú dices si está bien o mal, y repite descartando la mitad cada vez.

```bash
git bisect start
git bisect bad              # el commit actual tiene el bug
git bisect good v1.0        # esta versión funcionaba
# Git te sitúa en un commit intermedio: pruébalo
git bisect good             # o: git bisect bad
# ... repite unas 9 veces (log₂ 500 ≈ 9)
git bisect reset            # vuelve a tu rama
```

Incluso puedes automatizarlo con un script de test: `git bisect run pytest tests/test_carrito.py`.

---

## Situaciones de emergencia

| Problema | Solución |
|---|---|
| Reset --hard por error | `git reflog` + `git reset --hard HEAD@{n}` |
| Borré una branch sin mergear | `git reflog`, busca su último commit, `git branch nombre <hash>` |
| Commit en la branch equivocada | `git cherry-pick` en la correcta + `git reset` en la errónea |
| Subí un secreto | Revócalo **ya**; luego limpia el historial |
| Rebase que salió mal | `git rebase --abort`, o `git reflog` si ya terminó |

---

## Resumen

- `git reflog` muestra todos los movimientos de HEAD: tu red de seguridad.
- Recupera con `git reset --hard HEAD@{n}` o creando una branch en el hash.
- `git bisect` encuentra el commit que introdujo un bug por binary search.

?> contar en una entrevista cómo usaste `git bisect` o `reflog` para resolver un problema real demuestra dominio de Git más allá de lo básico.
