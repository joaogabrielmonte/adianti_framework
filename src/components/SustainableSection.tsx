import React, { useState, useEffect } from 'react';

const SustainableSection: React.FC = () => {
  const words = ['SUSTENTABILIDADE', 'INOVAÇÃO', 'RESPONSABILIDADE'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="text-green-300 transition-all duration-500">
      {words[currentWordIndex]}
    </span>
  );
};

export default SustainableSection;