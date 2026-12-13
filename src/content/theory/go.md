=== go-basics ===

## La idea: un lenguaje simple a propósito

**Go** (o Golang) lo creó Google para escribir servidores **rápidos, fáciles de leer y de mantener**. Lo usan Docker, Kubernetes, Uber, Twitch y muchísimas APIs. Su filosofía es la **simplicidad**: pocas palabras clave, una sola forma de formatear el código (`gofmt`) y un compilador muy rápido que genera **un único ejecutable**.

```go
package main

import "fmt"

func main() {
    fmt.Println("Hola, Go")
}
```

- `package main` + `func main()`: el punto de entrada del programa.
- `import "fmt"`: el paquete para imprimir y formatear.

---

## Variables

```
var edad int = 30        // declaración completa
nombre := "Ada"          // := declara e infiere el tipo
const pi = 3.14159       // constante
x, y := 1, 2             // varias a la vez
fmt.Println(nombre, edad, pi, x+y)
```

```out
Ada 30 3.14159 3
```

- `:=` solo funciona **dentro de funciones**; fuera se usa `var`.
- Tipos básicos: `int`, `float64`, `string`, `bool`, `byte`, `rune` (un carácter Unicode).

---

## Valores cero y conversiones

En Go **no existen variables sin inicializar**: cada tipo tiene un **valor cero**.

```
var n int
var s string
var ok bool
var f float64
fmt.Printf("%d %q %t %v\n", n, s, ok, f)

a := 7
b := 2
fmt.Println(a/b, float64(a)/float64(b))
```

```out
0 "" false 0
3 3.5
```

Go **no convierte tipos automáticamente**: `float64(a)` es obligatorio para mezclar.

!> Una variable o un import que declaras y **no usas** es un **error de compilación**. Molesta al principio, pero mantiene el código limpio.

---

## Imprimir con formato

`fmt.Printf` usa verbos de formato:

| Verbo | Imprime |
|---|---|
| `%d` | entero |
| `%s` | texto |
| `%q` | texto entre comillas |
| `%f` / `%.2f` | decimal |
| `%t` | booleano |
| `%v` | cualquier valor |
| `%+v` | struct con nombres de campos |

```
precio := 9.5
fmt.Printf("Precio: %.2f €, en stock: %t\n", precio, true)
texto := fmt.Sprintf("%s tiene %d años", "Ada", 36)
fmt.Println(texto)
```

```out
Precio: 9.50 €, en stock: true
Ada tiene 36 años
```

---

## Resumen

- `package main` + `func main()`; `import "fmt"`.
- `:=` declara e infiere; `var` y `const`.
- Valores cero: `0`, `""`, `false`, `nil`.
- Conversiones explícitas; variables e imports sin usar no compilan.

=== go-ctrl ===

## La idea: menos es más

Go tiene muy pocas estructuras de control, y todas sin paréntesis en la condición (pero con llaves obligatorias).

```
nota := 7
if nota >= 9 {
    fmt.Println("Sobresaliente")
} else if nota >= 5 {
    fmt.Println("Aprobado")
} else {
    fmt.Println("Suspenso")
}

if n := len("encode"); n > 3 {      // sentencia previa, con ámbito local
    fmt.Println("largo:", n)
}
```

```out
Aprobado
largo: 6
```

---

## Un solo bucle: for

Go **solo** tiene `for`, pero con varias formas:

```
for i := 0; i < 3; i++ {              // clásico
    fmt.Print(i, " ")
}
fmt.Println()

n := 1
for n < 100 {                         // como un while
    n *= 3
}
fmt.Println(n)

for i, letra := range "go!" {         // recorrer con índice y valor
    fmt.Print(i, ":", string(letra), " ")
}
fmt.Println()

for i := range 3 {                    // Go 1.22+: range sobre un entero
    fmt.Print(i, " ")
}
```

```out
0 1 2 
243
0:g 1:o 2:! 
0 1 2 
```

`for { }` sin nada es un bucle infinito (se sale con `break` o `return`).

---

## switch sin break

En Go, `switch` **no** continúa al siguiente caso: no hace falta `break`.

```
dia := "sab"
switch dia {
case "sab", "dom":
    fmt.Println("fin de semana")
default:
    fmt.Println("laborable")
}

temperatura := 31
switch {                       // sin variable: como un if-else largo
case temperatura > 30:
    fmt.Println("calor")
case temperatura > 15:
    fmt.Println("templado")
default:
    fmt.Println("frío")
}
```

```out
fin de semana
calor
```

!> La llave `{` debe ir en la **misma línea** que el `if`, `for` o `func`. Si la bajas a la siguiente, no compila.

---

## Resumen

- `if` sin paréntesis; puede llevar una sentencia previa.
- Solo `for`: clásico, tipo while, `range` e infinito.
- `switch` sin `break`, con varios valores por caso o sin variable.

=== go-func ===

## La idea: funciones claras y varios resultados

```
func sumar(a, b int) int {     // el tipo va DESPUÉS del nombre
    return a + b
}

func dividir(a, b int) (int, int) {   // varios valores de retorno
    return a / b, a % b
}

func main() {
    fmt.Println(sumar(2, 3))
    cociente, resto := dividir(17, 5)
    fmt.Println(cociente, resto)
    _, soloResto := dividir(9, 4)      // _ descarta un valor
    fmt.Println(soloResto)
}
```

```out
5
3 2
1
```

