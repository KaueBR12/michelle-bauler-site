import React, { useState } from 'react';
import { Sparkles, Feather, Droplets, Sun, Layers, ShieldCheck, Heart, Smile, ArrowRight, Clock } from 'lucide-react';
import { ServicesModal, type ServiceItem } from './ServicesModal';
import { SpotlightCard } from './SpotlightCard';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const servicesData: ServiceItem[] = [
    {
      id: 'limpeza-profunda',
      name: 'Limpeza de Pele Profunda',
      shortDesc: 'Remoção minuciosa de impurezas e desobstrução dos poros com técnica delicada.',
      fullDesc: 'Procedimento essencial que higieniza a pele em camadas profundas, retirando células mortas, cravos e milliums com produtos dermocosméticos específicos que respeitam o biotipo cutâneo.',
      benefits: ['Poros desobstruídos', 'Sensação de pele leve e renovada', 'Melhor absorção de cosméticos', 'Controle do excesso de oleosidade'],
      duration: '1h 30min',
      icon: Sparkles,
      image: '/images/treatment.png'
    },
    {
      id: 'extracao-cravos',
      name: 'Extração de Cravos',
      shortDesc: 'Técnica de emoliente suave e extração firme sem dor ou lesões à pele.',
      fullDesc: 'Protocolo de extração manual preciso com emoliência aquecida e fitoterápica, garantindo a retirada confortável de cravos e comedões até em peles ultra sensíveis.',
      benefits: ['Técnica minimamente dolorosa', 'Proteção da barreira de umidade', 'Sem marcas ou cicatrizes', 'Ação anti-inflamatória pós-extração'],
      duration: '1h 15min',
      icon: Feather,
      image: '/images/treatment.png'
    },
    {
      id: 'hidratacao-facial',
      name: 'Hidratação Facial Deep Touch',
      shortDesc: 'Devolve a elasticidade, viço e água profunda aos tecidos cutâneos.',
      fullDesc: 'Tratamento intensivo formulado com ácido hialurônico fracionado e oligoelementos que restauram a barreira hidrolipídica e combatem o ressecamento da pele.',
      benefits: ['Pele instantaneamente macia', 'Luminosidade e viço natural', 'Efeito preenchedor de linhas finas', 'Resgate do equilíbrio aquoso'],
      duration: '1h 00min',
      icon: Droplets,
      image: '/images/hero.png'
    },
    {
      id: 'revitalizacao-pele',
      name: 'Revitalização da Pele',
      shortDesc: 'Nutrição celular concentrada com ativos antioxidantes e vitaminas.',
      fullDesc: 'Indicada para peles opacas, cansadas ou expostas ao estresse urbano. Combina massagem lifting biocompatível com infusão de vitamina C e resveratrol.',
      benefits: ['Ação antioxidante e anti-poluição', 'Estímulo da microcirculação', 'Uniformização do tom de pele', 'Aparência rejuvenescida'],
      duration: '1h 15min',
      icon: Sun,
      image: '/images/hero.png'
    },
    {
      id: 'peeling-facial',
      name: 'Peeling Facial Suave',
      shortDesc: 'Renovação celular segura para textura aveludada e pele uniforme.',
      fullDesc: 'Esfoliação química ou enzimática personalizada que estimula a síntese de colágeno sem descamação agressiva, proporcionando clareamento suave e refinamento dos poros.',
      benefits: ['Acelera a renovação celular', 'Suaviza manchas e marcas superficiais', 'Textura homogênea e sedosa', 'Estímulo suave de colágeno'],
      duration: '1h 00min',
      icon: Layers,
      image: '/images/clinic.png'
    },
    {
      id: 'tratamentos-acne',
      name: 'Tratamentos para Acne',
      shortDesc: 'Protocolos calmantes e seborreguladores para peles com tendência a espinhas.',
      fullDesc: 'Abordagem equilibrada que combina ação antisséptica, fototerapia com LED azul/vermelho e ativos calmantes que diminuem a vermelhidão e cicatrizam a acne.',
      benefits: ['Redução da inflamação e vermelhidão', 'Normalização da produção de sebo', 'Ação bactericida e cicatrizante', 'Prevenção de marcas de acne'],
      duration: '1h 20min',
      icon: ShieldCheck,
      image: '/images/treatment.png'
    },
    {
      id: 'hidra-gloss',
      name: 'Hidra Gloss Lábios',
      shortDesc: 'Lábios profundamente hidratados, macios e com brilho natural.',
      fullDesc: 'Procedimento queridinho no perfil da clínica! Infusão de ácido hialurônico e vitaminas nos lábios para regenerar o ressecamento, suavizar código de barras e resgatar o volume saudável.',
      benefits: ['Hidratação labial profunda', 'Brilho e maciez imediata', 'Regeneração contra ressecamento', 'Suavização de fissuras'],
      duration: '45min',
      icon: Heart,
      image: '/images/hero.png'
    },
    {
      id: 'melasma-manchas',
      name: 'Tratamento de Melasma & Manchas',
      shortDesc: 'Protocolos despigmentantes seguros para clareamento e tom uniforme.',
      fullDesc: 'Abordagem especializada para controle do melasma, manchas pós-acne e hiperpigmentações. Utiliza ativos inibidores de tirosinase biocompatíveis e proteção celular.',
      benefits: ['Clareamento gradual e seguro', 'Inibição do rebote pigmentar', 'Uniformização do tom da pele', 'Estímulo à barreira cutânea'],
      duration: '1h 15min',
      icon: Sun,
      image: '/images/treatment.png'
    },
    {
      id: 'mascaras-faciais',
      name: 'Máscaras Faciais de Alta Estética',
      shortDesc: 'Rituais com hidroplásticas de rubi, ouro, colágeno e argilas nobres.',
      fullDesc: 'Finalização luxuosa em procedimentos faciais com biotecnologia de oclusão que potencializa em até 10x a penetração dos princípios ativos na epiderme.',
      benefits: ['Efeito tensor e refrescante imediato', 'Calmante e desintoxicante', 'Intenso efeito glow de alta estética', 'Momento relaxante de autocuidado'],
      duration: '45min',
      icon: Heart,
      image: '/images/michelle.png'
    },
    {
      id: 'pele-sensivel',
      name: 'Cuidados para Pele Sensível & Rosácea',
      shortDesc: 'Procedimentos bio-compatíveis sem fragrâncias ou ácidos agressivos.',
      fullDesc: 'Especialmente desenvolvido por Michelle Bauler para tratar peles reativas, eritematosas ou com rosácea. Utiliza ativos neurocalmantes e camomila biocompatível.',
      benefits: ['Alívio imediato de ardência ou calor', 'Fortalecimento dos vasos capilares', 'Restauração da proteção natural', 'Sem riscos de sensibilização'],
      duration: '1h 00min',
      icon: Smile,
      image: '/images/clinic.png'
    }
  ];

  return (
    <section id="tratamentos" className="py-20 md:py-32 bg-brand-offwhite relative overflow-hidden">
      
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-brand-rose/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-rose-soft text-brand-rose-dark text-xs font-bold uppercase tracking-widest border border-brand-rose/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Protocolos Exclusivos</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark">
            Tratamentos Faciais Especializados
          </h2>

          <p className="text-base text-brand-taupe leading-relaxed font-normal">
            Cada procedimento é adaptado ao seu tipo de pele para garantir conforto, biossegurança e eficácia comprovada em Joinville - SC.
          </p>
        </div>

        {/* Cards Grid with SpotlightCard */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {servicesData.map((service) => {
            const IconComp = service.icon;
            return (
              <SpotlightCard 
                key={service.id}
                spotlightColor="rgba(200, 138, 131, 0.25)"
                className="bg-white rounded-3xl p-6 shadow-md hover:shadow-2xl border border-brand-champagne hover:border-brand-rose transition-luxury group"
              >
                <div className="space-y-4">
                  {/* Icon & Badge */}
                  <div className="w-12 h-12 rounded-2xl bg-brand-rose-soft group-hover:bg-brand-rose-dark transition-colors flex items-center justify-center text-brand-rose-dark group-hover:text-white shadow-sm">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-rose-dark transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-xs text-brand-taupe leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-nude-light flex items-center justify-between">
                  <span className="text-[11px] font-bold text-brand-taupe/90 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brand-rose-dark" />
                    {service.duration}
                  </span>
                  
                  <button
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center text-xs font-bold text-brand-rose-dark hover:text-brand-dark transition-colors gap-1"
                  >
                    <span>Saiba Mais</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

      </div>

      {/* Modal instance */}
      <ServicesModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
      />

    </section>
  );
};
