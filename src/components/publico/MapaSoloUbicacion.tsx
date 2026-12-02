"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapaSoloUbicacionProps {
  onSeleccionarPunto: (lat: number, lng: number) => void;
}

export default function MapaSoloUbicacion({
  onSeleccionarPunto,
}: MapaSoloUbicacionProps) {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const mapaRef = useRef<L.Map | null>(null);
  const pinRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!contenedorRef.current || mapaRef.current) return;

    const map = L.map(contenedorRef.current).setView([4.6193, -74.1803], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);

    map.on("click", (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;

      const iconoPin = L.divIcon({
        className: "pin-entrega",
        html: `<div style="background:#014204;width:22px;height:22px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.5);"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });

      if (pinRef.current) {
        pinRef.current.setLatLng([lat, lng]);
      } else {
        pinRef.current = L.marker([lat, lng], { icon: iconoPin }).addTo(map);
      }

      onSeleccionarPunto(lat, lng);
    });

    mapaRef.current = map;

    return () => {
      map.remove();
      mapaRef.current = null;
    };
  }, [onSeleccionarPunto]);

  return (
    <div className="mapa-cotizacion-wrapper">
      <div ref={contenedorRef} className="mapa-cotizacion-canvas" />
      <small className="mapa-cotizacion-ayuda">
        Opcional: toca tu cuadra en el mapa para adjuntar el enlace exacto de Google Maps al pedido.
      </small>
    </div>
  );
}