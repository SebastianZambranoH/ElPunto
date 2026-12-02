export interface ArchivoSubido {
  url: string;
  publicId: string;
}

export interface IStorageRepository {
  subirImagen(archivo: File, carpeta: string): Promise<ArchivoSubido>;
  eliminarImagen(publicId: string): Promise<void>;
}