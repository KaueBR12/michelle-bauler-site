import React from 'react';
import { Activity, ShieldAlert, Droplet, RefreshCw, Sparkles, Smile, Heart } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

export const Benefits: React.FC = () => {
  const benefitsList = [
    { icon: Activity, title: 'Pele Mais Saudável', desc: 'Fortalecimento da barreira cutânea e maior defesa contra agressões externas.' },
    { icon: ShieldAlert, title: 'Controle da Oleosidade', desc: 'Equilíbrio da produção de sebo sem ressecar ou causar efeito rebote.' },
    { icon: Droplet, title: 'Redução de Cravos', desc: 'Desobstrução minuciosa dos poros garantindo superfície limpa e lisa.' },
    { icon: RefreshCw, title: 'Hidratação Profunda', desc: 'Reposição hídrica imediata para devolver o viço e a elasticidade natural.' },
    { icon: Sparkles, title: 'Renovação Celular', desc: 'Remoção de células mortas e aceleração da regeneração epitelial.' },
    { icon: Smile, title: 'Mais Autoestima', desc: 'Sensação de bem-estar ao olhar no espelho e ver uma pele radiante e cuidada.' },
    { icon: Heart, title: 'Aparência Rejuvenescida', desc: 'Suavização do aspecto cansado, linhas de expressão e uniformidade do tom.' }
  ];

  return (
    <section className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-brand-rose-dark font-bold">Saúde Cutânea</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark">
            Benefícios dos Tratamentos Faciais
          </h2>
          <p className="text-sm sm:text-base text-brand-taupe">
            Investir em cuidados periódicos transforma a textura, a longevidade e a beleza da sua pele.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {benefitsList.map((b, i) => {
            const IconComp = b.icon;
            return (
              <SpotlightCard 
                key={i}
                spotlightColor="rgba(200, 138, 131, 0.22)"
                className="p-6 rounded-2xl bg-brand-offwhite/80 border border-brand-champagne/40 hover:bg-white hover:border-brand-rose/40 hover:shadow-card transition-luxury"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-rose-soft flex items-center justify-center text-brand-rose-dark">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-dark">{b.title}</h3>
                  <p className="text-xs text-brand-taupe leading-relaxed">{b.desc}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
