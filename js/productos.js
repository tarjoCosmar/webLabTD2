/* =====================================================================
   PRODUCTOS DE LA TIENDA D2
   ---------------------------------------------------------------------
   Para agregar un producto, copia un bloque { ... }, pégalo debajo y
   cambia sus datos. No olvides la coma entre un bloque y el siguiente.

   Campos:
     nombre       Nombre del producto.
     categoria    "libros", "digitales", "funciones" u "otros".
     descripcion  Texto corto (2 o 3 líneas).
     precio       Número en dólares (ej.: 12 o 12.5). Escribe null para
                  mostrar "Consultar precio".
     imagen       Ruta de la foto (ej.: "img/tienda/mi-producto.jpg").
                  Ideal: cuadrada o vertical, menos de 300 KB.
     paypal       Enlace de pago de PayPal de ESTE producto, o "" si no
                  tiene. (En PayPal: Herramientas de pago > Enlaces de pago).
     amazon       Enlace del libro IMPRESO en Amazon (ej.: "https://www.amazon.com/dp/XXXXXXXXXX"),
                  o "" si no está en Amazon. (Campo opcional).
     amazonEbook  Enlace del eBook Kindle en Amazon. Si el libro tiene las dos
                  versiones, la tarjeta muestra los dos botones. (Campo opcional).
     pedidoWhatsApp  false = no mostrar "Pedir por WhatsApp" (para libros que
                  solo se venden en Amazon). (Campo opcional).
     disponible   true = se puede pedir; false = muestra "Agotado".
   ===================================================================== */

const PRODUCTOS = [
  {
    nombre: "La pelotita mágica (libro impreso)",
    categoria: "libros",
    descripcion: "Cuento infantil con tapas impermeables y hojas gruesas, pensado para las manos de los más pequeños y para fomentar la lectura.",
    precio: null,
    imagen: "img/portadalpm.png",
    paypal: "",
    disponible: true
  },
  {
    nombre: "La pelotita mágica (PDF)",
    categoria: "digitales",
    descripcion: "Versión digital del cuento. Te la enviamos por correo o WhatsApp apenas se confirme el pago.",
    precio: null,
    imagen: "img/portadalpm.png",
    paypal: "",
    disponible: true
  },
  {
    nombre: "El molino de las almas",
    categoria: "libros",
    descripcion: "Tres cuentos entrelazados, inspirados en el mítico molino San Nicolás de Otavalo, que llevan al lector a su niñez y adolescencia en una atmósfera oscura. A partir de 13 años.",
    precio: null,
    imagen: "img/tienda/el-molino-de-las-almas.jpg",
    paypal: "",
    amazon: "https://www.amazon.com/dp/B0841LKS45",
    amazonEbook: "https://www.amazon.com/dp/B08467SKKS",
    pedidoWhatsApp: false,
    disponible: true
  },
  {
    nombre: "La Rosa Azul",
    categoria: "digitales",
    descripcion: "Julia, una princesa que no quiere casarse por tradición, y Efraín crecen guiados por el viejo sabio Melquisedec en Amanecer, un mundo de cuento con alma andina. Una historia sobre el amor verdadero, tan raro como una rosa azul.",
    precio: null,
    imagen: "img/tienda/la-rosa-azul.jpg",
    paypal: "",
    amazonEbook: "https://www.amazon.com/dp/B088DP9BGJ",
    pedidoWhatsApp: false,
    disponible: true
  },
  {
    nombre: "Funciones y talleres",
    categoria: "funciones",
    descripcion: "Lleva una de nuestras obras de títeres o un taller a tu escuela, comunidad o evento. Cuéntanos la fecha y el lugar y armamos la propuesta.",
    precio: null,
    imagen: "img/obras/Portfolio-pic2.jpg",
    paypal: "",
    disponible: true
  }
];

/* ---------------------------------------------------------------------
   DATOS DE CONTACTO Y PAGO
   --------------------------------------------------------------------- */
const TIENDA_CONFIG = {
  // Número de WhatsApp con código de país, sin "+" ni espacios.
  whatsapp: "593985323502",

  // Imagen del QR de tu cuenta (Deuna / banco). Déjalo en "" para que la
  // tienda diga que los datos de la cuenta se envían por WhatsApp.
  qrBanco: "",

  // Texto opcional bajo el QR (ej.: "Banco Pichincha · Cta. de ahorros ...").
  datosBanco: ""
};
