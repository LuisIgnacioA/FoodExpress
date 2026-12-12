# FoodExpress · Prototipo (Entrega 2 · La Persona)

Prototipo web hecho a partir del Figma del equipo, con los tres retos de la memoria implementados.
Usa solo HTML, CSS y JavaScript, sin dependencias.

## Cómo abrirlo en VS Code
1. `Archivo > Abrir carpeta…` y elige la carpeta `foodexpress`.
2. Instala la extensión **Live Server** (Ritwick Dey).
3. Clic derecho en `index.html` → **Open with Live Server**.
   (También funciona haciendo doble clic en `index.html`.)

## Estructura
```
foodexpress/
├── index.html        Marco del móvil + barra inferior
├── css/styles.css    Estilos y colores del Figma (variables al principio)
├── js/data.js        Comercios, carta de Brasa & Pan y estados del pedido
├── js/app.js         Pantallas, navegación y lógica
└── img/              Fotos exportadas de tu Figma
```

## Pantallas (igual que en Figma)
| Figma | Ruta | Reto |
|---|---|---|
| Inicio — Rápido | `#/inicio` | 1 · Sin el banner "SOLO HOY" |
| Explorar — Rápido | `#/explorar` | 1 · Restaurantes, súper y farmacia juntos; el buscador filtra |
| Categoría — Hamburguesas | `#/explorar/restaurante` | 1 · Sin el bloque "TOP DEL BARRIO" |
| Comercio — Brasa y Pan | `#/comercio/brasa` | 2 · Carta en lista, botón "+" grande, pestañas que saltan a cada sección |
| Carrito y checkout | `#/carrito` | Cantidades editables y total calculado |
| Pedidos — Rápido | `#/pedidos` | 3 · Estado y tiempo del pedido en curso, en vivo |
| Seguimiento del pedido | `#/seguimiento` | 3 · Mapa con la repartidora moviéndose, tiempo restante y pasos |
| Chat del pedido | `#/chat` | 3 · Respuestas rápidas y respuesta automática de Lucía |
| Perfil — Rápido | `#/perfil` | 2 · Nueva sección **Accesibilidad**: tamaño de texto, alto contraste y reducir animaciones (se guardan) |

## Recorrido para probarlo
Explorar → Restaurantes → Brasa & Pan → añade productos con "+" → Ver carrito → Confirmar y pedir →
mira el seguimiento avanzar (la demo dura 90 s; cámbialo en `DEMO_SEGUNDOS` de `app.js`) →
botón de chat → "¿Cuánto falta?" → Perfil → sube el texto con A+ y activa Alto contraste.

## Cambios hechos en el Figma
- Inicio: banner "SOLO HOY" oculto.
- Categoría — Hamburguesas: bloque "TOP DEL BARRIO" oculto.
- Perfil: tarjeta "Invita y gana 5 €" oculta y nueva sección "Accesibilidad".

Las capas ocultas siguen en el archivo; para recuperarlas, haz clic en el ojo del panel de capas.
