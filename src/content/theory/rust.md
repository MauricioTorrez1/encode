=== rs-vars ===

## La idea: rápido y seguro a la vez

**Rust** es tan rápido como C o C++, pero el compilador **impide** los errores de memoria más peligrosos (usar memoria liberada, condiciones de carrera) **antes de ejecutar**. Por eso lo usan Mozilla, Microsoft, Amazon, Cloudflare, Discord y el propio kernel de Linux.

A cambio, el compilador es exigente: al principio te dirá «no» a menudo. Sus mensajes de error son muy buenos y casi siempre te sugieren la solución.

```rust
fn main() {
    println!("Hola, Rust");
}
```

`println!` lleva `!` porque es una **macro** (genera código al compilar), no una función.

---

## Inmutable por defecto

En Rust las variables **no se pueden cambiar** salvo que lo digas con `mut`:

```
let x = 5;
let mut contador = 0;
contador += 1;
println!("{x} {contador}");
```

```out
5 1
```

Si quitas el `mut` e intentas `contador += 1`, **no compila**. Esto evita cambios accidentales: si algo cambia, lo ves en la declaración.

**Shadowing**: puedes declarar otra variable con el mismo nombre, que «tapa» a la anterior (incluso con otro tipo):

```
let espacios = "   ";
let espacios = espacios.len();
println!("{espacios}");
```

```out
3
```

---

## Tipos

| Tipo | Ejemplos |
|---|---|
| Enteros con signo | `i8`, `i16`, `i32` (por defecto), `i64`, `i128` |
| Enteros sin signo | `u8`, `u32`, `u64`, `usize` (índices) |
| Decimales | `f64` (por defecto), `f32` |
| Otros | `bool`, `char` (un carácter Unicode, 4 bytes) |
| Compuestos | tuplas `(i32, f64)`, arrays `[i32; 3]` |

```
let edad: u8 = 30;
let pi = 3.1416;
let letra: char = 'ñ';
let punto = (3, 4);
let dias = [1, 2, 3];
println!("{edad} {pi} {letra} {} {}", punto.0, dias.len());
println!("{}", 7 / 2);
println!("{}", 7.0 / 2.0);
println!("{}", edad as f64 / 4.0);
```

```out
30 3.1416 ñ 3 3
3
3.5
7.5
```

Rust **no convierte tipos solo**: `edad as f64` es explícito.

---

## Desbordamiento

!> Si un entero se desborda (`u8` = 255 + 1), en modo *debug* el programa se detiene con un *panic*; en *release* da la vuelta. Para controlarlo explícitamente hay `checked_add`, `wrapping_add` y `saturating_add`.

```
let x: u8 = 250;
println!("{:?}", x.checked_add(10));
println!("{}", x.wrapping_add(10));
println!("{}", x.saturating_add(10));
```

```out
None
4
255
```

---

## Resumen

- `let` crea variables **inmutables**; `let mut` para poder cambiarlas.
- Tipos explícitos o inferidos; conversiones con `as`.
- `println!("{variable}")` interpola variables.
- El desbordamiento se trata de forma explícita.

=== rs-ctrl ===

## La idea: casi todo es una expresión

En Rust, la mayoría de construcciones **devuelven un valor**. Un `if` puede asignarse a una variable:

```
let n = 7;
let tipo = if n % 2 == 0 { "par" } else { "impar" };
println!("{tipo}");
```

```out
impar
```

Las dos ramas deben devolver el **mismo tipo**. Sin paréntesis en la condición, llaves obligatorias, y la condición debe ser un `bool`.

---

## Bucles

```
for i in 1..4 {                 // 1, 2, 3 (excluye el 4)
    print!("{i} ");
}
println!();
for i in (1..=3).rev() {        // 3, 2, 1 (..= incluye el final)
    print!("{i} ");
}
println!();

let mut n = 1;
while n < 100 {
    n *= 3;
}
println!("{n}");

let mut intentos = 0;
let resultado = loop {          // loop infinito que devuelve un valor
    intentos += 1;
    if intentos == 4 {
        break intentos * 10;
    }
};
println!("{resultado}");
```

```out
1 2 3 
3 2 1 
243
40
```

---

## match: el switch con superpoderes

`match` compara un valor con **patrones** y es **exhaustivo**: el compilador obliga a cubrir todos los casos (con `_` como comodín).

```
for nota in [10, 7, 4, 11] {
    let texto = match nota {
        9 | 10 => "sobresaliente",
        5..=8 => "aprobado",
        0..=4 => "suspenso",
        _ => "nota inválida",
    };
    println!("{nota}: {texto}");
}
```

```out
10: sobresaliente
7: aprobado
4: suspenso
11: nota inválida
```

Si quitas la rama `_`, el compilador se queja: «non-exhaustive patterns». Esa red de seguridad es una de las mejores cosas de Rust.

---

## Resumen

- `if` es una expresión: devuelve valor.
- `for x in a..b` (excluye `b`), `a..=b` (incluye), `while`, `loop` con `break valor`.
- `match` con patrones, rangos y `|`; siempre exhaustivo.

=== rs-fn ===

## La idea: tipos explícitos y retorno implícito

```
fn area(ancho: f64, alto: f64) -> f64 {
    ancho * alto          // sin ; → es el valor devuelto
}

fn saludar(nombre: &str) {
    println!("Hola, {nombre}");
}

fn main() {
    println!("{}", area(3.0, 4.0));
    saludar("Ada");
}
```

```out
12
Hola, Ada
```

- Los parámetros **siempre** llevan tipo.
- `-> Tipo` indica qué devuelve.
- **La última expresión sin punto y coma** es el valor de retorno. `return` sirve para salir antes.

---

## El punto y coma importa

En Rust, una línea con `;` es una **sentencia** (no devuelve nada); sin `;` es una **expresión** (devuelve su valor).

