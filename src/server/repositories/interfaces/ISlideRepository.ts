import {
  SlideCarrusel,
  CrearSlideDTO,
  ActualizarSlideDTO,
} from "@/server/models/SlideCarrusel";

export interface ISlideRepository {
  obtenerTodos(): Promise<SlideCarrusel[]>;
  obtenerPorId(id: string): Promise<SlideCarrusel | null>;
  crear(datos: CrearSlideDTO): Promise<SlideCarrusel>;
  actualizar(id: string, datos: ActualizarSlideDTO): Promise<SlideCarrusel | null>;
  eliminar(id: string): Promise<boolean>;
}