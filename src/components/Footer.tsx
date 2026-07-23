import React from 'react';
import { MapPin, Phone, Clock, Heart, Share2 } from 'lucide-react';
import { ShinyText } from './ShinyText';

export const Footer: React.FC = () => {
  const whatsappUrl = "https://wa.me/5547988297967?text=Ol%C3%A1%20Michelle!%20Vim%20pelo%20site.";

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex flex-col">
              <span className="font-serif text-3xl font-medium tracking-wide">
                <ShinyText 
                  text="Michelle Bauler" 
                  color="#FFFFFF" 
                  shineColor="#E6D4C1" 
                  speed={2.5}
                />
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-brand-champagne font-sans font-semibold">
                Estética Facial • Joinville SC
              </span>
            </a>

            <p className="text-xs text-gray-400 leading-relaxed pr-4">
              Especialista em estética facial em Joinville. Atendimento humanizado, técnicas precisas e resultados naturais para realçar o viço e a saúde da sua pele.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-rose transition-colors flex items-center justify-center text-white"
                aria-label="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-bold text-brand-champagne uppercase tracking-wider">
              Contato & Localização
            </h4>

            <ul className="space-y-3 text-xs text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-rose shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Endereço:</p>
                  <p>Rua Urussanga, 1459 - Bucarein</p>
                  <p>Joinville - SC, 89202-401</p>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-rose shrink-0" />
                <div>
                  <p className="font-semibold text-white">WhatsApp / Telefone:</p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-rose transition-colors">
                    (47) 98829-7967
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-rose shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Horário de Atendimento:</p>
                  <p>Segunda a Sexta: 08:30 às 19:00</p>
                  <p>Sábados: Com horário pré-agendado</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-lg font-bold text-brand-champagne uppercase tracking-wider">
              Localização em Joinville
            </h4>

            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg h-44 w-full">
              <iframe
                title="Localização Michelle Bauler Estética Facial em Joinville SC"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.118239088461!2d-48.84752842377312!3d-26.319488377004467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94deaf60d80aa647%3A0x6b8f7ec4ebef2f34!2sR.%20Urussanga%2C%201459%20-%20Bucarein%2C%20Joinville%20-%20SC%2C%2089202-401!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Michelle Bauler Estética Facial. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Desenvolvido com <Heart className="w-3.5 h-3.5 text-brand-rose fill-current" /> para Joinville - SC
          </p>
        </div>

      </div>
    </footer>
  );
};
