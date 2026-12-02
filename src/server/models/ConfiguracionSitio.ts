export type DiaSemana =
  | "Lunes"
  | "Martes"
  | "Miércoles"
  | "Jueves"
  | "Viernes"
  | "Sábado"
  | "Domingo";

export interface HorarioDia {
  dia: DiaSemana;
  abierto: boolean;
  horaApertura: string | null;
  horaCierre: string | null;
  descripcion?: string;
}

export interface ConfiguracionSitio {
  horarios: HorarioDia[];
  telefonoWhatsApp: string;
  mensajeWhatsAppDefault: string;
  instagramUrl?: string;
  facebookUrl?: string;
  correo?: string;
  direccion: string;
  zonasDomicilio: ZonaDomicilio[];
}

export interface ZonaDomicilio {
  id: string;
  nombre: string;
  costo: number;
  esRecogerEnPunto?: boolean;
  aConvenir?: boolean;
}