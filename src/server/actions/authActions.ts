"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authService } from "../container";

export interface ActionResponse {
  ok: boolean;
  error?: string;
}

export async function iniciarSesionAction(
  usuario: string,
  password: string
): Promise<ActionResponse> {
  try {
    const token = await authService.autenticar(usuario, password);

    const cookieStore = await cookies();
    cookieStore.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 horas
    });
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al iniciar sesión.",
    };
  }

  redirect("/admin");
}

export async function cerrarSesionAction() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/sesion");
}

export async function cambiarPasswordAction(
  passwordActual: string,
  passwordNueva: string
): Promise<ActionResponse> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) throw new Error("Sesión no válida.");

    const sesion = await authService.verificarToken(token);
    if (!sesion) throw new Error("Sesión expirada.");

    await authService.cambiarPassword(sesion.id, passwordActual, passwordNueva);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al cambiar la contraseña.",
    };
  }
}