import { UsuarioAdmin } from "@/server/models/UsuarioAdmin";

export interface IUsuarioRepository {
  obtenerPorUsuario(usuario: string): Promise<UsuarioAdmin | null>;
  obtenerPorId(id: string): Promise<UsuarioAdmin | null>;
  actualizarPassword(id: string, nuevoPasswordHash: string): Promise<void>;
}