```
fn doble(n: i32) -> i32 {
    if n < 0 {
        return 0;        // salida temprana
    }
    n * 2                // valor devuelto
}

fn main() {
    println!("{} {}", doble(5), doble(-3));
}
```

```out
10 0
```

!> Si escribes `n * 2;` (con punto y coma), la función devuelve `()` (nada) en lugar de `i32` y no compila: «mismatched types: expected `i32`, found `()`».

---

## Varios valores y closures

Para devolver varios valores, usa una **tupla**:

```
fn min_max(nums: &[i32]) -> (i32, i32) {
    let mut lo = nums[0];
    let mut hi = nums[0];
    for &n in nums {
        if n < lo { lo = n; }
        if n > hi { hi = n; }
    }
    (lo, hi)
}

fn main() {
    let (lo, hi) = min_max(&[4, 9, 1, 7]);
    println!("{lo} {hi}");
    let base = 10;
    let sumar = |x| x + base;       // closure: función anónima que captura base
    println!("{}", sumar(5));
}
```

```out
1 9
15
```

---

## Resumen

- `fn nombre(param: Tipo) -> Retorno { ... }`.
- La última expresión sin `;` es el resultado; `return` para salir antes.
- Tuplas para devolver varios valores.
- Closures `|x| x + 1` que capturan su entorno.

=== rs-own ===

## La idea: cada valor tiene un único dueño

Este es **el** concepto de Rust. Sin entenderlo, el compilador parece caprichoso; entendiéndolo, todo encaja.

En otros lenguajes, o liberas la memoria a mano (C, propenso a errores) o lo hace un **recolector de basura** (Java, Python, Go; cuesta rendimiento). Rust usa un tercer camino: **ownership** (propiedad).

Tres reglas:

1. Cada valor tiene **un dueño** (una variable).
2. Solo puede haber **un dueño a la vez**.
3. Cuando el dueño sale de su ámbito (la llave `}`), el valor **se libera** automáticamente.

> Es como un libro de la biblioteca: solo una persona lo tiene en préstamo. Cuando lo devuelve, deja de ser suyo.

---

## Mover

Con tipos que guardan datos en el heap (como `String` o `Vec`), asignar a otra variable **mueve** la propiedad:

```
let a = String::from("hola");
let b = a;                  // la propiedad pasa a b
// println!("{a}");         // ERROR: a ya no es válida
println!("{b}");
```

```out
hola
```

```text
antes:  a ──► "hola" (heap)
después: a (inválida)
         b ──► "hola"
```

¿Por qué? Si `a` y `b` fueran dueñas de la misma memoria, al salir del ámbito ambas intentarían liberarla: un error grave (*double free*). Rust lo impide moviendo.

---

## Copiar y clonar

Los tipos **simples** que viven enteros en el stack (`i32`, `f64`, `bool`, `char` y tuplas de ellos) implementan `Copy`: asignarlos **copia** el valor y el original sigue válido.

```
let x = 5;
let y = x;            // copia
println!("{x} {y}");

let s1 = String::from("rust");
let s2 = s1.clone();  // copia profunda explícita (cuesta memoria y tiempo)
println!("{s1} {s2}");
```

```out
5 5
rust rust
```

> `.clone()` es explícito a propósito: así ves en el código dónde se copian datos grandes.

---

## Funciones y propiedad

Pasar un valor a una función también lo **mueve**. Devolverlo devuelve la propiedad:

```
fn consumir(s: String) -> usize {
    s.len()
}                                // s se libera aquí

fn main() {
    let texto = String::from("hola");
    let n = consumir(texto);
    // println!("{texto}");      // ERROR: texto se movió a la función
    println!("{n}");
}
```

```out
4
```

Mover y devolver todo el rato sería incomodísimo. Por eso existe el **préstamo** (*borrowing*), la siguiente lección.

---

## Resumen

- Cada valor tiene un único dueño; al salir de ámbito, se libera.
- Asignar o pasar un `String`/`Vec` lo **mueve**; el original queda inválido.
- Los tipos simples (`Copy`) se copian; `.clone()` copia explícitamente lo demás.
- Sin recolector de basura y sin liberar a mano.

?> «¿Qué es ownership y qué problema resuelve?» es la pregunta clásica en entrevistas de Rust.

=== rs-borrow ===

## La idea: prestar sin regalar

Casi siempre quieres que una función **use** un valor sin quedárselo. Para eso se **presta** con una **referencia** (`&`):

```
fn longitud(s: &String) -> usize {   // recibe un préstamo
    s.len()
}

fn main() {
    let texto = String::from("encode");
    let n = longitud(&texto);         // presta texto
    println!("{texto} tiene {n} letras");   // texto sigue siendo nuestro
}
```

```out
encode tiene 6 letras
```

---

## Préstamos de lectura y de escritura

- `&T`: **préstamo compartido**: solo lectura. Puede haber **muchos** a la vez.
- `&mut T`: **préstamo exclusivo**: lectura y escritura. Solo **uno** a la vez.

```
fn exclamar(s: &mut String) {
    s.push_str("!");
}

fn main() {
    let mut saludo = String::from("hola");
    exclamar(&mut saludo);
    exclamar(&mut saludo);
    println!("{saludo}");
}
```

```out
hola!!
```

---

## La regla de oro

En cualquier momento puedes tener:

- **o bien** muchas referencias de solo lectura (`&T`),
- **o bien** una sola referencia mutable (`&mut T`),
- **nunca las dos a la vez**.

> Como un documento compartido: muchos pueden leerlo a la vez, pero si alguien lo está editando, nadie más puede leer ni editar hasta que termine.

Esta regla elimina **en compilación** las condiciones de carrera y errores como modificar una lista mientras la recorres:

```rust
let mut v = vec![1, 2, 3];
let primero = &v[0];     // préstamo de lectura
v.push(4);               // ERROR: préstamo mutable mientras hay uno de lectura
println!("{primero}");
```

