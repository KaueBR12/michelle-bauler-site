import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      stars: 5,
      quote: "Minha pele é bem sensível e sinto dor com qualquer cravo retirado. Michelle tem mãos leves e uma firmeza incrível para realizar a limpeza. Foi uma experiência muito confortável. Amei e recomendo com toda certeza!",
      name: "Vera Lucia",
      location: "Cliente em Joinville - SC",
      highlight: true
    },
    {
      stars: 5,
      quote: "Atendimento impecável do começo ao fim. A Michelle explica cada etapa do tratamento com muito carinho e cuidado. Saí da sessão com a pele viçosa, macia e sem nenhuma vermelhidão exagerada. Excelente profissional!",
      name: "Patrícia Santos",
      location: "Bucarein - Joinville",
      highlight: false
    },
    {
      stars: 5,
      quote: "Fiz o peeling facial suave e a hidratação profunda. Impressionante como o resultado é natural e a textura da pele melhora no mesmo dia. Ambiente super cheiroso e acolhedor!",
      name: "Camila Fernandes",
      location: "Joinville - SC",
      highlight: false
    }
  ];

  return (
    <section id="depoimentos" className="py-20 md:py-32 bg-brand-offwhite relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="flex text-amber-400 justify-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark">
            O que dizem nossas clientes
          </h2>
          <p className="text-sm sm:text-base text-brand-taupe">
            A opinião de quem vivenciou a experiência de cuidado delicado com a pele.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <SpotlightCard 
              key={idx}
              spotlightColor="rgba(200, 138, 131, 0.25)"
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition-luxury ${
                rev.highlight
                  ? 'bg-white border-2 border-brand-rose/40 shadow-xl'
                  : 'bg-white/80 border border-brand-champagne/40 shadow-soft hover:shadow-card'
              }`}
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-brand-rose/40" />
                
                <div className="flex text-amber-400 space-x-1">
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm text-brand-dark/90 leading-relaxed italic">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-brand-nude-light flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-bold text-brand-dark">{rev.name}</h4>
                  <p className="text-xs text-brand-taupe">{rev.location}</p>
                </div>
                <CheckCircle className="w-4 h-4 text-emerald-600" />
              </div>
            </SpotlightCard>
          ))}
        </div>

      </div>
    </section>
  );
};
