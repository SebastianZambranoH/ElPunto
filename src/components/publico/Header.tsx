import Link from "next/link";

export function Header() {
  return (
    <header className="header-principal">
      <div className="logo">
        <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
          <img src="/img/cerdo.png" alt="Logo Lechonería y Tamalería El Punto" />
          <h1>El Punto</h1>
        </Link>
      </div>
      <nav className="navegacion">
        <ul>
          <li><Link href="/#inicio">Inicio</Link></li>
          <li><Link href="/#productos">Productos</Link></li>
          <li><Link href="/cotizacion">Cotización</Link></li>
          <li><Link href="/#ubicacion">Visítanos</Link></li>
        </ul>
      </nav>
    </header>
  );
}