export interface SlideCarrusel {
  id: string;
  imagenUrl: string;
  imagenPublicId: string | null;
  orden: number;
  activo: boolean;
}

export interface CrearSlideDTO {
  imagenUrl: string;
  imagenPublicId: string | null;
  orden?: number;
}

export interface ActualizarSlideDTO {
  imagenUrl?: string;
  imagenPublicId?: string | null;
  orden?: number;
  activo?: boolean;
}