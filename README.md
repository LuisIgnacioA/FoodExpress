# FoodExpress · Prototipo (Entrega 3 · El Ordenador y la Interacción)

Prototipo web de **FoodExpress**, una app móvil para pedir comida y hacer la compra del súper o la farmacia,
con seguimiento del pedido en tiempo real.

Práctica de **Interacción Persona-Ordenador I** · Grado en Ingeniería Informática · Grupo B
ESII Albacete · Universidad de Castilla-La Mancha · Curso 2026-2027

**Autores:** Luis Ignacio Atuncar Gadea y Pablo Tárraga Martínez

🔗 **Demo en vivo:** https://TU_USUARIO.github.io/foodexpress-entrega3/ *(sustituir tras activar GitHub Pages)*

Hecho solo con HTML, CSS y JavaScript, sin dependencias ni compilación.

---

## Retos de la Entrega 3

En esta entrega no se ha rehecho la app: se ha analizado el prototipo con los modelos de los Temas 3 y 4 y se han
añadido tres cambios pequeños y localizados en `js/app.js` y `css/styles.css`. Están marcados en el código con el comentario **`E3`**.

| Reto | Teoría | Qué se añade | Dónde verlo |
|---|---|---|---|
| **1 · Ciclo de Norman** | Golfos de ejecución y evaluación, deslices, error y reparación | Aviso «Añadido · Deshacer» al pulsar «+» y animación del contador del plato | Comercio → «+» en un plato |
| **2 · Ley de Fitts** | Pantalla táctil, ergonomía, disposición de controles | Botones «+» (28 → 36 px) y −/+ (22 → 30 px) más grandes, áreas táctiles de 48 px y modo `?zonas` | Comercio, Carrito, barra inferior |
| **3 · Interfaz adaptable a pantalla y luz** | Dispositivos de visualización, contraste, contexto | Alto contraste automático según el sistema (`prefers-contrast`) y el sensor de luz ambiente | Todas las pantallas y Perfil → Accesibilidad |

## Guía rápida para la demostración

| Para probar… | Abre |
|---|---|
| Reto 1: aviso y «Deshacer» | `index.html#/comercio/brasa` y pulsa «+» en cualquier plato |
| Reto 2: zonas táctiles dibujadas | `index.html?zonas` (mira Comercio, Carrito y la barra inferior) |
| Reto 3: propuesta de alto contraste por luz | `index.html?lux=30000#/seguimiento` (el aviso sale a los 1,5 s) |
| Reto 3: preferencia del sistema | Chrome → DevTools → Rendering → `prefers-contrast: more` |
| Tamaño de texto y contraste manual | Perfil → Accesibilidad |

En la demo en vivo, añade lo mismo al final de la URL, por ejemplo `…/foodexpress-entrega3/?zonas`.

## Cómo abrirlo en local

- **Lo más rápido:** doble clic en `index.html`.
- **Con VS Code:** instala la extensión **Live Server** (Ritwick Dey), haz clic derecho en `index.html` y elige **Open with Live Server**.

## Estructura

```
├── index.html        Marco del móvil + barra inferior
├── css/styles.css    Estilos, paleta (normal y alto contraste) y zonas táctiles
├── js/data.js        Comercios, carta de Brasa & Pan y estados del pedido
├── js/app.js         Pantallas, navegación, lógica y cambios de la E3
└── img/              Fotos exportadas del Figma del equipo
```

## Pantallas

| Pantalla | Ruta |
|---|---|
| Inicio | `#/inicio` |
| Explorar (restaurantes, súper y farmacia) | `#/explorar` |
| Categoría · Hamburguesas | `#/explorar/restaurante` |
| Comercio · Brasa & Pan | `#/comercio/brasa` |
| Carrito y checkout | `#/carrito` |
| Pedidos | `#/pedidos` |
| Seguimiento del pedido | `#/seguimiento` |
| Chat con la repartidora | `#/chat` |
| Perfil y Accesibilidad | `#/perfil` |

## Recorrido completo

Explorar → Restaurantes → Brasa & Pan → añade productos con «+» (y prueba «Deshacer») → Ver carrito →
Confirmar y pedir → mira el seguimiento avanzar → chat → «¿Cuánto falta?» → Perfil → sube el texto con A+ y
activa Alto contraste.

La simulación del pedido dura 90 s. Se puede cambiar en `DEMO_SEGUNDOS`, al principio de `js/app.js`.

## Limitaciones conocidas

- `AmbientLightSensor` es una API experimental: solo existe en navegadores Chromium, desactivada por defecto y
  solo en HTTPS. Por eso se incluye la simulación `?lux=`. En la mayoría de móviles funcionan el interruptor manual
  y la preferencia del sistema.
- En tablet y escritorio el prototipo se muestra dentro de un marco de móvil.

## Historial de entregas

- **Entrega 2 · La Persona:** carta en lista, navegación con una mano, seguimiento en vivo y sección de Accesibilidad
  (tamaño de texto, alto contraste y reducir animaciones).
- **Entrega 3 · El Ordenador y la Interacción:** los tres retos descritos arriba.
