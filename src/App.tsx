import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Differentials } from './components/Differentials';
import { HowItWorks } from './components/HowItWorks';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Benefits } from './components/Benefits';
import { FAQ } from './components/FAQ';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { ScrollToTop } from './components/ScrollToTop';
import { ClickSpark } from './components/ClickSpark';

export const App: React.FC = () => {
  return (
    <ClickSpark
      sparkColor="#B76E79"
      sparkSize={12}
      sparkRadius={28}
      sparkCount={10}
      duration={450}
      easing="ease-out"
    >
      <div className="min-h-screen bg-brand-offwhite text-brand-dark flex flex-col font-sans selection:bg-brand-rose/20 selection:text-brand-rose-dark">
        {/* Header Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-grow">
          <Hero />
          <About />
          <Services />
          <Differentials />
          <HowItWorks />
          <Gallery />
          <Testimonials />
          <Benefits />
          <FAQ />
          <CtaSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Utilities */}
        <FloatingWhatsapp />
        <ScrollToTop />
      </div>
    </ClickSpark>
  );
};

export default App;