¿Por qué es peligroso? `push` puede mover el vector a otra zona de memoria al crecer, y `primero` quedaría apuntando a memoria liberada. En C esto sería un bug silencioso; en Rust, no compila.

---

## Slices: vistas prestadas

Un **slice** es una referencia a una parte de una colección: `&str` es una vista de texto, `&[T]` una vista de un array o vector.

```
fn primera_palabra(texto: &str) -> &str {
    texto.split(' ').next().unwrap_or("")
}

fn main() {
    let frase = String::from("hola mundo");
    let nums = vec![10, 20, 30, 40];
    println!("{}", primera_palabra(&frase));
    println!("{:?}", &nums[1..3]);
}
```

```out
hola
[20, 30]
```

> Para parámetros de texto usa `&str` en vez de `&String`: acepta tanto `String` como literales.

---

## Resumen

- `&T` presta para leer; `&mut T` presta para modificar.
- Muchos lectores **o** un escritor, nunca ambos.
- Las referencias nunca pueden vivir más que el dato (lo verás en lifetimes).
- `&str` y `&[T]` son vistas prestadas.

=== rs-struct ===

## La idea: tipos con datos y métodos

Un **struct** agrupa datos relacionados; con `impl` le añades **métodos**.

```
struct Rectangulo {
    ancho: u32,
    alto: u32,
}

impl Rectangulo {
    fn cuadrado(lado: u32) -> Self {      // función asociada («constructor»)
        Rectangulo { ancho: lado, alto: lado }
    }

    fn area(&self) -> u32 {               // método que lee
        self.ancho * self.alto
    }

    fn escalar(&mut self, factor: u32) {  // método que modifica
        self.ancho *= factor;
        self.alto *= factor;
    }
}

fn main() {
    let mut r = Rectangulo { ancho: 3, alto: 4 };
    println!("{}", r.area());
    r.escalar(2);
    println!("{}", r.area());
    println!("{}", Rectangulo::cuadrado(5).area());
}
```

```out
12
48
25
```

---

## self, &self y &mut self

El primer parámetro de un método dice cómo usa el objeto:

| Receptor | Significa |
|---|---|
| `&self` | Solo lo lee |
| `&mut self` | Lo modifica |
| `self` | Se lo queda (lo consume) |

Las funciones sin `self` (como `cuadrado`) se llaman con `Tipo::funcion()`. Por convención, el «constructor» se llama `new`.

---

## derive: implementaciones gratis

Con `#[derive(...)]` el compilador genera automáticamente capacidades comunes:

```
#[derive(Debug, Clone, PartialEq, Default)]
struct Config {
    puerto: u16,
    debug: bool,
}

fn main() {
    let a = Config { puerto: 8080, ..Default::default() };
    let b = a.clone();
    println!("{:?}", a);
    println!("{}", a == b);
    println!("{:#?}", Config::default());
}
```

```out
Config { puerto: 8080, debug: false }
true
Config {
    puerto: 0,
    debug: false,
}
```

- `Debug`: imprimir con `{:?}` (o `{:#?}` bonito).
- `Clone`: `.clone()`. `PartialEq`: comparar con `==`. `Default`: valores por defecto.

---

## Resumen

- `struct` con campos; `impl` con métodos.
- `&self` lee, `&mut self` modifica, `self` consume.
- `Tipo::new()` como constructor por convención.
- `#[derive(Debug, Clone, PartialEq, Default)]`.

=== rs-enum ===

## La idea: un valor que puede ser una de varias formas

Un **enum** de Rust es mucho más potente que en otros lenguajes: cada variante puede llevar **datos distintos**.

```
enum Pago {
    Efectivo,
    Tarjeta { ultimos4: String },
    Transferencia(String),
}

fn describir(p: &Pago) -> String {
    match p {
        Pago::Efectivo => "en efectivo".to_string(),
        Pago::Tarjeta { ultimos4 } => format!("con tarjeta ****{ultimos4}"),
        Pago::Transferencia(iban) => format!("por transferencia a {iban}"),
    }
}

fn main() {
    let pagos = vec![Pago::Efectivo, Pago::Tarjeta { ultimos4: "4242".into() }, Pago::Transferencia("ES12".into())];
    for p in &pagos {
        println!("Pagado {}", describir(p));
    }
}
```

```out
Pagado en efectivo
Pagado con tarjeta ****4242
Pagado por transferencia a ES12
```

---

## Estados imposibles, imposibles

Con enums modelas **solo lo que puede ocurrir**. Compara:

```rust
// Frágil: ¿qué significa conectado = false pero con ip?
struct Conexion { conectado: bool, ip: Option<String>, error: Option<String> }

// Robusto: cada estado tiene exactamente sus datos
enum Estado {
    Desconectado,
    Conectando,
    Conectado { ip: String },
    Fallido { error: String },
}
```

Y como `match` es **exhaustivo**, si mañana añades una variante, el compilador te señala cada lugar del código que debes actualizar.

---

## if let y patrones

Cuando solo te interesa **una** variante, `if let` es más corto que `match`:

```
enum Respuesta {
    Ok(u16),
    Error(String),
}

fn main() {
    let r = Respuesta::Ok(200);
    if let Respuesta::Ok(codigo) = r {
        println!("éxito con código {codigo}");
    }
    let n = 15;
    let texto = match n {
        x if x % 15 == 0 => "fizzbuzz",      // guarda: condición extra
        x if x % 3 == 0 => "fizz",
        _ => "otro",
    };
    println!("{texto}");
}
```

```out
éxito con código 200
fizzbuzz
```

---

## Resumen

- Las variantes de un enum pueden llevar datos distintos.
- `match` exhaustivo; `if let` para un solo caso; guardas con `if`.
- Usa enums para que los estados imposibles no se puedan representar.

=== rs-opt ===

## La idea: sin null ni excepciones

