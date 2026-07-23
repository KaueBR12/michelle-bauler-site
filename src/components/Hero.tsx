import React from 'react';
import { Sparkles, Star, ChevronDown, ShieldCheck, Heart, MapPin } from 'lucide-react';
import { ImageBadge } from './ImageBadge';
import { WhatsappIcon } from './WhatsappIcon';

export const Hero: React.FC = () => {
  const whatsappUrl = "https://wa.me/5547988297967?text=Ol%C3%A1%20Michelle!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20facial.";

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-brand-offwhite via-brand-nude-light to-brand-offwhite border-b border-brand-champagne/40">
      
      {/* Radiant Luxury Background Glow Spheres */}
      <div className="absolute top-12 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-brand-rose/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-brand-champagne/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Text Content Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-center lg:text-left">
            
            {/* 5-Star Badge & Slogan */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 backdrop-blur-md border border-brand-rose/30 shadow-sm text-brand-dark text-[11px] sm:text-xs font-bold tracking-wide">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                  ))}
                </div>
                <span className="text-brand-champagne font-bold">|</span>
                <span>Atendimento 5 estrelas</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-brand-rose-soft/80 backdrop-blur-md text-brand-rose-dark text-[11px] sm:text-xs font-semibold italic border border-brand-rose/30">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>"Porque sua pele merece o melhor"</span>
              </div>
            </div>

            {/* Main Title */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-brand-dark leading-[1.18] sm:leading-[1.15]">
              Sua pele merece cuidado, leveza e <span className="italic font-normal text-brand-rose-dark underline decoration-brand-rose/40 underline-offset-4 sm:underline-offset-8">resultados naturais.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-brand-taupe font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed px-1 sm:px-0">
              Tratamentos faciais personalizados para realçar sua beleza com segurança, conforto e técnicas especializadas em Joinville - SC.
            </p>

            {/* CTA Action Buttons */}
            <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-rose w-full sm:w-auto inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg gap-2.5 active:scale-[0.99]"
              >
                <WhatsappIcon className="w-5 h-5 text-white" />
                <span>Agendar Avaliação</span>
              </a>

              <a
                href="#tratamentos"
                className="btn-secondary-nude w-full sm:w-auto inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold tracking-wide"
              >
                Conhecer Tratamentos
              </a>
            </div>

            {/* Micro Highlights */}
            <div className="pt-6 border-t border-brand-champagne/60 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
              <div className="space-y-0.5">
                <p className="font-serif text-lg sm:text-2xl font-bold text-brand-rose-dark">100%</p>
                <p className="text-[10px] sm:text-xs font-medium text-brand-taupe">Personalizado</p>
              </div>
              <div className="space-y-0.5 flex flex-col items-center lg:items-start">
                <p className="font-serif text-lg sm:text-2xl font-bold text-brand-rose-dark flex items-center gap-1">
                  Delicado <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-rose fill-current" />
                </p>
                <p className="text-[10px] sm:text-xs font-medium text-brand-taupe">Toque suave</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-serif text-lg sm:text-2xl font-bold text-brand-dark flex items-center justify-center lg:justify-start gap-1">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-rose-dark" /> Joinville
                </p>
                <p className="text-[10px] sm:text-xs font-medium text-brand-taupe">Bucarein - SC</p>
              </div>
            </div>

          </div>

          {/* Image Column */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              
              {/* Luxury Frame Accent */}
              <div className="absolute -inset-2.5 sm:-inset-3 rounded-[2.2rem] sm:rounded-[2.5rem] bg-gradient-to-tr from-brand-rose-dark/30 via-brand-champagne to-transparent opacity-80 blur-md -z-10" />

              {/* Main Image with Badge */}
              <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <ImageBadge
                  src="/images/hero.png"
                  alt="Tratamento facial de alta estética"
                  className="aspect-[4/5] w-full"
                  badgePosition="top-right"
                  badgeText="Fotos Ilustrativas"
                />
              </div>

              {/* Floating Info Pill */}
              <div className="absolute -bottom-5 sm:-bottom-6 -left-3 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-xl border border-brand-rose/30 max-w-[210px] sm:max-w-[240px] flex items-center gap-3 animate-float">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-brand-rose-soft flex items-center justify-center text-brand-rose-dark shrink-0">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-bold text-brand-dark">Biossegurança</p>
                  <p className="text-[10px] sm:text-[11px] text-brand-taupe leading-tight">Protocolos rígidos & produtos de alta performance</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Smooth scroll indicator */}
      <div className="mt-10 sm:mt-12 text-center">
        <a href="#sobre" className="inline-flex flex-col items-center text-brand-taupe hover:text-brand-rose-dark transition-colors">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-widest font-bold mb-1">Role para explorar</span>
          <ChevronDown className="w-4 h-4 text-brand-rose-dark animate-bounce" />
        </a>
      </div>

    </section>
  );
};
