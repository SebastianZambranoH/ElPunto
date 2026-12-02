import Link from "next/link";
import { cerrarSesionAction } from "@/server/actions/authActions";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-layout">
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div>
            <h1>Panel Administrativo — El Punto</h1>
            <p>Gestión de menú, banners, horarios y contacto</p>
          </div>

          <div className="admin-topbar-acciones">
            <Link href="/" target="_blank" className="btn-admin-secundario">
              Ver web pública
            </Link>

            <form action={cerrarSesionAction}>
              <button type="submit" className="btn-admin-secundario">
                Cerrar Sesión
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="admin-contenido">{children}</main>
    </div>
  );
}