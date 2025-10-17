import React from "react";

const CompaniesCarouselContinuous = ({ companies }) => {
  return (
    <div className="relative overflow-hidden py-8">
      <div className="flex animate-scroll">
        {/* Duplicar para efeito contínuo */}
        {[...companies, ...companies].map((company, index) => (
          <div
            key={index}
            className="flex-shrink-0 mx-4 w-64 bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-center h-32 mb-4">
              <img
                src={company.logo}
                alt={company.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              {company.name}
            </h3>
            <p className="text-gray-600 text-center text-sm">
              {company.sector}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompaniesCarouselContinuous;
