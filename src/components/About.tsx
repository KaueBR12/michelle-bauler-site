import React from 'react';
import { Heart, Feather, Sparkles, Shield, Eye, Award } from 'lucide-react';
import { ImageBadge } from './ImageBadge';
import { ShinyText } from './ShinyText';

export const About: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Atendimento Humanizado',
      description: 'Escuta ativa e acolhimento para entender seus objetivos e respeitar suas preferências.'
    },
    {
      icon: Feather,
      title: 'Técnicas Delicadas',
      description: 'Firmeza com mãos leves, minimizando desconfortos até em peles ultra sensíveis.'
    },
    {
      icon: Sparkles,
      title: 'Resultados Naturais',
      description: 'Valorização da sua beleza autêntica sem exageros, promovendo o brilho saudável da pele.'
    },
    {
      icon: Shield,
      title: 'Segurança & Biossegurança',
      description: 'Produtos de alta performance dermatológica e rigor técnico absoluto em todos os processos.'
    },
    {
      icon: Eye,
      title: 'Atenção aos Detalhes',
      description: 'Acompanhamento pós-procedimento e orientações específicas para sua rotina home care.'
    }
  ];

  return (
    <section id="sobre" className="py-16 sm:py-24 md:py-32 bg-white relative overflow-hidden">
      
      {/* Decorative ambient lights */}
      <div className="absolute top-1/4 right-0 w-72 sm:w-80 h-72 sm:h-80 bg-brand-rose/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Photo Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              
              {/* Subtle background frame */}
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-brand-rose-soft via-brand-champagne to-transparent -z-10 transform -rotate-2 opacity-70" />
              
              <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-brand-offwhite">
                <ImageBadge
                  src="/images/michelle.png"
                  alt="Michelle Bauler - Especialista em Estética Facial"
                  className="aspect-[4/5] w-full"
                  badgePosition="top-left"
                  badgeText="Fotos Ilustrativas"
                />
              </div>

              {/* Specialist Tag overlay */}
              <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-4 bg-brand-dark text-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl shadow-2xl border border-brand-rose/30 text-center w-[92%] sm:w-auto">
                <p className="font-serif text-base sm:text-lg font-bold">
                  <ShinyText 
                    text="Michelle Bauler" 
                    color="#E6D4C1" 
                    shineColor="#FFFFFF" 
                    speed={2}
                  />
                </p>
                <p className="text-[10px] sm:text-[11px] text-brand-rose font-bold uppercase tracking-widest font-sans mt-0.5">
                  Futura Biomédica • Estética Facial
                </p>
              </div>

            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5 sm:space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-rose-soft text-brand-rose-dark text-[11px] sm:text-xs font-bold uppercase tracking-widest border border-brand-rose/20">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Cuidado Personalizado</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark leading-tight">
              Conheça{' '}
              <ShinyText 
                text="Michelle Bauler" 
                color="#2A2624" 
                shineColor="#B76E79" 
                speed={2.5}
              />
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-brand-taupe leading-relaxed font-normal">
              Michelle Bauler é especialista em estética facial e acredita que cada pele possui necessidades únicas. Seu atendimento é personalizado, respeitando as características individuais de cada cliente para proporcionar resultados naturais, conforto durante os procedimentos e uma experiência acolhedora.
            </p>

            <p className="text-xs sm:text-sm lg:text-base text-brand-taupe/90 leading-relaxed font-normal">
              Seu diferencial percebido está na combinação entre rigor técnico e extrema sensibilidade no toque — permitindo realizar desde limpezas profundas até renovações celulares sem dor excessiva, priorizando sempre a integridade da barreira cutânea.
            </p>

            {/* Values Grid */}
            <div className="pt-4 sm:pt-6 space-y-3.5">
              <h3 className="text-[11px] sm:text-xs uppercase tracking-widest text-brand-rose-dark font-bold">Valores & Compromisso</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {values.map((v, i) => {
                  const IconComp = v.icon;
                  return (
                    <div 
                      key={i} 
                      className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-brand-offwhite/90 border border-brand-champagne hover:border-brand-rose/50 hover:bg-white hover:shadow-md transition-luxury group"
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-brand-rose-soft group-hover:bg-brand-rose-dark transition-colors flex items-center justify-center shrink-0 mt-0.5 shadow-sm text-brand-rose-dark group-hover:text-white">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-brand-dark group-hover:text-brand-rose-dark transition-colors">{v.title}</h4>
                        <p className="text-[11px] sm:text-xs text-brand-taupe mt-0.5 leading-relaxed">{v.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
