import { ConfiguracionSitio } from "@/server/models/ConfiguracionSitio";

export interface IConfiguracionRepository {
  obtener(): Promise<ConfiguracionSitio>;
  actualizar(datos: ConfiguracionSitio): Promise<ConfiguracionSitio>;
}