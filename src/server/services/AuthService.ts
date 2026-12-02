import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { IUsuarioRepository } from "../repositories/interfaces/IUsuarioRepository";

const getSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("Falta la variable de entorno JWT_SECRET");
  return new TextEncoder().encode(secret);
};

export interface SesionPayload {
  id: string;
  usuario: string;
}

export class AuthService {
  constructor(private readonly usuarioRepo: IUsuarioRepository) {}

  async autenticar(usuario: string, passwordPlano: string): Promise<string> {
    const admin = await this.usuarioRepo.obtenerPorUsuario(usuario.trim());
    if (!admin || !admin.activo) {
      throw new Error("Credenciales inválidas.");
    }

    const passwordValida = await bcrypt.compare(passwordPlano, admin.passwordHash);
    if (!passwordValida) {
      throw new Error("Credenciales inválidas.");
    }

    // Generamos token JWT válido por 8 horas
    return new SignJWT({ id: admin.id, usuario: admin.usuario })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("8h")
      .sign(getSecretKey());
  }

  async verificarToken(token: string): Promise<SesionPayload | null> {
    try {
      const { payload } = await jwtVerify(token, getSecretKey());
      return {
        id: payload.id as string,
        usuario: payload.usuario as string,
      };
    } catch {
      return null;
    }
  }

  async cambiarPassword(
    usuarioId: string,
    passwordActual: string,
    passwordNueva: string
  ): Promise<void> {
    if (!passwordNueva || passwordNueva.length < 8) {
      throw new Error("La nueva contraseña debe tener al menos 8 caracteres.");
    }

    const admin = await this.usuarioRepo.obtenerPorId(usuarioId);
    if (!admin || !admin.activo) {
      throw new Error("Usuario no encontrado.");
    }

    const esValida = await bcrypt.compare(passwordActual, admin.passwordHash);
    if (!esValida) {
      throw new Error("La contraseña actual es incorrecta.");
    }

    const nuevoHash = await bcrypt.hash(passwordNueva, 10);
    await this.usuarioRepo.actualizarPassword(usuarioId, nuevoHash);
  }
}