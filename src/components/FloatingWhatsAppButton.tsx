import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/venueData';

export function FloatingWhatsAppButton() {
  const href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BRAND.name}, I would like to enquire about event availability.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nikoms Event Centre on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 sm:h-auto sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#4A0E1B] sm:px-5 sm:py-3 text-[#FAF7F2] border border-[#C5A059]/80 shadow-[0_8px_24px_-6px_rgba(32,5,10,0.48)] transition-all duration-200 hover:bg-[#631626] hover:-translate-y-0.5 focus-visible:outline-offset-4"
    >
      <MessageCircle className="h-5 w-5 text-[#DFC48C] shrink-0" strokeWidth={1.85} />
      <span className="hidden sm:inline text-[0.84rem] font-medium tracking-[0.02em] whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