Devolver varios valores es la base del manejo de errores en Go: `resultado, err := algo()`.

---

## defer: para el final

`defer` pospone una llamada hasta que la función **termina** (por un `return` o por un error). Se usa para cerrar archivos, conexiones o liberar candados justo después de abrirlos, para no olvidarlo.

```
func main() {
    defer fmt.Println("3. cerrando recursos")
    fmt.Println("1. abriendo")
    fmt.Println("2. trabajando")
}
```

```out
1. abriendo
2. trabajando
3. cerrando recursos
```

Si hay varios `defer`, se ejecutan en **orden inverso** (el último en registrarse, el primero en ejecutarse).

---

## Funciones como valores y closures

```
func contador() func() int {
    n := 0
    return func() int {      // closure: recuerda n
        n++
        return n
    }
}

func aplicar(nums []int, f func(int) int) []int {
    res := make([]int, len(nums))
    for i, x := range nums {
        res[i] = f(x)
    }
    return res
}

func main() {
    c := contador()
    c()
    fmt.Println(c(), c())
    fmt.Println(aplicar([]int{1, 2, 3}, func(x int) int { return x * x }))
}
```

```out
2 3
[1 4 9]
```

**Funciones variádicas**: `func sumar(nums ...int)` acepta cualquier número de enteros; se llama con `sumar(1, 2, 3)` o `sumar(lista...)`.

---

## Resumen

- `func nombre(a, b int) int`: el tipo después del nombre.
- Varios valores de retorno; `_` descarta.
- `defer` ejecuta al salir, en orden inverso.
- Las funciones son valores; las closures recuerdan su entorno.

=== go-slice ===

## La idea: una ventana sobre un array

En Go hay **arrays** (tamaño fijo, poco usados) y **slices** (tamaño variable, los que usarás siempre). Un slice es una **ventana** sobre un array oculto: guarda dónde empieza, cuántos elementos ve (**longitud**) y cuántos caben (**capacidad**).

```
nums := []int{1, 2, 3}
nums = append(nums, 4, 5)
fmt.Println(nums, len(nums))
fmt.Println(nums[1:3], nums[:2], nums[3:])
```

```out
[1 2 3 4 5] 5
[2 3] [1 2] [4 5]
```

!> `append` **devuelve** el slice nuevo: siempre `nums = append(nums, x)`. Si no guardas el resultado, el elemento se pierde.

---

## Compartir memoria: la trampa

Un sub-slice **comparte** el array de debajo. Modificarlo modifica el original:

```
a := []int{1, 2, 3, 4}
b := a[1:3]
b[0] = 99
fmt.Println(a, b)

c := make([]int, len(a))    // copia independiente
copy(c, a)
c[0] = -1
fmt.Println(a[0], c[0])
```

```out
[1 99 3 4] [99 3]
1 -1
```

```text
a ──► [ 1 | 99 | 3 | 4 ]
            ▲
b ──────────┘ (ve 2 elementos)
```

---

## Capacidad y append

Cuando un `append` supera la capacidad, Go reserva un array **más grande** (aproximadamente el doble), copia los datos y el slice pasa a apuntar ahí. Si sabes cuántos elementos tendrás, resérvalo con `make`:

```
s := make([]int, 0, 3)          // longitud 0, capacidad 3
for i := 0; i < 5; i++ {
    s = append(s, i)
    fmt.Print(len(s), "/", cap(s), " ")
}
fmt.Println()
var vacio []int                 // slice nil: válido y usable
vacio = append(vacio, 7)
fmt.Println(vacio, vacio != nil)
```

```out
1/3 2/3 3/3 4/6 5/6 
[7] true
```

---

## Operaciones comunes

```
nums := []int{5, 2, 8, 1}
slices.Sort(nums)
fmt.Println(nums, slices.Contains(nums, 8), slices.Index(nums, 5))
nums = append(nums[:1], nums[2:]...)    // quitar el índice 1
fmt.Println(nums)
matriz := [][]int{{1, 2}, {3, 4}}
fmt.Println(matriz[1][0])
```

```out
[1 2 5 8] true 2
[1 5 8]
3
```

El paquete `slices` (Go 1.21+) trae `Sort`, `Contains`, `Index`, `Reverse`, `Max`…

---

## Resumen

- Slice = ventana (longitud y capacidad) sobre un array.
- `s = append(s, x)`: guarda siempre el resultado.
- Los sub-slices comparten memoria; usa `copy` para independizar.
- `make([]T, 0, n)` reserva capacidad; paquete `slices` para operaciones.

=== go-map ===

## La idea: el diccionario de Go

Un **map** asocia claves con valores y busca en O(1):

```
edades := map[string]int{"ana": 30, "luis": 25}
edades["eva"] = 41
delete(edades, "luis")
fmt.Println(edades["ana"], len(edades))
fmt.Println(edades)          // fmt los imprime con las claves ordenadas
```

```out
30 2
map[ana:30 eva:41]
```

---

## Claves que no existen

Leer una clave que no existe **no da error**: devuelve el **valor cero**. Para distinguir «no existe» de «vale 0», se usa el idiom **coma-ok**:

```
stock := map[string]int{"cafe": 0}
fmt.Println(stock["te"])            // 0, aunque no existe
cantidad, ok := stock["cafe"]
fmt.Println(cantidad, ok)
_, ok = stock["te"]
fmt.Println(ok)
```

```out
0
0 true
false
```

