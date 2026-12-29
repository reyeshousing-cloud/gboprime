import { MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/company';

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GBO Prime Construction on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 bg-[#071B42] hover:bg-[#0A2455] text-white border border-[#F8B900] rounded-full p-3.5 sm:px-5 sm:py-3 shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
    >
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#F8B900] text-[#071B42]">
        <MessageCircle className="w-4 h-4" />
      </span>
      <span className="hidden sm:inline font-display font-semibold text-xs tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
