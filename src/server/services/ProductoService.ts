import { IProductoRepository } from "../repositories/interfaces/IProductoRepository";
import { ICategoriaRepository } from "../repositories/interfaces/ICategoriaRepository";
import { IStorageRepository } from "../repositories/interfaces/IStorageRepository";
import { Producto } from "../models/Producto";
import { Categoria, CrearCategoriaDTO, ActualizarCategoriaDTO } from "../models/Categoria";
import { validarArchivoImagen } from "./helpers/validarArchivoImagen";

export interface GrupoCatalogo {
  categoria: Categoria;
  items: Producto[];
}

export interface CrearProductoInput {
  categoriaId: string;
  nombre: string;
  precio: number;
  descripcion: string;
  archivoImagen: File;
}

export interface ActualizarProductoInput {
  categoriaId?: string;
  nombre?: string;
  precio?: number;
  descripcion?: string;
  activo?: boolean;
  archivoImagen?: File | null; // Opcional: solo si el admin eligió una foto nueva
}

export class ProductoService {
  constructor(
    private readonly productoRepo: IProductoRepository,
    private readonly categoriaRepo: ICategoriaRepository,
    private readonly storageRepo: IStorageRepository
  ) {}

  // ==================== CATEGORÍAS ====================

  async listarCategorias(): Promise<Categoria[]> {
    return this.categoriaRepo.obtenerTodas();
  }

  async crearCategoria(datos: CrearCategoriaDTO): Promise<Categoria> {
    const nombreLimpio = datos.nombre.trim();
    if (nombreLimpio.length < 2) {
      throw new Error("El nombre de la categoría debe tener al menos 2 caracteres.");
    }

    const existentes = await this.categoriaRepo.obtenerTodas();
    const duplicada = existentes.some(
      (c) => c.nombre.toLowerCase() === nombreLimpio.toLowerCase()
    );
    if (duplicada) {
      throw new Error(`La categoría "${nombreLimpio}" ya existe.`);
    }

    return this.categoriaRepo.crear({
      nombre: nombreLimpio,
      orden: datos.orden ?? existentes.length + 1,
    });
  }

  async actualizarCategoria(id: string, datos: ActualizarCategoriaDTO): Promise<Categoria> {
    if (datos.nombre !== undefined && datos.nombre.trim().length < 2) {
      throw new Error("El nombre de la categoría es muy corto.");
    }
    const actualizada = await this.categoriaRepo.actualizar(id, {
      ...datos,
      nombre: datos.nombre?.trim(),
    });
    if (!actualizada) throw new Error("Categoría no encontrada.");
    return actualizada;
  }

  async eliminarCategoria(id: string): Promise<void> {
    const productos = await this.productoRepo.obtenerTodos();
    const tieneProductos = productos.some((p) => p.categoriaId === id);
    if (tieneProductos) {
      throw new Error("No puedes eliminar una categoría que aún tiene productos asignados.");
    }
    const eliminada = await this.categoriaRepo.eliminar(id);
    if (!eliminada) throw new Error("La categoría no existe.");
  }

  // ==================== PRODUCTOS ====================

  async listarTodosAdmin(): Promise<Producto[]> {
    return this.productoRepo.obtenerTodos();
  }

  async obtenerCatalogoPublico(): Promise<GrupoCatalogo[]> {
    const [categorias, productos] = await Promise.all([
      this.categoriaRepo.obtenerTodas(),
      this.productoRepo.obtenerTodos(),
    ]);

    const activos = productos.filter((p) => p.activo);

    return categorias
      .filter((cat) => cat.activa)
      .map((categoria) => ({
        categoria,
        items: activos.filter((p) => p.categoriaId === categoria.id),
      }))
      .filter((grupo) => grupo.items.length > 0);
  }

  async crearProducto(input: CrearProductoInput): Promise<Producto> {
    const categoria = await this.categoriaRepo.obtenerPorId(input.categoriaId);
    if (!categoria) throw new Error("La categoría seleccionada no existe.");
    if (input.nombre.trim().length < 3) {
      throw new Error("El nombre del producto debe tener al menos 3 caracteres.");
    }
    if (input.precio <= 0) {
      throw new Error("El precio debe ser mayor a $0.");
    }

    validarArchivoImagen(input.archivoImagen);

    // 1. Subimos primero a Cloudinary
    const imagenSubida = await this.storageRepo.subirImagen(
      input.archivoImagen,
      "productos"
    );

    try {
      // 2. Guardamos en Neon
      return await this.productoRepo.crear({
        categoriaId: input.categoriaId,
        nombre: input.nombre.trim(),
        precio: Math.round(input.precio),
        descripcion: input.descripcion.trim(),
        imagenUrl: imagenSubida.url,
        imagenPublicId: imagenSubida.publicId,
      });
    } catch (error) {
      // Rollback si falla la DB
      await this.storageRepo.eliminarImagen(imagenSubida.publicId);
      throw error;
    }
  }

  async actualizarProducto(id: string, input: ActualizarProductoInput): Promise<Producto> {
    const actual = await this.productoRepo.obtenerPorId(id);
    if (!actual) throw new Error("Producto no encontrado.");

    if (input.categoriaId) {
      const cat = await this.categoriaRepo.obtenerPorId(input.categoriaId);
      if (!cat) throw new Error("La categoría seleccionada no existe.");
    }
    if (input.precio !== undefined && input.precio <= 0) {
      throw new Error("El precio debe ser mayor a $0.");
    }

    let nuevaUrl = actual.imagenUrl;
    let nuevoPublicId = actual.imagenPublicId;
    let subioNuevaImagen = false;

    // Si el admin adjuntó una nueva foto, la subimos primero
    if (input.archivoImagen && input.archivoImagen.size > 0) {
      validarArchivoImagen(input.archivoImagen);
      const subida = await this.storageRepo.subirImagen(
        input.archivoImagen,
        "productos"
      );
      nuevaUrl = subida.url;
      nuevoPublicId = subida.publicId;
      subioNuevaImagen = true;
    }

    try {
      const actualizado = await this.productoRepo.actualizar(id, {
        categoriaId: input.categoriaId,
        nombre: input.nombre?.trim(),
        precio: input.precio !== undefined ? Math.round(input.precio) : undefined,
        descripcion: input.descripcion?.trim(),
        activo: input.activo,
        imagenUrl: nuevaUrl,
        imagenPublicId: nuevoPublicId,
      });

      if (!actualizado) throw new Error("Error al actualizar el producto.");

      // Si se actualizó la DB y había una foto vieja en Cloudinary, la eliminamos
      if (subioNuevaImagen && actual.imagenPublicId) {
        await this.storageRepo.eliminarImagen(actual.imagenPublicId);
      }

      return actualizado;
    } catch (error) {
      if (subioNuevaImagen && nuevoPublicId) {
        await this.storageRepo.eliminarImagen(nuevoPublicId);
      }
      throw error;
    }
  }

  async eliminarProducto(id: string): Promise<void> {
    const actual = await this.productoRepo.obtenerPorId(id);
    if (!actual) throw new Error("El producto no existe.");

    const eliminado = await this.productoRepo.eliminar(id);
    if (eliminado && actual.imagenPublicId) {
      await this.storageRepo.eliminarImagen(actual.imagenPublicId);
    }
  }
}