Como el valor cero de un `int` es 0, contar es muy cómodo:

```
cuenta := map[rune]int{}
for _, c := range "banana" {
    cuenta[c]++
}
fmt.Println(cuenta['a'], cuenta['n'], cuenta['b'])
```

```out
3 2 1
```

---

## Orden y precauciones

!> El orden de `for clave, valor := range mapa` es **aleatorio a propósito**: cambia en cada ejecución. Si necesitas un orden, extrae las claves, ordénalas y recorre esa lista.

```
precios := map[string]float64{"te": 1.8, "cafe": 2.5, "zumo": 3}
claves := make([]string, 0, len(precios))
for k := range precios {
    claves = append(claves, k)
}
slices.Sort(claves)
for _, k := range claves {
    fmt.Println(k, precios[k])
}
```

```out
cafe 2.5
te 1.8
zumo 3
```

Otras precauciones:

- Un map declarado con `var m map[string]int` es **nil**: leer vale, pero **escribir provoca panic**. Créalo con `make(map[string]int)` o con `{}`.
- Los maps **no son seguros** para usarse desde varias goroutines a la vez sin un candado.

---

## Resumen

- `map[K]V`, `m[k] = v`, `delete(m, k)`, `len(m)`.
- Clave ausente → valor cero; `v, ok := m[k]` para comprobar.
- Orden de recorrido aleatorio: ordena las claves si lo necesitas.
- Inicializa antes de escribir; protégelos en código concurrente.

=== go-struct ===

## La idea: tipos propios sin clases

Go no tiene clases ni herencia. Tiene **structs** (agrupaciones de campos) y **métodos** asociados a cualquier tipo.

```
type Usuario struct {
    Nombre string
    Edad   int
}

func (u Usuario) Saludar() string {      // método con receptor u
    return "Hola, soy " + u.Nombre
}

func main() {
    u := Usuario{Nombre: "Ada", Edad: 36}
    fmt.Println(u.Saludar())
    fmt.Printf("%+v\n", u)
}
```

```out
Hola, soy Ada
{Nombre:Ada Edad:36}
```

> **Mayúscula = público, minúscula = privado**. `Nombre` se puede usar desde otros paquetes; un campo `email` solo desde el suyo. No hay `public` ni `private`.

---

## Receptor por valor o por puntero

- **Por valor** `(u Usuario)`: el método recibe una **copia**. No puede modificar el original.
- **Por puntero** `(u *Usuario)`: recibe la dirección del original. Puede modificarlo, y evita copiar structs grandes.

```
type Contador struct{ N int }

func (c Contador) SumarCopia()   { c.N++ }
func (c *Contador) SumarReal()   { c.N++ }

func main() {
    c := Contador{}
    c.SumarCopia()
    c.SumarReal()
    c.SumarReal()
    fmt.Println(c.N)
}
```

```out
2
```

Regla práctica: si **algún** método necesita modificar el struct, usa receptor puntero en **todos** sus métodos, por coherencia.

---

## Composición en lugar de herencia

En vez de heredar, Go **embebe** un struct dentro de otro. Los campos y métodos del embebido quedan accesibles directamente:

```
type Animal struct{ Nombre string }

func (a Animal) Presentarse() string { return "Soy " + a.Nombre }

type Perro struct {
    Animal              // embebido
    Raza string
}

func main() {
    p := Perro{Animal{"Rex"}, "labrador"}
    fmt.Println(p.Presentarse(), "-", p.Raza)
}
```

```out
Soy Rex - labrador
```

Un «constructor» en Go es simplemente una función, por convención llamada `NewTipo`:

```go
func NewUsuario(nombre string) *Usuario {
    return &Usuario{Nombre: nombre}
}
```

---

## Resumen

- `type Nombre struct { ... }` y métodos `func (r Tipo) Metodo()`.
- Mayúscula = exportado; minúscula = privado al paquete.
- Receptor puntero para modificar o evitar copias.
- Composición con structs embebidos; constructores `NewTipo`.

=== go-ptr ===

## La idea: la dirección de una casa

Una variable guarda un valor. Un **puntero** guarda la **dirección** donde está ese valor, como apuntar la dirección de una casa en lugar de llevar la casa encima.

- `&x`: «la dirección de x».
- `*p`: «el valor que hay en la dirección p».

```
x := 10
p := &x           // p apunta a x
fmt.Println(*p)   // leer a través del puntero
*p = 20           // escribir a través del puntero
fmt.Println(x)
```

```out
10
20
```

---

## Por qué existen: Go copia todo

Go pasa **todo por valor**: al llamar a una función, recibe una **copia**. Si quieres que la función modifique tu variable, le pasas un puntero:

```
func duplicar(n int)        { n *= 2 }
func duplicarPtr(n *int)    { *n *= 2 }

func main() {
    a, b := 5, 5
    duplicar(a)
    duplicarPtr(&b)
    fmt.Println(a, b)
}
```

```out
5 10
```

> Slices, maps y channels ya contienen una referencia interna: pasarlos a una función permite modificar su contenido sin punteros.

---

## nil y new

El valor cero de un puntero es `nil` (no apunta a nada). Usar `*p` con `p == nil` provoca un **panic**.

```
var p *int
fmt.Println(p == nil)
q := new(int)        // reserva un int con valor 0 y da su dirección
*q = 7
fmt.Println(*q)
type Punto struct{ X, Y int }
pt := &Punto{1, 2}   // forma habitual de crear un puntero a struct
pt.X = 10            // Go desreferencia automáticamente en campos
fmt.Println(*pt)
```

