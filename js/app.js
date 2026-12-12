/* FoodExpress · prototipo basado en el Figma del equipo
 *  Reto 1  Sobrecarga sensorial  -> Inicio y Explorar sin banners publicitarios
 *  Reto 2  Personalización       -> Comercio en lista + Perfil > Accesibilidad
 *  Reto 3  Percepción del tiempo -> Seguimiento en tiempo real + Chat del pedido
 *
 * Entrega 3 · El Ordenador y la Interacción
 *  Reto 1  Ciclo de Norman  -> aviso "Añadido · Deshacer" y contador destacado al pulsar "+"
 *  Reto 2  Ley de Fitts     -> objetivos táctiles más grandes + modo ?zonas para verlos
 *  Reto 3  Pantalla y luz   -> alto contraste automático (sistema / sensor de luz, ?lux=… simula)
 */

// ---------- Configuración de la demo ----------
const DEMO_SEGUNDOS = 90;   // lo que tarda la simulación del pedido completo
const ETA_REAL_MIN = 25;    // minutos "reales" que representa

// ---------- Estado ----------
const state = {
  busqueda: "",
  carrito: { rapida: 1, bravas: 1 },  // igual que en la pantalla "Carrito" de Figma
  cuando: "ya",
  pedido: { inicio: Date.now() - DEMO_SEGUNDOS * 1000 * 0.55 },  // pedido ya en camino, como en Figma
  chat: [
    { yo: false, texto: "¡Hola! Soy Lucía. Ya tengo tu pedido y voy de camino.", hora: "9:32" },
    { yo: true, texto: "¡Genial! El portal es el 34. Si no abre, llámame, por favor.", hora: "9:33" },
    { yo: false, texto: "Perfecto 😊 Me quedan unos 8 minutos.", hora: "9:34" },
    { yo: true, texto: "Gracias. Bajo cuando estés cerca.", hora: "9:35", leido: true },
    { yo: false, texto: "Estoy a una calle. Te aviso al llegar.", hora: "9:40" },
  ],
  ultimoAñadido: null,
  avisoLuz: false,
  ajustes: { escala: 1, contraste: null, menosMovimiento: false },  // contraste null = automático (Reto 3 E3)
};
try { Object.assign(state.ajustes, JSON.parse(localStorage.getItem("fe-ajustes")) || {}); } catch (_) {}
const guardarAjustes = () => { try { localStorage.setItem("fe-ajustes", JSON.stringify(state.ajustes)); } catch (_) {} };

// ---------- Utilidades ----------
const $ = (s, el = document) => el.querySelector(s);
const euros = (n) => n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hora = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
const PRODUCTOS = CARTA.flatMap((s) => s.productos);
const producto = (id) => PRODUCTOS.find((p) => p.id === id);
const comercio = (id) => COMERCIOS.find((c) => c.id === id);
const anunciar = (m) => { $("#live").textContent = m; };

