import React from 'react';
import { WhatsappIcon } from './WhatsappIcon';

export const FloatingWhatsapp: React.FC = () => {
  const whatsappUrl = "https://wa.me/5547988297967?text=Ol%C3%A1%20Michelle!%20Estou%20no%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
        aria-label="Agendar via WhatsApp"
      >
        {/* Pulse ring animation */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none" />

        <WhatsappIcon className="w-7 h-7 relative z-10" color="#FFFFFF" />

        {/* Tooltip on hover */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-brand-dark text-white text-xs font-semibold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          Agendar no WhatsApp
        </span>
      </a>
    </div>
  );
};
