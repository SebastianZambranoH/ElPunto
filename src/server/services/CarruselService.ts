import { ISlideRepository } from "../repositories/interfaces/ISlideRepository";
import { IStorageRepository } from "../repositories/interfaces/IStorageRepository";
import { SlideCarrusel, ActualizarSlideDTO } from "../models/SlideCarrusel";
import { validarArchivoImagen } from "./helpers/validarArchivoImagen";

export class CarruselService {
  constructor(
    private readonly slideRepo: ISlideRepository,
    private readonly storageRepo: IStorageRepository
  ) {}

  async listarTodosAdmin(): Promise<SlideCarrusel[]> {
    return this.slideRepo.obtenerTodos();
  }

  async listarActivosPublico(): Promise<SlideCarrusel[]> {
    const todos = await this.slideRepo.obtenerTodos();
    return todos.filter((s) => s.activo);
  }

  async agregarSlide(archivoImagen: File, orden?: number): Promise<SlideCarrusel> {
    validarArchivoImagen(archivoImagen);

    const existentes = await this.slideRepo.obtenerTodos();
    const imagenSubida = await this.storageRepo.subirImagen(
      archivoImagen,
      "carrusel"
    );

    try {
      return await this.slideRepo.crear({
        imagenUrl: imagenSubida.url,
        imagenPublicId: imagenSubida.publicId,
        orden: orden ?? existentes.length + 1,
      });
    } catch (error) {
      await this.storageRepo.eliminarImagen(imagenSubida.publicId);
      throw error;
    }
  }

  async actualizarSlide(id: string, datos: ActualizarSlideDTO): Promise<SlideCarrusel> {
    const actualizado = await this.slideRepo.actualizar(id, datos);
    if (!actualizado) throw new Error("Slide no encontrado.");
    return actualizado;
  }

  async eliminarSlide(id: string): Promise<void> {
    const actual = await this.slideRepo.obtenerPorId(id);
    if (!actual) throw new Error("El slide no existe.");

    const eliminado = await this.slideRepo.eliminar(id);
    if (eliminado && actual.imagenPublicId) {
      await this.storageRepo.eliminarImagen(actual.imagenPublicId);
    }
  }
}