"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { Producto } from "@/server/models/Producto";
import { ZonaDomicilio } from "@/server/models/ConfiguracionSitio";
import { construirUrlWhatsAppPedido, ItemPedido } from "@/utils/whatsappPedido";
import { ResumenCotizacionCard } from "./ResumenCotizacionCard";

const MapaSoloUbicacion = dynamic(() => import("./MapaSoloUbicacion"), {
  ssr: false,
  loading: () => <p className="mapa-cotizacion-ayuda">Cargando mapa...</p>,
});

interface CotizadorFormProps {
  productos: Producto[];
  telefonoWhatsApp: string;
  zonasDomicilio: ZonaDomicilio[];
}

export function CotizadorForm({
  productos,
  telefonoWhatsApp,
  zonasDomicilio,
}: CotizadorFormProps) {
  const [productoId, setProductoId] = useState(productos[0]?.id || "");
  const [cantidadInput, setCantidadInput] = useState(1);
  const [items, setItems] = useState<ItemPedido[]>(() =>
    productos[0] ? [{ producto: productos[0], cantidad: 1 }] : []
  );

  const [zonaId, setZonaId] = useState(zonasDomicilio[0]?.id || "");
  const [direccion, setDireccion] = useState("");
  const [notas, setNotas] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const handleSeleccionarPunto = useCallback((lat: number, lng: number) => {
    setCoords({ lat, lng });
  }, []);

  if (productos.length === 0) {
    return (
      <main className="contenedor-cotizacion">
        <h2>Arma tu Pedido</h2>
        <p style={{ textAlign: "center", padding: "2rem" }}>
          Aún no hay productos disponibles en el catálogo para cotizar.
        </p>
      </main>
    );
  }

  const productoActual = productos.find((p) => p.id === productoId) || productos[0];
  const zonaActual = zonasDomicilio.find((z) => z.id === zonaId) || zonasDomicilio[0];

  const agregarAlPedido = () => {
    const cant = Math.max(1, cantidadInput);
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.producto.id === productoActual.id);
      if (idx >= 0) {
        const copia = [...prev];
        copia[idx] = { ...copia[idx], cantidad: copia[idx].cantidad + cant };
        return copia;
      }
      return [...prev, { producto: productoActual, cantidad: cant }];
    });
    setCantidadInput(1);
  };

  const cambiarCantidad = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.producto.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter((i) => i.cantidad > 0)
    );
  };

  const eliminarItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.producto.id !== id));
  };

  const subtotal = items.reduce((acc, i) => acc + i.producto.precio * i.cantidad, 0);
  const costoEnvio = zonaActual && !zonaActual.aConvenir ? zonaActual.costo : 0;
  const total = items.length > 0 ? subtotal + costoEnvio : 0;

  const enviarWhatsApp = () => {
    if (items.length === 0) return;
    const url = construirUrlWhatsAppPedido(telefonoWhatsApp, {
      items,
      subtotal,
      zona: zonaActual,
      costoEnvio,
      total,
      direccion,
      notas,
      coords,
    });
    window.open(url, "_blank");
  };

  return (
    <main className="contenedor-cotizacion">
      <h2>Arma tu Pedido</h2>

      <div className="grid-cotizacion">
        <section className="formulario-pedido">
          <form onSubmit={(e) => e.preventDefault()}>
            <h3 className="subtitulo-card-cotizacion">1. Agrega tus Productos</h3>

            <div className="grupo-input">
              <label htmlFor="producto">Producto:</label>
              <select
                id="producto"
                value={productoId}
                onChange={(e) => setProductoId(e.target.value)}
              >
                {productos.map((prod) => (
                  <option key={prod.id} value={prod.id}>
                    {prod.nombre} - ${prod.precio.toLocaleString("es-CO")}
                  </option>
                ))}
              </select>
            </div>

            <div className="fila-agregar-producto">
              <div className="grupo-input" style={{ marginBottom: 0, width: "120px" }}>
                <label htmlFor="cantidad">Cantidad:</label>
                <input
                  type="number"
                  id="cantidad"
                  min={1}
                  value={cantidadInput}
                  onChange={(e) => setCantidadInput(Math.max(1, Number(e.target.value)))}
                />
              </div>

              <button
                type="button"
                onClick={agregarAlPedido}
                className="btn-agregar-item"
              >
                + Agregar al pedido
              </button>
            </div>

            <hr className="separador-form" />

            <h3 className="subtitulo-card-cotizacion">2. Datos de Entrega</h3>

            <div className="grupo-input">
              <label htmlFor="zona">Entrega / Zona de Domicilio:</label>
              <select
                id="zona"
                value={zonaId}
                onChange={(e) => setZonaId(e.target.value)}
              >
                {zonasDomicilio.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.nombre}
                    {z.aConvenir
                      ? ""
                      : z.costo === 0
                      ? " (Gratis)"
                      : ` (+$${z.costo.toLocaleString("es-CO")})`}
                  </option>
                ))}
              </select>
            </div>

            {!zonaActual?.esRecogerEnPunto && (
              <div className="grupo-input">
                <label htmlFor="direccion">Dirección de entrega:</label>
                <input
                  type="text"
                  id="direccion"
                  placeholder="Ej: Calle 123 #45-67, Barrio..."
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                />
                <MapaSoloUbicacion onSeleccionarPunto={handleSeleccionarPunto} />
              </div>
            )}

            <div className="grupo-input" style={{ marginBottom: 0 }}>
              <label htmlFor="notas">Notas adicionales (opcional):</label>
              <input
                type="text"
                id="notas"
                placeholder="Ej: Para el domingo al mediodía, bien crocante..."
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
              />
            </div>
          </form>
        </section>

        <ResumenCotizacionCard
          productoSeleccionado={productoActual}
          items={items}
          zona={zonaActual}
          direccion={direccion}
          tienePinMapa={Boolean(coords)}
          subtotal={subtotal}
          costoEnvio={costoEnvio}
          total={total}
          onCambiarCantidad={cambiarCantidad}
          onEliminarItem={eliminarItem}
          onEnviarWhatsApp={enviarWhatsApp}
        />
      </div>
    </main>
  );
}