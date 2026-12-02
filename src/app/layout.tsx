import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Lechonería y Tamalería El Punto | Tradición Tolimense",
    template: "%s | El Punto",
  },
  description:
    "Auténtica lechona tolimense con cuero crocante y tamales tradicionales hechos bajo pedido y atención en punto de venta en Bogotá.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}