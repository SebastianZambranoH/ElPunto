import { eq, asc } from "drizzle-orm";
import { db } from "@/server/db";
import { categoriasTable } from "@/server/db/schema";
import { ICategoriaRepository } from "../interfaces/ICategoriaRepository";
import {
  Categoria,
  CrearCategoriaDTO,
  ActualizarCategoriaDTO,
} from "@/server/models/Categoria";

export class CategoriaDrizzleRepository implements ICategoriaRepository {
  async obtenerTodas(): Promise<Categoria[]> {
    return db.select().from(categoriasTable).orderBy(asc(categoriasTable.orden));
  }

  async obtenerPorId(id: string): Promise<Categoria | null> {
    const [categoria] = await db
      .select()
      .from(categoriasTable)
      .where(eq(categoriasTable.id, id));
    return categoria || null;
  }

  async crear(datos: CrearCategoriaDTO): Promise<Categoria> {
    const [creada] = await db
      .insert(categoriasTable)
      .values({
        nombre: datos.nombre,
        orden: datos.orden ?? 1,
      })
      .returning();
    return creada;
  }

  async actualizar(
    id: string,
    datos: ActualizarCategoriaDTO
  ): Promise<Categoria | null> {
    const [actualizada] = await db
      .update(categoriasTable)
      .set(datos)
      .where(eq(categoriasTable.id, id))
      .returning();
    return actualizada || null;
  }

  async eliminar(id: string): Promise<boolean> {
    const eliminadas = await db
      .delete(categoriasTable)
      .where(eq(categoriasTable.id, id))
      .returning({ id: categoriasTable.id });
    return eliminadas.length > 0;
  }
}