import { useState } from "react";

/**
 * Hook para gerenciar estado de menus (mobile, dropdowns)
 */
export const useMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSistemasOpen, setIsSistemasOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleSistemas = () => setIsSistemasOpen(!isSistemasOpen);
  const closeSistemas = () => setIsSistemasOpen(false);

  return {
    isMenuOpen,
    setIsMenuOpen,
    toggleMenu,
    closeMenu,
    isSistemasOpen,
    setIsSistemasOpen,
    toggleSistemas,
    closeSistemas,
  };
};
