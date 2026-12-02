import { CategoriaDrizzleRepository } from "./repositories/drizzle/CategoriaDrizzleRepository";
import { ProductoDrizzleRepository } from "./repositories/drizzle/ProductoDrizzleRepository";
import { SlideDrizzleRepository } from "./repositories/drizzle/SlideDrizzleRepository";
import { ConfiguracionDrizzleRepository } from "./repositories/drizzle/ConfiguracionDrizzleRepository";
import { UsuarioDrizzleRepository } from "./repositories/drizzle/UsuarioDrizzleRepository";
import { CloudinaryStorageRepository } from "./repositories/storage/CloudinaryStorageRepository";

import { ProductoService } from "./services/ProductoService";
import { CarruselService } from "./services/CarruselService";
import { ConfiguracionService } from "./services/ConfiguracionService";
import { AuthService } from "./services/AuthService";

// Instancias de Repositorios (Infraestructura)
const categoriaRepo = new CategoriaDrizzleRepository();
const productoRepo = new ProductoDrizzleRepository();
const slideRepo = new SlideDrizzleRepository();
const configuracionRepo = new ConfiguracionDrizzleRepository();
const usuarioRepo = new UsuarioDrizzleRepository();
const storageRepo = new CloudinaryStorageRepository();

// Instancias de Servicios con Inyección de Dependencias (Negocio)
export const productoService = new ProductoService(
  productoRepo,
  categoriaRepo,
  storageRepo
);
export const carruselService = new CarruselService(slideRepo, storageRepo);
export const configuracionService = new ConfiguracionService(configuracionRepo);
export const authService = new AuthService(usuarioRepo);