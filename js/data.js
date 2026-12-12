// Datos de ejemplo sacados de las pantallas de Figma
const CATEGORIAS = [
  { id: "restaurante", nombre: "Restaurantes", img: "img/cat-restaurantes.png" },
  { id: "super", nombre: "Súper", img: "img/cat-super.png" },
  { id: "farmacia", nombre: "Farmacia", img: "img/cat-farmacia.png" },
];

const COMERCIOS = [
  { id: "brasa", nombre: "Brasa & Pan", tipo: "restaurante", desc: "Smash burgers · Americana", nota: "4,9", tiempo: "15–25 min",
    img: "img/brasa-pan.png", portada: "img/portada-brasa.png", envio: 1.49, minimo: 10, carta: true },
  { id: "mamma", nombre: "Mamma Mia", tipo: "restaurante", desc: "Pasta fresca · Italiana", nota: "4,7", tiempo: "20–30 min", img: "img/mamma-mia.png" },
  { id: "burgerclub", nombre: "Burger Club", tipo: "restaurante", desc: "Americana · Smash · Veggie", oferta: "−20% en tu pedido", nota: "4,7", tiempo: "20–30 min", img: "img/burger-club.png" },
  { id: "kfc", nombre: "KFC", tipo: "restaurante", desc: "Comida Rápida", nota: "4", tiempo: "25–35 min", img: "img/kfc.png" },
  { id: "mercadona", nombre: "Mercadona", tipo: "super", desc: "Supermercado", tiempo: "20–30 min", extra: "Envío desde 1,49 €", img: "img/cat-super.png" },
  { id: "carrefour", nombre: "Carrefour Express", tipo: "super", desc: "Supermercado", tiempo: "15–25 min", extra: "Abierto hasta las 23 h", img: "img/cat-super.png" },
  { id: "farmacia", nombre: "Farmacia Velázquez", tipo: "farmacia", desc: "Parafarmacia · Cuidado personal", tiempo: "15–20 min", extra: "Abierta", img: "img/cat-farmacia.png" },
];

// Carta de Brasa & Pan (pantalla "Comercio — Brasa y Pan")
const CARTA = [
  { seccion: "Los favoritos", tab: "Populares", productos: [
    { id: "rapida", nota: "Sin cebolla · Extra cheddar", nombre: "La Rápida", desc: "Doble carne, cheddar, pepinillo y salsa secreta.", precio: 12.9, img: "img/la-rapida.png", etiqueta: "MÁS PEDIDO" },
    { id: "trufa", nombre: "Trufa Smash", desc: "Carne, provolone, cebolla crujiente y mayo trufada.", precio: 13.5, img: "img/trufa-smash.png" },
    { id: "bravas", nota: "Salsa aparte", nombre: "Patatas Bravas 2.0", desc: "Patatas caseras, salsa brava y alioli ahumado.", precio: 5.9, img: "img/bravas.png" },
  ]},
  { seccion: "Burgers", tab: "Burgers", productos: [
    { id: "classic", nombre: "Classic Smash", desc: "Carne de vaca, lechuga, tomate, pepinillo y salsa secreta.", precio: 10.9, img: "img/la-rapida.png" },
    { id: "bacon", nombre: "Bacon Cheeseburger", desc: "Carne, bacon crujiente, cheddar, lechuga y salsa BBQ.", precio: 12.4, img: "img/trufa-smash.png" },
    { id: "veggie", nombre: "Veggie Smash", desc: "Burger vegetal, aguacate, lechuga y salsa chipotle.", precio: 11.2, img: "img/bravas.png" },
  ]},
  { seccion: "Combos", tab: "Combos", productos: [
    { id: "combo1", nombre: "Combo Clásico", desc: "Burger, patatas bravas y refresco de 33 cl.", precio: 14.9, img: "img/la-rapida.png" },
    { id: "combo2", nombre: "Combo Trufa", desc: "Trufa Smash, patatas bravas y refresco de 33 cl.", precio: 16.4, img: "img/trufa-smash.png" },
  ]},
  { seccion: "Bebidas", tab: "Bebidas", productos: [
    { id: "coca", nombre: "Coca-Cola 33 cl", desc: "Refresco clásico para acompañar tu pedido.", precio: 2.5, img: "img/cocacola.png" },
    { id: "agua", nombre: "Agua con limón", desc: "Agua fresca con rodaja de limón natural.", precio: 1.9, img: "img/agua-limon.png" },
  ]},
  { seccion: "Postres", tab: "Postres", productos: [
    { id: "cheesecake", nombre: "Cheesecake de fresa", desc: "Base crujiente, crema suave y coulis de fresa.", precio: 4.9, img: "img/cheesecake.png" },
    { id: "brownie", nombre: "Brownie de chocolate", desc: "Brownie húmedo con helado de vainilla.", precio: 5.4, img: "img/brownie.png" },
  ]},
];

const ESTADOS_PEDIDO = [
  { id: "confirmado", titulo: "Confirmado", icono: "check", frase: "¡Pedido confirmado!", detalle: "Brasa & Pan ha recibido tu pedido.", corto: "El local ya tiene tu pedido" },
  { id: "preparando", titulo: "Preparando", icono: "cook", frase: "Preparando tu pedido", detalle: "Están cocinando tus productos ahora mismo.", corto: "Están cocinando tu pedido" },
  { id: "camino", titulo: "En camino", icono: "bike", frase: "¡Ya va hacia ti!", detalle: "Lucía ha recogido tu pedido y está siguiendo la ruta más rápida.", corto: "Lucía está de camino a tu casa" },
  { id: "entregado", titulo: "Entregado", icono: "home", frase: "¡Pedido entregado!", detalle: "Que aproveche. Gracias por pedir con FoodExpress.", corto: "Que aproveche" },
];
