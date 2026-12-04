/* Lógica de la tienda: dibuja los productos de js/productos.js.
   Normalmente no hace falta editar este archivo. */
(function () {
  var CATEGORIAS = {
    libros:    { nombre: "Libros",              envio: "Envíos a todo Ecuador e internacionales" },
    digitales: { nombre: "Libros digitales",    envio: "Entrega digital a cualquier país" },
    funciones: { nombre: "Funciones y talleres", envio: "Presencial · fecha y lugar a convenir" },
    otros:     { nombre: "Otros productos",     envio: "Envíos a todo Ecuador e internacionales" }
  };

  var grid = document.getElementById("tienda-grid");
  var filtros = document.getElementById("tienda-filtros");
  if (!grid || typeof PRODUCTOS === "undefined") return;

  function precioTexto(p) {
    if (p.precio === null || p.precio === undefined || p.precio === "") {
      if (p.amazon || p.amazonEbook) return "Ver precio en Amazon";
      return p.categoria === "funciones" ? "Precio a convenir" : "Consultar precio";
    }
    return "$" + Number(p.precio).toFixed(2) + " USD";
  }

  function enlaceWhatsApp(p) {
    var msg = "Hola, Laboratorio Teatral D2. Me interesa: " + p.nombre + " (" + precioTexto(p) + ").";
    if (p.categoria === "funciones") msg += " Fecha y lugar aproximados: ";
    else if (p.categoria !== "digitales") msg += " Mi ciudad y país para el envío: ";
    return "https://wa.me/" + TIENDA_CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  function crearTarjeta(p) {
    var cat = CATEGORIAS[p.categoria] || CATEGORIAS.otros;
    var art = document.createElement("article");
    art.className = "producto" + (p.disponible === false ? " agotado" : "");
    art.setAttribute("data-categoria", p.categoria);

    var fig = document.createElement("div");
    fig.className = "producto-img";
    var img = document.createElement("img");
    img.src = p.imagen;
    img.alt = p.nombre;
    img.loading = "lazy";
    fig.appendChild(img);
    var badge = document.createElement("span");
    badge.className = "producto-cat";
    badge.textContent = cat.nombre;
    fig.appendChild(badge);
    art.appendChild(fig);

    var body = document.createElement("div");
    body.className = "producto-body";

    var h3 = document.createElement("h3");
    h3.textContent = p.nombre;
    body.appendChild(h3);

    var desc = document.createElement("p");
    desc.className = "producto-desc";
    desc.textContent = p.descripcion;
    body.appendChild(desc);

    var envio = document.createElement("p");
    envio.className = "producto-envio";
    if (p.amazon && p.amazonEbook) {
      envio.textContent = "Impreso y eBook Kindle en Amazon, con envío a muchos países";
    } else if (p.amazonEbook) {
      envio.textContent = "eBook Kindle · disponible en Amazon desde cualquier país";
    } else if (p.amazon) {
      envio.textContent = p.pedidoWhatsApp === false
        ? "Disponible en Amazon, con envío a muchos países"
        : "También en Amazon, con envío a muchos países";
    } else {
      envio.textContent = cat.envio;
    }
    body.appendChild(envio);

    var precio = document.createElement("p");
    precio.className = "producto-precio";
    precio.textContent = p.disponible === false ? "Agotado" : precioTexto(p);
    body.appendChild(precio);

    if (p.disponible !== false) {
      var acciones = document.createElement("div");
      acciones.className = "producto-acciones";

      if (p.pedidoWhatsApp !== false) {
        var wa = document.createElement("a");
        wa.className = "btn-tienda btn-whatsapp";
        wa.href = enlaceWhatsApp(p);
        wa.target = "_blank";
        wa.rel = "noopener";
        wa.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> ';
        wa.appendChild(document.createTextNode(p.categoria === "funciones" ? "Cotizar por WhatsApp" : "Pedir por WhatsApp"));
        wa.addEventListener("click", function () {
          if (typeof gtag === "function") gtag("event", "pedido_whatsapp", { producto: p.nombre });
        });
        acciones.appendChild(wa);
      }

      function botonAmazon(url, texto, formato) {
        var az = document.createElement("a");
        az.className = "btn-tienda btn-amazon";
        az.href = url;
        az.target = "_blank";
        az.rel = "noopener";
        az.innerHTML = '<i class="fab fa-amazon" aria-hidden="true"></i> ';
        az.appendChild(document.createTextNode(texto));
        az.addEventListener("click", function () {
          if (typeof gtag === "function") gtag("event", "compra_amazon", { producto: p.nombre, formato: formato });
        });
        acciones.appendChild(az);
      }
      if (p.amazon && p.amazonEbook) {
        botonAmazon(p.amazon, "Impreso en Amazon", "impreso");
        botonAmazon(p.amazonEbook, "Kindle en Amazon", "ebook");
      } else if (p.amazon || p.amazonEbook) {
        botonAmazon(p.amazon || p.amazonEbook, "Comprar en Amazon", p.amazon ? "impreso" : "ebook");
      }

      if (p.paypal) {
        var pp = document.createElement("a");
        pp.className = "btn-tienda btn-paypal";
        pp.href = p.paypal;
        pp.target = "_blank";
        pp.rel = "noopener";
        pp.innerHTML = '<i class="fab fa-paypal" aria-hidden="true"></i> Pagar con PayPal';
        pp.addEventListener("click", function () {
          if (typeof gtag === "function") gtag("event", "pago_paypal", { producto: p.nombre });
        });
        acciones.appendChild(pp);
      }
      body.appendChild(acciones);
    }

    art.appendChild(body);
    return art;
  }

  // Productos
  PRODUCTOS.forEach(function (p) { grid.appendChild(crearTarjeta(p)); });

  // Filtros: solo las categorías que tienen productos
  var usadas = [];
  PRODUCTOS.forEach(function (p) { if (usadas.indexOf(p.categoria) === -1) usadas.push(p.categoria); });

  function boton(id, texto) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filtro" + (id === "todos" ? " activo" : "");
    b.textContent = texto;
    b.addEventListener("click", function () {
      var botones = filtros.querySelectorAll(".filtro");
      for (var i = 0; i < botones.length; i++) botones[i].classList.remove("activo");
      b.classList.add("activo");
      var tarjetas = grid.querySelectorAll(".producto");
      for (var j = 0; j < tarjetas.length; j++) {
        var cat = tarjetas[j].getAttribute("data-categoria");
        tarjetas[j].style.display = (id === "todos" || cat === id) ? "" : "none";
      }
    });
    filtros.appendChild(b);
  }
  if (usadas.length > 1) {
    boton("todos", "Todo");
    usadas.forEach(function (c) { boton(c, (CATEGORIAS[c] || CATEGORIAS.otros).nombre); });
  }

  // Pago por transferencia / QR
  var qrBox = document.getElementById("pago-qr");
  if (qrBox) {
    if (TIENDA_CONFIG.qrBanco) {
      var q = document.createElement("img");
      q.src = TIENDA_CONFIG.qrBanco;
      q.alt = "Código QR para pagar por transferencia";
      q.className = "qr-banco";
      qrBox.appendChild(q);
      if (TIENDA_CONFIG.datosBanco) {
        var d = document.createElement("p");
        d.textContent = TIENDA_CONFIG.datosBanco;
        qrBox.appendChild(d);
      }
    } else {
      var t = document.createElement("p");
      t.textContent = "Al hacer tu pedido por WhatsApp te enviamos los datos de la cuenta o el código QR de Deuna.";
      qrBox.appendChild(t);
    }
  }

  // Enlace general de WhatsApp
  var waGeneral = document.getElementById("wa-general");
  if (waGeneral) {
    waGeneral.href = "https://wa.me/" + TIENDA_CONFIG.whatsapp + "?text=" +
      encodeURIComponent("Hola, Laboratorio Teatral D2. Tengo una consulta sobre la tienda.");
  }
})();
