export interface Categoria {
  id: string;
  nombre: string;
  orden: number;
  activa: boolean;
}

export interface CrearCategoriaDTO {
  nombre: string;
  orden?: number;
}

export interface ActualizarCategoriaDTO {
  nombre?: string;
  orden?: number;
  activa?: boolean;
}