Rust **no tiene `null`** ni **excepciones**. En su lugar usa dos enums de la biblioteca estándar, y el compilador te **obliga** a tratar los dos casos.

```rust
enum Option<T> { Some(T), None }        // puede que no haya valor
enum Result<T, E> { Ok(T), Err(E) }     // puede que falle
```

```
let v = vec![10, 20, 30];
println!("{:?} {:?}", v.get(1), v.get(9));
let n: Result<i32, _> = "42".parse();
let m: Result<i32, _> = "hola".parse::<i32>();
println!("{:?} {}", n, m.is_err());
```

```out
Some(20) None
Ok(42) true
```

---

## Sacar el valor con seguridad

```
let nombre: Option<&str> = None;
println!("{}", nombre.unwrap_or("anónimo"));

let edad: Option<u32> = Some(17);
println!("{:?}", edad.map(|e| e + 1));
println!("{:?}", edad.filter(|&e| e >= 18));

match "7".parse::<i32>() {
    Ok(n) => println!("número {n}"),
    Err(e) => println!("error: {e}"),
}
```

```out
anónimo
Some(18)
None
número 7
```

!> `.unwrap()` saca el valor o **detiene el programa** (*panic*) si es `None`/`Err`. Úsalo solo en tests o prototipos. Mejor `.expect("por qué no debería fallar")`, o tratar el caso.

---

## El operador ?

En una función que devuelve `Result`, `?` dice: «si es `Err`, devuelve ese error ya; si es `Ok`, dame el valor».

```
fn sumar_textos(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
    let x: i32 = a.parse()?;
    let y: i32 = b.parse()?;
    Ok(x + y)
}

fn main() {
    println!("{:?}", sumar_textos("20", "22"));
    println!("{}", sumar_textos("20", "abc").is_err());
}
```

```out
Ok(42)
true
```

Es el equivalente de las excepciones que se propagan, pero **visible** en cada línea donde puede fallar.

---

## Resumen

- `Option<T>`: `Some(valor)` o `None`. `Result<T, E>`: `Ok(valor)` o `Err(error)`.
- `match`, `if let`, `unwrap_or`, `map`, `filter` para tratarlos.
- `?` propaga errores en funciones que devuelven `Result`.
- Evita `unwrap()` fuera de tests.

=== rs-coll ===

## La idea: las tres colecciones de siempre

```
let mut v: Vec<i32> = Vec::new();
v.push(3);
v.push(1);
v.extend([4, 1, 5]);
v.sort();
v.dedup();                         // quita duplicados consecutivos
println!("{:?} {} {:?}", v, v.len(), v.first());

let w = vec![1, 2, 3];             // macro para crear con valores
for x in &w {                      // recorrer prestando
    print!("{} ", x * 10);
}
println!();
```

```out
[1, 3, 4, 5] 4 Some(1)
10 20 30 
```

---

## HashMap

```
use std::collections::HashMap;

fn main() {
    let mut stock: HashMap<String, i32> = HashMap::new();
    stock.insert("cafe".to_string(), 3);
    stock.insert("te".to_string(), 5);
    *stock.get_mut("cafe").unwrap() += 2;
    println!("{:?} {:?}", stock.get("cafe"), stock.get("zumo"));

    let mut cuenta = HashMap::new();
    for palabra in "a b a c a".split(' ') {
        *cuenta.entry(palabra).or_insert(0) += 1;   // el idiom para contar
    }
    let mut pares: Vec<_> = cuenta.into_iter().collect();
    pares.sort();
    println!("{:?}", pares);
}
```

```out
Some(5) None
[("a", 3), ("b", 1), ("c", 1)]
```

> El orden de un `HashMap` no está garantizado. Si lo necesitas ordenado, usa `BTreeMap`.

---

## String frente a &str

Esto confunde a todo el mundo al principio:

- **`String`**: texto **propio**, en el heap, que puede crecer. Lo creas con `String::from("…")` o `"…".to_string()`.
- **`&str`**: una **vista prestada** de un texto (un literal o un trozo de un `String`).

```
let mut s = String::from("hola");
s.push_str(" mundo");
let vista: &str = &s[0..4];
println!("{s} | {vista} | {}", s.to_uppercase());
for (i, c) in "añb".chars().enumerate() {
    print!("{i}:{c} ");
}
println!();
println!("{} bytes, {} caracteres", "añb".len(), "añb".chars().count());
```

```out
hola mundo | hola | HOLA MUNDO
0:a 1:ñ 2:b 
4 bytes, 3 caracteres
```

!> Los strings son UTF-8: `len()` cuenta **bytes**, no letras. Para recorrer letras usa `.chars()`.

---

## Resumen

| Necesito… | Uso |
|---|---|
| Lista dinámica | `Vec<T>` |
| Clave → valor | `HashMap` / `BTreeMap` (ordenado) |
| Sin duplicados | `HashSet` / `BTreeSet` |
| Cola por ambos extremos | `VecDeque` |
| Texto propio / vista | `String` / `&str` |

=== rs-err ===

## La idea: errores que se pueden tratar

Rust distingue dos tipos de errores:

- **Irrecuperables**: un bug, un estado imposible. Se usa `panic!` y el programa se detiene.
- **Recuperables**: un archivo que no existe, un dato mal formado. Se devuelve un `Result` y quien llama decide.

En una biblioteca o servicio serio, casi todo debe ser `Result`.

---

## Tu propio tipo de error

Un **enum** describe todo lo que puede fallar en tu módulo. Implementar `Display` permite mostrarlo al usuario:

