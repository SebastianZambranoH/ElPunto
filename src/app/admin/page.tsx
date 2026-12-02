import {
  productoService,
  carruselService,
  configuracionService,
} from "@/server/container";
import { AdminDashboardTabs } from "@/components/admin/AdminDashboardTabs";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [categorias, productos, slides, configuracion] = await Promise.all([
    productoService.listarCategorias(),
    productoService.listarTodosAdmin(),
    carruselService.listarTodosAdmin(),
    configuracionService.obtenerConfiguracion(),
  ]);

  return (
    <AdminDashboardTabs
      categorias={categorias}
      productos={productos}
      slides={slides}
      configuracion={configuracion}
    />
  );
}