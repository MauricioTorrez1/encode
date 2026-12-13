=== j-hello ===

## La idea: un lenguaje estricto y muy usado

**Java** es uno de los lenguajes más usados en empresas: bancos, aseguradoras, Android, grandes backends (con Spring). Su filosofía: **todo tiene un tipo declarado** y el compilador revisa tu código **antes** de ejecutarlo. Es más estricto que Python, pero detecta muchos errores antes de que lleguen a producción.

Todo programa Java vive dentro de una **clase**, y empieza a ejecutarse en el método `main`:

```
public class Main {
    public static void main(String[] args) {
        System.out.println("Hola, Java");
    }
}
```

```out
Hola, Java
```

> No te asustes por `public static void`: de momento, piensa que es «la línea mágica donde empieza el programa». Lo entenderás en las lecciones de clases.

---

## Variables con tipo

En Java declaras el **tipo** de cada variable:

```
int edad = 30;              // entero
double precio = 9.99;       // decimal
boolean activo = true;      // verdadero/falso
char inicial = 'A';         // un carácter (comillas simples)
String nombre = "Ada";      // texto (comillas dobles)
var total = edad * 2;       // var: el compilador deduce int
System.out.println(nombre + " " + edad + " " + total);
```

```out
Ada 30 60
```

Si intentas guardar texto en un `int`, **no compila**: el error aparece antes de ejecutar.

---

## Primitivos y la división entera

Los tipos en minúscula (`int`, `long`, `double`, `boolean`, `char`) son **primitivos**: valores simples, muy rápidos. `String` (en mayúscula) es un **objeto**.

| Tipo | Tamaño | Rango |
|---|---|---|
| `int` | 32 bits | ±2 100 millones |
| `long` | 64 bits | ±9 trillones |
| `double` | 64 bits | decimales |

!> Entre dos `int`, la división **trunca**: `7 / 2` es `3`. Si quieres decimales, uno de los dos debe ser `double`.

```
System.out.println(7 / 2);
System.out.println(7 / 2.0);
System.out.println(7 % 2);
System.out.println((double) 7 / 2);   // cast: convertir el tipo
```

```out
3
3.5
1
3.5
```

---

## Desbordamiento

Un `int` tiene un máximo. Si te pasas, **da la vuelta** al negativo sin avisar:

```
int grande = Integer.MAX_VALUE;
System.out.println(grande);
System.out.println(grande + 1);
long seguro = (long) grande + 1;
System.out.println(seguro);
```

```out
2147483647
-2147483648
2147483648
```

---

## Resumen

- Todo vive en una **clase**; el programa empieza en `main`.
- Declaras el tipo: `int`, `double`, `boolean`, `char`, `String`; `var` lo deduce.
- `int / int` trunca; usa `double` o un cast para decimales.
- Los `int` pueden desbordarse: usa `long` para números grandes.

=== j-ctrl ===

## La idea: decidir y repetir

Las estructuras de control son las mismas ideas que en cualquier lenguaje (decidir y repetir), con la sintaxis de Java: **paréntesis** en la condición y **llaves** para los bloques.

```
int nota = 7;
if (nota >= 9) {
    System.out.println("Sobresaliente");
} else if (nota >= 5) {
    System.out.println("Aprobado");
} else {
    System.out.println("Suspenso");
}
```

```out
Aprobado
```

La condición debe ser un `boolean`: en Java `if (1)` no compila.

---

## Bucles

```
for (int i = 1; i <= 3; i++) {       // inicio; condición; paso
    System.out.print(i + " ");
}
System.out.println();

String[] lenguajes = {"Java", "Go", "Rust"};
for (String l : lenguajes) {          // for-each: recorre todos
    System.out.print(l + " ");
}
System.out.println();

int n = 1;
while (n < 100) {
    n *= 3;
}
System.out.println(n);
```

```out
1 2 3 
Java Go Rust 
243
```

`break` sale del bucle y `continue` salta a la siguiente vuelta.

---

## switch moderno

Desde Java 14, `switch` puede **devolver un valor** y usar flechas, sin el peligroso `break` olvidado:

```
int dia = 6;
String tipo = switch (dia) {
    case 6, 7 -> "fin de semana";
    case 1, 2, 3, 4, 5 -> "laborable";
    default -> "día inválido";
};
System.out.println(tipo);
```

```out
fin de semana
```

**Operador ternario** para decisiones cortas:

```
int edad = 15;
System.out.println(edad >= 18 ? "adulto" : "menor");
```

```out
menor
```

---

## Resumen

- `if (condición) { }`, con `else if` y `else`.
- `for (inicio; condición; paso)`, `for (Tipo x : colección)`, `while`.
- `switch` con flechas devuelve valores.
- `condición ? a : b` para casos simples.

=== j-str ===

## La idea: texto inmutable

En Java el texto es un objeto `String`. Como en Python, es **inmutable**: los métodos no lo cambian, devuelven uno nuevo.

```
String s = "Hola Mundo";
System.out.println(s.length());
System.out.println(s.charAt(0));
System.out.println(s.substring(0, 4));
System.out.println(s.toUpperCase());
System.out.println(s.contains("Mun"));
System.out.println(s.replace("Mundo", "Java"));
System.out.println(String.join("-", "2026", "01", "15"));
```

```out
10
H
Hola
HOLA MUNDO
true
Hola Java
2026-01-15
```

---

## La trampa: == frente a equals

Esta es probablemente la pregunta de Java más famosa de las entrevistas:

- `==` compara si son **el mismo objeto** en memoria.
- `.equals()` compara si tienen **el mismo contenido**.

```
String a = "java";
String b = new String("java");
System.out.println(a == b);
System.out.println(a.equals(b));
```

```out
false
true
```

Son dos objetos distintos con el mismo texto. Con objetos, **compara siempre con `.equals()`**.