```out
true
7
{10 2}
```

!> Antes de usar un puntero que puede ser `nil` (por ejemplo, el resultado de una búsqueda), compruébalo: `if p != nil { ... }`.

No hay aritmética de punteros como en C: no puedes sumar 1 a una dirección. Eso elimina toda una familia de bugs de memoria.

---

## Resumen

- `&x` da la dirección; `*p` accede al valor.
- Go copia los argumentos: usa punteros para modificar o evitar copias grandes.
- El valor cero de un puntero es `nil`; desreferenciarlo provoca panic.
- `&Tipo{...}` crea un puntero a un struct nuevo.

=== go-iface ===

## La idea: «si camina como un pato…»

Una **interfaz** en Go es un conjunto de métodos. Un tipo la cumple **automáticamente** si tiene esos métodos: no hay que declarar `implements`.

```
type Figura interface {
    Area() float64
}

type Cuadrado struct{ Lado float64 }
type Rect struct{ Ancho, Alto float64 }

func (c Cuadrado) Area() float64 { return c.Lado * c.Lado }
func (r Rect) Area() float64     { return r.Ancho * r.Alto }

func main() {
    figuras := []Figura{Cuadrado{3}, Rect{2, 5}}
    total := 0.0
    for _, f := range figuras {
        total += f.Area()
    }
    fmt.Println(total)
}
```

```out
19
```

`Cuadrado` y `Rect` nunca mencionan `Figura`, pero la cumplen porque tienen `Area() float64`.

---

## Interfaces pequeñas

Las interfaces más importantes de Go tienen **un solo método**:

```go
type Stringer interface { String() string }        // fmt la usa al imprimir
type Reader interface { Read(p []byte) (int, error) }
type error interface { Error() string }
```

```
type Temperatura float64

func (t Temperatura) String() string {
    return fmt.Sprintf("%.1f °C", float64(t))
}

func main() {
    var t Temperatura = 21.456
    fmt.Println(t)
}
```

```out
21.5 °C
```

> Proverbio de Go: «**Acepta interfaces, devuelve structs**». Tus funciones piden el comportamiento mínimo que necesitan, y devuelven tipos concretos.

---

## any y saber el tipo real

`any` (alias de `interface{}`) acepta **cualquier** valor. Para recuperar el tipo concreto:

```
func describir(x any) string {
    switch v := x.(type) {
    case int:
        return fmt.Sprintf("entero %d", v)
    case string:
        return "texto " + v
    default:
        return "otro"
    }
}

func main() {
    fmt.Println(describir(42), "|", describir("go"), "|", describir(3.5))
    var x any = "hola"
    s, ok := x.(string)
    n, ok2 := x.(int)
    fmt.Println(s, ok, n, ok2)
}
```

```out
entero 42 | texto go | otro
hola true 0 false
```

---

## Resumen

- Interfaz = conjunto de métodos; se cumple sin declararlo.
- Interfaces pequeñas: `Stringer`, `Reader`, `error`.
- Acepta interfaces, devuelve structs.
- `any` acepta todo; `x.(T)` y `switch x.(type)` recuperan el tipo.

=== go-err ===

## La idea: los errores son valores

Go no tiene excepciones. Una función que puede fallar devuelve el error como **último valor de retorno**, y quien llama lo **comprueba**:

```
n, err := strconv.Atoi("42")
fmt.Println(n, err)
_, err = strconv.Atoi("hola")
if err != nil {
    fmt.Println("error:", err)
}
```

```out
42 <nil>
error: strconv.Atoi: parsing "hola": invalid syntax
```

Verás `if err != nil` constantemente. Es repetitivo, pero hace **visible** cada punto donde algo puede fallar.

---

## Crear y devolver errores

```
var ErrSaldo = errors.New("saldo insuficiente")    // error «centinela»

func retirar(saldo, cantidad int) (int, error) {
    if cantidad > saldo {
        return saldo, ErrSaldo
    }
    return saldo - cantidad, nil
}

func main() {
    s, err := retirar(50, 80)
    fmt.Println(s, err)
    s, err = retirar(50, 20)
    fmt.Println(s, err)
}
```

```out
50 saldo insuficiente
30 <nil>
```

`nil` significa «sin error».

---

## Envolver con contexto

Al propagar un error, añade **contexto** con `fmt.Errorf` y `%w` (de *wrap*). Así el mensaje final cuenta toda la historia, y el error original sigue siendo comprobable:

```
var ErrNoEncontrado = errors.New("no encontrado")

func buscarUsuario(id int) error {
    return fmt.Errorf("buscar usuario %d: %w", id, ErrNoEncontrado)
}

func cargarPerfil(id int) error {
    if err := buscarUsuario(id); err != nil {
        return fmt.Errorf("cargar perfil: %w", err)
    }
    return nil
}

func main() {
    err := cargarPerfil(7)
    fmt.Println(err)
    fmt.Println(errors.Is(err, ErrNoEncontrado))
}
```

```out
cargar perfil: buscar usuario 7: no encontrado
true
```

`errors.Is` busca a lo largo de toda la cadena; `errors.As` extrae un error de un tipo concreto.

---

## Errores propios y panic

Cualquier tipo con un método `Error() string` es un error:

