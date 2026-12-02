"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { iniciarSesionAction } from "@/server/actions/authActions";

export default function SesionPage() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const res = await iniciarSesionAction(usuario, password);
      if (res && !res.ok) {
        setError(res.error || "Usuario o contraseña incorrectos.");
      }
    });
  };

  return (
    <main className="body-admin">
      <div className="contenedor-login">
        <div className="tarjeta-login">
          <div className="logo-admin">
            <h2>El Punto</h2>
            <p>Acceso Administrativo</p>
          </div>

          <form onSubmit={handleSubmit} className="formulario-admin">
            <div className="grupo-input">
              <label htmlFor="usuario">Usuario:</label>
              <input
                id="usuario"
                type="text"
                required
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="admin"
                autoComplete="username"
              />
            </div>

            <div className="grupo-input">
              <label htmlFor="password">Contraseña:</label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            {error && <div className="alerta-admin error">{error}</div>}

            <button
              type="submit"
              disabled={isPending}
              className="contacto-button btn-login"
            >
              {isPending ? "Verificando..." : "Ingresar"}
            </button>
          </form>

          <div className="enlaces-login">
            <Link href="/">← Volver al sitio público</Link>
          </div>
        </div>
      </div>
    </main>
  );
}