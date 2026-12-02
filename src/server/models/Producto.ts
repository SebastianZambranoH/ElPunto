export interface Producto {
  id: string;
  categoriaId: string;
  nombre: string;
  precio: number;
  descripcion: string;
  imagenUrl: string;
  imagenPublicId: string | null;
  activo: boolean;
}

export interface CrearProductoDTO {
  categoriaId: string;
  nombre: string;
  precio: number;
  descripcion: string;
  imagenUrl: string;
  imagenPublicId: string | null;
}

export interface ActualizarProductoDTO {
  categoriaId?: string;
  nombre?: string;
  precio?: number;
  descripcion?: string;
  imagenUrl?: string;
  imagenPublicId?: string | null;
  activo?: boolean;
}