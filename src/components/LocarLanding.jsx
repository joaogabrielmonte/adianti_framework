import React from 'react';
import { useScroll } from '../hooks';
import { sections } from '../constants';
import Header from './layout/Header';
import Footer from './layout/Footer';
import HeroSection from './sections/HeroSection';
import GrupoSection from './sections/GrupoSection';
import ServicesSection from './sections/ServicesSection';
import EnvironmentSection from './sections/EnvironmentSection';
import PeopleCultureSection from './sections/PeopleCultureSection';
import ContactSection from './sections/ContactSection';
import ComunicadosPage from './ComunicadosPage';

const LocarLanding = () => {
  const { isScrolled } = useScroll();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <HeroSection />
      
      <GrupoSection />
      
      <ServicesSection />
      
      <EnvironmentSection />
      
      <PeopleCultureSection />
      
      <section id={sections.comunicados} className="py-4 bg-white">
        <ComunicadosPage />
      </section>
      
      <ContactSection />
      
      <Footer />
    </div>
  );
};

export default LocarLanding;