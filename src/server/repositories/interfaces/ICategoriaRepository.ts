import {
  Categoria,
  CrearCategoriaDTO,
  ActualizarCategoriaDTO,
} from "@/server/models/Categoria";

export interface ICategoriaRepository {
  obtenerTodas(): Promise<Categoria[]>;
  obtenerPorId(id: string): Promise<Categoria | null>;
  crear(datos: CrearCategoriaDTO): Promise<Categoria>;
  actualizar(id: string, datos: ActualizarCategoriaDTO): Promise<Categoria | null>;
  eliminar(id: string): Promise<boolean>;
}