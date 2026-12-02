import {
  Producto,
  CrearProductoDTO,
  ActualizarProductoDTO,
} from "@/server/models/Producto";

export interface IProductoRepository {
  obtenerTodos(): Promise<Producto[]>;
  obtenerPorId(id: string): Promise<Producto | null>;
  crear(datos: CrearProductoDTO): Promise<Producto>;
  actualizar(id: string, datos: ActualizarProductoDTO): Promise<Producto | null>;
  eliminar(id: string): Promise<boolean>;
}