import Link from "next/link";
import HeroCarrusel from "@/components/publico/HeroCarrusel";
import BotonWhatsApp from "@/components/publico/BotonWhatsApp";
import {
  productoService,
  carruselService,
  configuracionService,
} from "@/server/container";
import { HorarioDia } from "@/server/models/ConfiguracionSitio";

export const dynamic = "force-dynamic";

function formatearHora12h(hora24: string | null): string {
  if (!hora24) return "";
  const [horasStr, minutos] = hora24.split(":");
  const horas = Number(horasStr);
  const sufijo = horas >= 12 ? "PM" : "AM";
  const hora12 = horas % 12 || 12;
  return `${hora12}:${minutos} ${sufijo}`;
}

function describirHorarioDia(h: HorarioDia): string {
  if (h.abierto) {
    const rango = `${formatearHora12h(h.horaApertura)} a ${formatearHora12h(h.horaCierre)}`;
    return h.descripcion ? `${h.descripcion} - ${rango}` : `Atención en punto de venta - ${rango}`;
  }
  return h.descripcion || "Cerrado";
}

export default async function HomePage() {
  const [catalogo, slides, configuracion] = await Promise.all([
    productoService.obtenerCatalogoPublico(),
    carruselService.listarActivosPublico(),
    configuracionService.obtenerConfiguracion(),
  ]);

  return (
    <main>
      {/* 1. PORTADA CON IMAGEN DE FONDO Y DESCRIPCIÓN INICIAL */}
      <section id="inicio" className="hero-portada">
        <div className="hero-portada-contenido">
          <img
            src="/img/logo.png"
            alt="Logo Lechonería y Tamalería El Punto"
            className="logo-hero"
          />
          <h2>Tradición Tolimense, Directo a tu Mesa</h2>
          <p>
            En <strong>Lechonería y Tamalería El Punto</strong> somos embajadores del auténtico sabor del
            Tolima. Preservamos las recetas tradicionales, respetando los tiempos de cocción, los adobos
            originales y la envoltura clásica en hoja de plátano.
          </p>
          <p>
            Dedicamos nuestros días de semana a la manufactura artesanal a puerta cerrada para que cada fin
            de semana disfrutes de lechona crocante y tamales recién salidos del horno.
          </p>

          <div className="hero-botones">
            <Link href="/cotizacion" className="contacto-button">
              Cotizar Pedido
            </Link>
            <BotonWhatsApp
              className="contacto-button btn-secundario-hero"
              telefono={configuracion.telefonoWhatsApp}
              mensajeDefault={configuracion.mensajeWhatsAppDefault}
            />
          </div>
        </div>
      </section>

      {/* 2. APARTADO PROPIO DEL CARRUSEL */}
      <section id="galeria" className="seccion-galeria">
        <h2>Nuestra Tradición en Imágenes</h2>
        <p className="subtitulo-seccion">
          Conoce el proceso artesanal, nuestros platos y el sabor que nos caracteriza.
        </p>
        <HeroCarrusel slides={slides} />
      </section>

      {/* 3. CATÁLOGO DE PRODUCTOS */}
      <section id="productos" className="seccion-productos">
        <h2>Nuestros Productos</h2>

        {catalogo.length === 0 ? (
          <p style={{ textAlign: "center", padding: "2rem" }}>
            Estamos actualizando nuestro menú. Pronto verás nuestros platos disponibles aquí.
          </p>
        ) : (
          <div className="contenedor-platos">
            {catalogo.map((grupo) => (
              <div key={grupo.categoria.id} className="columna-categoria">
                <h3 className="titulo-categoria">{grupo.categoria.nombre}</h3>
                <div className="lista-platos-categoria">
                  {grupo.items.map((producto) => {
                    const precioFormateado = `$${producto.precio.toLocaleString("es-CO")}`;
                    return (
                      <article key={producto.id} className="plato">
                        <div className="plato-img">
                          <img src={producto.imagenUrl} alt={producto.nombre} />
                        </div>
                        <div className="plato-info">
                          <h4>{producto.nombre}</h4>
                          <span className="precio">{precioFormateado}</span>
                        </div>
                        <div className="tooltip">{producto.descripcion}</div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. UBICACIÓN Y HORARIOS */}
      <section id="ubicacion" className="seccion-ubicacion">
        <h2>Visítanos</h2>

        <div className="grid-ubicacion">
          <div className="mapa-contenedor">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.858576185884!2d-74.18034352502099!3d4.619307895355478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9fcc2b7f8fef%3A0xa4db7c2589ac3286!2sLechoneria%20Y%20Tamaleria%20El%20Punto!5e0!3m2!1ses!2sco!4v1794983450628!5m2!1ses!2sco"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="info-contacto">
            <h3>Lechonería y Tamalería El Punto</h3>
            <p>
              <strong>Dirección:</strong> {configuracion.direccion}
            </p>

            <div className="info-horarios">
              <h4>Horarios de Atención</h4>
              {configuracion.horarios.map((h) => (
                <p key={h.dia}>
                  <strong>{h.dia}:</strong> {describirHorarioDia(h)}
                </p>
              ))}
            </div>

            <div className="botones-contacto">
              <BotonWhatsApp
                telefono={configuracion.telefonoWhatsApp}
                mensajeDefault={configuracion.mensajeWhatsAppDefault}
              />
              <Link
                href="/cotizacion"
                className="contacto-button"
                style={{ textDecoration: "none", display: "inline-block" }}
              >
                Solicitar Cotización
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}