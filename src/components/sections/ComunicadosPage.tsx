import React from 'react';

const ComunicadosPage: React.FC = () => {
  // Placeholder de comunicados
  const comunicados = [
    { id: 1, title: 'Comunicado Importante', date: '2025-10-01' },
    { id: 2, title: 'Atualização de Serviços', date: '2025-10-10' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Comunicados</h2>
      <ul className="space-y-3">
        {comunicados.map((c) => (
          <li key={c.id} className="p-4 bg-gray-50 rounded-lg border">
            <div className="font-semibold">{c.title}</div>
            <div className="text-sm text-gray-500">{c.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComunicadosPage;
