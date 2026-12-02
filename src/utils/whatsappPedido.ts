import { Producto } from "@/server/models/Producto";
import { ZonaDomicilio } from "@/server/models/ConfiguracionSitio";

export interface ItemPedido {
  producto: Producto;
  cantidad: number;
}

interface ParamsMensaje {
  items: ItemPedido[];
  subtotal: number;
  zona?: ZonaDomicilio;
  costoEnvio: number;
  total: number;
  direccion: string;
  notas: string;
  coords: { lat: number; lng: number } | null;
}

export function construirUrlWhatsAppPedido(
  telefono: string,
  { items, subtotal, zona, costoEnvio, total, direccion, notas, coords }: ParamsMensaje
): string {
  const listaProductos = items
    .map(
      (i) =>
        `  • ${i.cantidad}x ${i.producto.nombre} ($${(
          i.producto.precio * i.cantidad
        ).toLocaleString("es-CO")})`
    )
    .join("\n");

  const linkMaps =
    !zona?.esRecogerEnPunto && coords
      ? `\n- *Pin en mapa:* https://www.google.com/maps?q=${coords.lat},${coords.lng}`
      : "";

  const detalleEntrega = zona?.esRecogerEnPunto
    ? `- *Modalidad:* ${zona.nombre} ($0)`
    : `- *Zona de envío:* ${zona?.nombre || "Por definir"}\n- *Dirección:* ${
        direccion.trim() || "Por confirmar"
      }${linkMaps}\n- *Costo domicilio:* ${
        zona?.aConvenir ? "A convenir" : `$${costoEnvio.toLocaleString("es-CO")}`
      }`;

  const notasTexto = notas.trim() ? `\n- *Notas:* ${notas.trim()}` : "";

  const mensaje = `Hola Lechonería y Tamalería El Punto, quisiera realizar el siguiente pedido:
*Productos:*
${listaProductos}
- *Subtotal:* $${subtotal.toLocaleString("es-CO")}
${detalleEntrega}${notasTexto}
- *Total estimado:* $${total.toLocaleString("es-CO")}${
    zona?.aConvenir ? " (+ envío a convenir)" : ""
  }`;

  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
}