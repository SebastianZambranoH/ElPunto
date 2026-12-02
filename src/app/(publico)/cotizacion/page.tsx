import { productoService, configuracionService } from "@/server/container";
import { CotizadorForm } from "@/components/publico/CotizadorForm";

export const dynamic = "force-dynamic";

export default async function CotizacionPage() {
  const [catalogo, configuracion] = await Promise.all([
    productoService.obtenerCatalogoPublico(),
    configuracionService.obtenerConfiguracion(),
  ]);

  const todosLosProductos = catalogo.flatMap((grupo) => grupo.items);

  return (
    <CotizadorForm
      productos={todosLosProductos}
      telefonoWhatsApp={configuracion.telefonoWhatsApp}
      zonasDomicilio={configuracion.zonasDomicilio}
    />
  );
}