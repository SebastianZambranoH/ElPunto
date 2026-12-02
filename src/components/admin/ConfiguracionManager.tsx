"use client";

import { useState, useTransition } from "react";
import {
  ConfiguracionSitio,
  HorarioDia,
  ZonaDomicilio,
} from "@/server/models/ConfiguracionSitio";
import { guardarConfiguracionAction } from "@/server/actions/configuracionActions";

export function ConfiguracionManager({ inicial }: { inicial: ConfiguracionSitio }) {
  const [form, setForm] = useState<ConfiguracionSitio>(inicial);
  const [isPending, startTransition] = useTransition();
  const [estado, setEstado] = useState<{ ok: boolean; texto: string } | null>(null);

  const actualizarDia = (index: number, cambios: Partial<HorarioDia>) => {
    const copia = [...form.horarios];
    copia[index] = { ...copia[index], ...cambios };
    setForm({ ...form, horarios: copia });
  };

  const actualizarZona = (index: number, cambios: Partial<ZonaDomicilio>) => {
    const copia = [...form.zonasDomicilio];
    copia[index] = { ...copia[index], ...cambios };
    setForm({ ...form, zonasDomicilio: copia });
  };

  const agregarZona = () => {
    const nueva: ZonaDomicilio = {
      id: `zona-${Date.now()}`,
      nombre: "",
      costo: 0,
      esRecogerEnPunto: false,
      aConvenir: false,
    };
    setForm({ ...form, zonasDomicilio: [...form.zonasDomicilio, nueva] });
  };

  const eliminarZona = (index: number) => {
    if (form.zonasDomicilio.length <= 1) return;
    setForm({
      ...form,
      zonasDomicilio: form.zonasDomicilio.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEstado(null);
    startTransition(async () => {
      const res = await guardarConfiguracionAction(form);
      setEstado({
        ok: res.ok,
        texto: res.ok
          ? "Configuración, horarios y tarifas de domicilio guardados."
          : res.error || "Error al guardar.",
      });
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {estado && (
        <div className={`alerta-admin ${estado.ok ? "ok" : "error"}`}>
          {estado.texto}
        </div>
      )}

      {/* MATRIZ DE 7 DÍAS */}
      <section className="admin-card">
        <h2>Horarios de Atención</h2>
        {form.horarios.map((h, idx) => (
          <div key={h.dia} className="admin-fila-box">
            <strong style={{ minWidth: "95px" }}>{h.dia}</strong>

            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={h.abierto}
                onChange={(e) =>
                  actualizarDia(idx, {
                    abierto: e.target.checked,
                    horaApertura: e.target.checked ? h.horaApertura || "08:00" : null,
                    horaCierre: e.target.checked ? h.horaCierre || "16:00" : null,
                  })
                }
              />
              {h.abierto ? "Abierto" : "Cerrado"}
            </label>

            <div className="admin-fila-inline">
              <input
                type="time"
                disabled={!h.abierto}
                value={h.horaApertura || ""}
                onChange={(e) => actualizarDia(idx, { horaApertura: e.target.value })}
              />
              <span>a</span>
              <input
                type="time"
                disabled={!h.abierto}
                value={h.horaCierre || ""}
                onChange={(e) => actualizarDia(idx, { horaCierre: e.target.value })}
              />
            </div>

            <input
              type="text"
              value={h.descripcion || ""}
              onChange={(e) => actualizarDia(idx, { descripcion: e.target.value })}
              placeholder="Nota opcional (ej: Solo pedidos)"
              style={{
                flex: 1,
                minWidth: "200px",
                padding: "0.5rem 0.75rem",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
            />
          </div>
        ))}
      </section>

      {/* ZONAS Y TARIFAS DE DOMICILIO */}
      <section className="admin-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <h2 style={{ margin: 0, border: "none", padding: 0 }}>
            Zonas y Tarifas de Domicilio
          </h2>
          <button
            type="button"
            onClick={agregarZona}
            className="btn-admin-secundario"
          >
            + Agregar Zona
          </button>
        </div>

        {form.zonasDomicilio.map((zona, idx) => {
          const sinTarifaFija = Boolean(zona.esRecogerEnPunto || zona.aConvenir);

          return (
            <div key={zona.id} className="admin-fila-box">
              <input
                type="text"
                required
                value={zona.nombre}
                onChange={(e) => actualizarZona(idx, { nombre: e.target.value })}
                placeholder="Nombre de la zona"
                style={{
                  flex: 2,
                  minWidth: "180px",
                  padding: "0.5rem 0.75rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />

              <input
                type="number"
                min={0}
                step={500}
                disabled={sinTarifaFija}
                value={sinTarifaFija ? 0 : zona.costo}
                onChange={(e) =>
                  actualizarZona(idx, { costo: Math.max(0, Number(e.target.value)) })
                }
                placeholder="Costo COP"
                style={{
                  width: "120px",
                  padding: "0.5rem 0.75rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />

              <label style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.9rem" }}>
                <input
                  type="checkbox"
                  checked={Boolean(zona.esRecogerEnPunto)}
                  onChange={(e) =>
                    actualizarZona(idx, {
                      esRecogerEnPunto: e.target.checked,
                      aConvenir: e.target.checked ? false : zona.aConvenir,
                      costo: e.target.checked ? 0 : zona.costo,
                    })
                  }
                />
                Recoger local
              </label>

              <label style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.9rem" }}>
                <input
                  type="checkbox"
                  checked={Boolean(zona.aConvenir)}
                  onChange={(e) =>
                    actualizarZona(idx, {
                      aConvenir: e.target.checked,
                      esRecogerEnPunto: e.target.checked ? false : zona.esRecogerEnPunto,
                      costo: e.target.checked ? 0 : zona.costo,
                    })
                  }
                />
                A convenir
              </label>

              <button
                type="button"
                disabled={form.zonasDomicilio.length <= 1}
                onClick={() => eliminarZona(idx)}
                className="btn-admin-peligro"
                title="Eliminar zona"
              >
                ×
              </button>
            </div>
          );
        })}
      </section>

      {/* CANALES DE CONTACTO */}
      <section className="admin-card">
        <h2>Canales de Contacto y Ubicación</h2>

        <div className="admin-grid-2">
          <div className="grupo-input">
            <label>WhatsApp (con indicativo, ej: 573227662086):</label>
            <input
              type="text"
              required
              value={form.telefonoWhatsApp}
              onChange={(e) => setForm({ ...form, telefonoWhatsApp: e.target.value })}
            />
          </div>

          <div className="grupo-input">
            <label>Dirección física:</label>
            <input
              type="text"
              required
              value={form.direccion}
              onChange={(e) => setForm({ ...form, direccion: e.target.value })}
            />
          </div>

          <div className="grupo-input">
            <label>URL Instagram (opcional):</label>
            <input
              type="url"
              value={form.instagramUrl || ""}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              placeholder="https://instagram.com/..."
            />
          </div>

          <div className="grupo-input">
            <label>URL Facebook (opcional):</label>
            <input
              type="url"
              value={form.facebookUrl || ""}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              placeholder="https://facebook.com/..."
            />
          </div>

          <div className="grupo-input">
            <label>Correo electrónico (opcional):</label>
            <input
              type="email"
              value={form.correo || ""}
              onChange={(e) => setForm({ ...form, correo: e.target.value })}
              placeholder="contacto@elpunto.com"
            />
          </div>
        </div>

        <div className="grupo-input">
          <label>Mensaje predeterminado de WhatsApp:</label>
          <input
            type="text"
            required
            value={form.mensajeWhatsAppDefault}
            onChange={(e) => setForm({ ...form, mensajeWhatsAppDefault: e.target.value })}
          />
        </div>
      </section>

      <button type="submit" disabled={isPending} className="btn-admin-primario">
        {isPending ? "Guardando cambios..." : "Guardar Configuración"}
      </button>
    </form>
  );
}