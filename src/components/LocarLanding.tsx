import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { GroupSection } from '@/components/sections/GroupSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { EnvironmentSection } from '@/components/sections/EnvironmentSection';
import { PeopleCultureSection } from '@/components/sections/PeopleCultureSection';
import { ContactSection } from '@/components/sections/ContactSection';
import ComunicadosPage from '@/components/ComunicadosPage';
import { useScrollSpy } from '@/hooks/useScrollSpy';

const LocarLanding: React.FC = () => {
  const { activeSection, isScrolled, scrollToSection } = useScrollSpy();

  return (
    <div className="min-h-screen bg-white">
      <Navigation
        activeSection={activeSection}
        isScrolled={isScrolled}
        onScrollToSection={scrollToSection}
      />

      <HeroSection onScrollToSection={scrollToSection} />
      <GroupSection />
      <ServicesSection />
      <EnvironmentSection />
      <PeopleCultureSection />
      
      {/* Comunicados Section */}
      <section id="comunicados" className="py-4 bg-white">
        <ComunicadosPage />
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default LocarLanding;