!> A veces `==` «funciona» con strings literales porque Java reutiliza los literales iguales (el *string pool*). No te fíes: es casualidad, no garantía.

---

## Formatear y construir texto

```
String nombre = "Ada";
int edad = 36;
System.out.println(String.format("%s tiene %d años", nombre, edad));
System.out.println(String.format(Locale.US, "Precio: %.2f €", 9.5));
```

```out
Ada tiene 36 años
Precio: 9.50 €
```

> Sin `Locale.US`, `%.2f` usa el separador decimal del idioma del sistema (en español, coma: `9,50`).

Para **concatenar en un bucle**, usa `StringBuilder`: modifica un único búfer en lugar de crear un `String` nuevo en cada vuelta.

```
StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 5; i++) {
    sb.append(i);
    if (i < 5) sb.append(",");
}
System.out.println(sb);
System.out.println(sb.reverse());
```

```out
1,2,3,4,5
5,4,3,2,1
```

---

## Resumen

- `String` es inmutable: `length`, `charAt`, `substring`, `toUpperCase`, `contains`, `replace`.
- Compara contenido con `.equals()`, nunca con `==`.
- `String.format` para formatear; `StringBuilder` para construir en bucles.

=== j-arr ===

## La idea: arrays de tamaño fijo

Un **array** guarda varios valores del mismo tipo, uno detrás de otro. A diferencia de una lista de Python, **su tamaño no cambia** una vez creado.

```
int[] nums = {5, 3, 8};
int[] ceros = new int[4];         // [0, 0, 0, 0]
ceros[1] = 7;
System.out.println(nums.length);  // sin paréntesis
System.out.println(nums[0] + nums[2]);
System.out.println(Arrays.toString(ceros));
Arrays.sort(nums);
System.out.println(Arrays.toString(nums));
```

```out
3
13
[0, 7, 0, 0]
[3, 5, 8]
```

!> Acceder a `nums[3]` en un array de 3 elementos lanza `ArrayIndexOutOfBoundsException`. Los índices van de 0 a `length - 1`.

---

## Métodos

Un **método** es una función dentro de una clase. Declara el **tipo de retorno** y el tipo de cada parámetro:

```
public class Main {
    static int sumar(int a, int b) {
        return a + b;
    }

    static double media(int[] valores) {
        int total = 0;
        for (int v : valores) total += v;
        return (double) total / valores.length;
    }

    public static void main(String[] args) {
        System.out.println(sumar(2, 3));
        System.out.println(media(new int[]{4, 5, 9}));
    }
}
```

```out
5
6.0
```

`static` significa que el método pertenece a la clase y se puede llamar sin crear un objeto. `void` indica que no devuelve nada.

---

## Paso por valor (de la referencia)

Java **siempre** pasa los argumentos **por valor**. Pero con objetos y arrays, el «valor» es la **referencia**: el método recibe otra flecha al **mismo** objeto.

```
public class Main {
    static void cambiar(int[] arr, int n) {
        arr[0] = 99;     // modifica el array compartido
        n = 99;          // solo cambia la copia local
    }

    public static void main(String[] args) {
        int[] datos = {1, 2};
        int x = 1;
        cambiar(datos, x);
        System.out.println(datos[0] + " " + x);
    }
}
```

```out
99 1
```

**Sobrecarga**: varios métodos con el mismo nombre y distintos parámetros (`sumar(int, int)` y `sumar(double, double)`); Java elige según los tipos.

---

## Resumen

- Arrays de tamaño fijo: `int[] a = new int[n]` o `{1, 2, 3}`; `a.length`.
- `Arrays.toString`, `Arrays.sort`.
- Métodos con tipo de retorno y tipos de parámetros.
- Paso por valor: los objetos se comparten por referencia.

=== j-class ===

## La idea: diseñar tus propios tipos

Java es un lenguaje **orientado a objetos**: modelas tu problema con **clases** que juntan datos y comportamiento. Una clase es el molde; cada objeto creado con `new` es un ejemplar.

```
public class Main {
    static class Cuenta {
        private final String titular;   // no cambia tras crearse
        private double saldo;            // solo la clase lo toca

        Cuenta(String titular) {          // constructor
            this.titular = titular;
        }

        void depositar(double cantidad) {
            if (cantidad <= 0) throw new IllegalArgumentException("Cantidad inválida");
            saldo += cantidad;
        }

        double getSaldo() { return saldo; }
    }

    public static void main(String[] args) {
        Cuenta c = new Cuenta("Ada");
        c.depositar(100);
        c.depositar(50);
        System.out.println(c.getSaldo());
    }
}
```

```out
150.0
```

---

## Encapsulación

¿Por qué `private`? Para que **nadie** pueda poner `c.saldo = -1000` desde fuera. Los datos solo cambian a través de métodos que **validan** (como `depositar`). Así el objeto nunca queda en un estado incorrecto.

Modificadores de acceso:

| Modificador | Quién puede usarlo |
|---|---|
| `private` | Solo la propia clase |
| (ninguno) | Clases del mismo paquete |
| `protected` | El paquete y las subclases |
| `public` | Cualquiera |

`this` se refiere al objeto actual: `this.titular = titular` distingue el campo del parámetro.

---

## static y final

- **`static`**: pertenece a la **clase**, no a cada objeto. Hay una sola copia compartida.
- **`final`**: no se puede reasignar después de inicializarse.

```
public class Main {
    static class Usuario {
        static int creados = 0;
        final String nombre;

        Usuario(String nombre) {
            this.nombre = nombre;
            creados++;
        }
    }

    public static void main(String[] args) {
        new Usuario("Ana");
        new Usuario("Luis");
        System.out.println(Usuario.creados);
    }
}
```

```out
2
```

---

## Referencias a objetos

Una variable de tipo objeto guarda una **referencia**. Asignarla a otra variable **no copia** el objeto:

