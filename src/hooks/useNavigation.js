import { useState, useEffect } from 'react';

/**
 * Hook para gerenciar navegação e seções ativas
 * @returns {Object} Objeto com estado de navegação e funções para controlar
 */
export const useNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isSistemasOpen, setIsSistemasOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSistemas = () => {
    setIsSistemasOpen(!isSistemasOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const closeSistemas = () => {
    setIsSistemasOpen(false);
  };

  return {
    isMenuOpen,
    activeSection,
    isSistemasOpen,
    scrollToSection,
    toggleMenu,
    toggleSistemas,
    closeMenu,
    closeSistemas,
    setActiveSection,
  };
};