```
type ErrValidacion struct{ Campo string }

func (e ErrValidacion) Error() string { return "campo inválido: " + e.Campo }

func main() {
    var err error = ErrValidacion{"email"}
    fmt.Println(err)
    var ev ErrValidacion
    fmt.Println(errors.As(err, &ev), ev.Campo)
}
```

```out
campo inválido: email
true email
```

!> `panic` existe, pero es para situaciones **irrecuperables** (un bug, un estado imposible). Para errores normales (un archivo que no existe, datos inválidos) devuelve un `error`.

---

## Resumen

- Los errores son valores: `resultado, err := f()` e `if err != nil`.
- `errors.New` para errores simples; `fmt.Errorf("...: %w", err)` para añadir contexto.
- `errors.Is` y `errors.As` atraviesan la cadena.
- `panic` solo para lo irrecuperable.

=== go-gor ===

## La idea: miles de tareas ligeras

Una **goroutine** es una función que se ejecuta **de forma concurrente** con el resto del programa. Se lanza con la palabra `go`:

```go
go enviarEmail(usuario)   // se lanza y el programa sigue sin esperar
```

Son ligerísimas: empiezan con unos pocos KB de memoria, así que puedes tener **cientos de miles** a la vez. El *scheduler* de Go las reparte entre los núcleos de la CPU.

> Esta es la gran fortaleza de Go: un servidor puede atender cada petición en su propia goroutine sin preocuparse por el coste.

---

## Esperar con WaitGroup

`go f()` no espera a que `f` termine. Si `main` acaba, el programa termina y las goroutines se cortan. Para esperar se usa un `sync.WaitGroup`:

```
var wg sync.WaitGroup
resultados := make([]int, 5)
for i := 0; i < 5; i++ {
    wg.Add(1)                  // una tarea más pendiente
    go func() {
        defer wg.Done()        // marca la tarea como terminada
        resultados[i] = i * i  // cada una escribe en su posición
    }()
}
wg.Wait()                      // espera a que lleguen a cero
fmt.Println(resultados)
```

```out
[0 1 4 9 16]
```

---

## Condiciones de carrera

Si varias goroutines **modifican la misma variable** sin coordinarse, el resultado es impredecible. Se protege con un `sync.Mutex`:

```
var (
    wg    sync.WaitGroup
    mu    sync.Mutex
    total int
)
for i := 1; i <= 100; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        mu.Lock()
        total += i
        mu.Unlock()
    }()
}
wg.Wait()
fmt.Println(total)
```

```out
5050
```

> `go test -race` y `go run -race` activan el **detector de carreras**, que avisa de accesos concurrentes sin protección. Úsalo siempre que tengas concurrencia.

---

## Concurrencia no es paralelismo

- **Concurrencia**: **estructurar** el programa como tareas independientes.
- **Paralelismo**: **ejecutar** varias a la vez en varios núcleos.

Un programa concurrente puede ejecutarse en un solo núcleo (turnándose) o en muchos.

> Proverbio de Go: «No te comuniques compartiendo memoria; **comparte memoria comunicándote**». En lugar de candados, Go prefiere pasar datos entre goroutines por **channels** (la siguiente lección).

---

## Resumen

- `go f()` lanza una goroutine; son muy baratas.
- `sync.WaitGroup` para esperar a un grupo.
- `sync.Mutex` para proteger datos compartidos; `-race` para detectar problemas.
- Prefiere comunicarte con channels.

=== go-chan ===

## La idea: tuberías entre goroutines

Un **channel** es una tubería tipada por la que una goroutine **envía** valores y otra los **recibe**. Además de transportar datos, **sincroniza**: quien envía y quien recibe se esperan.

```
canal := make(chan string)
go func() {
    canal <- "hola desde otra goroutine"   // enviar
}()
mensaje := <-canal                         // recibir (espera hasta que llegue)
fmt.Println(mensaje)
```

```out
hola desde otra goroutine
```

---

## Con búfer y sin búfer

- **Sin búfer** (`make(chan int)`): enviar **bloquea** hasta que alguien recibe. Es una entrega en mano.
- **Con búfer** (`make(chan int, 3)`): caben hasta 3 valores sin que nadie reciba; solo bloquea cuando está lleno. Es un buzón.

```
buzon := make(chan int, 3)
buzon <- 1
buzon <- 2
buzon <- 3
close(buzon)                // el emisor avisa: no enviaré más
for v := range buzon {      // recibe hasta que se cierra
    fmt.Print(v, " ")
}
fmt.Println()
v, ok := <-buzon            // canal cerrado y vacío
fmt.Println(v, ok)
```

```out
1 2 3 
0 false
```

---

## El patrón productor-consumidor

Un **generador** produce valores en una goroutine y los envía por un channel; el consumidor los recorre con `range`:

```
func generar(n int) <-chan int {     // <-chan: solo se puede recibir
    salida := make(chan int)
    go func() {
        defer close(salida)
        for i := 1; i <= n; i++ {
            salida <- i
        }
    }()
    return salida
}

func cuadrados(entrada <-chan int) <-chan int {
    salida := make(chan int)
    go func() {
        defer close(salida)
        for x := range entrada {
            salida <- x * x
        }
    }()
    return salida
}

func main() {
    suma := 0
    for v := range cuadrados(generar(4)) {
        suma += v
    }
    fmt.Println(suma)
}
```

```out
30
```

Esto es un **pipeline**: cada etapa es una goroutine conectada por channels.

---