```
public class Main {
    static class Punto { int x; Punto(int x) { this.x = x; } }

    public static void main(String[] args) {
        Punto a = new Punto(1);
        Punto b = a;
        b.x = 5;
        System.out.println(a.x);
        Punto c = null;
        System.out.println(c == null);
    }
}
```

```out
5
true
```

Llamar a un método sobre `null` lanza la famosa `NullPointerException`.

---

## Resumen

- Clase = molde; `new` crea objetos; el constructor los inicializa.
- Campos `private` + métodos que validan = encapsulación.
- `static` es de la clase; `final` no se reasigna.
- Las variables de objeto son referencias.

=== j-inh ===

## La idea: especializar sin repetir

La **herencia** permite crear una clase a partir de otra: la **hija** (`extends`) recibe todo lo de la **madre** y puede añadir o cambiar comportamiento.

```
public class Main {
    static class Animal {
        String nombre;
        Animal(String nombre) { this.nombre = nombre; }
        String sonido() { return "..."; }
        String presentarse() { return nombre + " dice " + sonido(); }
    }

    static class Perro extends Animal {
        Perro(String nombre) { super(nombre); }   // constructor de la madre
        @Override
        String sonido() { return "guau"; }
    }

    public static void main(String[] args) {
        System.out.println(new Animal("x").presentarse());
        System.out.println(new Perro("Rex").presentarse());
    }
}
```

```out
x dice ...
Rex dice guau
```

---

## Polimorfismo

La palabra suena complicada pero la idea es simple: una variable de tipo `Animal` puede guardar cualquier subclase, y al llamar a un método se ejecuta **la versión del objeto real**, no la del tipo declarado.

```
public class Main {
    static abstract class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado; Cuadrado(double l) { lado = l; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double r; Circulo(double r) { this.r = r; }
        double area() { return Math.round(Math.PI * r * r * 100) / 100.0; }
    }

    public static void main(String[] args) {
        Figura[] figuras = {new Cuadrado(2), new Circulo(1)};
        for (Figura f : figuras) {
            System.out.println(f.getClass().getSimpleName() + ": " + f.area());
        }
    }
}
```

```out
Cuadrado: 4.0
Circulo: 3.14
```

El bucle no sabe ni le importa qué figura es cada una: cada objeto sabe calcular su área.

---

## Reglas importantes

- Java solo permite heredar de **una** clase (pero implementar varias interfaces).
- `super(...)` llama al constructor de la madre; `super.metodo()`, a su versión del método.
- `@Override` pide al compilador que verifique que realmente sobrescribes algo: si te equivocas en el nombre, avisa.
- Un método o clase `final` no se puede sobrescribir o heredar.

!> No abuses de la herencia. Úsala solo si hay una relación «**es un**» real (un perro **es un** animal). Si solo quieres reutilizar código, suele ser mejor la **composición** («un coche **tiene un** motor»).

---

## Resumen

- `extends` hereda; `@Override` sobrescribe; `super` accede a la madre.
- Polimorfismo: se ejecuta el método del objeto real.
- Herencia simple; prefiere composición cuando no hay «es un».

=== j-iface ===

## La idea: contratos

Una **interfaz** define **qué** debe saber hacer una clase, sin decir **cómo**. Es un contrato: «cualquier cosa que sea `Notificador` tiene un método `enviar`».

```
public class Main {
    interface Notificador {
        String enviar(String mensaje);
    }

    static class Email implements Notificador {
        public String enviar(String mensaje) { return "Email: " + mensaje; }
    }

    static class Sms implements Notificador {
        public String enviar(String mensaje) { return "SMS: " + mensaje; }
    }

    static void avisar(Notificador n) {
        System.out.println(n.enviar("pedido enviado"));
    }

    public static void main(String[] args) {
        avisar(new Email());
        avisar(new Sms());
    }
}
```

```out
Email: pedido enviado
SMS: pedido enviado
```

`avisar` funciona con **cualquier** notificador, incluso los que se inventen mañana.

---

## Interfaces frente a clases abstractas

| | Interfaz | Clase abstracta |
|---|---|---|
| ¿Cuántas puede usar una clase? | Varias (`implements A, B`) | Una (`extends`) |
| ¿Campos con estado? | No (solo constantes) | Sí |
| ¿Métodos implementados? | Sí, con `default` | Sí |
| ¿Constructor? | No | Sí |

Regla práctica: usa **interfaces** para definir capacidades («se puede ordenar», «se puede guardar»), y **clases abstractas** cuando varias clases comparten **estado y código** común.

---

## Programar contra interfaces

En Java profesional verás constantemente:

```java
List<String> nombres = new ArrayList<>();
Map<String, Integer> stock = new HashMap<>();
```

La variable se declara con la **interfaz** (`List`) y se crea con una **implementación** (`ArrayList`). Si mañana necesitas otra implementación (`LinkedList`), cambias una sola línea.

Una interfaz con **un solo método abstracto** es una **interfaz funcional**, y se puede implementar con una **lambda**:

```
public class Main {
    interface Operacion { int aplicar(int a, int b); }

    public static void main(String[] args) {
        Operacion suma = (a, b) -> a + b;
        Operacion producto = (a, b) -> a * b;
        System.out.println(suma.aplicar(3, 4) + " " + producto.aplicar(3, 4));
    }
}
```

```out
7 12
```

---

## Resumen

- Interfaz = contrato; `implements` para cumplirlo; puede tener métodos `default`.
- Una clase implementa varias interfaces pero hereda de una sola clase.
- Declara variables con la interfaz (`List`) y crea con la implementación (`ArrayList`).

=== j-rec ===

## La idea: clases de datos sin repetir código

Muchas clases solo **guardan datos**: un punto, un usuario, una respuesta de una API. Escribir a mano el constructor, los getters, `equals`, `hashCode` y `toString` es tedioso y propenso a errores.

Un **record** (Java 16+) lo genera todo en una línea, y además es **inmutable**:

