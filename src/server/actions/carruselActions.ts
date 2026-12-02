"use server";

import { revalidatePath } from "next/cache";
import { carruselService } from "../container";
import { ActionResponse } from "./authActions";

export async function agregarSlideAction(formData: FormData): Promise<ActionResponse> {
  try {
    const archivoImagen = formData.get("imagen") as File;
    await carruselService.agregarSlide(archivoImagen);

    revalidatePath("/");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al subir imagen al carrusel.",
    };
  }
}

export async function toggleSlideActivoAction(
  id: string,
  activo: boolean
): Promise<ActionResponse> {
  try {
    await carruselService.actualizarSlide(id, { activo });
    revalidatePath("/");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al actualizar el slide.",
    };
  }
}

export async function eliminarSlideAction(id: string): Promise<ActionResponse> {
  try {
    await carruselService.eliminarSlide(id);
    revalidatePath("/");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al eliminar el slide.",
    };
  }
}