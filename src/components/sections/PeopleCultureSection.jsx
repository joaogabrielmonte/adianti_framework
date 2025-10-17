import React from 'react';
import { useExternalLinks } from '../../hooks';
import { externalLinks, sections } from '../../constants';
import Button from '../ui/Button';
import Icon from '../ui/Icon';

const PeopleCultureSection = () => {
  const { openVagas } = useExternalLinks(externalLinks);

  const cultureItems = [
    {
      icon: "Users",
      title: "Equipe Especializada",
      description: "Profissionais qualificados e em constante capacitação técnica.",
    },
    {
      icon: "Shield",
      title: "Segurança em Primeiro",
      description: "Protocolos rigorosos de segurança e saúde ocupacional.",
    },
    {
      icon: "CheckCircle",
      title: "Certificações",
      description: "Equipe certificada pelos principais órgãos ambientais.",
    },
  ];

  return (
    <section id={sections.pessoasCultura} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pessoas & <span style={{ color: "#c3cd86" }}>Cultura</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nossa equipe é nosso maior patrimônio. Investimos no
            desenvolvimento profissional e pessoal de cada colaborador,
            criando um ambiente de trabalho inclusivo e inovador.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cultureItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all"
            >
              <Icon name={item.icon} size={64} className="mx-auto mb-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            onClick={openVagas}
            variant="primary"
            size="lg"
            className="px-8 py-4"
          >
            <Icon name="Briefcase" size={20} className="mr-2" />
            Ver Vagas Disponíveis
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PeopleCultureSection;