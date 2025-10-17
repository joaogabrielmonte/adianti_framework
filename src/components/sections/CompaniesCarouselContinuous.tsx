import React from 'react';

const CompaniesCarouselContinuous: React.FC = () => {
  const companies = [
    { name: 'Locar Gestão', logo: '/images/locar.png' },
    { name: 'I9 Paulista', logo: '/images/logo-i9.png' },
    { name: 'GTR Ambiental', logo: '/images/logo-gtr.png' },
  ];

  return (
    <div className="overflow-hidden">
      <div className="flex gap-10 animate-[scroll_20s_linear_infinite]">
        {companies.concat(companies).map((c, idx) => (
          <div key={idx} className="flex items-center gap-3 opacity-80 hover:opacity-100 transition">
            <img src={c.logo} alt={c.name} className="h-12 object-contain" />
            <span className="text-gray-600 text-sm">{c.name}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default CompaniesCarouselContinuous;
