"use server";

import { revalidatePath } from "next/cache";
import { productoService } from "../container";
import { ActionResponse } from "./authActions";

// ==================== CATEGORÍAS ====================

export async function crearCategoriaAction(nombre: string): Promise<ActionResponse> {
  try {
    await productoService.crearCategoria({ nombre });
    revalidatePath("/");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al crear categoría.",
    };
  }
}

export async function eliminarCategoriaAction(id: string): Promise<ActionResponse> {
  try {
    await productoService.eliminarCategoria(id);
    revalidatePath("/");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al eliminar categoría.",
    };
  }
}

// ==================== PRODUCTOS ====================

export async function crearProductoAction(formData: FormData): Promise<ActionResponse> {
  try {
    const categoriaId = formData.get("categoriaId") as string;
    const nombre = formData.get("nombre") as string;
    const precio = Number(formData.get("precio"));
    const descripcion = formData.get("descripcion") as string;
    const archivoImagen = formData.get("imagen") as File;

    await productoService.crearProducto({
      categoriaId,
      nombre,
      precio,
      descripcion,
      archivoImagen,
    });

    revalidatePath("/");
    revalidatePath("/cotizacion");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al crear el producto.",
    };
  }
}

export async function actualizarProductoAction(
  id: string,
  formData: FormData
): Promise<ActionResponse> {
  try {
    const categoriaId = formData.get("categoriaId") as string;
    const nombre = formData.get("nombre") as string;
    const precio = Number(formData.get("precio"));
    const descripcion = formData.get("descripcion") as string;
    const activo = formData.get("activo") === "true";
    const archivoImagen = formData.get("imagen") as File | null;

    await productoService.actualizarProducto(id, {
      categoriaId,
      nombre,
      precio,
      descripcion,
      activo,
      archivoImagen: archivoImagen && archivoImagen.size > 0 ? archivoImagen : null,
    });

    revalidatePath("/");
    revalidatePath("/cotizacion");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al actualizar el producto.",
    };
  }
}

export async function eliminarProductoAction(id: string): Promise<ActionResponse> {
  try {
    await productoService.eliminarProducto(id);
    revalidatePath("/");
    revalidatePath("/cotizacion");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Error al eliminar el producto.",
    };
  }
}