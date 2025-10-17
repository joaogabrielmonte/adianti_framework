import React from 'react';
import { services } from '../../constants';
import { sections } from '../../constants';
import Icon from '../ui/Icon';

const ServicesSection = () => {
  return (
    <section id={sections.servicos} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nossos <span style={{ color: "#038242" }}>Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções completas para gestão responsável de resíduos com
            tecnologia avançada e equipe especializada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center text-white mb-6">
                <Icon name={service.icon} size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {service.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center">
                    <Icon name="CheckCircle" size={20} className="text-green-600 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;