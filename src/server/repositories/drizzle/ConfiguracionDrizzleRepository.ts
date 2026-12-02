import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { configuracionSitioTable } from "@/server/db/schema";
import { IConfiguracionRepository } from "../interfaces/IConfiguracionRepository";
import {
  ConfiguracionSitio,
  ZonaDomicilio,
} from "@/server/models/ConfiguracionSitio";

export const ZONAS_DOMICILIO_DEFAULT: ZonaDomicilio[] = [
  { id: "recoger", nombre: "Recoger en El Punto", costo: 0, esRecogerEnPunto: true },
  { id: "cercana", nombre: "Zona cercana (Kennedy / Bosa)", costo: 5000 },
  { id: "bogota", nombre: "Resto de Bogotá", costo: 15000 },
  { id: "fuera", nombre: "Fuera de Bogotá (A convenir)", costo: 0, aConvenir: true },
];

const CONFIG_POR_DEFECTO: ConfiguracionSitio = {
  horarios: [
    { dia: "Lunes", abierto: false, horaApertura: null, horaCierre: null },
    { dia: "Martes", abierto: false, horaApertura: null, horaCierre: null },
    { dia: "Miércoles", abierto: false, horaApertura: null, horaCierre: null },
    {
      dia: "Jueves",
      abierto: false,
      horaApertura: null,
      horaCierre: null,
      descripcion: "Producción exclusiva (Solo pedidos anticipados)",
    },
    {
      dia: "Viernes",
      abierto: false,
      horaApertura: null,
      horaCierre: null,
      descripcion: "Producción exclusiva (Solo pedidos anticipados)",
    },
    { dia: "Sábado", abierto: true, horaApertura: "08:00", horaCierre: "16:00" },
    { dia: "Domingo", abierto: true, horaApertura: "08:00", horaCierre: "16:00" },
  ],
  telefonoWhatsApp: "573227662086",
  mensajeWhatsAppDefault:
    "Hola Lechonería y Tamalería El Punto, quisiera hacer una consulta o pedido.",
  direccion: "Bogotá, Colombia",
  zonasDomicilio: ZONAS_DOMICILIO_DEFAULT,
};

export class ConfiguracionDrizzleRepository implements IConfiguracionRepository {
  async obtener(): Promise<ConfiguracionSitio> {
    const [config] = await db
      .select()
      .from(configuracionSitioTable)
      .where(eq(configuracionSitioTable.id, 1));

    if (!config) return CONFIG_POR_DEFECTO;

    return {
      horarios: config.horarios,
      telefonoWhatsApp: config.telefonoWhatsApp,
      mensajeWhatsAppDefault: config.mensajeWhatsAppDefault,
      instagramUrl: config.instagramUrl ?? undefined,
      facebookUrl: config.facebookUrl ?? undefined,
      correo: config.correo ?? undefined,
      direccion: config.direccion,
      zonasDomicilio:
        config.zonasDomicilio && config.zonasDomicilio.length > 0
          ? config.zonasDomicilio
          : ZONAS_DOMICILIO_DEFAULT,
    };
  }

  async actualizar(datos: ConfiguracionSitio): Promise<ConfiguracionSitio> {
    const valoresDb = {
      horarios: datos.horarios,
      telefonoWhatsApp: datos.telefonoWhatsApp,
      mensajeWhatsAppDefault: datos.mensajeWhatsAppDefault,
      instagramUrl: datos.instagramUrl || null,
      facebookUrl: datos.facebookUrl || null,
      correo: datos.correo || null,
      direccion: datos.direccion,
      zonasDomicilio: datos.zonasDomicilio,
    };

    const [guardada] = await db
      .insert(configuracionSitioTable)
      .values({ id: 1, ...valoresDb })
      .onConflictDoUpdate({
        target: configuracionSitioTable.id,
        set: valoresDb,
      })
      .returning();

    return {
      horarios: guardada.horarios,
      telefonoWhatsApp: guardada.telefonoWhatsApp,
      mensajeWhatsAppDefault: guardada.mensajeWhatsAppDefault,
      instagramUrl: guardada.instagramUrl ?? undefined,
      facebookUrl: guardada.facebookUrl ?? undefined,
      correo: guardada.correo ?? undefined,
      direccion: guardada.direccion,
      zonasDomicilio: guardada.zonasDomicilio,
    };
  }
}