```
record Punto(int x, int y) {
    double distancia() { return Math.sqrt(x * x + y * y); }
}

Punto p = new Punto(3, 4);
System.out.println(p);
System.out.println(p.x() + " " + p.distancia());
System.out.println(p.equals(new Punto(3, 4)));
```

```out
Punto[x=3, y=4]
3 5.0
true
```

Los accesores se llaman como el campo: `p.x()`, no `getX()`.

---

## Enums: valores cerrados

Un **enum** es un tipo con un conjunto **fijo** de valores. Úsalos en lugar de strings o números «mágicos»: el compilador detecta los errores de escritura.

```
enum Estado { PENDIENTE, PAGADO, ENVIADO }

Estado e = Estado.PAGADO;
System.out.println(e + " " + e.ordinal());
for (Estado s : Estado.values()) System.out.print(s + " ");
System.out.println();
System.out.println(Estado.valueOf("ENVIADO") == Estado.ENVIADO);
```

```out
PAGADO 1
PENDIENTE PAGADO ENVIADO 
true
```

---

## Enums con datos y switch

Los enums de Java son clases completas: pueden tener campos y métodos.

```
enum Plan {
    GRATIS(0), PRO(10), EMPRESA(50);
    final int precio;
    Plan(int precio) { this.precio = precio; }
    int anual() { return precio * 12; }
}

Plan p = Plan.PRO;
String mensaje = switch (p) {
    case GRATIS -> "sin coste";
    case PRO, EMPRESA -> "cuesta " + p.anual() + " al año";
};
System.out.println(mensaje);
```

```out
cuesta 120 al año
```

Con un enum, el `switch` es **exhaustivo**: si mañana añades `Plan.ESTUDIANTE`, el compilador te avisa de todos los `switch` que no lo tratan.

---

## Resumen

- `record`: clase de datos inmutable con constructor, accesores, `equals`, `hashCode` y `toString` automáticos.
- `enum`: conjunto cerrado de valores; puede tener campos y métodos.
- `switch` sobre enums es exhaustivo: el compilador te protege.

=== j-coll ===

## La idea: estructuras listas para usar

El paquete `java.util` trae las estructuras de datos que usarás a diario. Las tres interfaces principales:

- **`List`**: secuencia ordenada con duplicados (`ArrayList`).
- **`Set`**: sin duplicados (`HashSet`, `TreeSet` ordenado).
- **`Map`**: clave → valor (`HashMap`, `TreeMap` ordenado, `LinkedHashMap` con orden de inserción).

---

## List y Set

```
List<String> langs = new ArrayList<>();
langs.add("Go");
langs.add("Java");
langs.add(0, "Rust");
System.out.println(langs + " " + langs.size() + " " + langs.get(1));
langs.remove("Go");
System.out.println(langs.contains("Go"));

Set<Integer> vistos = new HashSet<>(List.of(3, 1, 3, 2, 1));
System.out.println(vistos.size());
System.out.println(new TreeSet<>(vistos));
```

```out
[Rust, Go, Java] 3 Go
false
3
[1, 2, 3]
```

> Los genéricos `<String>` indican el tipo de los elementos: el compilador no te dejará meter un número en una lista de textos.

---

## Map: el diccionario de Java

```
Map<String, Integer> stock = new HashMap<>();
stock.put("cafe", 3);
stock.put("te", 5);
stock.put("cafe", stock.get("cafe") + 2);
System.out.println(stock.get("cafe"));
System.out.println(stock.getOrDefault("zumo", 0));
System.out.println(stock.containsKey("te"));

Map<String, Integer> cuenta = new TreeMap<>();
for (String p : "a b a c a b".split(" ")) {
    cuenta.merge(p, 1, Integer::sum);       // el idiom para contar
}
System.out.println(cuenta);
```

```out
5
0
true
{a=3, b=2, c=1}
```

---

## Inmutables, pilas y colas

`List.of(...)`, `Set.of(...)` y `Map.of(...)` crean colecciones **inmutables**: intentar modificarlas lanza `UnsupportedOperationException`.

`ArrayDeque` sirve como **pila** y como **cola**:

```
Deque<Integer> pila = new ArrayDeque<>();
pila.push(1); pila.push(2); pila.push(3);
System.out.println(pila.pop() + " " + pila.peek());

Queue<String> cola = new ArrayDeque<>();
cola.offer("Ana"); cola.offer("Luis");
System.out.println(cola.poll() + " " + cola.size());

PriorityQueue<Integer> heap = new PriorityQueue<>(List.of(5, 1, 4));
System.out.println(heap.poll());
```

```out
3 2
Ana 1
1
```

---

## Resumen

| Necesito… | Uso |
|---|---|
| Lista ordenada | `ArrayList` |
| Sin duplicados | `HashSet` / `TreeSet` |
| Clave → valor | `HashMap` / `TreeMap` |
| Pila o cola | `ArrayDeque` |
| Siempre el menor | `PriorityQueue` |

=== j-gen ===

## La idea: código que funciona con cualquier tipo

Sin genéricos, una «caja» que guarde cualquier cosa tendría que usar `Object`, y al sacar el valor habría que convertirlo a mano (y equivocarse explotaría en ejecución). Los **genéricos** parametrizan el tipo: escribes el código una vez y el compilador comprueba los tipos en cada uso.

```
public class Main {
    static class Caja<T> {
        private final T valor;
        Caja(T valor) { this.valor = valor; }
        T get() { return valor; }
    }

    public static void main(String[] args) {
        Caja<String> texto = new Caja<>("hola");
        Caja<Integer> numero = new Caja<>(42);
        System.out.println(texto.get().length() + numero.get());
    }
}
```

```out
46
```

---

## Métodos genéricos y límites

Un método también puede ser genérico. Con `extends` limitas qué tipos acepta:

