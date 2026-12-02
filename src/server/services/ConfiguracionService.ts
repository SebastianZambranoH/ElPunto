import { IConfiguracionRepository } from "../repositories/interfaces/IConfiguracionRepository";
import { ConfiguracionSitio, DiaSemana } from "../models/ConfiguracionSitio";

const DIAS_ORDENADOS: DiaSemana[] = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

export class ConfiguracionService {
  constructor(private readonly configRepo: IConfiguracionRepository) {}

  async obtenerConfiguracion(): Promise<ConfiguracionSitio> {
    return this.configRepo.obtener();
  }

  async guardarConfiguracion(datos: ConfiguracionSitio): Promise<ConfiguracionSitio> {
    if (!datos.telefonoWhatsApp || datos.telefonoWhatsApp.trim().length < 10) {
      throw new Error("Ingresa un número de WhatsApp válido (incluyendo indicativo, ej: 573001234567).");
    }
    if (!datos.direccion || datos.direccion.trim().length < 5) {
      throw new Error("La dirección del punto de venta es obligatoria.");
    }
    if (!datos.horarios || datos.horarios.length !== 7) {
      throw new Error("Debes configurar exactamente los 7 días de la semana.");
    }
    if (!datos.zonasDomicilio || datos.zonasDomicilio.length === 0) {
      throw new Error("Debes configurar al menos una opción de entrega o zona de domicilio.");
    }

    const horariosValidados = DIAS_ORDENADOS.map((diaNombre) => {
      const registro = datos.horarios.find((h) => h.dia === diaNombre);
      if (!registro) {
        throw new Error(`Falta la configuración del día ${diaNombre}.`);
      }
      if (registro.abierto && (!registro.horaApertura || !registro.horaCierre)) {
        throw new Error(`Si el ${diaNombre} está abierto, debes indicar hora de apertura y cierre.`);
      }

      return {
        dia: diaNombre,
        abierto: registro.abierto,
        horaApertura: registro.abierto ? registro.horaApertura : null,
        horaCierre: registro.abierto ? registro.horaCierre : null,
        descripcion: registro.descripcion?.trim() || undefined,
      };
    });

    const zonasValidadas = datos.zonasDomicilio.map((z, idx) => {
      if (!z.nombre || z.nombre.trim().length < 2) {
        throw new Error(`La zona #${idx + 1} debe tener un nombre válido.`);
      }
      if (z.costo < 0) {
        throw new Error(`El costo de "${z.nombre}" no puede ser negativo.`);
      }

      return {
        id: z.id || `zona-${idx + 1}`,
        nombre: z.nombre.trim(),
        costo: z.aConvenir || z.esRecogerEnPunto ? 0 : Math.round(z.costo),
        esRecogerEnPunto: Boolean(z.esRecogerEnPunto),
        aConvenir: Boolean(z.aConvenir),
      };
    });

    return this.configRepo.actualizar({
      horarios: horariosValidados,
      telefonoWhatsApp: datos.telefonoWhatsApp.replace(/\D/g, ""),
      mensajeWhatsAppDefault: datos.mensajeWhatsAppDefault.trim(),
      instagramUrl: datos.instagramUrl?.trim() || undefined,
      facebookUrl: datos.facebookUrl?.trim() || undefined,
      correo: datos.correo?.trim() || undefined,
      direccion: datos.direccion.trim(),
      zonasDomicilio: zonasValidadas,
    });
  }
}