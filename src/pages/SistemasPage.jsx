import React from "react";
import { sistemas } from "../constants/data";

const SistemasPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nossos <span style={{ color: "#038242" }}>Sistemas</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Acesse nossos sistemas e plataformas de gestão.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {sistemas.map((sistema, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all cursor-pointer"
              onClick={() => window.open(sistema.url, "_blank")}
            >
              <div className="flex items-center justify-center h-32 mb-6">
                <img
                  src={sistema.image}
                  alt={sistema.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
                {sistema.name}
              </h3>
              <p className="text-gray-600 text-center">{sistema.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SistemasPage;