```
public class Main {
    static <T extends Comparable<T>> T mayor(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }

    public static void main(String[] args) {
        System.out.println(mayor(3, 9));
        System.out.println(mayor("go", "rust"));
    }
}
```

```out
9
rust
```

`T extends Comparable<T>` garantiza que `T` tiene `compareTo`, así que se puede comparar.

---

## Autoboxing: primitivos y genéricos

Los genéricos **no admiten primitivos**: no existe `List<int>`. Se usan sus «envoltorios»: `Integer`, `Double`, `Boolean`… Java convierte automáticamente (*autoboxing*).

!> Cuidado al comparar envoltorios con `==`: Java reutiliza los `Integer` entre −128 y 127, pero fuera de ese rango son objetos distintos.

```
Integer a = 127, b = 127;
Integer c = 1000, d = 1000;
System.out.println(a == b);
System.out.println(c == d);
System.out.println(c.equals(d));
```

```out
true
false
true
```

Usa siempre `.equals()` con objetos.

---

## Borrado de tipos

Los genéricos solo existen **al compilar**. En ejecución, `List<String>` y `List<Integer>` son la misma clase `List` (*type erasure*). Por eso no puedes hacer `new T()` ni `x instanceof List<String>`.

Comodines, para métodos que aceptan familias de tipos:

- `List<? extends Number>`: puedes **leer** números (lista de `Integer`, de `Double`…).
- `List<? super Integer>`: puedes **escribir** enteros.

> Regla **PECS**: *Producer Extends, Consumer Super*.

---

## Resumen

- `Clase<T>` y `<T> metodo(...)` para código reutilizable y tipado.
- `T extends X` limita los tipos aceptados.
- Sin primitivos en genéricos: `Integer`, `Double`… y compara con `.equals()`.
- Los genéricos se borran en ejecución.

=== j-exc ===

## La idea: errores que no se pueden ignorar

Como en Python, los errores en Java son **excepciones** que interrumpen el flujo. La diferencia: Java distingue dos tipos, y uno de ellos el compilador **te obliga** a tratarlo.

```
try {
    int[] a = new int[2];
    a[5] = 1;
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Índice fuera de rango");
} finally {
    System.out.println("Esto se ejecuta siempre");
}
```

```out
Índice fuera de rango
Esto se ejecuta siempre
```

---

## Checked y unchecked

- **Checked** (`IOException`, `SQLException`): errores **previsibles** del entorno (un archivo que no existe, una red caída). El compilador te obliga a **capturarlos** (`catch`) o a **declararlos** con `throws`.
- **Unchecked** (`RuntimeException` y sus hijas: `NullPointerException`, `IllegalArgumentException`): normalmente errores **de programación**. No es obligatorio capturarlos.

```
public class Main {
    static String leer(String ruta) throws java.io.IOException {
        throw new java.io.IOException("No existe " + ruta);
    }

    public static void main(String[] args) {
        try {
            leer("config.txt");
        } catch (java.io.IOException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

```out
Error: No existe config.txt
```

---

## Lanzar y envolver

Valida las entradas lanzando excepciones claras, y al propagar un error, **envuélvelo** conservando la causa original:

```
public class Main {
    static int dividir(int a, int b) {
        if (b == 0) throw new IllegalArgumentException("El divisor no puede ser 0");
        return a / b;
    }

    public static void main(String[] args) {
        try {
            dividir(5, 0);
        } catch (IllegalArgumentException e) {
            RuntimeException envuelta = new RuntimeException("Fallo al calcular", e);
            System.out.println(envuelta.getMessage() + " <- " + envuelta.getCause().getMessage());
        }
    }
}
```

```out
Fallo al calcular <- El divisor no puede ser 0
```

---

## try-with-resources

Los recursos (archivos, conexiones) deben cerrarse siempre. `try (...)` los cierra automáticamente al salir, haya error o no:

```java
try (var lector = new BufferedReader(new FileReader("datos.txt"))) {
    return lector.readLine();
}   // lector.close() se llama solo
```

!> Nunca escribas un `catch` vacío: el error desaparece y el bug se vuelve invisible. Si de verdad puedes ignorarlo, déjalo explicado en un comentario.

---

## Resumen

- `try` / `catch` / `finally`.
- **Checked**: el compilador obliga a tratarlas o declararlas con `throws`. **Unchecked**: errores de programación.
- `throw new IllegalArgumentException(...)` para entradas inválidas; envuelve conservando la causa.
- `try (recurso)` cierra automáticamente.

=== j-opt ===

## La idea: el error del billón de dólares

Tony Hoare, que inventó la referencia `null`, la llamó «mi error del billón de dólares». En Java, cualquier objeto puede ser `null`, y llamar a un método sobre él lanza `NullPointerException`, el error más común en producción.

```
String ciudad = null;
try {
    System.out.println(ciudad.length());
} catch (NullPointerException e) {
    System.out.println("NullPointerException");
}
```

```out
NullPointerException
```

---

## Optional: hacer explícita la ausencia

`Optional<T>` es una caja que **puede contener un valor o estar vacía**. Al devolver `Optional`, un método dice claramente: «puede que no encuentre nada; tenlo en cuenta».

```
Map<Integer, String> usuarios = Map.of(1, "ana", 2, "luis");

Optional<String> encontrado = Optional.ofNullable(usuarios.get(1));
Optional<String> perdido = Optional.ofNullable(usuarios.get(7));