## Reglas para no colgarte

- **Solo el emisor cierra** un channel. Enviar a un channel cerrado provoca panic.
- Si todas las goroutines quedan bloqueadas esperando, Go detecta el **deadlock** y aborta: `fatal error: all goroutines are asleep - deadlock!`.
- Enviar a un channel sin búfer desde `main` sin nadie que reciba es el deadlock más típico.

!> Una goroutine bloqueada para siempre en un channel es una **fuga de goroutines**: consume memoria hasta que el programa termina.

---

## Resumen

- `ch <- v` envía; `v := <-ch` recibe; ambos sincronizan.
- Sin búfer = entrega en mano; con búfer = buzón.
- `close` lo hace el emisor; `range` recibe hasta el cierre.
- Pipelines: etapas conectadas por channels.

=== go-select ===

## La idea: esperar varias cosas a la vez

`select` es como un `switch` para **channels**: espera a que **alguno** de varios channels esté listo y ejecuta ese caso.

```
rapido := make(chan string)
lento := make(chan string)
go func() { time.Sleep(10 * time.Millisecond); rapido <- "rápido" }()
go func() { time.Sleep(50 * time.Millisecond); lento <- "lento" }()

for i := 0; i < 2; i++ {
    select {
    case m := <-rapido:
        fmt.Println("llegó", m)
    case m := <-lento:
        fmt.Println("llegó", m)
    }
}
```

```out
llegó rápido
llegó lento
```

---

## Timeouts y no bloquear

Con `time.After` pones un **límite de tiempo** a una espera; con `default`, `select` **no bloquea** si nada está listo:

```
resultado := make(chan string)
go func() {
    time.Sleep(100 * time.Millisecond)
    resultado <- "datos"
}()

select {
case r := <-resultado:
    fmt.Println(r)
case <-time.After(20 * time.Millisecond):
    fmt.Println("timeout: el servicio tarda demasiado")
}

vacio := make(chan int)
select {
case v := <-vacio:
    fmt.Println(v)
default:
    fmt.Println("nada listo, sigo con otra cosa")
}
```

```out
timeout: el servicio tarda demasiado
nada listo, sigo con otra cosa
```

---

## El paquete sync

Además de `WaitGroup` y `Mutex`:

- `sync.RWMutex`: muchos lectores a la vez o un solo escritor.
- `sync.Once`: ejecutar algo **una sola vez** (inicialización perezosa).
- `sync/atomic`: contadores sin candado.

```
var once sync.Once
var n atomic.Int64
var wg sync.WaitGroup
for i := 0; i < 50; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        once.Do(func() { fmt.Println("inicializado una sola vez") })
        n.Add(2)
    }()
}
wg.Wait()
fmt.Println(n.Load())
```

```out
inicializado una sola vez
100
```

---

## Resumen

- `select` espera al primer channel listo.
- `time.After` para timeouts; `default` para no bloquear.
- `sync.Once`, `RWMutex` y `atomic` para casos concretos.

=== go-ctx ===

## La idea: poder cancelar

Un usuario hace una petición, tu servidor llama a la base de datos y a otros dos servicios… y el usuario cierra la pestaña. ¿Debe seguir todo ese trabajo? No. **`context.Context`** transporta a lo largo de toda la cadena de llamadas:

- una señal de **cancelación**,
- una **fecha límite** (*deadline*),
- y algunos valores de la petición.

Por convención es el **primer parámetro** de cualquier función que haga E/S o pueda tardar: `func buscar(ctx context.Context, id int)`.

---

## Cancelación y timeouts

```
ctx, cancel := context.WithTimeout(context.Background(), 30*time.Millisecond)
defer cancel()          // libera recursos siempre

select {
case <-time.After(time.Second):            // trabajo lento simulado
    fmt.Println("terminado")
case <-ctx.Done():                         // se cierra al vencer o cancelar
    fmt.Println("abortado:", ctx.Err())
}
```

```out
abortado: context deadline exceeded
```

```
ctx, cancel := context.WithCancel(context.Background())
cancel()
<-ctx.Done()
fmt.Println(ctx.Err())
```

```out
context canceled
```

---

## Cancelación en cascada

Los contextos forman un **árbol**: si cancelas uno, se cancelan todos sus hijos. Así, cancelar la petición del usuario detiene automáticamente las llamadas a la base de datos y a otros servicios que colgaban de ella.

```
func trabajador(ctx context.Context, id int, wg *sync.WaitGroup) {
    defer wg.Done()
    <-ctx.Done()
    fmt.Println("trabajador", id, "se detiene")
}

func main() {
    padre, cancelar := context.WithCancel(context.Background())
    hijo, cancelarHijo := context.WithCancel(padre)
    defer cancelarHijo()
    var wg sync.WaitGroup
    wg.Add(1)
    go trabajador(hijo, 1, &wg)
    cancelar()          // cancelar el padre cancela al hijo
    wg.Wait()
}
```

```out
trabajador 1 se detiene
```

!> No guardes un `Context` dentro de un struct ni uses `WithValue` para pasar parámetros normales: el contexto es para cancelación, plazos y datos transversales de la petición (como un ID de traza).

---

## Resumen

- `context.Context` lleva cancelación, plazos y valores de la petición.
- Primer parámetro de las funciones que hacen E/S.
- `WithTimeout`, `WithCancel`; siempre `defer cancel()`.
- Cancelar un contexto cancela a todos sus hijos.

