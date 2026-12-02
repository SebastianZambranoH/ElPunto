"use server";

import { revalidatePath } from "next/cache";
import { configuracionService } from "../container";
import { ConfiguracionSitio } from "../models/ConfiguracionSitio";
import { ActionResponse } from "./authActions";

export async function guardarConfiguracionAction(
  datos: ConfiguracionSitio
): Promise<ActionResponse> {
  try {
    await configuracionService.guardarConfiguracion(datos);
    revalidatePath("/");
    revalidatePath("/cotizacion");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error ? error.message : "Error al guardar la configuración.",
    };
  }
}