System.out.println(encontrado.map(String::toUpperCase).orElse("anónimo"));
System.out.println(perdido.map(String::toUpperCase).orElse("anónimo"));
System.out.println(perdido.isPresent());
```

```out
ANA
anónimo
false
```

---

## Las operaciones útiles

| Operación | Qué hace |
|---|---|
| `Optional.of(x)` | Crea (x no puede ser null) |
| `Optional.ofNullable(x)` | Crea; vacío si x es null |
| `.map(f)` | Transforma si hay valor |
| `.filter(cond)` | Se vacía si no cumple |
| `.orElse(defecto)` | Valor o el de por defecto |
| `.orElseThrow()` | Valor o lanza excepción |
| `.ifPresent(accion)` | Ejecuta si hay valor |

```
Optional<Integer> edad = Optional.of(15);
System.out.println(edad.filter(e -> e >= 18).map(e -> "adulto").orElse("menor"));
```

```out
menor
```

!> No uses `.get()` sin comprobar: es volver al `NullPointerException` con otro nombre. Y no pongas `Optional` en campos o parámetros: está pensado como **tipo de retorno**.

---

## Resumen

- `null` causa `NullPointerException`; evítalo como «valor normal».
- Devuelve `Optional<T>` cuando puede no haber resultado.
- `map`, `filter`, `orElse`, `orElseThrow`, `ifPresent`.
- Para colecciones, devuelve una colección vacía, no `null` ni `Optional`.

=== j-lambda ===

## La idea: pasar comportamiento como dato

A veces quieres pasar a un método **qué hacer**, no solo datos: «ordena por longitud», «filtra los mayores de edad». Una **lambda** es una función anónima y corta que puedes pasar como argumento:

```
List<String> langs = new ArrayList<>(List.of("python", "go", "rust", "java"));
langs.sort((a, b) -> a.length() - b.length());
System.out.println(langs);
langs.removeIf(l -> l.startsWith("j"));
System.out.println(langs);
langs.forEach(l -> System.out.print(l.toUpperCase() + " "));
```

```out
[go, rust, java, python]
[go, rust, python]
GO RUST PYTHON 
```

`(a, b) -> a.length() - b.length()` se lee: «dados a y b, devuelve…».

---

## Interfaces funcionales

Una lambda implementa una **interfaz funcional** (una interfaz con un solo método). Java trae las más comunes en `java.util.function`:

| Interfaz | Forma | Ejemplo |
|---|---|---|
| `Function<T, R>` | T → R | `s -> s.length()` |
| `Predicate<T>` | T → boolean | `n -> n > 0` |
| `Supplier<T>` | () → T | `() -> new ArrayList<>()` |
| `Consumer<T>` | T → nada | `s -> System.out.println(s)` |
| `BiFunction<T, U, R>` | (T, U) → R | `(a, b) -> a + b` |

```
Function<Integer, Integer> doble = x -> x * 2;
Function<Integer, Integer> masUno = x -> x + 1;
Predicate<String> vacio = String::isEmpty;
System.out.println(doble.andThen(masUno).apply(5));
System.out.println(vacio.test("") + " " + vacio.negate().test(""));
```

```out
11
true false
```

---

## Referencias a métodos

Cuando la lambda solo llama a un método existente, puedes abreviarla con `::`:

```
List<String> nombres = new ArrayList<>(List.of("eva", "ana", "luis"));
nombres.sort(Comparator.naturalOrder());
nombres.forEach(System.out::println);
List<String> porLongitud = new ArrayList<>(nombres);
porLongitud.sort(Comparator.comparing(String::length).thenComparing(Comparator.reverseOrder()));
System.out.println(porLongitud);
```

```out
ana
eva
luis
[eva, ana, luis]
```

!> Una lambda solo puede usar variables locales que **no cambien** (*efectivamente finales*). Si necesitas un contador, usa un `AtomicInteger` o rediseña con streams.

---

## Resumen

- Lambda: `(parámetros) -> expresión`.
- Implementan interfaces funcionales: `Function`, `Predicate`, `Supplier`, `Consumer`.
- `Clase::metodo` abrevia lambdas que solo llaman a un método.
- `Comparator.comparing(...)` para ordenar por un criterio.

=== j-stream ===

## La idea: una cadena de montaje

Un **stream** procesa una colección como una **cadena de montaje**: los elementos pasan por estaciones (filtrar, transformar, ordenar) y al final se recogen.

```
List<Integer> nums = List.of(5, 2, 8, 1, 9, 4);
List<Integer> resultado = nums.stream()
    .filter(n -> n % 2 == 0)      // estación 1: solo pares
    .map(n -> n * 10)             // estación 2: por 10
    .sorted()                     // estación 3: ordenar
    .toList();                    // recoger
System.out.println(resultado);
```

```out
[20, 40, 80]
```

Esto es **declarativo**: describes **qué** quieres, no cómo recorrer con índices.

---

## Intermedias y terminales

- **Intermedias** (devuelven otro stream y son **perezosas**): `filter`, `map`, `sorted`, `distinct`, `limit`, `skip`, `flatMap`.
- **Terminales** (disparan el procesamiento y dan un resultado): `toList`, `collect`, `count`, `sum`, `min`, `max`, `reduce`, `anyMatch`, `allMatch`, `findFirst`, `forEach`.

> Sin una operación terminal, **no se procesa nada**.

```
List<String> palabras = List.of("java", "go", "rust", "go");
System.out.println(palabras.stream().distinct().count());
System.out.println(palabras.stream().anyMatch(p -> p.length() > 3));
System.out.println(IntStream.rangeClosed(1, 5).sum());
System.out.println(palabras.stream().mapToInt(String::length).max().getAsInt());
```

```out
3
true
15
4
```

---

## Collectors: agrupar y unir

```
record Persona(String nombre, String ciudad, int edad) {}

List<Persona> gente = List.of(
    new Persona("Ana", "Madrid", 31), new Persona("Luis", "Lima", 25),
    new Persona("Eva", "Madrid", 40));

Map<String, Long> porCiudad = gente.stream()
    .collect(Collectors.groupingBy(Persona::ciudad, TreeMap::new, Collectors.counting()));
System.out.println(porCiudad);

String nombres = gente.stream().map(Persona::nombre).collect(Collectors.joining(", "));
System.out.println(nombres);

