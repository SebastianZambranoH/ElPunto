const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_TAMANO_BYTES = 5 * 1024 * 1024; // 5 MB

export function validarArchivoImagen(archivo: File): void {
  if (!archivo || archivo.size === 0) {
    throw new Error("Debes seleccionar un archivo de imagen válido.");
  }
  if (!TIPOS_PERMITIDOS.includes(archivo.type)) {
    throw new Error("Formato no soportado. Usa JPG, PNG, WebP o AVIF.");
  }
  if (archivo.size > MAX_TAMANO_BYTES) {
    throw new Error("La imagen supera el límite máximo permitido de 5 MB.");
  }
}