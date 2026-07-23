import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { WhatsappIcon } from './WhatsappIcon';

export const CtaSection: React.FC = () => {
  const whatsappUrl = "https://wa.me/5547988297967?text=Ol%C3%A1%20Michelle!%20Li%20o%20site%20e%20gostaria%20de%20agendar%20minha%20avalia%C3%A7%C3%A3o%20facial.";

  return (
    <section className="py-16 sm:py-20 md:py-28 bg-gradient-to-r from-brand-nude-light via-brand-rose-soft/60 to-brand-champagne relative overflow-hidden border-t border-b border-brand-champagne">
      
      {/* Decorative Glows */}
      <div className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-brand-rose/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-brand-champagne/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 sm:space-y-6 relative z-10">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-brand-rose/40 shadow-sm text-brand-rose-dark text-[11px] sm:text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>Sua Pele Merece Este Cuidado</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-medium text-brand-dark max-w-3xl mx-auto leading-tight">
          Cuide da sua pele com quem valoriza cada detalhe.
        </h2>

        <p className="text-sm sm:text-base lg:text-lg text-brand-taupe max-w-xl mx-auto leading-relaxed">
          Agende sua avaliação e descubra o tratamento ideal para sua pele com acolhimento e resultados naturais.
        </p>

        <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 sm:px-10 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 transition-luxury shadow-xl hover:shadow-2xl hover:-translate-y-0.5 group gap-2.5 active:scale-[0.99]"
          >
            <WhatsappIcon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            <span>Agendar pelo WhatsApp</span>
          </a>
        </div>

        <div className="pt-4 sm:pt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs font-semibold text-brand-dark">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brand-rose-dark" />
            Atendimento Exclusivo
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-brand-rose-dark" />
            Joinville - SC
          </span>
        </div>

      </div>
    </section>
  );
};