double media = gente.stream().mapToInt(Persona::edad).average().orElse(0);
System.out.println(media);
```

```out
{Lima=1, Madrid=2}
Ana, Luis, Eva
32.0
```

---

## Cuándo no usarlos

- Un stream **se consume una vez**: no puedes recorrerlo dos veces.
- Para lógica con muchos `if`, estados o `break`, un bucle `for` normal suele ser más claro.
- `parallelStream()` reparte el trabajo en varios núcleos, pero solo compensa con muchos datos y operaciones costosas.

---

## Resumen

- `colección.stream()` → intermedias (`filter`, `map`, `sorted`) → terminal (`toList`, `count`…).
- Las intermedias son perezosas: sin terminal no pasa nada.
- `Collectors.groupingBy`, `joining`, `counting` para resúmenes.

=== j-conc ===

## La idea: varias tareas a la vez

Un servidor Java atiende miles de peticiones simultáneas. Para eso usa **hilos** (*threads*): flujos de ejecución que avanzan a la vez y **comparten memoria**. Compartir memoria es potente pero peligroso.

En lugar de crear hilos a mano, se usa un **pool de hilos** (`ExecutorService`): un grupo de hilos reutilizables al que entregas tareas.

```
ExecutorService pool = Executors.newFixedThreadPool(4);
Future<Integer> futuro = pool.submit(() -> 6 * 7);
System.out.println(futuro.get());    // espera el resultado
pool.shutdown();
```

```out
42
```

---

## Condiciones de carrera

`contador++` parece una operación, pero son tres: **leer**, **sumar** y **escribir**. Dos hilos pueden leer el mismo valor a la vez y perder incrementos. Soluciones:

- `synchronized`: solo un hilo a la vez ejecuta ese método o bloque.
- Clases **atómicas**: `AtomicInteger`, `AtomicLong`.
- Colecciones concurrentes: `ConcurrentHashMap`.

```
AtomicInteger contador = new AtomicInteger();
ExecutorService pool = Executors.newFixedThreadPool(4);
for (int i = 0; i < 4; i++) {
    pool.submit(() -> {
        for (int j = 0; j < 1000; j++) contador.incrementAndGet();
    });
}
pool.shutdown();
pool.awaitTermination(10, TimeUnit.SECONDS);
System.out.println(contador.get());
```

```out
4000
```

---

## CompletableFuture: componer tareas asíncronas

```
CompletableFuture<String> resultado = CompletableFuture
    .supplyAsync(() -> "pedido 42")          // en otro hilo
    .thenApply(String::toUpperCase)           // transforma
    .thenApply(s -> s + " listo");
System.out.println(resultado.get());

CompletableFuture<Integer> a = CompletableFuture.supplyAsync(() -> 20);
CompletableFuture<Integer> b = CompletableFuture.supplyAsync(() -> 22);
System.out.println(a.thenCombine(b, Integer::sum).get());
```

```out
PEDIDO 42 listo
42
```

---

## Hilos virtuales y deadlocks

**Hilos virtuales** (Java 21): hilos ultraligeros gestionados por la JVM. Puedes crear **millones**; cuando uno espera (red, base de datos), libera el hilo real del sistema. Ideales para servidores con mucha E/S.

```
try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<Integer>> tareas = new ArrayList<>();
    for (int i = 1; i <= 3; i++) {
        int n = i;
        tareas.add(exec.submit(() -> n * n));
    }
    int total = 0;
    for (Future<Integer> t : tareas) total += t.get();
    System.out.println(total);
}
```

```out
14
```

!> **Deadlock**: el hilo A tiene el candado 1 y espera el 2; el B tiene el 2 y espera el 1. Ninguno avanza nunca. Se evita tomando los candados siempre en el **mismo orden**.

---

## Resumen

- Usa pools (`ExecutorService`), no hilos sueltos.
- Datos compartidos: `synchronized`, atómicos o colecciones concurrentes.
- `CompletableFuture` para encadenar trabajo asíncrono.
- Hilos virtuales para mucha E/S; evita deadlocks con un orden fijo de candados.

=== j-mem ===

## La idea: la máquina virtual de Java

Tu código Java no se ejecuta directamente en la CPU:

1. `javac` lo compila a **bytecode** (archivos `.class`).
2. La **JVM** (*Java Virtual Machine*) ejecuta ese bytecode en cualquier sistema.
3. El **JIT** detecta el código que más se usa y lo compila a código máquina optimizado mientras el programa corre.

Por eso Java es portable («escribe una vez, ejecuta en cualquier sitio») y por eso un servicio Java va más rápido después de «calentarse».

---

## Stack y heap en Java

- **Stack** (uno por hilo): las llamadas a métodos, las variables locales primitivas y las **referencias**.
- **Heap** (compartido): **todos los objetos** creados con `new`.

```text
 stack (main)          heap
 edad = 30
 nombre ─────────►  String "Ada"
 lista ──────────►  ArrayList [ ─► "x", ─► "y" ]
