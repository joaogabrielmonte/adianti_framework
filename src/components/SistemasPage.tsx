import React from 'react';
import { sistemas } from '@/constants/sistemas';
import { Button } from '@/components/ui/Button';
import { ExternalLink } from 'lucide-react';

const SistemasPage: React.FC = () => {
  const handleSystemClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nossos <span className="text-locar-green">Sistemas</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Acesse nossos sistemas integrados para gestão completa de processos
            e serviços ambientais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sistemas.map((sistema, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="text-center">
                <img
                  src={sistema.image}
                  alt={sistema.name}
                  className="w-20 h-20 mx-auto mb-6 object-contain"
                />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {sistema.name}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {sistema.desc}
                </p>
                <Button
                  onClick={() => handleSystemClick(sistema.url)}
                  className="w-full"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Acessar Sistema
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SistemasPage;