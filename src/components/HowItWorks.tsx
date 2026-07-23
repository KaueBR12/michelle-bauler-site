import React from 'react';
import { Calendar, Search, FileText, Sparkles, HeartHandshake, Smile } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Agendamento',
      desc: 'Escolha de forma prática o melhor dia e horário via WhatsApp.',
      icon: Calendar
    },
    {
      num: '02',
      title: 'Avaliação da Pele',
      desc: 'Análise cuidadosa das características, histórico e necessidades da sua pele.',
      icon: Search
    },
    {
      num: '03',
      title: 'Definição do Tratamento',
      desc: 'Escolha do protocolo personalizado ideal para atingir os resultados desejados.',
      icon: FileText
    },
    {
      num: '04',
      title: 'Procedimento',
      desc: 'Execução delicada com produtos de alta performance em ambiente relaxante.',
      icon: Sparkles
    },
    {
      num: '05',
      title: 'Orientações Pós-Atendimento',
      desc: 'Recomendações simples e eficazes para manter os cuidados em casa (home care).',
      icon: HeartHandshake
    },
    {
      num: '06',
      title: 'Resultados',
      desc: 'Pele iluminada, saudável, renovada e com viço natural perceptível.',
      icon: Smile
    }
  ];

  return (
    <section id="como-funciona" className="py-20 md:py-32 bg-brand-offwhite relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-brand-rose-dark font-bold">Jornada do Cliente</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark">
            Como Funciona Seu Atendimento
          </h2>
          <p className="text-sm sm:text-base text-brand-taupe">
            Uma experiência estruturada do primeiro contato ao pós-procedimento para a máxima segurança da sua pele.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <SpotlightCard 
                key={idx}
                spotlightColor="rgba(200, 138, 131, 0.22)"
                className="bg-white rounded-3xl p-6 border border-brand-champagne/60 shadow-soft hover:shadow-xl transition-luxury group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-3xl font-bold text-brand-rose/40 group-hover:text-brand-rose-dark transition-colors">
                    {step.num}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-brand-rose-soft flex items-center justify-center text-brand-rose-dark">
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif text-xl font-bold text-brand-dark mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-brand-taupe leading-relaxed">
                  {step.desc}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
