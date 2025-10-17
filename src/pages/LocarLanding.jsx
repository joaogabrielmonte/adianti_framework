import React from "react";
import { useScroll } from "../hooks/useScroll";
import { useMenu } from "../hooks/useMenu";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import GroupSection from "../components/sections/GroupSection";
import ServicesSection from "../components/sections/ServicesSection";
import EnvironmentSection from "../components/sections/EnvironmentSection";
import PeopleCultureSection from "../components/sections/PeopleCultureSection";
import ContactSection from "../components/sections/ContactSection";
import ComunicadosPage from "../components/common/ComunicadosPage";

const LocarLanding = () => {
  const { isScrolled, activeSection, setActiveSection, scrollToSection } = useScroll();
  const {
    isMenuOpen,
    setIsMenuOpen,
    isSistemasOpen,
    setIsSistemasOpen,
  } = useMenu();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation
        isScrolled={isScrolled}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        isSistemasOpen={isSistemasOpen}
        setIsSistemasOpen={setIsSistemasOpen}
      />

      {/* Hero Section */}
      <HeroSection scrollToSection={scrollToSection} />

      {/* Group Section */}
      <GroupSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Environment Section */}
      <EnvironmentSection />

      {/* People & Culture Section */}
      <PeopleCultureSection />

      {/* Comunicados Section */}
      <section id="comunicados" className="py-4 bg-white">
        <ComunicadosPage />
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LocarLanding;
