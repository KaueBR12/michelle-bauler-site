import React, { useEffect } from 'react';
import { X, Check, Clock, ShieldCheck } from 'lucide-react';
import { WhatsappIcon } from './WhatsappIcon';

export interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  duration: string;
  icon: React.ElementType;
  image: string;
}

interface ServicesModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServicesModal: React.FC<ServicesModalProps> = ({ service, onClose }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (service) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [service]);

  if (!service) return null;

  const IconComp = service.icon;
  const whatsappUrl = `https://wa.me/5547988297967?text=Ol%C3%A1%20Michelle!%20Gostaria%20de%20saber%20mais%20e%20agendar%20o%20tratamento%20de%20${encodeURIComponent(service.name)}.`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-brand-dark/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-brand-champagne relative animate-scaleUp my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 w-9 h-9 rounded-full bg-white text-brand-dark hover:bg-brand-rose-soft hover:text-brand-rose-dark flex items-center justify-center transition-colors shadow-md border border-brand-champagne"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Banner */}
        <div className="bg-gradient-to-r from-brand-rose-dark via-brand-rose to-brand-rose-dark p-5 sm:p-8 rounded-t-3xl border-b border-brand-champagne text-white pr-14">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner shrink-0">
              <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-brand-champagne font-bold block">Tratamento Especializado</span>
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight">{service.name}</h3>
            </div>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
          <p className="text-xs sm:text-sm md:text-base text-brand-taupe leading-relaxed">
            {service.fullDesc}
          </p>

          <div className="flex items-center gap-3 sm:gap-4 py-3 px-4 sm:px-5 rounded-2xl bg-brand-offwhite border border-brand-champagne">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-brand-rose-dark shrink-0" />
            <span className="text-xs sm:text-sm text-brand-dark font-semibold">Duração estimada: <strong className="text-brand-rose-dark">{service.duration}</strong></span>
          </div>

          {/* Benefits list */}
          <div className="space-y-2.5 sm:space-y-3">
            <h4 className="text-xs sm:text-sm uppercase tracking-wider font-bold text-brand-dark flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-rose-dark" />
              O que está incluído no protocolo:
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {service.benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-brand-taupe font-medium">
                  <Check className="w-4 h-4 text-brand-rose-dark shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-brand-champagne flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold text-brand-taupe hover:text-brand-dark transition-colors text-center"
            >
              Voltar aos tratamentos
            </button>
            
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-rose w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white gap-2 shadow-lg active:scale-[0.99]"
            >
              <WhatsappIcon className="w-4 h-4 text-white" />
              <span>Agendar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
