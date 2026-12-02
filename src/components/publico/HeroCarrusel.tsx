"use client";

import { useState, useEffect } from "react";
import { SlideCarrusel } from "@/server/models/SlideCarrusel";

interface HeroCarruselProps {
  slides: SlideCarrusel[];
}

const SLIDE_RESPALDO = [
  {
    id: "default-1",
    imagenUrl: "/img/fondo-madera.jpg",
    alt: "Lechonería y Tamalería El Punto",
  },
];

export default function HeroCarrusel({ slides }: HeroCarruselProps) {
  const [indiceActual, setIndiceActual] = useState(0);

  const items =
    slides.length > 0
      ? slides.map((s, idx) => ({
          id: s.id,
          imagenUrl: s.imagenUrl,
          alt: `Lechonería y Tamalería El Punto - Foto ${idx + 1}`,
        }))
      : SLIDE_RESPALDO;

  useEffect(() => {
    if (items.length <= 1) return;

    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % items.length);
    }, 5000);

    return () => clearInterval(intervalo);
  }, [indiceActual, items.length]);

  const siguiente = () => {
    setIndiceActual((prev) => (prev + 1) % items.length);
  };

  const anterior = () => {
    setIndiceActual((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <div className="galeria-carrusel">
      <div className="carrusel-slides">
        {items.map((img, index) => (
          <div
            key={img.id}
            className={`slide slide-galeria ${index === indiceActual ? "activo" : ""}`}
            style={{ backgroundImage: `url('${img.imagenUrl}')` }}
            role="img"
            aria-label={img.alt}
          />
        ))}
      </div>

      {items.length > 1 && (
        <>
          <button
            type="button"
            className="carrusel-btn prev"
            onClick={anterior}
            aria-label="Imagen anterior"
          >
            &#10094;
          </button>
          <button
            type="button"
            className="carrusel-btn next"
            onClick={siguiente}
            aria-label="Siguiente imagen"
          >
            &#10095;
          </button>

          <div className="carrusel-indicadores">
            {items.map((img, index) => (
              <button
                key={img.id}
                type="button"
                className={`indicador ${index === indiceActual ? "activo" : ""}`}
                aria-label={`Ir a imagen ${index + 1}`}
                onClick={() => setIndiceActual(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}