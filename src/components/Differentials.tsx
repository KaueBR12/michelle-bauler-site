import React from 'react';
import { UserCheck, Home, Feather, Award, Sliders, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

export const Differentials: React.FC = () => {
  const items = [
    {
      icon: UserCheck,
      title: 'Atendimento Personalizado',
      description: 'Análise minuciosa da pele e atenção integral durante toda a sessão.'
    },
    {
      icon: Home,
      title: 'Ambiente Acolhedor',
      description: 'Espaço calmo, aromaterapia relaxante e biossegurança em Joinville - SC.'
    },
    {
      icon: Feather,
      title: 'Procedimentos Delicados',
      description: 'Técnicas com foco no conforto e na minimização do desconforto.'
    },
    {
      icon: Award,
      title: 'Produtos Profissionais',
      description: 'Cosméticos de grau farmacêutico e alta tolerância cutânea.'
    },
    {
      icon: Sliders,
      title: 'Protocolos Individualizados',
      description: 'Sem soluções genéricas. Cada pele recebe a fórmula exata do que precisa.'
    },
    {
      icon: Sparkles,
      title: 'Foco em Resultados Naturais',
      description: 'Realce da beleza autêntica e manutenção do viço e saúde da pele.'
    },
    {
      icon: ShieldCheck,
      title: 'Biossegurança Rígida',
      description: 'Materiais descartáveis, esterilização hospitalar e protocolo asséptico.'
    },
    {
      icon: Clock,
      title: 'Atendimento com Horário Marcado',
      description: 'Sem filas ou pressa. Horário reservado exclusivamente para você.'
    }
  ];

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-white relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-rose-soft text-brand-rose-dark text-xs font-bold uppercase tracking-widest border border-brand-rose/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Por que escolher</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark">
            Nossos Diferenciais de Excelência
          </h2>
          <p className="text-sm sm:text-base text-brand-taupe font-normal">
            Padrão de cuidado pensado em cada detalhe para proporcionar paz e transformações reais na sua pele.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <SpotlightCard
                key={idx}
                spotlightColor="rgba(200, 138, 131, 0.22)"
                className="p-6 rounded-3xl bg-brand-offwhite border border-brand-champagne hover:bg-white hover:shadow-2xl hover:border-brand-rose transition-luxury group"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-rose-soft group-hover:bg-brand-rose-dark transition-colors flex items-center justify-center text-brand-rose-dark group-hover:text-white mb-4 shadow-sm">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-dark group-hover:text-brand-rose-dark transition-colors mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-brand-taupe leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
