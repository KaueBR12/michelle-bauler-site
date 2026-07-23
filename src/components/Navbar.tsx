import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsappIcon } from './WhatsappIcon';
import { ShinyText } from './ShinyText';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Tratamentos', href: '#tratamentos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'FAQ', href: '#faq' },
  ];

  const whatsappUrl = "https://wa.me/5547988297967?text=Ol%C3%A1%20Michelle!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20facial.";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-brand-champagne/60' 
        : 'bg-brand-offwhite/90 backdrop-blur-sm py-4 sm:py-5 border-b border-brand-champagne/30'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo with ShinyText */}
        <a href="#" className="flex flex-col group">
          <span className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">
            <ShinyText 
              text="Michelle Bauler" 
              color="#2A2624" 
              shineColor="#C88A83" 
              speed={2.5}
            />
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase text-brand-rose font-sans font-bold -mt-0.5 sm:-mt-1">
            Estética Facial • Joinville SC
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-brand-dark font-medium hover:text-brand-rose-dark transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-rose-dark after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button Desktop */}
        <div className="hidden sm:flex items-center space-x-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-rose inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white gap-2 shadow-sm"
          >
            <WhatsappIcon className="w-4 h-4 text-white" />
            <span>Agendar Avaliação</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-full text-brand-dark hover:bg-brand-rose-soft active:bg-brand-rose/20 focus:outline-none transition-colors border border-brand-champagne/80"
            aria-label="Alternar menu de navegação"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-brand-rose-dark" /> : <Menu className="w-6 h-6 text-brand-dark" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[61px] sm:top-[73px] bg-brand-dark/40 backdrop-blur-sm z-40 animate-fadeIn" onClick={() => setMobileMenuOpen(false)}>
          <div 
            className="bg-white/98 backdrop-blur-2xl border-b border-brand-champagne px-6 pt-5 pb-8 space-y-3 shadow-2xl animate-scaleUp max-h-[85vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="space-y-1 divide-y divide-brand-champagne/30">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base sm:text-lg text-brand-dark font-serif font-bold py-3 hover:text-brand-rose-dark active:text-brand-rose-dark transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-brand-rose/50 text-xs">→</span>
                </a>
              ))}
            </div>

            <div className="pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary-rose w-full flex items-center justify-center px-6 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white gap-2.5 shadow-lg active:scale-[0.99]"
              >
                <WhatsappIcon className="w-5 h-5 text-white" />
                <span>Agendar Avaliação no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
