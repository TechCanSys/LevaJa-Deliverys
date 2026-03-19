import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const phoneNumber = "+258871471171";
  const message = encodeURIComponent("Olá! Gostaria de saber mais sobre os serviços da LevaJa.");
  const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Fale conosco no WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
      {/* Optional tooltip on hover could be added here, but keeping it simple for now */}
      <span className="absolute -top-10 right-0 w-max rounded-md bg-black/80 px-2 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
        Fale Conosco
      </span>
    </a>
  );
}
