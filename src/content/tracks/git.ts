import theory from '../theory/git.md?raw'
import { ask, git, lesson, match, mc, order, tf, track, unit, withTheory } from '../dsl'
import type { GitSim } from '../../git/engine'

const base = ['git init', 'echo "v1" > app.txt', 'git add .', 'git commit -m "inicio"']
const parents = (g: GitSim) => g.commits.get(g.headId()!)?.parents.length ?? 0
const withBranch = [
  ...base, 'git switch -c feature', 'echo "f" > f.txt', 'git add .', 'git commit -m "feature"', 'git switch main',
]
const clone = (url = 'https://github.com/u/p.git') => ['@remote-commit main "inicio" README.md "hola"', `git clone ${url}`]

export default withTheory(track('git', 'bash', [
  unit('git1', 'Lo esencial', 'basico', 'Crear un repositorio, preparar cambios, leer el historial y deshacer errores.', [
    lesson('git-first', 'Tu primer repositorio', '', [
      git('Inicializa un repositorio nuevo.', [], ['git init'], (g) => g.inited, 'El comando es `git init`.'),
      git('Hay un archivo `README.md` sin seguimiento. Añádelo y haz un commit con el mensaje «inicio».',
        ['git init', 'echo "hola" > README.md'], ['git add README.md', 'git commit -m "inicio"'],
        (g) => g.count() === 1 && g.clean() && g.msgs()[0] === 'inicio', 'Primero `git add`, después `git commit -m "mensaje"`.'),
      mc('¿Qué crea `git init`?', ['Una carpeta oculta `.git` con toda la historia del proyecto', 'Un repositorio en GitHub', 'Un archivo `README.md`', 'Una copia de seguridad en la nube'], 'Git es local: no necesita servidor. GitHub es un servicio aparte para alojar repositorios remotos.'),
      order('Ordena el flujo básico para guardar un cambio', ['Editar los archivos', '`git add` para preparar los cambios', '`git commit -m "mensaje"` para guardarlos']),
      match('Empareja cada zona con su descripción', [
        ['Directorio de trabajo', 'Los archivos que editas'],
        ['Staging (index)', 'Lo que irá en el próximo commit'],
        ['Repositorio', 'La historia de commits ya guardada'],
      ]),
      ask('¿Qué comando muestra qué archivos han cambiado y cuáles están preparados?', ['git status'], '`git status` es el comando que más usarás: úsalo constantemente.'),
      tf('Git necesita conexión a internet para hacer commits.', false, 'Los commits son locales. Solo hace falta red al sincronizar con un remoto (`push`, `pull`, `fetch`).'),
    ]),

    lesson('git-stage', 'Staging y estados', '', [
      git('Modificaste `app.txt` y creaste `notas.txt`. Haz commit **solo** de `app.txt`; `notas.txt` debe quedar sin seguimiento.',
        [...base, 'echo "v2" > app.txt', 'echo "borrador" > notas.txt'], ['git add app.txt', 'git commit -m "actualiza app"'],
        (g) => g.count() === 2 && g.untracked().includes('notas.txt') && g.modified().length === 0, 'Añade el archivo por su nombre en lugar de usar `git add .`.'),
      git('Hay cambios en `app.txt` y un archivo nuevo. Prepáralos todos y haz commit.',
        [...base, 'echo "v2" > app.txt', 'echo "x" > nuevo.txt'], ['git add .', 'git commit -m "cambios"'],
        (g) => g.count() === 2 && g.clean(), '`git add .` prepara todo.'),
      mc('¿Qué muestra `git diff --staged`?', ['Los cambios preparados que irán en el próximo commit', 'Los cambios que aún no has preparado', 'La diferencia entre dos branches', 'El historial de commits'], '`git diff` a secas compara el directorio de trabajo con el staging.'),
      ask('¿Qué archivo lista los patrones de archivos que Git debe ignorar?', ['.gitignore', 'gitignore'], 'Se guarda en la raíz del proyecto y se sube al repositorio.'),
      mc('Tienes `.env` con contraseñas. ¿Qué haces?', ['Añadirlo a `.gitignore` antes del primer commit', 'Subirlo: es privado de todos modos', 'Subirlo y luego borrarlo', 'Cambiarle el nombre a `.env.txt`'], 'Lo subido a git queda en el historial para siempre: si se filtra una clave, hay que revocarla.'),
      match('Empareja cada estado con su significado', [
        ['Untracked', 'Archivo nuevo que Git aún no sigue'],
        ['Modified', 'Cambió desde el último commit'],
        ['Staged', 'Preparado para el próximo commit'],
        ['Committed', 'Guardado en el historial'],
      ]),
    ]),

    lesson('git-log', 'Historial', '', [
      git('El mensaje del último commit tiene una errata. Cámbialo por «version inicial».',
        base, ['git commit --amend -m "version inicial"'],
        (g) => g.count() === 1 && g.msgs()[0] === 'version inicial', 'Usa `git commit --amend -m "..."`.'),
      ask('¿Qué opción de `git log` muestra cada commit en una sola línea?', ['--oneline', 'git log --oneline'], 'Combínala con `--graph --all` para ver las branches.'),
      mc('¿A qué commit se refiere `HEAD~2`?', ['Al abuelo del commit actual (dos hacia atrás)', 'Al segundo commit del proyecto', 'A dos commits hacia delante', 'Al commit con hash que empieza por 2'], '`~n` sube n padres desde la referencia.'),
      match('Empareja cada comando con lo que hace', [
        ['`git log`', 'Lista el historial de commits'],
        ['`git show`', 'Muestra los cambios de un commit'],
        ['`git diff`', 'Compara versiones'],
        ['`git blame`', 'Indica quién modificó cada línea'],
      ]),
      tf('`git commit --amend` es seguro en commits que ya has subido y otros compañeros han descargado.', false, 'Reescribe el commit (cambia su hash). Hacerlo sobre historia compartida obliga a los demás a reconciliar.'),
      mc('¿Qué es `HEAD`?', ['Un puntero al commit (o branch) en el que estás ahora mismo', 'La primera versión del proyecto', 'La branch principal', 'El último commit del remoto'], 'Normalmente apunta a una branch, y esta apunta a su último commit.'),
    ]),

    lesson('git-undo', 'Deshacer cambios', '', [
      git('Preparaste `app.txt` por error. Sácalo del staging **sin perder** los cambios.',
        [...base, 'echo "v2" > app.txt', 'git add app.txt'], ['git restore --staged app.txt'],
        (g) => g.staged().length === 0 && g.file('app.txt') === 'v2', 'Usa `git restore --staged`.'),
      git('Rompiste `app.txt` y quieres volver a la versión del último commit.',
        [...base, 'echo "roto" > app.txt'], ['git restore app.txt'],
        (g) => g.file('app.txt') === 'v1' && g.clean(), '`git restore <archivo>` descarta los cambios del directorio de trabajo.'),
      git('Hiciste un commit demasiado pronto. Deshazlo pero deja los cambios **preparados** (staged).',
        [...base, 'echo "v2" > app.txt', 'git add .', 'git commit -m "cambio"'], ['git reset --soft HEAD~1'],
        (g) => g.count() === 1 && g.staged().includes('app.txt'), '`--soft` mantiene los cambios en el staging.'),
      git('El último commit ya está publicado y es erróneo. Inviértelo sin reescribir la historia.',
        [...base, 'echo "v2" > app.txt', 'git add .', 'git commit -m "cambio malo"'], ['git revert HEAD'],
        (g) => g.count() === 3 && g.file('app.txt') === 'v1' && g.msgs()[0].startsWith('Revert'), '`git revert` crea un commit nuevo que deshace a otro.'),
      git('Deshaz el último commit **y descarta** por completo sus cambios.',
        [...base, 'echo "v2" > app.txt', 'git add .', 'git commit -m "experimento"'], ['git reset --hard HEAD~1'],
        (g) => g.count() === 1 && g.file('app.txt') === 'v1' && g.clean(), '`--hard` también reescribe el directorio de trabajo.'),
      mc('Un commit con un bug ya está en `main` y tus compañeros lo han descargado. ¿Qué usas?', ['`git revert`', '`git reset --hard` y `push --force`', '`git commit --amend`', 'Borrar el repositorio y volver a clonarlo'], '`revert` añade un commit nuevo: no rompe el historial compartido.'),
    ]),
  ]),

  unit('git2', 'Branches', 'intermedio', 'Trabajar en paralelo: branches, merge, conflictos, rebase y herramientas finas.', [
    lesson('git-branch', 'Branches', '', [
      git('Crea la branch `feature` y cámbiate a ella.', base, ['git switch -c feature'],
        (g) => g.currentBranch() === 'feature' && g.branchId('feature') === g.headId(), '`git switch -c <nombre>`.'),
      git('Estás en la branch `feature`. Haz un commit con el archivo nuevo `f.txt` (`main` no debe cambiar).',
        [...base, 'git switch -c feature', 'echo "f" > f.txt'], ['git add .', 'git commit -m "feature"'],
        (g) => g.count('feature') === 2 && g.count('main') === 1, 'Los commits avanzan solo la branch actual.'),
      git('La branch `hotfix` ya se mergeó. Bórrala.', [...base, 'git branch hotfix'], ['git branch -d hotfix'],
        (g) => !('hotfix' in g.branches), '`git branch -d <nombre>`.'),
      git('La branch principal se llama `master`; renómbrala a `main`.',
        ['git init -b master', 'echo "v1" > app.txt', 'git add .', 'git commit -m "inicio"'], ['git branch -m main'],
        (g) => g.currentBranch() === 'main' && !('master' in g.branches), '`git branch -m <nuevo>` renombra la branch actual.'),
      mc('¿Qué es técnicamente una branch en Git?', ['Un puntero a un commit', 'Una copia completa de todos los archivos', 'Un directorio aparte', 'Un archivo de configuración'], 'Por eso crear branches es instantáneo: solo se escribe una referencia de 40 caracteres.'),
      ask('¿Qué comando moderno crea una branch y cambia a ella a la vez? (formato `git ... -c nombre`)', ['git switch -c', 'git switch -c nombre'], 'La alternativa clásica es `git checkout -b nombre`.'),
      match('Empareja cada comando con su acción', [
        ['`git switch rama`', 'Cambia a otra branch'],
        ['`git branch -d rama`', 'Borra una branch ya mergeada'],
        ['`git branch -m nombre`', 'Renombra la branch actual'],
        ['`git branch`', 'Lista las branches locales'],
      ]),
    ]),

    lesson('git-merge', 'Merge y conflictos', '', [
      git('`feature` tiene un commit nuevo y `main` no ha cambiado. Fusiónala en `main`.', withBranch, ['git merge feature'],
        (g) => g.currentBranch() === 'main' && g.branchId('main') === g.branchId('feature') && g.count() === 2, 'Será un *fast-forward*: no se crea un commit de merge.'),
      git('Ambas branches avanzaron con archivos distintos. Mergea `feature` en `main`; debe crearse un commit de merge.',
        [...withBranch, 'echo "m" > m.txt', 'git add .', 'git commit -m "main avanza"'], ['git merge feature'],
        (g) => parents(g) === 2 && g.file('f.txt') === 'f' && g.file('m.txt') === 'm', 'Sin conflictos, Git mergea solo.'),
      git('Al mergear `feature` habrá un **conflicto** en `app.txt`. Resuélvelo dejando el contenido «resuelto» y completa el merge.',
        [...base, 'git switch -c feature', 'echo "de feature" > app.txt', 'git add .', 'git commit -m "feature cambia app"', 'git switch main', 'echo "de main" > app.txt', 'git add .', 'git commit -m "main cambia app"'],
        ['git merge feature', 'echo "resuelto" > app.txt', 'git add app.txt', 'git commit -m "merge feature"'],
        (g) => g.merging === null && parents(g) === 2 && g.file('app.txt') === 'resuelto', 'Tras el conflicto: edita el archivo, `git add` y `git commit`.'),
      git('Empezaste a mergear `feature` y apareció un conflicto que no quieres resolver ahora. Cancela el merge.',
        [...base, 'git switch -c feature', 'echo "de feature" > app.txt', 'git add .', 'git commit -m "feature"', 'git switch main', 'echo "de main" > app.txt', 'git add .', 'git commit -m "main"', 'git merge feature'],
        ['git merge --abort'], (g) => g.merging === null && g.clean() && g.file('app.txt') === 'de main', '`git merge --abort` vuelve al estado previo al merge.'),
      order('Ordena los pasos para resolver un conflicto', ['`git merge rama` avisa del conflicto', 'Abrir el archivo y dejar el contenido correcto (borrando las marcas)', '`git add archivo` para marcarlo como resuelto', '`git commit` para completar el merge']),
      mc('¿Qué significan las marcas `<<<<<<<`, `=======` y `>>>>>>>`?', ['Delimitan tu versión y la de la otra branch; hay que editarlas y quitarlas', 'Son comentarios que Git ignora', 'Indican que el archivo es binario', 'Indican el commit padre'], 'Si las dejas en el archivo y haces commit, estarás subiendo basura a la branch.'),
    ]),

    lesson('git-rebase', 'Rebase', '', [
      git('`feature` quedó atrás: `main` tiene un commit nuevo. Pon tu branch sobre `main` con rebase, para que el historial sea lineal.',
        [...withBranch, 'echo "m" > m.txt', 'git add .', 'git commit -m "main avanza"', 'git switch feature'], ['git rebase main'],
        (g) => g.history().every((c) => c.parents.length <= 1) && g.count() === 3 && g.isAncestor(g.branchId('main'), g.branchId('feature')), 'Estando en `feature`: `git rebase main`.'),
      mc('¿Qué diferencia hay entre el resultado de `merge` y de `rebase`?', ['`merge` conserva la forma real de la historia con un commit de unión; `rebase` la deja lineal reescribiendo commits', 'Ninguna', '`rebase` conserva los hashes originales', '`merge` borra la branch mergeada'], 'Ambos integran los mismos cambios; difieren en cómo queda la historia.'),
      tf('Tras un rebase, los commits rebasados conservan sus hashes originales.', false, 'Cambia el padre, así que cambia el hash: son commits nuevos con el mismo contenido y mensaje.'),
      mc('¿Cuándo NO debes hacer rebase?', ['Sobre commits ya publicados que otras personas han descargado', 'En una branch local que solo usas tú', 'Antes de abrir un pull request', 'Cuando quieres un historial limpio'], 'La regla de oro: no reescribas historia compartida.'),
      match('Empareja cada operación con su uso típico', [
        ['`git merge`', 'Integrar una branch conservando la historia tal cual'],
        ['`git rebase main`', 'Actualizar tu branch sobre la última versión de main'],
        ['`git rebase -i`', 'Limpiar tus commits antes de compartirlos'],
        ['`git merge --abort`', 'Cancelar un merge en conflicto'],
      ]),
    ]),

    lesson('git-pick', 'cherry-pick, stash y tags', '', [
      git('`feature` tiene dos commits, pero solo quieres el **último** (`f2.txt`) en `main`. Cópialo con cherry-pick.',
        [...base, 'git switch -c feature', 'echo "1" > f1.txt', 'git add .', 'git commit -m "f1"', 'echo "2" > f2.txt', 'git add .', 'git commit -m "f2"', 'git switch main'],
        ['git cherry-pick feature'], (g) => g.currentBranch() === 'main' && g.file('f2.txt') === '2' && g.file('f1.txt') === undefined && g.count() === 2, 'Copia el commit al que apunta `feature`.'),
      git('Tienes cambios a medias en `app.txt` y debes dejar el directorio limpio. Guárdalos con stash.',
        [...base, 'echo "wip" > app.txt'], ['git stash'], (g) => g.stash.length === 1 && g.clean() && g.file('app.txt') === 'v1', '`git stash` los aparta.'),
      git('Ya atendiste la urgencia. Recupera los cambios que guardaste en el stash.',
        [...base, 'echo "wip" > app.txt', 'git stash'], ['git stash pop'], (g) => g.file('app.txt') === 'wip' && g.stash.length === 0, '`git stash pop` los aplica y los quita del stash.'),
      git('Publica la versión: tag el commit actual como `v1.0`.', base, ['git tag v1.0'],
        (g) => g.tags['v1.0'] !== undefined && g.tags['v1.0'] === g.headId(), '`git tag <nombre>`.'),
      mc('¿Cuándo usarías `git stash`?', ['Cuando necesitas cambiar de contexto sin hacer commit de trabajo a medias', 'Para borrar un commit', 'Para mergear dos branches', 'Para subir cambios al remoto'], 'Es un cajón temporal para tus cambios.'),
      mc('¿En qué se diferencia un tag (etiqueta) de una branch?', ['El tag no se mueve: siempre apunta al mismo commit', 'Son lo mismo', 'El tag solo existe en el remoto', 'La branch no puede tener nombre'], 'Por eso los tags se usan para versiones.'),
    ]),
  ]),

  unit('git3', 'En equipo', 'avanzado', 'Remotos, pull requests, buenos commits y cómo rescatar trabajo «perdido».', [
    lesson('git-remote', 'Remotos', '', [
      git('Acabas de crear un repo local y un remoto vacío. Sube `main` y deja configurado el seguimiento (upstream).',
        [...base, 'git remote add origin https://github.com/u/p.git'], ['git push -u origin main'],
        (g) => g.remote?.main === g.headId() && g.upstream.main === 'main', '`git push -u origin main`.'),
      git('Descarga el repositorio de `https://github.com/u/p.git`.', ['@remote-commit main "inicio" README.md "hola"'], ['git clone https://github.com/u/p.git'],
        (g) => g.inited && g.currentBranch() === 'main' && g.file('README.md') === 'hola', '`git clone <url>`.'),
      git('Un compañero subió un commit nuevo a `main`. Descárgalo e intégralo en tu branch.',
        [...clone(), '@remote-commit main "docs" docs.md "nuevo"'], ['git pull'],
        (g) => g.file('docs.md') === 'nuevo' && g.count() === 2, '`git pull` hace fetch y merge.'),
      git('Tu `git push` fue **rechazado**: el remoto tiene un commit que no tienes. Integra sus cambios con rebase y sube los tuyos.',
        [...clone(), 'echo "mio" > local.txt', 'git add .', 'git commit -m "local"', '@remote-commit main "docs" docs.md "nuevo"'],
        ['git pull --rebase', 'git push'], (g) => !!g.remote && g.remote.main === g.headId() && g.file('docs.md') === 'nuevo' && g.file('local.txt') === 'mio',
        'Primero `git pull --rebase` y después `git push`.'),
      mc('¿Qué diferencia hay entre `git fetch` y `git pull`?', ['`fetch` solo descarga; `pull` descarga e integra', '`pull` solo descarga; `fetch` integra', 'Ninguna', '`fetch` sube cambios'], '`fetch` es seguro: nunca toca tu trabajo. Permite revisar antes de integrar.'),
      ask('¿Qué comando muestra las URLs de los remotos configurados?', ['git remote -v'], '`-v` es *verbose*: muestra las URLs de fetch y push.'),
      mc('¿Cuándo es aceptable `git push --force-with-lease`?', ['En una branch propia que reescribiste (p. ej. tras un rebase), nunca en la branch compartida', 'Siempre que un push sea rechazado', 'En `main`, para arreglar errores', 'Nunca'], 'Es más seguro que `--force`: falla si alguien subió algo que no has visto.'),
    ]),

    lesson('git-flow', 'Pull requests y flujos de trabajo', '', [
      order('Ordena el flujo de un pull request', ['Crear una branch desde `main`', 'Commits y push de la branch', 'Abrir el pull request', 'Code review y CI en verde', 'Mergear y borrar la branch']),
      mc('¿Qué opción deja una sola commit en `main` por PR, agrupando todos los de la branch?', ['*Squash and merge*', '*Create a merge commit*', '*Rebase and merge*', '*Close pull request*'], 'Mantiene `main` con un commit por funcionalidad, a costa de perder el detalle de los commits intermedios.'),
      match('Empareja cada flujo con su característica', [
        ['GitHub flow', 'Branches cortas desde main y PR'],
        ['Trunk-based', 'Integración casi continua en una sola branch principal'],
        ['Git Flow', 'Branches develop, release y hotfix'],
      ]),
      mc('¿Para qué sirve proteger la branch `main`?', ['Para exigir PR, revisiones y CI antes de mergear', 'Para que nadie pueda leerla', 'Para que sea más rápida', 'Para cifrar el código'], 'Evita subir directamente y hace que cada cambio pase por revisión y pruebas.'),
      tf('Un buen PR es pequeño, tiene un único propósito y explica el porqué del cambio.', true, 'Los PR enormes se revisan mal y esconden errores.'),
      mc('Eres revisor y encuentras un problema de estilo menor. ¿Cómo lo comentas?', ['Con una sugerencia concreta y un tono respetuoso, marcándolo como detalle menor', 'Rechazando el PR sin explicación', 'Reescribiéndolo tú mismo sin avisar', 'Ignorándolo'], 'Una buena revisión es específica, amable y distingue lo bloqueante de lo opcional.'),
    ]),

    lesson('git-commits', 'Buenos commits', '', [
      git('Corrige un bug: haz commit del cambio en `app.txt` con un mensaje en formato Conventional Commits que empiece por `fix:`.',
        [...base, 'echo "v2" > app.txt'], ['git add .', 'git commit -m "fix: corrige el valor de app"'],
        (g) => g.count() === 2 && /^fix(\(.+\))?: .+/.test(g.msgs()[0]), 'Formato: `tipo: descripción`.'),
      mc('¿Cuál es el mejor mensaje de commit?', ['`fix: evita división por cero en el cálculo del total`', '`cambios`', '`arreglos varios y refactor del módulo de pagos`', '`WIP`'], 'Describe qué y dónde, en imperativo, y es un único cambio lógico.'),
      match('Empareja cada prefijo de Conventional Commits con su significado', [
        ['`feat`', 'Nueva funcionalidad'],
        ['`fix`', 'Corrección de un error'],
        ['`docs`', 'Solo documentación'],
        ['`refactor`', 'Cambio interno sin alterar el comportamiento'],
      ]),
      mc('¿Qué es un commit atómico?', ['Un único cambio lógico y completo, que compila y pasa los tests', 'Un commit que no se puede deshacer', 'Un commit muy pequeño de una línea', 'Un commit hecho al final del día'], 'Facilita revisar, revertir con `git revert` y localizar bugs con `git bisect`.'),
      tf('Es buena práctica subir un único commit gigante que incluya toda una funcionalidad.', false, 'Los commits pequeños y coherentes se revisan, revierten y debuggean mucho mejor.'),
      mc('¿Qué indica un `!` tras el tipo, como en `feat!: nueva API`?', ['Un cambio incompatible (*breaking change*)', 'Que el commit es urgente', 'Que es un borrador', 'Que está firmado'], 'En versionado semántico implica subir la versión mayor.'),
    ]),

    lesson('git-rescue', 'Rescate: reflog y bisect', '', [
      git('Hiciste `git reset --hard HEAD~1` por error y perdiste el commit «trabajo importante». Recupéralo con el reflog.',
        [...base, 'echo "v2" > app.txt', 'git add .', 'git commit -m "trabajo importante"', 'git reset --hard HEAD~1'], ['git reset --hard HEAD@{1}'],
        (g) => g.count() === 2 && g.msgs()[0] === 'trabajo importante' && g.file('app.txt') === 'v2', '`git reflog` te muestra los movimientos; `HEAD@{1}` es la posición anterior.'),
      mc('¿Qué registra `git reflog`?', ['Cada movimiento de HEAD en tu repositorio local', 'El historial de commits de un remoto', 'Los cambios de un archivo', 'Los errores de git'], 'Es local y temporal (≈90 días), pero salva de muchos desastres.'),
      mc('Tienes 1 000 commits entre una versión buena y otra mala. ¿Cuántos pasos necesita `git bisect` aproximadamente?', ['10', '1 000', '500', '100'], 'Es binary search: cada paso descarta la mitad. log₂(1000) ≈ 10.'),
      order('Ordena el uso de `git bisect`', ['`git bisect start`', 'Marcar el commit actual como `bad`', 'Marcar una versión antigua como `good`', 'Probar y marcar cada commit que Git proponga', '`git bisect reset` al terminar']),
      tf('Tras un `git reset --hard`, el commit descartado desaparece inmediatamente para siempre.', false, 'Sigue en la base de datos de Git y es localizable con `git reflog` hasta que el recolector lo limpie.'),
      mc('Borraste una branch sin mergear por error. ¿Cómo la recuperas?', ['Buscando su último commit en `git reflog` y creando una branch ahí', 'No se puede', 'Con `git undelete`', 'Clonando de nuevo el remoto siempre'], 'Una branch es solo un puntero: el commit sigue existiendo.'),
    ]),
  ]),
]), theory)
