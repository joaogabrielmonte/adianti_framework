import React from 'react';
import { useNavigation, useExternalLinks } from '../../hooks';
import { navigationItems, externalLinks } from '../../constants';
import { SistemasDropdown } from '../ui';
import Button from '../ui/Button';
import Icon from '../ui/Icon';

const Header = () => {
  const {
    isMenuOpen,
    activeSection,
    isSistemasOpen,
    scrollToSection,
    toggleMenu,
    toggleSistemas,
    closeMenu,
    closeSistemas,
  } = useNavigation();

  const { openVagas } = useExternalLinks(externalLinks);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-16.5 h-16.5 flex items-center justify-center">
              <img
                src="/images/locar.png"
                alt="Logo Locar"
                className="w-20 h-20 md:w-20 md:h-20 object-contain"
              />
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm font-medium transition-colors capitalize ${
                  activeSection === item
                    ? "text-green-600"
                    : "text-gray-700 hover:text-green-600"
                }`}
              >
                {item === "meio-ambiente"
                  ? "Meio Ambiente"
                  : item === "servicos"
                  ? "Serviços"
                  : item}
              </button>
            ))}

            {/* Botões Sistemas e Vagas */}
            <div className="flex items-center space-x-2">
              <SistemasDropdown
                isOpen={isSistemasOpen}
                onToggle={toggleSistemas}
                onClose={closeSistemas}
              />

              <Button
                onClick={openVagas}
                variant="primary"
                size="sm"
                className="flex items-center"
              >
                <Icon name="Briefcase" size={16} className="mr-2" />
                Vagas
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-4">
            {navigationItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:text-green-600 capitalize"
              >
                {item === "meio-ambiente"
                  ? "Meio Ambiente"
                  : item === "servicos"
                  ? "Serviços"
                  : item}
              </button>
            ))}
            <div className="pt-4 space-y-2">
              <Button
                onClick={() => {
                  toggleSistemas();
                  closeMenu();
                }}
                variant="ghost"
                className="w-full justify-start"
              >
                <Icon name="LogIn" size={16} className="mr-2" />
                Sistemas
              </Button>
              <Button
                onClick={openVagas}
                variant="primary"
                className="w-full justify-start"
              >
                <Icon name="Briefcase" size={16} className="mr-2" />
                Vagas
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;