import React from 'react';
import { Company } from '@/types';

interface CompaniesCarouselContinuousProps {
  companies: Company[];
}

const CompaniesCarouselContinuous: React.FC<CompaniesCarouselContinuousProps> = ({
  companies,
}) => {
  return (
    <div className="overflow-hidden">
      <div className="flex animate-scroll space-x-8">
        {[...companies, ...companies].map((company, index) => (
          <div
            key={index}
            className="flex-shrink-0 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all min-w-[300px]"
          >
            <div className="text-center">
              <img
                src={company.logo}
                alt={company.name}
                className="w-20 h-20 mx-auto mb-4 object-contain"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {company.name}
              </h3>
              <p className="text-gray-600">{company.sector}</p>
              <div
                className="w-full h-1 rounded-full mt-4"
                style={{ backgroundColor: company.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompaniesCarouselContinuous;