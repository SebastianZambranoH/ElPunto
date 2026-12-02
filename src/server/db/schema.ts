import {
  pgTable,
  uuid,
  varchar,
  integer,
  boolean,
  text,
  jsonb,
} from "drizzle-orm/pg-core";
import { HorarioDia, ZonaDomicilio } from "../models/ConfiguracionSitio";

// 1. Tabla Categorías
export const categoriasTable = pgTable("categorias", {
  id: uuid("id").defaultRandom().primaryKey(),
  nombre: varchar("nombre", { length: 100 }).notNull().unique(),
  orden: integer("orden").notNull().default(1),
  activa: boolean("activa").notNull().default(true),
});

// 2. Tabla Productos (con Llave Foránea hacia Categorías)
export const productosTable = pgTable("productos", {
  id: uuid("id").defaultRandom().primaryKey(),
  categoriaId: uuid("categoria_id")
    .notNull()
    .references(() => categoriasTable.id, { onDelete: "restrict" }),
  nombre: varchar("nombre", { length: 150 }).notNull(),
  precio: integer("precio").notNull(),
  descripcion: text("descripcion").notNull(),
  imagenUrl: text("imagen_url").notNull(),
  imagenPublicId: varchar("imagen_public_id", { length: 255 }),
  activo: boolean("activo").notNull().default(true),
});

// 3. Tabla Slides Carrusel
export const slidesCarruselTable = pgTable("slides_carrusel", {
  id: uuid("id").defaultRandom().primaryKey(),
  imagenUrl: text("imagen_url").notNull(),
  imagenPublicId: varchar("imagen_public_id", { length: 255 }),
  orden: integer("orden").notNull().default(1),
  activo: boolean("activo").notNull().default(true),
});

// 4. Tabla Configuración del Sitio (Registro único id = 1)
export const configuracionSitioTable = pgTable("configuracion_sitio", {
  id: integer("id").primaryKey().default(1),
  horarios: jsonb("horarios").$type<HorarioDia[]>().notNull(),
  telefonoWhatsApp: varchar("telefono_whatsapp", { length: 30 }).notNull(),
  mensajeWhatsAppDefault: text("mensaje_whatsapp_default").notNull(),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  correo: varchar("correo", { length: 150 }),
  direccion: text("direccion").notNull(),
  zonasDomicilio: jsonb("zonas_domicilio").$type<ZonaDomicilio[]>().notNull(),
});

// 5. Tabla Usuarios Admin
export const usuariosAdminTable = pgTable("usuarios_admin", {
  id: uuid("id").defaultRandom().primaryKey(),
  usuario: varchar("usuario", { length: 50 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  activo: boolean("activo").notNull().default(true),
});