import { configuracionService } from "@/server/container";
import { Header } from "@/components/publico/Header"; // Ajusta a tu ruta real
import { Footer } from "@/components/publico/Footer"; // Ajusta a tu ruta real

export default async function PublicoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const configuracion = await configuracionService.obtenerConfiguracion();

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer configuracion={configuracion} />
    </>
  );
}