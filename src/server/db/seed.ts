import "dotenv/config";
import bcrypt from "bcryptjs";
import { db } from "./index";
import {
  categoriasTable,
  configuracionSitioTable,
  usuariosAdminTable,
} from "./schema";

async function seed() {
  console.log("Iniciando poblamiento inicial (seed) en Neon...");

  // 1. Usuario administrador inicial
  const usuarioAdmin = "admin";
  const passwordInicial = "ElPunto2026*";
  const passwordHash = await bcrypt.hash(passwordInicial, 10);

  await db
    .insert(usuariosAdminTable)
    .values({
      usuario: usuarioAdmin,
      passwordHash,
      activo: true,
    })
    .onConflictDoNothing({ target: usuariosAdminTable.usuario });

  console.log(`Usuario admin creado (usuario: "${usuarioAdmin}")`);

  // 2. Categorías base (los productos se agregan luego manualmente desde /admin)
  const categoriasBase = [
    { nombre: "Lechona", orden: 1, activa: true },
    { nombre: "Tamales", orden: 2, activa: true },
  ];

  for (const cat of categoriasBase) {
    await db
      .insert(categoriasTable)
      .values(cat)
      .onConflictDoNothing({ target: categoriasTable.nombre });
  }

  console.log("Categorías base creadas (Lechona, Tamales)");

  // 3. Configuración inicial del sitio (Horarios y Canales de Contacto)
  await db
    .insert(configuracionSitioTable)
    .values({
      id: 1,
      horarios: [
        { dia: "Lunes", abierto: false, horaApertura: null, horaCierre: null },
        { dia: "Martes", abierto: false, horaApertura: null, horaCierre: null },
        { dia: "Miércoles", abierto: false, horaApertura: null, horaCierre: null },
        {
          dia: "Jueves",
          abierto: false,
          horaApertura: null,
          horaCierre: null,
          descripcion: "Producción exclusiva (Solo pedidos anticipados)",
        },
        {
          dia: "Viernes",
          abierto: false,
          horaApertura: null,
          horaCierre: null,
          descripcion: "Producción exclusiva (Solo pedidos anticipados)",
        },
        { dia: "Sábado", abierto: true, horaApertura: "08:00", horaCierre: "16:00" },
        { dia: "Domingo", abierto: true, horaApertura: "08:00", horaCierre: "16:00" },
      ],
      telefonoWhatsApp: "573227662086",
      mensajeWhatsAppDefault:
        "Hola Lechonería y Tamalería El Punto, quisiera hacer una consulta o pedido.",
      direccion: "Bogotá, Colombia",
    })
    .onConflictDoNothing({ target: configuracionSitioTable.id });

  console.log("Configuración inicial de horarios y contacto verificada");
  console.log("Seed completado. La tabla productos quedó lista para llenarse desde /admin.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Error ejecutando el seed:", err);
    process.exit(1);
  });