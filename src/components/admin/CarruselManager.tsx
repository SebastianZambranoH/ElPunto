"use client";

import { useState, useTransition } from "react";
import { SlideCarrusel } from "@/server/models/SlideCarrusel";
import {
  agregarSlideAction,
  toggleSlideActivoAction,
  eliminarSlideAction,
} from "@/server/actions/carruselActions";

export function CarruselManager({ slides }: { slides: SlideCarrusel[] }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubir = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const res = await agregarSlideAction(formData);
      if (!res.ok) setError(res.error || "Error al subir imagen.");
      else form.reset();
    });
  };

  return (
    <div>
      <section className="admin-card">
        <h2>Subir Nuevo Banner al Carrusel</h2>
        <form onSubmit={handleSubir} className="admin-fila-inline">
          <input
            name="imagen"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            required
            style={{ flex: 1 }}
          />
          <button
            type="submit"
            disabled={isPending}
            className="btn-admin-primario"
          >
            {isPending ? "Subiendo..." : "Agregar Slide"}
          </button>
        </form>
        {error && (
          <div className="alerta-admin error" style={{ marginTop: "1rem" }}>
            {error}
          </div>
        )}
      </section>

      <section className="admin-card">
        <h2>Slides Activos e Inactivos ({slides.length})</h2>
        {slides.length === 0 ? (
          <p>No hay imágenes subidas para el carrusel aún.</p>
        ) : (
          <div className="admin-grid-2">
            {slides.map((slide) => (
              <div
                key={slide.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  overflow: "hidden",
                  backgroundColor: "#fafafa",
                }}
              >
                <img
                  src={slide.imagenUrl}
                  alt="Slide carrusel"
                  style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }}
                />
                <div
                  className="admin-fila-inline"
                  style={{ justifyContent: "space-between", padding: "0.75rem" }}
                >
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() =>
                      startTransition(async () => {
                        await toggleSlideActivoAction(slide.id, !slide.activo);
                      })
                    }
                    className={slide.activo ? "btn-admin-primario" : "btn-admin-secundario"}
                  >
                    {slide.activo ? "Visible en portada" : "Oculto"}
                  </button>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      if (!confirm("¿Eliminar este slide permanentemente?")) return;
                      startTransition(async () => {
                        await eliminarSlideAction(slide.id);
                      });
                    }}
                    className="btn-admin-peligro"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}