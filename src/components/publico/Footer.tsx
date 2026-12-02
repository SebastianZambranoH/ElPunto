import Link from "next/link";
import { ConfiguracionSitio, HorarioDia } from "@/server/models/ConfiguracionSitio";

interface FooterProps {
  configuracion: ConfiguracionSitio;
}

function formatearHora12h(hora24: string | null): string {
  if (!hora24) return "";
  const [horasStr, minutos] = hora24.split(":");
  const horas = Number(horasStr);
  const sufijo = horas >= 12 ? "PM" : "AM";
  const hora12 = horas % 12 || 12;
  return `${hora12}:${minutos} ${sufijo}`;
}

function resumirHorarios(horarios: HorarioDia[]) {
  const abiertos = horarios.filter((h) => h.abierto);
  const conNotaEspecial = horarios.filter((h) => !h.abierto && h.descripcion);

  return { abiertos, conNotaEspecial };
}

export function Footer({ configuracion }: FooterProps) {
  const { abiertos, conNotaEspecial } = resumirHorarios(configuracion.horarios);
  const textoWhatsApp = encodeURIComponent(configuracion.mensajeWhatsAppDefault);

  return (
    <footer className="footer-principal">
      <div className="footer-grid">
        <div className="footer-columna">
          <div className="footer-columna">
            <img
              src="/img/logo.png"
              alt="Logo El Punto"
              className="footer-logo"
            />
          </div>
          <h3>El Punto</h3>
          <p>
            Auténtica lechona y tamales tolimenses preparados bajo tradición artesanal.
            Punto de fábrica directo a tu mesa en Bogotá.
          </p>
        </div>

        <div className="footer-columna">
          <h4>Navegación</h4>
          <ul>
            <li><Link href="/#inicio">Inicio</Link></li>
            <li><Link href="/#productos">Nuestros Productos</Link></li>
            <li><Link href="/cotizacion">Cotiza tu Pedido</Link></li>
            <li><Link href="/#ubicacion">Ubicación y Horarios</Link></li>
          </ul>
        </div>

        <div className="footer-columna">
          <h4>Contacto y Pedidos</h4>
          <p>
            <strong>Ubicación:</strong> {configuracion.direccion}
          </p>

          {abiertos.length > 0 && (
            <p>
              <strong>Atención en punto:</strong>{" "}
              {abiertos
                .map(
                  (h) =>
                    `${h.dia.slice(0, 3)} (${formatearHora12h(h.horaApertura)} - ${formatearHora12h(h.horaCierre)})`
                )
                .join(", ")}
            </p>
          )}

          {conNotaEspecial.map((h) => (
            <p key={h.dia}>
              <strong>{h.dia}:</strong> {h.descripcion}
            </p>
          ))}

          <div className="footer-redes">
            <a
              href={`https://wa.me/${configuracion.telefonoWhatsApp}?text=${textoWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-social"
            >
              WhatsApp
            </a>

            {configuracion.instagramUrl && (
              <a
                href={configuracion.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-social"
              >
                Instagram
              </a>
            )}

            {configuracion.facebookUrl && (
              <a
                href={configuracion.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-social"
              >
                Facebook
              </a>
            )}

            {configuracion.correo && (
              <a
                href={`mailto:${configuracion.correo}`}
                className="btn-social"
              >
                Correo
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Lechonería y Tamalería El Punto. Todos los derechos reservados.</p>
        <Link href="/sesion" className="enlace-admin">Acceso Administrativo</Link>
      </div>
    </footer>
  );
}