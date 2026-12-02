"use client";

import { Producto } from "@/server/models/Producto";
import { ZonaDomicilio } from "@/server/models/ConfiguracionSitio";
import { ItemPedido } from "@/utils/whatsappPedido";

interface Props {
  productoSeleccionado: Producto;
  items: ItemPedido[];
  zona?: ZonaDomicilio;
  direccion: string;
  tienePinMapa: boolean;
  subtotal: number;
  costoEnvio: number;
  total: number;
  onCambiarCantidad: (productoId: string, delta: number) => void;
  onEliminarItem: (productoId: string) => void;
  onEnviarWhatsApp: () => void;
}

export function ResumenCotizacionCard({
  productoSeleccionado,
  items,
  zona,
  direccion,
  tienePinMapa,
  subtotal,
  costoEnvio,
  total,
  onCambiarCantidad,
  onEliminarItem,
  onEnviarWhatsApp,
}: Props) {
  return (
    <section className="resumen-pedido">
      <div className="tarjeta-resumen">
        {/* VISTA PREVIA GRANDE DEL PRODUCTO SELECCIONADO */}
        <div className="vista-previa-producto">
          <div className="vista-previa-img">
            <img
              src={productoSeleccionado.imagenUrl}
              alt={productoSeleccionado.nombre}
            />
          </div>
          <div className="vista-previa-detalle">
            <div>
              <h4>{productoSeleccionado.nombre}</h4>
              <p>{productoSeleccionado.descripcion}</p>
            </div>
            <span className="vista-previa-precio">
              ${productoSeleccionado.precio.toLocaleString("es-CO")} c/u
            </span>
          </div>
        </div>

        <h3 className="subtitulo-card-cotizacion">Desglose de Cotización</h3>

        {items.length === 0 ? (
          <p className="carrito-vacio">
            Tu pedido está vacío. Selecciona un producto a la izquierda y pulsa{" "}
            <strong>+ Agregar al pedido</strong>.
          </p>
        ) : (
          <div className="lista-items-resumen">
            {items.map((item) => (
              <div key={item.producto.id} className="item-resumen-fila">
                <img
                  src={item.producto.imagenUrl}
                  alt={item.producto.nombre}
                  className="item-resumen-thumb"
                />
                <div className="item-resumen-info">
                  <h4>{item.producto.nombre}</h4>
                  <span>
                    ${(item.producto.precio * item.cantidad).toLocaleString("es-CO")}
                  </span>
                </div>
                <div className="item-resumen-controles">
                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(item.producto.id, -1)}
                    aria-label="Restar unidad"
                  >
                    −
                  </button>
                  <span>{item.cantidad}</span>
                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(item.producto.id, 1)}
                    aria-label="Sumar unidad"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="btn-quitar-item"
                    onClick={() => onEliminarItem(item.producto.id)}
                    title="Eliminar producto"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <hr />

        <p>
          <strong>Subtotal productos:</strong>{" "}
          <span>${subtotal.toLocaleString("es-CO")}</span>
        </p>

        <p>
          <strong>Entrega:</strong>{" "}
          <span>
            {zona?.nombre}
            {zona?.aConvenir
              ? " (A convenir)"
              : ` ($${costoEnvio.toLocaleString("es-CO")})`}
          </span>
        </p>

        {!zona?.esRecogerEnPunto && (
          <p>
            <strong>Dirección:</strong>{" "}
            <span>
              {direccion.trim() || "Por definir"}
              {tienePinMapa ? " (Pin adjunto en mapa)" : ""}
            </span>
          </p>
        )}

        <p className="precio-total">
          <strong>Total estimado:</strong>{" "}
          <span>
            ${total.toLocaleString("es-CO")}
            {zona?.aConvenir ? " + envío" : ""}
          </span>
        </p>

        <button
          type="button"
          disabled={items.length === 0}
          className="contacto-button"
          onClick={onEnviarWhatsApp}
        >
          Enviar pedido por WhatsApp
        </button>
      </div>
    </section>
  );
}