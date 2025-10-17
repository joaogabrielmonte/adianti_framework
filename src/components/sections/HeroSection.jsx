import React from 'react';
import { useNavigation } from '../../hooks';
import { sections } from '../../constants';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import SustainableSection from './SustainableSection';

const HeroSection = () => {
  const { scrollToSection } = useNavigation();

  return (
    <section
      id={sections.home}
      className="relative min-h-screen flex items-center justify-center text-center"
    >
      {/* Fundo verde ocupando 100% */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-200 via-green-400 to-green-800" />
      <div className="absolute inset-0 bg-black/20" />

      {/* Conteúdo centralizado */}
      <div className="relative w-full px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-white">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
            MAIS DE 35 ANOS DE UMA POLÍTICA DE <br />
            <SustainableSection />
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-green-100 leading-relaxed">
            Uma empresa familiar que respeita o meio ambiente e as futuras
            gerações, oferecendo soluções sustentáveis e tecnológicas para o
            descarte responsável de resíduos.
          </p>

          {/* Botões centralizados */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection(sections.servicos)}
              variant="primary"
              size="lg"
              className="px-8 py-4"
            >
              Nossos Serviços
              <Icon name="ArrowRight" size={20} className="ml-2" />
            </Button>
            <Button
              onClick={() => scrollToSection(sections.contato)}
              variant="secondary"
              size="lg"
              className="px-8 py-4"
            >
              Entre em Contato
            </Button>
          </div>
        </div>
      </div>

      {/* Ícone de scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Icon name="ChevronDown" size={32} className="text-white" />
      </div>
    </section>
  );
};

export default HeroSection;