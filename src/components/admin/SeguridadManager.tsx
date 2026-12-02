"use client";

import { useState, useTransition } from "react";
import { cambiarPasswordAction } from "@/server/actions/authActions";

export function SeguridadManager() {
  const [actual, setActual] = useState("");
  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [isPending, startTransition] = useTransition();
  const [estado, setEstado] = useState<{ ok: boolean; texto: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEstado(null);

    if (nueva !== confirmar) {
      setEstado({ ok: false, texto: "Las contraseñas nuevas no coinciden." });
      return;
    }

    startTransition(async () => {
      const res = await cambiarPasswordAction(actual, nueva);
      setEstado({
        ok: res.ok,
        texto: res.ok
          ? "Contraseña actualizada correctamente."
          : res.error || "Error al actualizar.",
      });
      if (res.ok) {
        setActual("");
        setNueva("");
        setConfirmar("");
      }
    });
  };

  return (
    <section className="admin-card" style={{ maxWidth: "480px" }}>
      <h2>Cambiar Contraseña</h2>

      {estado && (
        <div className={`alerta-admin ${estado.ok ? "ok" : "error"}`}>
          {estado.texto}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grupo-input">
          <label>Contraseña actual:</label>
          <input
            type="password"
            required
            value={actual}
            onChange={(e) => setActual(e.target.value)}
          />
        </div>

        <div className="grupo-input">
          <label>Nueva contraseña (mínimo 8 caracteres):</label>
          <input
            type="password"
            required
            minLength={8}
            value={nueva}
            onChange={(e) => setNueva(e.target.value)}
          />
        </div>

        <div className="grupo-input">
          <label>Confirmar nueva contraseña:</label>
          <input
            type="password"
            required
            minLength={8}
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
          />
        </div>

        <button type="submit" disabled={isPending} className="btn-admin-primario">
          {isPending ? "Actualizando..." : "Actualizar Contraseña"}
        </button>
      </form>
    </section>
  );
}