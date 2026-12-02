"use client";

import { useState } from "react";
import { Categoria } from "@/server/models/Categoria";
import { Producto } from "@/server/models/Producto";
import { SlideCarrusel } from "@/server/models/SlideCarrusel";
import { ConfiguracionSitio } from "@/server/models/ConfiguracionSitio";
import { CatalogoManager } from "./CatalogoManager";
import { CarruselManager } from "./CarruselManager";
import { ConfiguracionManager } from "./ConfiguracionManager";
import { SeguridadManager } from "./SeguridadManager";

interface Props {
  categorias: Categoria[];
  productos: Producto[];
  slides: SlideCarrusel[];
  configuracion: ConfiguracionSitio;
}

type Tab = "catalogo" | "carrusel" | "configuracion" | "seguridad";

export function AdminDashboardTabs({
  categorias,
  productos,
  slides,
  configuracion,
}: Props) {
  const [tab, setTab] = useState<Tab>("catalogo");

  const tabs: { id: Tab; label: string }[] = [
    { id: "catalogo", label: "Catálogo y Categorías" },
    { id: "carrusel", label: "Carrusel Principal" },
    { id: "configuracion", label: "Horarios, Domicilios y Contacto" },
    { id: "seguridad", label: "Seguridad" },
  ];

  return (
    <div>
      <nav className="admin-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`admin-tab-btn ${tab === t.id ? "activo" : ""}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "catalogo" && (
        <CatalogoManager categorias={categorias} productos={productos} />
      )}
      {tab === "carrusel" && <CarruselManager slides={slides} />}
      {tab === "configuracion" && <ConfiguracionManager inicial={configuracion} />}
      {tab === "seguridad" && <SeguridadManager />}
    </div>
  );
}