import { useState, useEffect } from 'react';

/**
 * Hook para gerenciar estado de scroll da página
 * @returns {Object} Objeto com estado de scroll e função para verificar se está scrolled
 */
export const useScroll = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { isScrolled };
};