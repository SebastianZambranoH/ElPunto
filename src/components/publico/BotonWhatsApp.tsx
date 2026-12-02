"use client";

interface BotonWhatsAppProps {
  telefono: string;
  mensajeDefault?: string;
  className?: string;
  texto?: string;
}

export default function BotonWhatsApp({
  telefono,
  mensajeDefault = "Hola Lechonería y Tamalería El Punto, quisiera hacer una consulta o pedido.",
  className = "contacto-button",
  texto = "Contáctanos",
}: BotonWhatsAppProps) {
  const abrirWhatsApp = () => {
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensajeDefault)}`;
    window.open(url, "_blank");
  };

  return (
    <button type="button" className={className} onClick={abrirWhatsApp}>
      {texto}
    </button>
  );
}