```
use std::fmt;

#[derive(Debug)]
enum ErrorPedido {
    SinStock(String),
    CantidadInvalida(i32),
}

impl fmt::Display for ErrorPedido {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ErrorPedido::SinStock(p) => write!(f, "no queda stock de {p}"),
            ErrorPedido::CantidadInvalida(n) => write!(f, "cantidad inválida: {n}"),
        }
    }
}

fn pedir(producto: &str, cantidad: i32) -> Result<String, ErrorPedido> {
    if cantidad <= 0 {
        return Err(ErrorPedido::CantidadInvalida(cantidad));
    }
    if producto == "té" {
        return Err(ErrorPedido::SinStock(producto.to_string()));
    }
    Ok(format!("{cantidad} x {producto}"))
}

fn main() {
    for (p, c) in [("café", 2), ("té", 1), ("café", 0)] {
        match pedir(p, c) {
            Ok(r) => println!("ok: {r}"),
            Err(e) => println!("error: {e}"),
        }
    }
}
```

```out
ok: 2 x café
error: no queda stock de té
error: cantidad inválida: 0
```

---

## Convertir errores con From

Para que `?` convierta automáticamente un error de otra librería en el tuyo, implementa `From`:

```
#[derive(Debug)]
enum ErrorApp {
    NoEsNumero(std::num::ParseIntError),
}

impl From<std::num::ParseIntError> for ErrorApp {
    fn from(e: std::num::ParseIntError) -> Self {
        ErrorApp::NoEsNumero(e)
    }
}

fn doble(texto: &str) -> Result<i32, ErrorApp> {
    let n: i32 = texto.trim().parse()?;     // ParseIntError → ErrorApp
    Ok(n * 2)
}

fn main() {
    println!("{:?}", doble(" 21 "));
    println!("{}", matches!(doble("x"), Err(ErrorApp::NoEsNumero(_))));
}
```

```out
Ok(42)
true
```

---

## En proyectos reales

Escribir todo esto a mano es repetitivo, así que se usan dos crates muy populares:

- **`thiserror`** (en **bibliotecas**): genera `Display` y `From` con anotaciones: `#[error("no queda stock de {0}")]`.
- **`anyhow`** (en **aplicaciones**): un `anyhow::Result<T>` que acepta cualquier error y permite añadir contexto: `.context("leyendo la configuración")?`.

`Box<dyn std::error::Error>` es la opción sin dependencias para aceptar «cualquier error».

---

## Resumen

- `panic!` para bugs; `Result` para lo recuperable.
- Un `enum` de errores + `Display` para mensajes claros.
- `From` para que `?` convierta errores automáticamente.
- `thiserror` en bibliotecas, `anyhow` en aplicaciones.

=== rs-trait ===

## La idea: comportamiento compartido

Un **trait** define un comportamiento que distintos tipos pueden implementar, como las interfaces de otros lenguajes.

```
trait Describir {
    fn nombre(&self) -> String;
    fn describir(&self) -> String {               // implementación por defecto
        format!("Soy {}", self.nombre())
    }
}

struct Perro;
struct Robot { modelo: u32 }

impl Describir for Perro {
    fn nombre(&self) -> String { "un perro".to_string() }
}

impl Describir for Robot {
    fn nombre(&self) -> String { format!("el robot {}", self.modelo) }
    fn describir(&self) -> String { format!("BIP. {}", self.nombre().to_uppercase()) }
}

fn main() {
    println!("{}", Perro.describir());
    println!("{}", Robot { modelo: 42 }.describir());
}
```

```out
Soy un perro
BIP. EL ROBOT 42
```

---

## Estático o dinámico

Hay dos formas de aceptar «cualquier cosa que implemente un trait»:

```
trait Figura { fn area(&self) -> f64; }
struct Cuadrado(f64);
struct Circulo(f64);
impl Figura for Cuadrado { fn area(&self) -> f64 { self.0 * self.0 } }
impl Figura for Circulo { fn area(&self) -> f64 { 3.0 * self.0 * self.0 } }

fn imprimir(f: &impl Figura) {          // estático: se genera una versión por tipo
    println!("{}", f.area());
}

fn main() {
    imprimir(&Cuadrado(2.0));
    let figuras: Vec<Box<dyn Figura>> = vec![Box::new(Cuadrado(2.0)), Box::new(Circulo(1.0))];
    let total: f64 = figuras.iter().map(|f| f.area()).sum();   // dinámico
    println!("{total}");
}
```

```out
4
7
```

- **`impl Trait`** / genéricos: el compilador genera código especializado. **Coste cero** en ejecución.
- **`dyn Trait`**: se decide en ejecución (una tabla de punteros). Permite mezclar tipos distintos en una misma colección.

---

## Los traits de la biblioteca estándar

| Trait | Te da |
|---|---|
| `Debug` | `{:?}` |
| `Display` | `{}` y `.to_string()` |
| `Clone` / `Copy` | duplicar |
| `PartialEq` / `Ord` | comparar y ordenar |
| `Default` | valor por defecto |
| `From` / `Into` | conversiones |
| `Iterator` | usar en `for` y con `map`, `filter`… |

```
use std::fmt;

struct Punto(i32, i32);

impl fmt::Display for Punto {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.0, self.1)
    }
}

fn main() {
    let p = Punto(3, -1);
    println!("{p} y en texto: {}", p.to_string().len());
}
```

```out
(3, -1) y en texto: 7
```

---

## Resumen

- Un trait define comportamiento; `impl Trait for Tipo` lo implementa.
- Métodos por defecto en el trait.
- `impl Trait` (estático, coste cero) frente a `dyn Trait` (dinámico, colecciones mixtas).
- Implementa los traits estándar para integrarte con el lenguaje.

=== rs-gen ===

## La idea: escribir una vez para muchos tipos

Los **genéricos** permiten escribir funciones y tipos que funcionan con cualquier tipo que cumpla ciertas condiciones (**límites de trait**):

```
fn mayor<T: PartialOrd>(a: T, b: T) -> T {
    if a > b { a } else { b }
}

fn main() {
    println!("{} {} {}", mayor(3, 9), mayor(2.5, 1.5), mayor("go", "rust"));
}
```

```out
9 2.5 rust
```