=== go-gen ===

## La idea: no repetir por cada tipo

Antes de Go 1.18, para sumar una lista de `int` y otra de `float64` escribías dos funciones idénticas. Los **genéricos** permiten escribir una sola, con **parámetros de tipo** entre corchetes:

```
func Sumar[T int | float64](nums []T) T {
    var total T
    for _, n := range nums {
        total += n
    }
    return total
}

func main() {
    fmt.Println(Sumar([]int{1, 2, 3}), Sumar([]float64{1.5, 2.5}))
}
```

```out
6 4
```

`T int | float64` es una **restricción**: T puede ser `int` o `float64`.

---

## Restricciones habituales

| Restricción | Permite |
|---|---|
| `any` | Cualquier tipo (sin operaciones especiales) |
| `comparable` | Usar `==` y `!=` (y ser clave de map) |
| `cmp.Ordered` | Usar `<`, `>` (números y strings) |
| `~int \| ~float64` | Tipos cuyo tipo base es int o float64 |

```
func Maximo[T cmp.Ordered](a, b T) T {
    if a > b {
        return a
    }
    return b
}

func Contiene[T comparable](lista []T, x T) bool {
    for _, v := range lista {
        if v == x {
            return true
        }
    }
    return false
}

func main() {
    fmt.Println(Maximo(3, 9), Maximo("go", "rust"))
    fmt.Println(Contiene([]string{"a", "b"}, "b"))
}
```

```out
9 rust
true
```

---

## Tipos genéricos

```
type Pila[T any] struct {
    items []T
}

func (p *Pila[T]) Push(x T) { p.items = append(p.items, x) }

func (p *Pila[T]) Pop() (T, bool) {
    var cero T
    if len(p.items) == 0 {
        return cero, false
    }
    x := p.items[len(p.items)-1]
    p.items = p.items[:len(p.items)-1]
    return x, true
}

func main() {
    var p Pila[string]
    p.Push("a")
    p.Push("b")
    x, _ := p.Pop()
    _, ok := (&Pila[int]{}).Pop()
    fmt.Println(x, ok)
}
```

```out
b false
```

> La biblioteca estándar ya trae funciones genéricas en `slices`, `maps` y `cmp`. Úsalas antes de escribir las tuyas. Y no conviertas todo en genérico: úsalos cuando eviten duplicación real.

---

## Resumen

- `func F[T restriccion](...)` y `type Tipo[T any] struct`.
- Restricciones: `any`, `comparable`, `cmp.Ordered`, uniones con `|`.
- Paquetes `slices`, `maps`, `cmp` ya resuelven mucho.

=== go-test ===

## La idea: tests incluidos en el lenguaje

Go no necesita frameworks externos para testear. Los tests van en archivos `*_test.go` junto al código, en funciones `TestXxx(t *testing.T)`:

```go
// calculadora_test.go
package calculadora

import "testing"

func TestSumar(t *testing.T) {
    if got := Sumar(2, 3); got != 5 {
        t.Errorf("Sumar(2, 3) = %d; quería 5", got)
    }
}
```

```bash
go test ./...          # todos los paquetes del proyecto
go test -v -run Sumar  # con detalle, solo los que encajan
go test -race -cover   # detector de carreras y cobertura
```

---

## Table-driven tests

El estilo idiomático: una **tabla de casos** y un bucle. Añadir un caso es añadir una fila.

```go
func TestEsPar(t *testing.T) {
    casos := []struct {
        nombre   string
        entrada  int
        esperado bool
    }{
        {"cero", 0, true},
        {"impar", 7, false},
        {"negativo par", -4, true},
    }
    for _, c := range casos {
        t.Run(c.nombre, func(t *testing.T) {
            if got := EsPar(c.entrada); got != c.esperado {
                t.Errorf("EsPar(%d) = %v; quería %v", c.entrada, got, c.esperado)
            }
        })
    }
}
```

`t.Run` crea un subtest por fila: si falla «negativo par», sabes exactamente cuál.

---

## Benchmarks y fuzzing

```go
func BenchmarkSumar(b *testing.B) {
    for i := 0; i < b.N; i++ {
        Sumar(2, 3)
    }
}
```

```bash
go test -bench=. -benchmem    # tiempo y memoria por operación
```

**Fuzzing** (`func FuzzXxx(f *testing.F)`): Go genera entradas aleatorias buscando las que rompen tu código.

---

## El tooling de Go

| Comando | Para qué |
|---|---|
| `go mod init` / `go mod tidy` | Crear el módulo y sincronizar dependencias |
| `go build` | Compilar a un binario |
| `go run main.go` | Compilar y ejecutar |
| `go fmt` | Formatear (no se discute el estilo) |
| `go vet` | Detectar código sospechoso |
| `golangci-lint` | Muchos linters juntos (herramienta externa) |

`go.mod` declara el nombre del módulo, la versión de Go y las dependencias.

---

## Resumen

- Tests en `*_test.go`, funciones `TestXxx`, `t.Errorf`.
- Table-driven tests con `t.Run`.
- Benchmarks (`-bench`), fuzzing, `-race`, `-cover`.
- `go mod`, `go fmt`, `go vet`.

=== go-http ===

## La idea: una API solo con la biblioteca estándar

Go se hizo popular para servidores porque **la biblioteca estándar ya trae** un servidor HTTP de calidad de producción. No necesitas framework para una API sencilla.

