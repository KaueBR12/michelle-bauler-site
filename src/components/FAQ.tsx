import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { WhatsappIcon } from './WhatsappIcon';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'A limpeza de pele dói?',
      a: 'Não. Utilizamos produtos de alta emoliência prévia que amolecem a camada córnea da pele, associados a uma técnica de extração manual delicada com as mãos leves da especialista Michelle Bauler. O objetivo é remover as impurezas com o máximo de conforto.'
    },
    {
      q: 'Quanto tempo dura o procedimento?',
      a: 'A limpeza de pele profunda e os rituais de revitalização duram em média de 1h a 1h30min. É um momento de desaceleração e autocuidado completo.'
    },
    {
      q: 'Qual a frequência ideal?',
      a: 'Para peles normais a mistas, a indicação geral é a cada 30 ou 45 dias (respeitando o ciclo de renovação celular). Peles acneicas ou com excesso de oleosidade podem necessitar de sessões quinzenais no início do protocolo.'
    },
    {
      q: 'Posso fazer se minha pele for sensível?',
      a: 'Com certeza! Michelle Bauler é especialista em peles reativas e com rosácea. Todos os produtos utilizados são dermatologicamente testados e biocompatíveis, sem fragrâncias agressivas.'
    },
    {
      q: 'Como agendar um horário?',
      a: 'O agendamento é feito de forma simples e rápida diretamente pelo WhatsApp (47) 98829-7967. Você escolhe o melhor dia e responderemos imediatamente com a disponibilidade de horários.'
    }
  ];

  const whatsappUrl = "https://wa.me/5547988297967?text=Ol%C3%A1%20Michelle!%20Tenho%20uma%20d%C3%BAvida%20e%20gostaria%20de%20agendar%20um%20hor%C3%A1rio.";

  return (
    <section id="faq" className="py-20 md:py-32 bg-brand-offwhite relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-brand-rose-dark font-bold flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4" />
            <span>Tire suas Dúvidas</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark">
            Perguntas Frequentes
          </h2>
          <p className="text-sm sm:text-base text-brand-taupe">
            Respostas claras para você agendar seu procedimento com total tranquilidade.
          </p>
        </div>

        {/* Accordion */}
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl border border-brand-champagne/50 overflow-hidden shadow-sm transition-luxury"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-serif text-lg font-bold text-brand-dark hover:text-brand-rose-dark transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-brand-rose-dark shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-brand-taupe leading-relaxed border-t border-brand-nude-light pt-4 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra doubt prompt */}
        <div className="mt-10 text-center p-6 rounded-2xl bg-white/70 border border-brand-champagne/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <p className="text-sm font-bold text-brand-dark">Ficou com alguma outra dúvida?</p>
            <p className="text-xs text-brand-taupe">Fale diretamente com Michelle Bauler pelo WhatsApp.</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-brand-rose-dark hover:bg-brand-rose transition-colors shrink-0 gap-2"
          >
            <WhatsappIcon className="w-4 h-4 text-white" />
            <span>Tirar dúvida no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