`T: PartialOrd` dice: «T puede ser cualquier tipo, **siempre que** se pueda comparar con `>`». Sin ese límite, el compilador no te dejaría usar `>`.

---

## Structs genéricos y where

```
use std::fmt::Display;

struct Etiqueta<T> {
    valor: T,
}

impl<T: Display> Etiqueta<T> {
    fn mostrar(&self) -> String {
        format!("[{}]", self.valor)
    }
}

fn resumir<T>(items: &[T]) -> String
where
    T: Display,
{
    items.iter().map(|i| i.to_string()).collect::<Vec<_>>().join(", ")
}

fn main() {
    println!("{} {}", Etiqueta { valor: 5 }.mostrar(), Etiqueta { valor: "hola" }.mostrar());
    println!("{}", resumir(&[1, 2, 3]));
}
```

```out
[5] [hola]
1, 2, 3
```

`where` mueve los límites a una cláusula aparte cuando son largos.

---

## Monomorfización: sin coste

Cuando usas `mayor` con `i32` y con `f64`, el compilador genera **dos versiones** especializadas, como si las hubieras escrito a mano. Por eso los genéricos de Rust no cuestan nada en ejecución.

`Option<T>`, `Result<T, E>`, `Vec<T>` y `HashMap<K, V>` son genéricos de la biblioteca estándar.

> El precio de la monomorfización: binarios algo más grandes y compilación algo más lenta. Por eso a veces se prefiere `dyn Trait`.

---

## Resumen

- `fn f<T: Trait>(x: T)` y `struct S<T>`.
- Los límites (`T: PartialOrd + Display`) dicen qué puede hacer T.
- `where` para límites largos.
- Monomorfización: código especializado, sin coste en ejecución.

=== rs-life ===

## La idea: ninguna referencia puede durar más que su dato

Una **referencia colgante** apunta a memoria que ya se liberó. En C es un bug clásico y peligroso. En Rust **no compila**:

```rust
let r;
{
    let x = 5;
    r = &x;       // ERROR: x no vive lo suficiente
}
println!("{r}");  // x ya no existe aquí
```

El compilador lleva la cuenta de **cuánto vive** cada referencia: su **lifetime** (tiempo de vida). Casi siempre lo deduce solo. Solo tienes que escribirlo cuando hay ambigüedad.

---

## Cuándo hay que anotar

Esta función devuelve una de dos referencias. ¿Cuánto vive el resultado? El compilador no lo sabe, así que se lo dices:

```
fn mas_larga<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let x = String::from("rust");
    let resultado;
    {
        let y = String::from("go");
        resultado = mas_larga(&x, &y);
        println!("{resultado}");
    }
}
```

```out
rust
```

`'a` se lee: «el resultado vive **como mucho** lo mismo que la **más corta** de las dos entradas». Si intentaras usar `resultado` fuera del bloque de `y`, no compilaría.

!> Las anotaciones **no cambian** cuánto vive nada: solo **describen** relaciones para que el compilador las compruebe.

---

## Structs que prestan

Si un struct guarda una referencia, necesita un lifetime: el struct no puede sobrevivir al dato prestado.

```
struct Extracto<'a> {
    texto: &'a str,
}

impl<'a> Extracto<'a> {
    fn palabras(&self) -> usize {
        self.texto.split_whitespace().count()
    }
}

fn main() {
    let novela = String::from("Llamadme Ismael. Hace unos años...");
    let primera = novela.split('.').next().unwrap();
    let e = Extracto { texto: primera };
    println!("{} ({} palabras)", e.texto, e.palabras());
}
```

```out
Llamadme Ismael (2 palabras)
```

`'static` es un lifetime especial: vive todo el programa (los literales de texto `"hola"` lo son).

> Si los lifetimes te complican la vida, devuelve datos **propios** (`String` en lugar de `&str`): cuesta una copia, pero simplifica mucho.

---

## Resumen

- Los lifetimes garantizan que ninguna referencia sobreviva a su dato.
- El compilador los deduce casi siempre; anótalos con `'a` cuando hay ambigüedad.
- Las anotaciones describen relaciones, no alargan la vida de nada.
- Structs con referencias necesitan lifetime; `'static` vive siempre.

=== rs-iter ===

## La idea: cadenas de transformaciones

Los **iteradores** de Rust permiten procesar colecciones encadenando operaciones, y compilan a código **tan rápido como un bucle escrito a mano** (*abstracciones de coste cero*).

```
let numeros = vec![1, 2, 3, 4, 5, 6];
let suma_cuadrados_pares: i32 = numeros
    .iter()
    .filter(|&&n| n % 2 == 0)
    .map(|n| n * n)
    .sum();
println!("{suma_cuadrados_pares}");
```

```out
56
```

---

## Perezosos: nada pasa hasta el final

- **Adaptadores** (perezosos): `map`, `filter`, `enumerate`, `zip`, `take`, `skip`, `rev`, `chain`, `flat_map`.
- **Consumidores** (ejecutan la cadena): `collect`, `sum`, `count`, `min`, `max`, `fold`, `any`, `all`, `find`.

```
let nombres = vec!["ana", "luis", "eva"];
let mayus: Vec<String> = nombres.iter().map(|n| n.to_uppercase()).collect();
println!("{:?}", mayus);
for (i, n) in nombres.iter().enumerate().skip(1) {
    print!("{i}:{n} ");
}
println!();
println!("{:?}", nombres.iter().find(|n| n.starts_with('l')));
println!("{}", (1..=4).fold(0, |acc, x| acc + x * x));
println!("{}", nombres.iter().any(|n| n.len() > 3));
```

```out
["ANA", "LUIS", "EVA"]
1:luis 2:eva 
Some("luis")
30
true
```

!> Un adaptador sin consumidor no hace **nada**. `v.iter().map(|x| x * 2);` solo describe la operación; el compilador incluso te avisará.

---

