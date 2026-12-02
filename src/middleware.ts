import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AuthService } from "./server/services/AuthService";
import { UsuarioDrizzleRepository } from "./server/repositories/drizzle/UsuarioDrizzleRepository";

// Instancia ligera para el Edge Middleware
const authEdgeService = new AuthService(new UsuarioDrizzleRepository());

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("admin_session")?.value;
  const { pathname } = request.nextUrl;

  const sesionValida = token ? await authEdgeService.verificarToken(token) : null;

  // Proteger todas las rutas bajo /admin
  if (pathname.startsWith("/admin") && !sesionValida) {
    return NextResponse.redirect(new URL("/sesion", request.url));
  }

  // Si ya inició sesión y entra al login (/sesion), mandarlo directo al panel
  if (pathname === "/sesion" && sesionValida) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/sesion"],
};