import React from 'react';
import { sistemas } from '../../constants';
import Icon from './Icon';

const SistemasDropdown = ({ isOpen, onToggle, onClose }) => {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center px-4 py-2 text-sm font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
      >
        Sistemas
        <Icon
          name="ChevronDown"
          size={16}
          className={`ml-2 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-gray-200 z-50">
          <div className="p-4 grid grid-cols-1 gap-4">
            {sistemas.map((sistema, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  window.open(sistema.url, "_blank");
                  onClose();
                }}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors"
              >
                <img
                  src={sistema.image}
                  alt={sistema.name}
                  className="w-10 h-10 object-contain"
                />
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-700">
                    {sistema.name}
                  </p>
                  <p className="text-xs text-gray-500">{sistema.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SistemasDropdown;