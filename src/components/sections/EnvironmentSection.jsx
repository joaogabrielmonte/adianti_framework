import React from 'react';
import { sections } from '../../constants';
import Icon from '../ui/Icon';

const EnvironmentSection = () => {
  const stats = [
    { value: "15+", label: "Anos de Experiência" },
    { value: "1000+", label: "Empresas Atendidas" },
    { value: "99%", label: "Destinação Adequada" },
    { value: "24/7", label: "Suporte Emergencial" },
  ];

  return (
    <section
      id={sections.meioAmbiente}
      className="py-20 bg-gradient-to-r from-green-600 to-green-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Compromisso com o{" "}
              <span className="text-green-300">Meio Ambiente</span>
            </h2>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Nossa missão é proteger o meio ambiente através de práticas
              sustentáveis e inovação tecnológica, garantindo um futuro melhor
              para as próximas gerações.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-green-300 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-green-100">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-96 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center">
              <Icon name="Leaf" size={128} className="text-green-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnvironmentSection;