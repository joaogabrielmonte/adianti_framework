import React from 'react';

const SistemasPage: React.FC = () => {
  const sistemas = [
    {
      name: 'GirosPlus',
      url: 'https://sistemas.locar.srv.br/girosplus',
      image: '/images/sistemas/sistema-giros.png',
      desc: 'Gestão integrada de processos e serviços.',
    },
    {
      name: 'Censo RH',
      url: 'https://sistemas.locar.srv.br/censo',
      image: '/images/sistemas/censo-Rh.png',
      desc: 'Acompanhamento de colaboradores e dados de RH.',
    },
    {
      name: 'Locar Universidade',
      url: 'https://universidade-corporativa-grupo-locar.memberkit.com.br',
      image: '/images/sistemas/locar-universidade.png',
      desc: 'Plataforma de treinamentos e capacitação online.',
    },
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Sistemas</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {sistemas.map((s) => (
            <button
              key={s.name}
              onClick={() => window.open(s.url, '_blank')}
              className="bg-white rounded-xl p-4 border hover:shadow-md text-left"
            >
              <img src={s.image} alt={s.name} className="w-16 h-16 object-contain mb-3" />
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-gray-600">{s.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SistemasPage;