## iter, iter_mut e into_iter

| Método | Da | La colección… |
|---|---|---|
| `.iter()` | `&T` | sigue disponible |
| `.iter_mut()` | `&mut T` | se modifica en el sitio |
| `.into_iter()` | `T` | se consume |

```
let mut v = vec![1, 2, 3];
for x in v.iter_mut() {
    *x *= 10;
}
println!("{:?}", v);
let total: i32 = v.into_iter().sum();      // v se consume aquí
println!("{total}");
```

```out
[10, 20, 30]
60
```

---

## Closures

Las funciones que pasas a `map` o `filter` son **closures**: funciones anónimas que pueden **capturar** variables de su entorno.

```
let minimo = 3;
let grandes: Vec<i32> = vec![1, 5, 2, 8].into_iter().filter(|&x| x > minimo).collect();
println!("{:?}", grandes);

let mut contador = 0;
let mut incrementar = || contador += 1;    // captura contador mutable
incrementar();
incrementar();
println!("{contador}");
```

```out
[5, 8]
2
```

`move` antes de la closure (`move || ...`) hace que se **apropie** de lo que captura: necesario al enviarla a otro hilo.

---

## Resumen

- Adaptadores perezosos + un consumidor final.
- `collect`, `sum`, `fold`, `find`, `any` para obtener resultados.
- `iter` presta, `iter_mut` modifica, `into_iter` consume.
- Closures capturan su entorno; `move` para apropiarse.

=== rs-smart ===

## La idea: punteros con superpoderes

A veces las reglas de un único dueño se quedan cortas: necesitas un tipo recursivo, varios dueños o modificar algo compartido. Para eso existen los **smart pointers**: structs que se comportan como punteros y añaden capacidades.

| Tipo | Para qué |
|---|---|
| `Box<T>` | Guardar un valor en el heap con un solo dueño |
| `Rc<T>` | Varios dueños (un solo hilo) |
| `Arc<T>` | Varios dueños entre hilos |
| `RefCell<T>` | Modificar algo aunque esté prestado (comprobado en ejecución) |
| `Mutex<T>` | Modificar algo compartido entre hilos |

---

## Box: tipos recursivos

Una lista enlazada contiene otra lista dentro. El compilador necesita saber el tamaño de cada tipo, y un tipo que se contiene a sí mismo sería infinito. `Box` lo resuelve: guarda el contenido en el heap y el struct solo tiene un puntero (de tamaño fijo).

```
enum Lista {
    Nodo(i32, Box<Lista>),
    Fin,
}

fn suma(l: &Lista) -> i32 {
    match l {
        Lista::Nodo(v, resto) => v + suma(resto),
        Lista::Fin => 0,
    }
}

fn main() {
    let l = Lista::Nodo(1, Box::new(Lista::Nodo(2, Box::new(Lista::Nodo(3, Box::new(Lista::Fin))))));
    println!("{}", suma(&l));
}
```

```out
6
```

---

## Rc y RefCell: compartir y modificar

`Rc` (*reference counted*) cuenta cuántos dueños hay; el valor se libera cuando el contador llega a cero. `RefCell` permite modificar el contenido aunque haya varias referencias, comprobando las reglas de préstamo **en ejecución**.

```
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let carrito = Rc::new(RefCell::new(vec!["pan"]));
    let otra_vista = Rc::clone(&carrito);       // segundo dueño
    otra_vista.borrow_mut().push("leche");      // modificar a través de él
    println!("{:?}", carrito.borrow());
    println!("dueños: {}", Rc::strong_count(&carrito));
}
```

```out
["pan", "leche"]
dueños: 2
```

!> `RefCell` traslada las comprobaciones a la ejecución: si pides dos `borrow_mut()` a la vez, el programa hace *panic*. Úsalo solo cuando de verdad lo necesites.

---

## Resumen

- `Box`: heap y un dueño; imprescindible para tipos recursivos y `dyn Trait`.
- `Rc` + `RefCell`: varios dueños y mutabilidad en un hilo.
- `Arc` + `Mutex`: lo mismo entre hilos.
- Los smart pointers se liberan solos cuando ya nadie los usa.

=== rs-conc ===

## La idea: concurrencia sin miedo

En la mayoría de lenguajes, las condiciones de carrera aparecen en producción, de madrugada. En Rust, el sistema de tipos las convierte en **errores de compilación**. A eso lo llaman «*fearless concurrency*».

```
use std::thread;

fn main() {
    let manejadores: Vec<_> = (1..=3)
        .map(|i| thread::spawn(move || i * i))   // move: el hilo se queda con i
        .collect();
    let resultados: Vec<i32> = manejadores.into_iter().map(|h| h.join().unwrap()).collect();
    println!("{:?}", resultados);
}
```

```out
[1, 4, 9]
```

`join()` espera a que el hilo termine y devuelve su resultado.

---

## Compartir estado: Arc y Mutex

Para que varios hilos modifiquen el mismo dato:

- **`Arc`** (*atomic reference counting*): varios dueños, seguro entre hilos.
- **`Mutex`**: solo un hilo a la vez puede acceder al contenido.

```
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let contador = Arc::new(Mutex::new(0));
    let mut hilos = vec![];
    for _ in 0..4 {
        let c = Arc::clone(&contador);
        hilos.push(thread::spawn(move || {
            for _ in 0..1000 {
                *c.lock().unwrap() += 1;
            }
        }));
    }
    for h in hilos {
        h.join().unwrap();
    }
    println!("{}", *contador.lock().unwrap());
}
```

```out
4000
```

Si intentas compartir un `Rc` (no seguro entre hilos) o modificar sin `Mutex`, **no compila**. Lo garantizan los traits `Send` y `Sync`.

---

## Canales

Como en Go, puedes comunicar hilos pasando mensajes por un **canal** en lugar de compartir memoria:

