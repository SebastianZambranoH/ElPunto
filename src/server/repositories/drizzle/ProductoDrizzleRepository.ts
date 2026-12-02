import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { productosTable } from "@/server/db/schema";
import { IProductoRepository } from "../interfaces/IProductoRepository";
import {
  Producto,
  CrearProductoDTO,
  ActualizarProductoDTO,
} from "@/server/models/Producto";

export class ProductoDrizzleRepository implements IProductoRepository {
  async obtenerTodos(): Promise<Producto[]> {
    return db.select().from(productosTable);
  }

  async obtenerPorId(id: string): Promise<Producto | null> {
    const [producto] = await db
      .select()
      .from(productosTable)
      .where(eq(productosTable.id, id));
    return producto || null;
  }

  async crear(datos: CrearProductoDTO): Promise<Producto> {
    const [creado] = await db
      .insert(productosTable)
      .values(datos)
      .returning();
    return creado;
  }

  async actualizar(
    id: string,
    datos: ActualizarProductoDTO
  ): Promise<Producto | null> {
    const [actualizado] = await db
      .update(productosTable)
      .set(datos)
      .where(eq(productosTable.id, id))
      .returning();
    return actualizado || null;
  }

  async eliminar(id: string): Promise<boolean> {
    const eliminados = await db
      .delete(productosTable)
      .where(eq(productosTable.id, id))
      .returning({ id: productosTable.id });
    return eliminados.length > 0;
  }
}