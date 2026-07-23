import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { ImageBadge } from './ImageBadge';

interface GalleryItem {
  id: number;
  category: 'ambiente' | 'atendimento' | 'procedimentos' | 'antes-depois';
  title: string;
  subtitle: string;
  image: string;
}

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('todos');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      category: 'ambiente',
      title: 'Espaço de Atendimento',
      subtitle: 'Ambiente climatizado, silencioso e acolhedor em Joinville',
      image: '/images/clinic.png'
    },
    {
      id: 2,
      category: 'procedimentos',
      title: 'Limpeza de Pele com LED',
      subtitle: 'Extração delicada com protocolo de biossegurança',
      image: '/images/treatment.png'
    },
    {
      id: 3,
      category: 'atendimento',
      title: 'Avaliação Personalizada',
      subtitle: 'Consulta dedicada a entender cada detalhe da pele',
      image: '/images/michelle.png'
    },
    {
      id: 4,
      category: 'antes-depois',
      title: 'Revitalização & Glow',
      subtitle: 'Resultado imediato pós-hidratação com viço natural',
      image: '/images/hero.png'
    },
    {
      id: 5,
      category: 'procedimentos',
      title: 'Máscara Hidroplástica',
      subtitle: 'Finalização luxuosa para selar princípios ativos',
      image: '/images/treatment.png'
    },
    {
      id: 6,
      category: 'ambiente',
      title: 'Recepção & Detalhes',
      subtitle: 'Sofisticação e conforto em cada canto da clínica',
      image: '/images/clinic.png'
    }
  ];

  const filteredItems = activeFilter === 'todos' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="galeria" className="py-20 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-brand-rose-dark font-bold">Registro Visual</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark">
            Galeria & Experiência
          </h2>
          <p className="text-sm sm:text-base text-brand-taupe">
            Conheça a atmosfera relaxante do nosso consultório e o padrão dos tratamentos faciais.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          {[
            { id: 'todos', label: 'Todos' },
            { id: 'ambiente', label: 'Ambiente' },
            { id: 'atendimento', label: 'Atendimento' },
            { id: 'procedimentos', label: 'Procedimentos' },
            { id: 'antes-depois', label: 'Antes e Depois' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                activeFilter === tab.id
                  ? 'bg-brand-rose-dark text-white shadow-md'
                  : 'bg-brand-offwhite text-brand-taupe hover:text-brand-dark hover:bg-brand-nude-light'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group cursor-pointer rounded-2xl overflow-hidden shadow-card border border-brand-champagne/40 relative bg-brand-offwhite"
            >
              <div className="aspect-[4/3] w-full relative">
                <ImageBadge
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full"
                  badgePosition="top-right"
                  badgeText="Fotos Ilustrativas"
                />

                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white">
                  <div className="flex justify-end">
                    <div className="w-9 h-9 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-white/80">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setLightboxImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-brand-champagne"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <ImageBadge
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full h-full"
                badgePosition="top-right"
                badgeText="Fotos Ilustrativas"
              />
            </div>

            <div className="p-6 bg-white">
              <h3 className="font-serif text-2xl font-bold text-brand-dark">{lightboxImage.title}</h3>
              <p className="text-sm text-brand-taupe mt-1">{lightboxImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
