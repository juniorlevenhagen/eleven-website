import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/constants/contact';

export function WhatsAppButton() {
  const message =
    'Olá! Estou no site da Eleven e preciso de informações sobre os serviços de desenvolvimento web.';
  const whatsappUrl = whatsappLink(message);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25d366] p-4 text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#25d366] focus:ring-offset-2"
      aria-label="Fale conosco pelo WhatsApp - Abre em nova aba"
      title="Fale conosco pelo WhatsApp"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366] opacity-30 [animation-duration:2.5s]"
      />
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-[#08080a] px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
        Fale conosco
      </span>
    </a>
  );
}