```go
package main

import (
    "encoding/json"
    "net/http"
)

type Tarea struct {
    ID     int    `json:"id"`
    Titulo string `json:"titulo"`
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /tareas/{id}", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(Tarea{ID: 1, Titulo: "aprender Go " + r.PathValue("id")})
    })
    http.ListenAndServe(":8080", mux)
}
```

Desde Go 1.22, las rutas admiten método y parámetros: `"GET /tareas/{id}"`.

---

## JSON y struct tags

Las **etiquetas** entre comillas invertidas dicen cómo se llama cada campo en JSON:

```
type Usuario struct {
    Nombre string `json:"nombre"`
    Email  string `json:"email,omitempty"`   // se omite si está vacío
    clave  string                            // minúscula: no se exporta
}

func main() {
    b, _ := json.Marshal(Usuario{Nombre: "Ada", clave: "secreta"})
    fmt.Println(string(b))

    var u Usuario
    err := json.Unmarshal([]byte(`{"nombre":"Linus","email":"l@x.dev"}`), &u)
    fmt.Println(u.Nombre, u.Email, err)
}
```

```out
{"nombre":"Ada"}
Linus l@x.dev <nil>
```

`Unmarshal` recibe un **puntero** porque tiene que rellenar tu variable.

---

## Probar un handler sin red

`httptest` simula peticiones y respuestas: así se testean los handlers en milisegundos.

```
func saludo(w http.ResponseWriter, r *http.Request) {
    nombre := r.URL.Query().Get("nombre")
    if nombre == "" {
        http.Error(w, "falta el nombre", http.StatusBadRequest)
        return
    }
    fmt.Fprintf(w, "hola, %s", nombre)
}

func main() {
    for _, url := range []string{"/saludo?nombre=Ada", "/saludo"} {
        rec := httptest.NewRecorder()
        saludo(rec, httptest.NewRequest("GET", url, nil))
        fmt.Println(rec.Code, strings.TrimSpace(rec.Body.String()))
    }
}
```

```out
200 hola, Ada
400 falta el nombre
```

---

## En producción

!> `http.ListenAndServe` usa un servidor **sin timeouts**: un cliente lento puede mantener conexiones abiertas para siempre. En producción, crea un `http.Server` con `ReadTimeout`, `WriteTimeout` e `IdleTimeout`.

Otras buenas prácticas:

- Usa el `r.Context()` de la petición para cancelar el trabajo si el cliente se va.
- Haz un **apagado ordenado** con `server.Shutdown(ctx)`.
- Para el cliente HTTP, crea un `http.Client` con `Timeout`: el cliente por defecto tampoco lo tiene.

---

## Resumen

- `net/http` basta para una API: `ServeMux`, handlers, rutas con método y parámetros.
- `encoding/json` con struct tags; `Unmarshal` con puntero.
- `httptest` para probar handlers.
- Configura siempre timeouts en servidor y cliente.

=== go-perf ===

## La idea: medir, luego optimizar

Go es rápido por defecto, pero en servicios con mucho tráfico cada asignación de memoria cuenta. La regla de siempre: **mide antes de cambiar nada**.

```bash
go test -bench=. -benchmem          # ns/op, B/op, allocs/op
go test -cpuprofile cpu.out -bench=.
go tool pprof cpu.out               # ¿dónde se va la CPU?
go build -gcflags=-m                # ¿qué variables escapan al heap?
```

**pprof** te muestra qué funciones consumen más CPU o memoria, incluso en un servidor en producción (con `net/http/pprof`).

---

## Reducir asignaciones

Cada objeto en el heap es trabajo extra para el **recolector de basura**. Las mejoras más comunes:

- **Reservar capacidad** cuando sabes el tamaño: `make([]T, 0, n)`.
- **`strings.Builder`** para construir texto en bucles.
- Reutilizar búferes temporales con **`sync.Pool`**.

```
var sb strings.Builder
for i := 0; i < 5; i++ {
    fmt.Fprintf(&sb, "%d,", i)
}
fmt.Println(sb.String())

nums := make([]int, 0, 1000)
for i := 0; i < 1000; i++ {
    nums = append(nums, i)
}
fmt.Println(len(nums), cap(nums))
```

```out
0,1,2,3,4,
1000 1000
```

Sin la capacidad reservada, `append` habría reasignado y copiado el slice varias veces.

---

## Escape analysis

El compilador decide si una variable vive en el **stack** (gratis, se libera sola) o en el **heap** (la gestiona el GC). Si su dirección «escapa» de la función (por ejemplo, devuelves un puntero a ella), va al heap.

```go
func nuevo() *Usuario {
    u := Usuario{}   // escapa: se devuelve su dirección → heap
    return &u
}
```

`go build -gcflags=-m` te lo muestra. No hace falta obsesionarse: solo importa en el código más caliente.

---

## El recolector de basura

El GC de Go es **concurrente** y está diseñado para pausas muy cortas (menos de un milisegundo). Se ajusta con:

- `GOGC`: cuánto puede crecer el heap antes de recolectar (100 por defecto).
- `GOMEMLIMIT`: un límite de memoria; el GC trabaja más al acercarse.

---

## Resumen

- Mide con benchmarks (`-benchmem`) y `pprof`.
- Reserva capacidad, usa `strings.Builder` y `sync.Pool`.
- Escape analysis: lo que escapa va al heap.
- El GC se ajusta con `GOGC` y `GOMEMLIMIT`.
