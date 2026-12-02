import { v2 as cloudinary } from "cloudinary";
import {
  IStorageRepository,
  ArchivoSubido,
} from "../interfaces/IStorageRepository";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export class CloudinaryStorageRepository implements IStorageRepository {
  async subirImagen(archivo: File, carpeta: string): Promise<ArchivoSubido> {
    // Convertimos el File web estándar a un Buffer binario de Node.js
    const arrayBuffer = await archivo.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `el-punto/${carpeta}`, // Organiza en carpetas: el-punto/productos, el-punto/carrusel
          resource_type: "image",
          format: "webp", // Convierte automáticamente a WebP ligero para que la web cargue rápido
          quality: "auto",
        },
        (error, result) => {
          if (error || !result) {
            return reject(
              new Error(`Error al subir imagen a Cloudinary: ${error?.message}`)
            );
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      );

      uploadStream.end(buffer);
    });
  }

  async eliminarImagen(publicId: string): Promise<void> {
    if (!publicId) return;
    await cloudinary.uploader.destroy(publicId);
  }
}