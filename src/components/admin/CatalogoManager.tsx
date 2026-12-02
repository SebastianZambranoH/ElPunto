"use client";

import { useState, useTransition } from "react";
import { Categoria } from "@/server/models/Categoria";
import { Producto } from "@/server/models/Producto";
import {
  crearCategoriaAction,
  eliminarCategoriaAction,
  crearProductoAction,
  actualizarProductoAction,
  eliminarProductoAction,
} from "@/server/actions/productoActions";

interface Props {
  categorias: Categoria[];
  productos: Producto[];
}

export function CatalogoManager({ categorias, productos }: Props) {
  const [isPending, startTransition] = useTransition();
  const [mensaje, setMensaje] = useState<{ tipo: "ok" | "error"; texto: string } | null>(null);
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [editandoId, setEditandoId] = useState<string | null>(null);

  const notificar = (ok: boolean, textoOk: string, textoError?: string) => {
    setMensaje({
      tipo: ok ? "ok" : "error",
      texto: ok ? textoOk : textoError || "Ocurrió un error.",
    });
  };

  const handleCrearCategoria = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaCategoria.trim()) return;
    startTransition(async () => {
      const res = await crearCategoriaAction(nuevaCategoria);
      notificar(res.ok, "Categoría creada.", res.error);
      if (res.ok) setNuevaCategoria("");
    });
  };

  const handleCrearProducto = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const res = await crearProductoAction(formData);
      notificar(res.ok, "Producto creado y foto subida a Cloudinary.", res.error);
      if (res.ok) form.reset();
    });
  };

  const handleActualizarProducto = (id: string, e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await actualizarProductoAction(id, formData);
      notificar(res.ok, "Producto actualizado.", res.error);
      if (res.ok) setEditandoId(null);
    });
  };

  return (
    <div>
      {mensaje && (
        <div className={`alerta-admin ${mensaje.tipo}`}>{mensaje.texto}</div>
      )}

      {/* SECCIÓN CATEGORÍAS */}
      <section className="admin-card">
        <h2>Categorías del Menú</h2>
        <form onSubmit={handleCrearCategoria} className="admin-fila-inline">
          <input
            type="text"
            value={nuevaCategoria}
            onChange={(e) => setNuevaCategoria(e.target.value)}
            placeholder="Ej: Bebidas, Combos..."
            style={{ flex: 1, minWidth: "220px" }}
          />
          <button
            type="submit"
            disabled={isPending}
            className="btn-admin-primario"
          >
            Agregar Categoría
          </button>
        </form>

        <div className="admin-badges">
          {categorias.map((cat) => (
            <div key={cat.id} className="admin-badge">
              <span>{cat.nombre}</span>
              <button
                type="button"
                disabled={isPending}
                onClick={() =>
                  startTransition(async () => {
                    const res = await eliminarCategoriaAction(cat.id);
                    notificar(res.ok, "Categoría eliminada.", res.error);
                  })
                }
                title="Eliminar categoría"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN NUEVO PRODUCTO */}
      <section className="admin-card">
        <h2>Agregar Nuevo Producto</h2>
        <form onSubmit={handleCrearProducto}>
          <div className="admin-grid-2">
            <div className="grupo-input">
              <label>Categoría:</label>
              <select name="categoriaId" required>
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="grupo-input">
              <label>Nombre del plato:</label>
              <input
                name="nombre"
                type="text"
                required
                placeholder="Ej: Porción de Lechona"
              />
            </div>

            <div className="grupo-input">
              <label>Precio (COP):</label>
              <input
                name="precio"
                type="number"
                min="100"
                step="100"
                required
                placeholder="14000"
              />
            </div>

            <div className="grupo-input">
              <label>Fotografía (JPG/PNG/WebP):</label>
              <input
                name="imagen"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                required
              />
            </div>
          </div>

          <div className="grupo-input">
            <label>Descripción:</label>
            <textarea
              name="descripcion"
              rows={2}
              required
              placeholder="Ingredientes, acompañamiento, porciones..."
            />
          </div>

          <button
            type="submit"
            disabled={isPending || categorias.length === 0}
            className="btn-admin-primario"
          >
            {isPending ? "Subiendo y guardando..." : "Guardar Producto"}
          </button>
        </form>
      </section>

      {/* LISTADO DE PRODUCTOS EXISTENTES */}
      <section className="admin-card">
        <h2>Productos Registrados ({productos.length})</h2>

        {productos.length === 0 ? (
          <p>Aún no hay productos creados en el catálogo.</p>
        ) : (
          <div className="admin-grid-2">
            {productos.map((prod) => (
              <div
                key={prod.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "1rem",
                  backgroundColor: "#fafafa",
                }}
              >
                {editandoId === prod.id ? (
                  <form onSubmit={(e) => handleActualizarProducto(prod.id, e)}>
                    <div className="grupo-input">
                      <label>Categoría:</label>
                      <select name="categoriaId" defaultValue={prod.categoriaId}>
                        {categorias.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.nombre}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grupo-input">
                      <label>Nombre:</label>
                      <input name="nombre" defaultValue={prod.nombre} required />
                    </div>
                    <div className="grupo-input">
                      <label>Precio:</label>
                      <input
                        name="precio"
                        type="number"
                        defaultValue={prod.precio}
                        required
                      />
                    </div>
                    <div className="grupo-input">
                      <label>Descripción:</label>
                      <textarea
                        name="descripcion"
                        defaultValue={prod.descripcion}
                        rows={2}
                        required
                      />
                    </div>
                    <div className="grupo-input">
                      <label>Estado:</label>
                      <select name="activo" defaultValue={String(prod.activo)}>
                        <option value="true">Visible en menú público</option>
                        <option value="false">Oculto temporalmente</option>
                      </select>
                    </div>
                    <div className="grupo-input">
                      <label>Reemplazar foto (opcional):</label>
                      <input name="imagen" type="file" accept="image/*" />
                    </div>
                    <div className="admin-fila-inline">
                      <button
                        type="submit"
                        disabled={isPending}
                        className="btn-admin-primario"
                      >
                        Guardar
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditandoId(null)}
                        className="btn-admin-secundario"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                      <img
                        src={prod.imagenUrl}
                        alt={prod.nombre}
                        style={{
                          width: "85px",
                          height: "85px",
                          objectFit: "cover",
                          borderRadius: "6px",
                          border: "1px solid #ccc",
                        }}
                      />
                      <div>
                        <h3 style={{ margin: 0, fontSize: "1.1rem" }}>
                          {prod.nombre}{" "}
                          {!prod.activo && (
                            <span style={{ fontSize: "0.75rem", color: "#991b1b" }}>
                              (Oculto)
                            </span>
                          )}
                        </h3>
                        <p className="precio" style={{ marginTop: "0.25rem", fontSize: "1.1rem" }}>
                          ${prod.precio.toLocaleString("es-CO")}
                        </p>
                        <p style={{ fontSize: "0.85rem", color: "#555", marginTop: "0.25rem" }}>
                          {prod.descripcion}
                        </p>
                      </div>
                    </div>

                    <div
                      className="admin-fila-inline"
                      style={{
                        justifyContent: "flex-end",
                        marginTop: "0.85rem",
                        paddingTop: "0.65rem",
                        borderTop: "1px solid #e5e7eb",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setEditandoId(prod.id)}
                        className="btn-admin-secundario"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => {
                          if (!confirm(`¿Eliminar "${prod.nombre}"?`)) return;
                          startTransition(async () => {
                            const res = await eliminarProductoAction(prod.id);
                            notificar(res.ok, "Producto eliminado.", res.error);
                          });
                        }}
                        className="btn-admin-peligro"
                      >
                        Eliminar
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}