```

**Errores típicos**:

- `StackOverflowError`: recursión demasiado profunda.
- `OutOfMemoryError`: el heap se llenó.

---

## El recolector de basura

El **garbage collector** (GC) libera automáticamente los objetos a los que **ya no llega ninguna referencia**. No tienes que liberar memoria a mano, pero sí entender cómo funciona:

- La mayoría de objetos **mueren jóvenes** (se crean, se usan un momento y se descartan). Por eso el heap se divide en zona **joven** (se limpia a menudo y rápido) y zona **vieja**.
- Los recolectores modernos (**G1**, **ZGC**) hacen casi todo el trabajo sin pausar el programa.

```
Runtime rt = Runtime.getRuntime();
System.out.println(rt.maxMemory() > 0);
System.out.println(rt.availableProcessors() > 0);
```

```out
true
true
```

!> El GC **no evita las fugas**: si una colección estática o una caché sin límite guarda referencias para siempre, esos objetos nunca se liberan y el heap acaba lleno.

---

## Herramientas y ajustes

- `-Xmx2g`: tamaño máximo del heap. `-Xss`: tamaño de la pila por hilo.
- `jcmd`, `jstack` (volcado de hilos para ver bloqueos), `jmap` (volcado del heap).
- **VisualVM** y **Java Flight Recorder** para perfilar en producción.

```bash
java -Xmx512m -jar app.jar
jstack <pid>         # ¿qué está haciendo cada hilo?
```

---

## Resumen

- `javac` → bytecode → JVM + JIT.
- Objetos en el heap; referencias y primitivos locales en el stack.
- El GC libera lo inalcanzable, pero las referencias olvidadas causan fugas.
- `-Xmx`, `jstack` y perfiladores para diagnosticar.

?> en entrevistas de Java son frecuentes: diferencia entre stack y heap, cómo funciona el GC, qué es una fuga de memoria en un lenguaje con GC y qué hace el JIT.

=== j-modern ===

## La idea: Java ya no es tan verboso

Desde Java 17 y 21 el lenguaje cambió mucho: menos código repetitivo y nuevas formas de modelar datos. Si alguien te dice que Java es «muy largo de escribir», probablemente no ha visto el Java moderno.

---

## Pattern matching

`instanceof` comprueba el tipo **y** declara la variable ya convertida:

```
Object valor = "encode";
if (valor instanceof String s && s.length() > 3) {
    System.out.println(s.toUpperCase());
}
```

```out
ENCODE
```

Y el `switch` acepta patrones de tipo con condiciones (`when`):

```
Object[] cosas = {42, "hola", 3.5, -1};
for (Object o : cosas) {
    String desc = switch (o) {
        case Integer i when i < 0 -> "entero negativo";
        case Integer i -> "entero " + i;
        case String s -> "texto de " + s.length();
        default -> "otro";
    };
    System.out.println(desc);
}
```

```out
entero 42
texto de 4
otro
entero negativo
```

---

## Sealed: jerarquías cerradas

`sealed` limita qué clases pueden implementar una interfaz. Así el compilador conoce **todos** los casos y el `switch` puede ser exhaustivo sin `default`:

```
public class Main {
    sealed interface Figura permits Circulo, Rectangulo {}
    record Circulo(double radio) implements Figura {}
    record Rectangulo(double ancho, double alto) implements Figura {}

    static double area(Figura f) {
        return switch (f) {
            case Circulo c -> Math.round(Math.PI * c.radio() * c.radio());
            case Rectangulo(double w, double h) -> w * h;
        };
    }

    public static void main(String[] args) {
        System.out.println(area(new Circulo(1)) + " " + area(new Rectangulo(2, 3)));
    }
}
```

```out
3.0 6.0
```

`case Rectangulo(double w, double h)` **desestructura** el record directamente.

---

## Bloques de texto y otras mejoras

```
String json = """
    {
      "lenguaje": "java",
      "version": 21
    }""";
System.out.println(json.lines().count());
var mapa = Map.of("a", 1);           // var para inferir tipos locales
System.out.println(mapa);
```

```out
4
{a=1}
```

Otras novedades: **records** (lección anterior), **hilos virtuales** (concurrencia) y colecciones secuenciadas (`getFirst()`, `getLast()`).

---

## Resumen

- `instanceof` con variable y `switch` con patrones y `when`.
- `sealed` + records = modelar datos con casos cerrados y `switch` exhaustivo.
- Bloques de texto `"""`, `var`, hilos virtuales.

=== j-build ===

## La idea: nadie compila a mano

En un proyecto real hay cientos de archivos, decenas de librerías y cientos de tests. Una **herramienta de build** se encarga de todo: descargar dependencias, compilar, ejecutar tests y empaquetar.

Las dos principales:

- **Maven**: configuración en `pom.xml` (XML). Muy extendido en empresas.
- **Gradle**: configuración en `build.gradle.kts` (código Kotlin). Más flexible y rápido; el estándar en Android.

```bash
mvn test          # compila y ejecuta los tests
mvn package       # genera el .jar
./gradlew build   # equivalente en Gradle
```

---

## La estructura estándar

```text
mi-proyecto/
├── pom.xml
├── src/
│   ├── main/java/com/empresa/app/   ← código
│   └── test/java/com/empresa/app/   ← tests
└── target/                          ← generado (no se sube a git)
```

Las dependencias se declaran con sus coordenadas (grupo, artefacto, versión) y se descargan de **Maven Central**.

---

## Tests con JUnit 5

```java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class CalculadoraTest {
    @Test
    void sumaDosNumeros() {
        assertEquals(5, new Calculadora().sumar(2, 3));
    }

    @Test
    void dividirEntreCeroLanzaExcepcion() {
        assertThrows(ArithmeticException.class, () -> new Calculadora().dividir(1, 0));
    }
}
```

- `@Test` marca un método como test.
- `assertEquals(esperado, real)`, `assertTrue`, `assertThrows`.
- `@ParameterizedTest` repite un test con varios datos.
- **Mockito** sustituye dependencias: `when(repo.buscar(1)).thenReturn(usuario)`.

---

## El ecosistema profesional

- **Spring Boot**: el framework dominante para APIs y servicios. Con anotaciones como `@RestController` y `@GetMapping("/usuarios")` tienes una API en minutos.
- **Lombok** reduce código repetitivo (aunque los records cubren mucho de lo que hacía).
- **Testcontainers** levanta una base de datos real en Docker para los tests de integración.

> Si vas a buscar trabajo de backend con Java, Spring Boot + JUnit + Maven/Gradle es la combinación que aparecerá en casi todas las ofertas.

---

## Resumen

- Maven (`pom.xml`) o Gradle (`build.gradle.kts`) para dependencias, compilación, tests y empaquetado.
- `src/main/java` y `src/test/java`.
- JUnit 5 (`@Test`, `assertEquals`, `assertThrows`) y Mockito.
- Spring Boot para servicios web.
