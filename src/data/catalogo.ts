export const CONFIG_NEGOCIO = {
  telefonoWhatsApp: "573227662086",
  mensajeDefault: "Hola Lechonería y Tamalería El Punto, quisiera más información sobre sus productos.",
};

export const IMAGENES_CARRUSEL = [
  { url: "/img/cojin-lechona.jfif", alt: "Lechona tolimense recién salida del horno" },
  { url: "/img/plato-especial.jfif", alt: "Punto de venta Lechonería y Tamalería El Punto" },
  { url: "/img/tamal-tradicional.jfif", alt: "Tamales tolimenses envueltos en hoja de plátano" },
  { url: "/img/tamal-volteado.jfif", alt: "Tamal tradicional coronado con una generosa cama de lechona y cuero crujiente." },
];

export const CATALOGO_PRODUCTOS = [
  {
    categoria: "Lechona",
    items: [
      {
        nombre: "Plato Estándar",
        precio: 12000,
        imagen: "/img/plato-estandar.jfif",
        descripcion: "Porción individual de 250g con cuero crujiente, carne tierna, arveja y arepa.",
      },
      {
        nombre: "Plato Especial",
        precio: 15000,
        imagen: "/img/plato-especial.jfif",
        descripcion: "Porción generosa de 350g, extra cuero crujiente y doble arepa.",
      },
    ],
  },
  {
    categoria: "Tamales",
    items: [
      {
        nombre: "Tamal Tolimense",
        precio: 7000,
        imagen: "/img/tamal-tradicional.jfif",
        descripcion: "Masa de maíz tradicional con cerdo, pollo, huevo, zanahoria y arveja, envuelto en hoja de plátano.",
      },
      {
        nombre: "Tamal Volteado",
        precio: 15000,
        imagen: "/img/tamal-volteado.jfif",
        descripcion: "Tamal tradicional coronado con una generosa cama de lechona y cuero crujiente.",
      },
    ],
  },
];