```
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for id in 1..=3 {
        let tx = tx.clone();
        thread::spawn(move || tx.send(id * 10).unwrap());
    }
    drop(tx);                          // cerramos el emisor original
    let mut recibidos: Vec<i32> = rx.iter().collect();
    recibidos.sort();
    println!("{:?}", recibidos);
}
```

```out
[10, 20, 30]
```

**`thread::scope`** permite hilos que **prestan** datos locales sin `Arc`, porque garantiza que terminan antes de salir del bloque. Para paralelizar cálculos sobre colecciones, la crate **rayon** cambia `.iter()` por `.par_iter()`.

---

## Resumen

- `thread::spawn(move || ...)` y `join()`.
- `Arc<Mutex<T>>` para estado compartido y mutable.
- Canales `mpsc` para pasar mensajes.
- `Send` y `Sync` hacen que las carreras de datos no compilen.

=== rs-async ===

## La idea: miles de esperas a la vez

Para un servidor que atiende miles de conexiones de red, un hilo por conexión es caro. **async/await** permite que un puñado de hilos gestione miles de tareas que pasan la mayor parte del tiempo **esperando** (red, base de datos).

```rust
async fn descargar(url: &str) -> String {
    // ... espera la red sin bloquear el hilo
    format!("contenido de {url}")
}
```

Una `async fn` no se ejecuta al llamarla: devuelve un **Future**, una tarea pendiente que avanza cuando alguien hace `.await` sobre ella.

---

## El runtime: Tokio

Rust define `async/await` en el lenguaje, pero **no** incluye el motor que ejecuta las tareas. Hay que elegir un **runtime**; el estándar de facto es **Tokio**.

```rust
use tokio::time::{sleep, Duration};

async fn tarea(nombre: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await;   // cede el hilo mientras espera
    format!("{nombre} lista")
}

#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(tarea("a", 100), tarea("b", 50));   // concurrentes
    println!("{a}, {b}");                                          // ~100 ms en total

    let h = tokio::spawn(async { tarea("c", 10).await });         // tarea independiente
    println!("{}", h.await.unwrap());
}
```

- `tokio::join!`: espera varias a la vez.
- `tokio::spawn`: lanza una tarea independiente.
- `select!`: la primera que termine (útil para timeouts).

---

## Reglas para no equivocarse

!> Nunca hagas trabajo **bloqueante** dentro de una tarea async (`std::thread::sleep`, leer archivos con la API normal, cálculos de varios segundos): congelas el hilo y todas las tareas que comparte. Usa las versiones async (`tokio::time::sleep`, `tokio::fs`) o `tokio::task::spawn_blocking` para el trabajo pesado.

- async es para **E/S concurrente**: servidores web (Axum, Actix), clientes HTTP (reqwest), bases de datos (sqlx).
- Para **cálculo intensivo**, usa hilos o rayon.

Este código de ejemplo necesita la dependencia `tokio`, así que no se ejecuta aquí; lo probarías en un proyecto con `cargo add tokio --features full`.

---

## Resumen

- `async fn` devuelve un `Future`; `.await` espera sin bloquear el hilo.
- Hace falta un runtime: Tokio.
- `join!`, `spawn`, `select!` para coordinar tareas.
- Nada bloqueante dentro de async; async para E/S, hilos para CPU.

=== rs-cargo ===

## La idea: una herramienta para todo

**Cargo** es el gestor de proyectos de Rust: crea proyectos, descarga dependencias, compila, ejecuta tests, genera documentación y publica. Es una de las razones por las que Rust es tan agradable de usar.

```bash
cargo new mi_app       # crea el proyecto
cargo run              # compila y ejecuta
cargo build --release  # binario optimizado
cargo test             # ejecuta los tests
cargo add serde        # añade una dependencia
cargo fmt              # formatea el código
cargo clippy           # linter con cientos de sugerencias
cargo doc --open       # documentación de tu proyecto y dependencias
```

`Cargo.toml` describe el proyecto y sus dependencias; `Cargo.lock` fija las versiones exactas. Las librerías («crates») se publican en **crates.io**.

---

## Módulos y visibilidad

Todo es **privado por defecto**; `pub` lo hace visible fuera del módulo:

```
mod banco {
    pub struct Cuenta {
        pub titular: String,
        saldo: u64,                 // privado: solo el módulo lo toca
    }

    impl Cuenta {
        pub fn new(titular: &str) -> Self {
            Cuenta { titular: titular.to_string(), saldo: 0 }
        }
        pub fn depositar(&mut self, n: u64) { self.saldo += n; }
        pub fn saldo(&self) -> u64 { self.saldo }
    }
}

use banco::Cuenta;

fn main() {
    let mut c = Cuenta::new("Ada");
    c.depositar(50);
    println!("{}: {}", c.titular, c.saldo());
}
```

```out
Ada: 50
```

En proyectos reales cada módulo va en su archivo (`src/banco.rs`) y se declara con `mod banco;`.

---

## Tests junto al código

Los tests unitarios viven en el mismo archivo, en un módulo que solo se compila al testear:

```rust
pub fn sumar(a: i32, b: i32) -> i32 { a + b }

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn suma_basica() {
        assert_eq!(sumar(2, 3), 5);
    }

    #[test]
    #[should_panic]
    fn division_por_cero() {
        let _ = 1 / std::hint::black_box(0);
    }
}
```

- `assert_eq!(a, b)` muestra ambos valores si fallan; `assert!(cond)`.
- `#[should_panic]` espera un panic.
- Los tests de integración van en la carpeta `tests/`.
- Los ejemplos en los comentarios de documentación (`///`) también se ejecutan como tests.

---

## Resumen

- Cargo: `new`, `run`, `build --release`, `test`, `add`, `fmt`, `clippy`.
- `Cargo.toml` + crates.io.
- Todo privado por defecto; `pub` para exponer; `mod` y `use`.
- Tests con `#[test]` y `assert_eq!` junto al código.