// Iconos (trazos tipo Lucide, como los de Figma)
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  chev: '<path d="m9 18 6-6-6-6"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  heart: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  cook: '<path d="M4 11h16v2a7 7 0 0 1-14 0zM9 4c0 2 2 2 2 4M14 4c0 2 2 2 2 4"/><path d="M3 11h18"/>',
  bike: '<circle cx="6" cy="17" r="3.2"/><circle cx="18" cy="17" r="3.2"/><path d="M6 17 9.5 9h5l3.5 8M12 9 10 6h-2M14.5 9 16 6h2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  chat: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.4A8.5 8.5 0 1 1 21 12z"/>',
  bag: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
  help: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
  send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h0M15 9.5h0"/>',
  gift: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zM12 8s2-5 4.5-3.5S15 8 12 8z"/>',
  wallet: '<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11"/><circle cx="16" cy="13" r="1"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 0 0-4V5H3z" transform="translate(0 1)"/><path d="M9 7v10" />',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  text: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  store: '<path d="M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M9 20v-6h6v6"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
};
const ico = (n, size = 20, extra = "") =>
  `<svg class="ico ${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

// Reto 3 (E3) · si el usuario no ha elegido, se sigue la preferencia del sistema operativo
const prefiereContraste = matchMedia("(prefers-contrast: more)");
const contrasteActivo = () => state.ajustes.contraste ?? prefiereContraste.matches;

function aplicarAjustes() {
  const r = document.documentElement;
  r.style.setProperty("--escala", state.ajustes.escala);
  r.dataset.contraste = contrasteActivo() ? "alto" : "normal";
  r.dataset.movimiento = state.ajustes.menosMovimiento ? "reducido" : "normal";
}

// Reto 1 (E3) · feedback inmediato tras cada acción, con opción de deshacer (deslices)
let toastTimer, toastAccion = null;
function toast(mensaje, accion = null) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status");
    $(".phone").appendChild(t);
  }
  toastAccion = accion;
  t.innerHTML = `${ico("check", 18)}<span class="grow">${esc(mensaje)}</span>${accion ? `<button data-toast>${accion.texto}</button>` : ""}`;
  t.hidden = false;
  t.classList.remove("show"); void t.offsetWidth; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; toastAccion = null; }, 4000);
}
const cerrarToast = () => { const t = $("#toast"); if (t) t.hidden = true; toastAccion = null; };

const nCarrito = () => Object.values(state.carrito).reduce((a, b) => a + b, 0);
const subtotal = () => Object.entries(state.carrito).reduce((s, [id, n]) => s + producto(id).precio * n, 0);

// ---------- Piezas reutilizables ----------
const cabeceraMarca = () => `
  <header class="app-header">
    <div class="brand"><span class="brand-mark">${ico("bolt", 18)}</span><span class="brand-name">FoodExpress</span></div>
    <div class="deliver"><span>Enviar a</span><small>Calle Velázquez, 34 · Madrid</small></div>
    <button class="round-btn" aria-label="Notificaciones, tienes avisos nuevos">${ico("bell", 22)}<i class="dot"></i></button>
  </header>`;

const cabeceraVolver = (titulo, sub, derecha = "") => `
  <header class="app-header">
    <button class="round-btn" data-back aria-label="Volver">${ico("back", 20)}</button>
    <div class="head-title"><h1>${titulo}</h1>${sub ? `<small>${sub}</small>` : ""}</div>${derecha}
  </header>`;

const cabeceraSeccion = (titulo, sub) => `
  <header class="app-header">
    <div class="head-title big"><h1>${titulo}</h1><small>${sub}</small></div>
    <button class="round-btn" aria-label="Notificaciones">${ico("bell", 22)}<i class="dot"></i></button>
  </header>`;

const buscador = (ph) => `
  <label class="search">${ico("search", 20)}
    <span class="sr-only">${ph}</span>
    <input id="buscador" type="search" placeholder="${ph}" value="${esc(state.busqueda)}" />
    <span class="filter-btn" aria-hidden="true">${ico("sliders", 16)}</span>
  </label>`;

const categorias = () => `
  <ul class="cats">${CATEGORIAS.map((c) => `
    <li><a href="#/explorar/${c.id}" class="cat"><span class="cat-img"><img src="${c.img}" alt="" /></span>${c.nombre}</a></li>`).join("")}
  </ul>`;

const tarjetaRestaurante = (c) => `
  <a class="rcard" href="#/comercio/${c.id}">
    <img src="${c.img}" alt="" />
    <span class="rcard-body"><strong>${c.nombre}</strong><small>${c.desc}</small>
      <span class="meta"><span class="rating">${ico("star", 14)} ${c.nota}</span><span>${c.tiempo}</span></span></span>
  </a>`;

const filaTienda = (c) => `
  <a class="scard" href="#/comercio/${c.id}">
    <span class="thumb"><img src="${c.img}" alt="" /></span>
    <span><strong>${c.nombre}</strong><small>${c.tiempo}</small><em>${c.extra}</em></span>
  </a>`;

// ---------- Pantallas ----------

// Reto 1 · Inicio sin banner promocional
function pantallaInicio() {
  const destacados = COMERCIOS.filter((c) => c.id === "brasa" || c.id === "mamma");
  return `${cabeceraMarca()}
    <section class="screen">
      ${buscador("¿Qué te apetece hoy?")}
      <h2 class="h2">¿Qué necesitas?</h2>
      ${categorias()}
      <div class="row-head"><h2 class="h2">Lo mejor cerca de ti</h2><a href="#/explorar/restaurante" class="link">Ver todos</a></div>
      <div class="rgrid">${destacados.map(tarjetaRestaurante).join("")}</div>
    </section>`;
}

// Reto 1 · Explorar: restaurantes, súper y farmacia en una sola vista
function pantallaExplorar(filtro) {
  if (filtro === "restaurante") return pantallaCategoria();
  const q = state.busqueda.trim().toLowerCase();
  const match = (c) => !q || (c.nombre + " " + c.desc).toLowerCase().includes(q);
  const rest = COMERCIOS.filter((c) => c.tipo === "restaurante" && match(c)).slice(0, 2);
  const sup = COMERCIOS.filter((c) => c.tipo === "super" && match(c));
  const far = COMERCIOS.filter((c) => c.tipo === "farmacia" && match(c));
  const vacio = !rest.length && !sup.length && !far.length;
  return `${cabeceraMarca()}
    <section class="screen explorar">
      <div><h1 class="h1">Explora tu barrio</h1><p class="muted">Todo lo que necesitas, cerca de ti.</p></div>
      ${buscador("Restaurantes, supers y farmacia")}
      ${categorias()}
      ${rest.length ? `<div class="row-head"><h2 class="h2">Restaurantes cerca</h2><a href="#/explorar/restaurante" class="link">Ver todos</a></div>
        <div class="rgrid">${rest.map(tarjetaRestaurante).join("")}</div>` : ""}
      ${sup.length ? `<div class="row-head"><h2 class="h2">Tu compra, al momento</h2><a class="link" href="#/explorar">Ver todos</a></div>
        <div class="rgrid">${sup.map(filaTienda).join("")}</div>` : ""}
      ${far.length ? `<div class="row-head"><h2 class="h2">Cuídate sin salir</h2><a class="link" href="#/explorar">Ver todos</a></div>
        ${far.map((c) => `<a class="list-card" href="#/comercio/${c.id}"><span class="thumb round"><img src="${c.img}" alt="" /></span>
          <span class="grow"><strong>${c.nombre}</strong><small>${c.desc}</small><em class="ok">● ${c.extra} · ${c.tiempo}</em></span>${ico("chev", 18)}</a>`).join("")}` : ""}
      ${vacio ? `<p class="empty">No hay resultados para “${esc(state.busqueda)}”.</p>` : ""}
    </section>`;
}

// Reto 1 · Categoría sin el bloque "Top del barrio"
function pantallaCategoria() {
  const q = state.busqueda.trim().toLowerCase();
  const lista = COMERCIOS.filter((c) => (c.id === "burgerclub" || c.id === "kfc") && (!q || (c.nombre + c.desc).toLowerCase().includes(q)));
  return `${cabeceraVolver("Restaurantes", "46 locales cerca")}
    <section class="screen cat-screen">
      <div class="intro"><div><span class="kicker">CERCA DE TI</span><h1 class="h1 cat-h1">Bocados con actitud</h1></div><small class="count">46 resultados</small></div>
      ${buscador("Buscar en Restaurantes")}
      <div class="chips" role="group" aria-label="Filtros">
        <button class="chip dark" aria-pressed="true">${ico("sliders", 16)} Filtros</button>
        <button class="chip" aria-pressed="false">Entrega rápida</button><button class="chip" aria-pressed="false">4,5+</button><button class="chip" aria-pressed="false">Ofertas</button>
      </div>
      <div class="row-head"><h2 class="h2">Más restaurantes</h2><span class="link">Ordenar</span></div>
      <ul class="stack">${lista.map((c) => `
        <li><a class="result" href="#/comercio/${c.id}"><img src="${c.img}" alt="" />
          <span class="grow"><span class="name-fav"><strong>${c.nombre}</strong>${ico("heart", 18)}</span><small>${c.desc}</small>
          ${c.oferta ? `<em class="offer">${c.oferta}</em>` : ""}
          <span class="meta"><span class="rating">${ico("star", 14)} ${c.nota}</span><span>${c.tiempo}</span></span></span></a></li>`).join("")}
      </ul>
    </section>`;
}

// Reto 2 · Comercio en formato lista con botón "+" grande y contrastado
function pantallaComercio(id) {
  const c = comercio(id);
  if (!c || !c.carta) {
    return `${cabeceraVolver(c ? c.nombre : "Comercio", c ? c.desc : "")}
      <section class="screen center"><p class="muted">En este prototipo la carta completa está en <strong>Brasa &amp; Pan</strong>.</p>
      <a class="btn" href="#/comercio/brasa">Ver Brasa &amp; Pan</a></section>`;
  }
  const n = nCarrito();
  return `${cabeceraVolver(c.nombre, "", `<button class="round-btn" aria-label="Guardar en favoritos">${ico("heart", 20)}</button>`)}
    <section class="screen flush comercio">
      <img class="cover" src="${c.portada}" alt="Platos de ${c.nombre}" />
      <div class="pad">
        <div class="store-title"><h1 class="store-name">${c.nombre}</h1><span class="rating">${ico("star", 14)} ${c.nota}</span></div>
        <p class="store-desc">${c.desc} · €€</p>
        <p class="store-meta"><span class="ok">● ${c.tiempo}</span><span>Envío ${euros(c.envio)}</span><span>Mín. ${c.minimo} €</span></p>
        <nav class="tabs" aria-label="Secciones de la carta">${CARTA.slice(0, 4).map((s, i) => `<a href="#sec-${i}" data-tab="${i}" class="${i === 0 ? "on" : ""}">${s.tab}</a>`).join("")}</nav>
        ${CARTA.map((s, i) => `
          <h2 class="h2 sec" id="sec-${i}">${s.seccion}</h2>
          <ul class="menu">${s.productos.map((p) => {
            const q = state.carrito[p.id] || 0;
            return `<li class="dish">
              <div class="grow">${p.etiqueta ? `<span class="kicker">${p.etiqueta}</span>` : ""}
                <strong>${p.nombre}</strong><small>${p.desc}</small><b class="price">${euros(p.precio)}</b></div>
              <div class="dish-img"><img src="${p.img}" alt="" />
                ${q ? `<span class="qty-badge${state.ultimoAñadido === p.id ? " pop" : ""}" aria-label="${q} en la cesta">${q}</span>` : ""}
                <button class="add" data-add="${p.id}" aria-label="Añadir ${p.nombre}, ${euros(p.precio)}">${ico("plus", 20)}</button></div>
            </li>`; }).join("")}</ul>`).join("")}
      </div>
      ${n ? `<a class="cta sticky" href="#/carrito"><span>Ver carrito · ${n} producto${n > 1 ? "s" : ""}</span><span>${euros(subtotal())}</span></a>` : ""}
    </section>`;
}

function stepper(id, nombre) {
  return `<div class="stepper">
    <button data-del="${id}" aria-label="Quitar un ${nombre}">${ico("minus", 16)}</button>
    <span>${state.carrito[id]}</span>
    <button class="on" data-add="${id}" aria-label="Añadir otro ${nombre}">${ico("plus", 16)}</button></div>`;
}

function pantallaCarrito() {
  const items = Object.entries(state.carrito);
  if (!items.length) {
    return `${cabeceraVolver("Tu pedido", "Brasa & Pan")}<section class="screen center">
      <span class="big-ico">${ico("bag", 40)}</span><p>Tu cesta está vacía.</p><a class="btn" href="#/comercio/brasa">Ver la carta</a></section>`;
  }
  const envio = 1.49, promo = -1.49, total = subtotal() + envio + promo;
  return `${cabeceraVolver("Tu pedido", "Brasa & Pan")}
    <section class="screen carrito">
      <div class="address">${ico("pin", 20, "pin-ico")}<div class="grow"><small class="kicker dark">ENTREGAR EN</small><strong>Calle Velázquez, 34</strong><small>2º B · Llamar al llegar</small></div><span class="link">Editar</span></div>
      <div class="panel">
        <div class="row-head"><h2 class="h2">Tu cesta</h2><a class="link" href="#/comercio/brasa">Añadir más</a></div>
        ${items.map(([id]) => { const p = producto(id); return `
          <div class="cart-row"><img src="${p.img}" alt="" /><div class="grow"><strong>${p.nombre}</strong>${p.nota ? `<small>${p.nota}</small>` : ""}<b>${euros(p.precio)}</b></div>${stepper(id, p.nombre)}</div>`; }).join("")}
      </div>
      <div class="panel flat"><h2 class="h3">¿Cuándo lo quieres?</h2>
        <div class="choice" role="radiogroup">
          <button role="radio" data-cuando="ya" aria-checked="${state.cuando === "ya"}">Lo antes posible<small>15–25 min</small></button>
          <button role="radio" data-cuando="luego" aria-checked="${state.cuando === "luego"}">Programar<small>Elige una hora</small></button>
        </div></div>
      <div class="list-card pay">${ico("card", 18, "chip-ico lilac")}<span class="grow"><strong>Pago</strong><small>Visa •••• 4821</small></span>${ico("chev", 18)}</div>
      <dl class="totals"><dt>Productos</dt><dd>${euros(subtotal())}</dd><dt>Envío</dt><dd>${euros(envio)}</dd>
        <dt>Promoción Rápido</dt><dd class="ok">−${euros(-promo)}</dd><dt class="total">Total</dt><dd class="total">${euros(total)}</dd></dl>
    </section>
    <div class="confirm-bar"><button class="cta" id="confirmar"><span>Confirmar y pedir</span><span>${euros(total)}</span></button></div>`;
}

// ---------- Reto 3 · Seguimiento en tiempo real ----------
function progreso() {
  const t = Math.min(1, (Date.now() - state.pedido.inicio) / (DEMO_SEGUNDOS * 1000));
  const etapa = t < 0.12 ? 0 : t < 0.35 ? 1 : t < 1 ? 2 : 3;
  const viaje = Math.max(0, Math.min(1, (t - 0.35) / 0.65));
  const min = Math.max(1, Math.ceil((1 - t) * ETA_REAL_MIN));
  const eta = etapa === 3 ? "Entregado" : min <= 3 ? `${min} min` : `${Math.max(1, min - 2)}–${min + 2} min`;
  return { t, etapa, viaje, eta };
}

function pantallaPedidos() {
  const enCurso = state.pedido ? progreso() : null;
  return `${cabeceraSeccion("Mis pedidos", "Tus entregas, en un solo lugar")}
    <section class="screen pedidos">
      ${enCurso ? `<h2 class="h2">En proceso · 2</h2>
        <div class="panel">
          <a class="order-head" href="#/seguimiento"><img src="img/brasa-pan.png" alt="" /><span class="grow"><strong>Brasa &amp; Pan</strong><small>#RPD-2841 · ${totalPedido.n} productos · ${euros(totalPedido.total)}</small></span>${ico("chev", 18)}</a>
          <div class="status-box">${ico(ESTADOS_PEDIDO[enCurso.etapa].icono, 25)}<span class="grow"><strong>${ESTADOS_PEDIDO[enCurso.etapa].frase}</strong><small>${ESTADOS_PEDIDO[enCurso.etapa].corto}</small></span>
            <span class="eta-mini"><small>LLEGA EN</small><b data-eta>${enCurso.eta}</b></span></div>
          <div class="seg">${[0, 1, 2, 3].map((i) => `<i class="${i <= enCurso.etapa ? "on" : ""}"></i>`).join("")}</div>
          <a class="cta small" href="#/seguimiento">${ico("pin", 16)} Seguir mi pedido</a>
        </div>
        <div class="panel">
          <div class="order-head"><img class="sq" src="img/cat-super.png" alt="" /><span class="grow"><strong>Mercadona</strong><small>#RPD-2842 · 8 productos · 32,45 €</small></span>${ico("chev", 18)}</div>
          <div class="row-head"><span class="tag yellow">Preparando tu compra</span><small class="arrive">Llega en 20–30 min</small></div>
        </div>` : `<div class="panel center"><p class="muted">No tienes pedidos en curso.</p><a class="btn" href="#/inicio">Hacer un pedido</a></div>`}
      <div class="row-head"><h2 class="h2">Ya realizados</h2><span class="link">Ver todos</span></div>
      ${[["mamma-mia", "Mamma Mia", "5 oct · 21:15 · 3 productos", "26,90 €"], ["brasa-pan", "Brasa & Pan", "2 oct · 14:30 · 2 productos", "24,80 €"]].map(([img, n, d, p]) => `
        <div class="panel"><div class="order-head"><img src="img/${img}.png" alt="" /><span class="grow"><strong>${n}</strong><small>${d}</small></span><b>${p}</b></div>
        <div class="row-head"><span class="tag ok-bg">${ico("check", 12)} Entregado</span><button class="link" data-repetir>${ico("refresh", 14)} Volver a pedir</button></div></div>`).join("")}
      <button class="ghost-btn">${ico("help", 16)} ¿Necesitas ayuda con un pedido?</button>
    </section>`;
}

const RUTA = "M303 67 C 280 110, 250 100, 230 130 S 170 150, 150 170 S 110 190, 91 196";

function pantallaSeguimiento() {
  if (!state.pedido) return `${cabeceraVolver("Seguimiento", "")}<section class="screen center"><span class="big-ico">${ico("receipt", 40)}</span>
    <p>No tienes ningún pedido en curso.</p><a class="btn" href="#/comercio/brasa">Hacer un pedido</a></section>`;
  const { etapa, eta, t } = progreso();
  const e = ESTADOS_PEDIDO[etapa];
  return `${cabeceraVolver("Pedido #RPD-2841", "Brasa & Pan")}
    <section class="screen flush seguimiento">
      <figure class="map" aria-label="Mapa en tiempo real con la posición de la repartidora">
        <img src="img/mapa.png" alt="" />
        <svg viewBox="0 0 390 252" aria-hidden="true">
          <path id="ruta" d="${RUTA}" class="route"/>
          <g transform="translate(303 67)"><circle r="17.5" class="pin-store"/><g transform="translate(-8.5 -8.5) scale(.71)" class="pin-ico-w">${P.store}</g></g>
          <g transform="translate(91 196)"><circle r="17.5" class="pin-home"/><g transform="translate(-8.5 -8.5) scale(.71)" class="pin-ico-w">${P.home}</g></g>
          <g id="rider"><circle r="24" class="rider-ring"/><circle r="20" class="rider-bg"/><g transform="translate(-11.5 -11.5) scale(.96)" class="pin-ico-d">${P.bike}</g></g>
        </svg>
        <div class="eta-badge" role="status"><small>${etapa === 3 ? "ESTADO" : "LLEGA EN"}</small><b data-eta>${eta}</b></div>
      </figure>
      <div class="pad">
        <h1 class="h1">${e.frase}</h1>
        <p class="muted">${e.detalle}</p>
        <ol class="steps" style="--paso:${etapa}" aria-label="Estado del pedido">${ESTADOS_PEDIDO.map((s, i) => `
          <li class="${i < etapa ? "done" : i === etapa ? "current" : ""}" ${i === etapa ? 'aria-current="step"' : ""}>
            <span class="step-dot">${ico(s.icono, 16)}</span><small>${s.titulo}</small></li>`).join("")}
        </ol>
        <div class="rider-card"><img src="img/lucia.png" alt="" /><span class="grow"><small class="kicker dark">TU REPARTIDORA</small><strong>Lucía · ★ 4,9</strong><small>Bicicleta · 842 entregas</small></span>
          <button class="round-btn white" aria-label="Llamar a Lucía">${ico("phone", 20)}</button>
          <a class="round-btn black" href="#/chat" aria-label="Abrir el chat con Lucía">${ico("chat", 20)}</a></div>
        <div class="list-card outline">${ico("bag", 18, "chip-ico lilac big")}<span class="grow"><strong>Brasa &amp; Pan</strong><small>${totalPedido.n} productos · Total ${euros(totalPedido.total)}</small></span>${ico("chev", 18)}</div>
        <button class="ghost-btn">${ico("help", 18)} ¿Necesitas ayuda con tu pedido?</button>
      </div>
    </section>`;
}

function moverRepartidor() {
  const ruta = $("#ruta"), rider = $("#rider");
  if (!ruta || !rider || !state.pedido) return;
  const { viaje } = progreso();
  const pt = ruta.getPointAtLength(ruta.getTotalLength() * viaje);
  rider.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
}

function pantallaChat() {
  if (!state.pedido) return `${cabeceraVolver("Chat del pedido", "")}<section class="screen center"><span class="big-ico">${ico("chat", 40)}</span>
    <p>El chat se activa cuando tienes un pedido en curso.</p></section>`;
  const { eta } = progreso();
  return `<header class="app-header chat-header">
      <button class="round-btn" data-back aria-label="Volver">${ico("back", 20)}</button>
      <img class="avatar" src="img/lucia.png" alt="" />
      <div class="head-title"><h1>Lucía</h1><small><span class="ok">●</span> En camino · responde rápido</small></div>
      <button class="round-btn" aria-label="Llamar a Lucía">${ico("phone", 20)}</button></header>
    <section class="screen chat">
      <a class="order-strip" href="#/seguimiento"><span class="bike">${ico("bike", 18)}</span><span class="grow"><strong>Pedido #RPD-2841 · Brasa &amp; Pan</strong><small>${["Confirmado · el local ya lo tiene", "Preparando tu pedido", "Recogido · siguiendo la ruta más rápida", "Entregado"][progreso().etapa]}</small></span>
        <span class="eta-mini"><small>LLEGA EN</small><b data-eta>${eta}</b></span></a>
      <ol class="messages" id="messages" aria-live="polite">
        <li class="day">HOY</li><li class="note">Usa este chat para coordinar la entrega. Se cerrará al completar el pedido.</li>
        ${state.chat.map((m) => `<li class="msg ${m.yo ? "me" : ""}">${esc(m.texto)}<time>${m.hora}</time></li>${m.leido ? '<li class="read">Leído</li>' : ""}`).join("")}
      </ol>
      <div class="quick">${["Estoy bajando", "Llámame al llegar"].map((r) => `<button data-quick="${r}">${r}</button>`).join("")}</div>
      <form class="composer" id="composer">
        <button type="button" class="attach" aria-label="Adjuntar">${ico("plus", 19)}</button>
        <label class="field"><span class="sr-only">Mensaje</span><input id="msgInput" autocomplete="off" placeholder="Escribe un mensaje…" />${ico("smile", 18)}</label>
        <button class="round-btn black big" aria-label="Enviar">${ico("send", 19)}</button>
      </form>
    </section>`;
}

// Reto 2 · Perfil con menú de Accesibilidad
function pantallaPerfil() {
  const a = state.ajustes;
  const fila = (icon, t, d) => `<a class="opt" href="#/perfil">${ico(icon, 18, "chip-ico")}<span class="grow"><strong>${t}</strong>${d ? `<small>${d}</small>` : ""}</span>${ico("chev", 18)}</a>`;
  const toggle = (id, icon, t, d, on) => `<label class="opt tall">${ico(icon, 18, "chip-ico")}<span class="grow"><strong>${t}</strong><small>${d}</small></span>
    <input type="checkbox" class="switch" role="switch" id="${id}" ${on ? "checked" : ""} /></label>`;
  return `${cabeceraSeccion("Mi perfil", "Tu cuenta, a tu manera")}
    <section class="screen perfil">
      <div class="panel profile"><span class="initials">AM</span><span class="grow"><strong class="big">Usuario</strong><small>Usuario@gmail.com</small><small>+34 612 345 678</small><span class="link">Editar perfil</span></span>${ico("pencil", 20)}</div>
      <h2 class="h2">Mi cuenta</h2>
      <div class="opts">${fila("pin", "Mis direcciones", "Casa · Calle Velázquez, 34")}${fila("card", "Métodos de pago", "Visa terminada en 4821")}${fila("heart", "Mis favoritos")}${fila("ticket", "Cupones y promociones", "Tienes 2 cupones disponibles")}</div>
      <h2 class="h2">Accesibilidad</h2>
      <div class="opts">
        <div class="opt tall">${ico("text", 18, "chip-ico")}<span class="grow"><strong>Tamaño del texto</strong><small>Agranda precios y menús</small></span>
          <div class="size-ctl" role="group" aria-label="Tamaño del texto">
            <button data-escala="-0.1" aria-label="Reducir texto" ${a.escala <= 1 ? "disabled" : ""}>A−</button>
            <output id="escalaVal" aria-live="polite">${Math.round(a.escala * 100)} %</output>
            <button data-escala="0.1" class="on" aria-label="Aumentar texto" ${a.escala >= 1.5 ? "disabled" : ""}>A+</button></div></div>
        ${toggle("contraste", "contrast", "Alto contraste", state.ajustes.contraste === null ? "Automático: sigue al sistema y a la luz" : "Colores más marcados para leer mejor", contrasteActivo())}
        ${toggle("movimiento", "pause", "Reducir animaciones", "Menos movimiento en pantalla", a.menosMovimiento)}
      </div>
      <h2 class="h2">Ajustes y ayuda</h2>
      <div class="opts">${fila("bell", "Notificaciones")}${fila("help", "Ayuda y soporte")}${fila("shield", "Privacidad y seguridad")}</div>
      <button class="ghost-btn">${ico("logout", 16)} Cerrar sesión</button>
    </section>`;
}

// ---------- Router ----------
let totalPedido = { n: 2, total: 18.8 };
const RUTAS = {
  inicio: { tab: "inicio", render: pantallaInicio },
  explorar: { tab: "explorar", render: pantallaExplorar },
  comercio: { tab: "explorar", render: pantallaComercio },
  carrito: { tab: "pedidos", render: pantallaCarrito },
  pedidos: { tab: "pedidos", render: pantallaPedidos },
  seguimiento: { tab: "pedidos", render: pantallaSeguimiento },
  chat: { tab: "pedidos", render: pantallaChat },
  perfil: { tab: "perfil", render: pantallaPerfil },
};
const TABS = [["inicio", "Inicio", "home"], ["explorar", "Explorar", "compass"], ["pedidos", "Pedidos", "receipt"], ["perfil", "Perfil", "user"]];

let rutaActual = "";
function render(nueva = false) {
  const [nombre, param] = (location.hash.replace(/^#\//, "") || "inicio").split("/");
  const r = RUTAS[nombre] || RUTAS.inicio;
  rutaActual = nombre;
  const main = $("#main");
  const scroll = main.scrollTop;
  main.innerHTML = r.render(param);
  $("#bottomNav").innerHTML = TABS.map(([id, txt, ic]) =>
    `<a href="#/${id}" ${r.tab === id ? 'aria-current="page"' : ""}><span class="nav-ico">${ico(ic, 20)}</span>${txt}</a>`).join("");
  main.scrollTop = nueva ? 0 : scroll;
  const msgs = $("#messages"); if (msgs) msgs.scrollTop = msgs.scrollHeight;
  moverRepartidor();
  if (nueva) main.focus({ preventScroll: true });
}

// ---------- Eventos ----------
document.addEventListener("click", (e) => {
  const tab = e.target.closest(".tabs a");
  if (tab) {
    e.preventDefault();
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("on", a === tab));
    $(tab.getAttribute("href")).scrollIntoView({ behavior: state.ajustes.menosMovimiento ? "auto" : "smooth" });
    return;
  }
  const b = e.target.closest("button");
  if (!b) return;
  if (b.hasAttribute("data-toast")) { const a = toastAccion; cerrarToast(); if (a) a.fn(); return; }
  if (b.hasAttribute("data-back")) return history.length > 1 ? history.back() : (location.hash = "#/inicio");
  if (b.dataset.add) {
    const id = b.dataset.add;
    state.carrito[id] = (state.carrito[id] || 0) + 1;
    state.ultimoAñadido = id;
    render();
    state.ultimoAñadido = null;
    if (rutaActual === "comercio") {
      toast(`Añadido: ${producto(id).nombre} · ${nCarrito()} en la cesta`, {
        texto: "Deshacer",
        fn: () => { if (--state.carrito[id] <= 0) delete state.carrito[id]; render(); anunciar("Deshecho. " + nCarrito() + " productos en la cesta."); },
      });
    } else anunciar(`${producto(id).nombre}: ${state.carrito[id]} en la cesta.`);
    return;
  }
  if (b.dataset.del) {
    const id = b.dataset.del;
    if (--state.carrito[id] <= 0) delete state.carrito[id];
    render();
    return anunciar(`${producto(id).nombre}: ${state.carrito[id] || 0} en la cesta.`);
  }
  if (b.dataset.cuando) { state.cuando = b.dataset.cuando; return render(); }
  if (b.id === "confirmar") {
    totalPedido = { n: nCarrito(), total: subtotal() };
    state.pedido = { inicio: Date.now() };
    state.carrito = {};
    state.chat = [{ yo: false, texto: "¡Hola! Soy Lucía. En cuanto recoja tu pedido salgo hacia tu casa.", hora: hora() }];
    location.hash = "#/seguimiento";
    return;
  }
  if (b.hasAttribute("data-repetir")) { state.carrito = { rapida: 1, bravas: 1 }; location.hash = "#/carrito"; return; }
  if (b.dataset.quick) return enviarMensaje(b.dataset.quick);
  if (b.dataset.escala) {
    const v = Math.round((state.ajustes.escala + Number(b.dataset.escala)) * 10) / 10;
    state.ajustes.escala = Math.min(1.5, Math.max(1, v));
    aplicarAjustes(); guardarAjustes(); render();
    anunciar(`Tamaño del texto ${Math.round(state.ajustes.escala * 100)} por ciento`);
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id !== "buscador") return;
  state.busqueda = e.target.value;
  const pos = e.target.selectionStart;
  if (rutaActual === "inicio" && state.busqueda) { location.hash = "#/explorar"; }
  else render();
  const inp = $("#buscador"); if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "contraste") state.ajustes.contraste = e.target.checked;
  else if (e.target.id === "movimiento") state.ajustes.menosMovimiento = e.target.checked;
  else return;
  aplicarAjustes(); guardarAjustes();
});

document.addEventListener("submit", (e) => {
  if (e.target.id !== "composer") return;
  e.preventDefault();
  const v = $("#msgInput").value.trim();
  if (v) enviarMensaje(v);
});

function enviarMensaje(texto) {
  state.chat.push({ yo: true, texto, hora: hora() });
  render();
  $("#msgInput")?.focus();
  setTimeout(() => {
    const { etapa, eta } = progreso();
    let r = "¡Perfecto, apuntado! 👍";
    if (/cu[aá]nto|falta|tarda/i.test(texto)) r = etapa === 3 ? "¡Ya está entregado! Que aproveche." : etapa < 2 ? `Aún lo están preparando. Llegaré en unos ${eta}.` : `Me quedan unos ${eta} 🚲`;
    if (/bajando/i.test(texto)) r = "¡Genial! Te espero en el portal.";
    if (/ll[aá]mame/i.test(texto)) r = "Vale, te llamo al llegar al portal.";
    state.chat.push({ yo: false, texto: r, hora: hora() });
    if (rutaActual === "chat") render();
  }, 1200);
}

// Refresco en tiempo real (Reto 3)
let etapaPrevia = -1;
setInterval(() => {
  if (!state.pedido) return;
  const { etapa, eta, t } = progreso();
  if (etapa !== etapaPrevia) {
    if (etapaPrevia !== -1) anunciar(`Tu pedido: ${ESTADOS_PEDIDO[etapa].frase}`);
    etapaPrevia = etapa;
    if (["seguimiento", "pedidos"].includes(rutaActual)) return render();
  }
  document.querySelectorAll("[data-eta]").forEach((el) => (el.textContent = eta));
  const bar = $(".progress i"); if (bar) bar.style.width = t * 100 + "%";
  moverRepartidor();
}, 500);

window.addEventListener("hashchange", () => { cerrarToast(); render(true); });

// ---------- Reto 3 (E3) · Contexto: preferencias del sistema y luz ambiente ----------
prefiereContraste.addEventListener("change", () => { aplicarAjustes(); render(); });

const LUX_SOL = 10000;  // a partir de ~10.000 lux (exterior con sol) las pantallas pierden legibilidad
function luzAmbiente(lux) {
  if (lux < LUX_SOL || contrasteActivo() || state.avisoLuz) return;
  state.avisoLuz = true;  // se propone una sola vez: el usuario mantiene el control
  toast("Hay mucha luz. ¿Activamos el alto contraste?", {
    texto: "Activar",
    fn: () => { state.ajustes.contraste = true; aplicarAjustes(); guardarAjustes(); render(); },
  });
}
if ("AmbientLightSensor" in window) {
  try { const s = new AmbientLightSensor(); s.addEventListener("reading", () => luzAmbiente(s.illuminance)); s.start(); } catch (_) {}
}
const params = new URLSearchParams(location.search);
if (params.has("lux")) setTimeout(() => luzAmbiente(Number(params.get("lux"))), 1500);  // simulación para la demo
if (params.has("zonas")) document.documentElement.dataset.zonas = "1";                  // Reto 2: ver zonas táctiles

aplicarAjustes();
render();
