import React from 'react';
import { FileText } from 'lucide-react';

const ComunicadosPage: React.FC = () => {
  const comunicados = [
    {
      id: 1,
      title: 'Novo Sistema de Coleta Seletiva',
      date: '2024-01-15',
      summary: 'Implementação de novo sistema de coleta seletiva em parceria com prefeituras locais.',
    },
    {
      id: 2,
      title: 'Certificação ISO 14001',
      date: '2024-01-10',
      summary: 'Renovação da certificação ISO 14001 para gestão ambiental.',
    },
    {
      id: 3,
      title: 'Expansão de Serviços',
      date: '2024-01-05',
      summary: 'Ampliação dos serviços para novas regiões metropolitanas.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Comunicados <span className="text-locar-green">Recentes</span>
        </h2>
        <p className="text-lg text-gray-600">
          Fique por dentro das novidades e atualizações da Locar
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {comunicados.map((comunicado) => (
          <div
            key={comunicado.id}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {comunicado.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">
                  {new Date(comunicado.date).toLocaleDateString('pt-BR')}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {comunicado.summary}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComunicadosPage;