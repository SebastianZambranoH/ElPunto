import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { usuariosAdminTable } from "@/server/db/schema";
import { IUsuarioRepository } from "../interfaces/IUsuarioRepository";
import { UsuarioAdmin } from "@/server/models/UsuarioAdmin";

export class UsuarioDrizzleRepository implements IUsuarioRepository {
  async obtenerPorUsuario(usuario: string): Promise<UsuarioAdmin | null> {
    const [encontrado] = await db
      .select()
      .from(usuariosAdminTable)
      .where(eq(usuariosAdminTable.usuario, usuario));
    return encontrado || null;
  }

  async obtenerPorId(id: string): Promise<UsuarioAdmin | null> {
    const [encontrado] = await db
      .select()
      .from(usuariosAdminTable)
      .where(eq(usuariosAdminTable.id, id));
    return encontrado || null;
  }

  async actualizarPassword(id: string, nuevoPasswordHash: string): Promise<void> {
    await db
      .update(usuariosAdminTable)
      .set({ passwordHash: nuevoPasswordHash })
      .where(eq(usuariosAdminTable.id, id));
  }
}