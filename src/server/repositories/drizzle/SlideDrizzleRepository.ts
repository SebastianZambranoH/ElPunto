import { eq, asc } from "drizzle-orm";
import { db } from "@/server/db";
import { slidesCarruselTable } from "@/server/db/schema";
import { ISlideRepository } from "../interfaces/ISlideRepository";
import {
  SlideCarrusel,
  CrearSlideDTO,
  ActualizarSlideDTO,
} from "@/server/models/SlideCarrusel";

export class SlideDrizzleRepository implements ISlideRepository {
  async obtenerTodos(): Promise<SlideCarrusel[]> {
    return db
      .select()
      .from(slidesCarruselTable)
      .orderBy(asc(slidesCarruselTable.orden));
  }

  async obtenerPorId(id: string): Promise<SlideCarrusel | null> {
    const [slide] = await db
      .select()
      .from(slidesCarruselTable)
      .where(eq(slidesCarruselTable.id, id));
    return slide || null;
  }

  async crear(datos: CrearSlideDTO): Promise<SlideCarrusel> {
    const [creado] = await db
      .insert(slidesCarruselTable)
      .values({
        imagenUrl: datos.imagenUrl,
        imagenPublicId: datos.imagenPublicId,
        orden: datos.orden ?? 1,
      })
      .returning();
    return creado;
  }

  async actualizar(
    id: string,
    datos: ActualizarSlideDTO
  ): Promise<SlideCarrusel | null> {
    const [actualizado] = await db
      .update(slidesCarruselTable)
      .set(datos)
      .where(eq(slidesCarruselTable.id, id))
      .returning();
    return actualizado || null;
  }

  async eliminar(id: string): Promise<boolean> {
    const eliminados = await db
      .delete(slidesCarruselTable)
      .where(eq(slidesCarruselTable.id, id))
      .returning({ id: slidesCarruselTable.id });
    return eliminados.length > 0;
  }
}