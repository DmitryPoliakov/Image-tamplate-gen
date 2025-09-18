
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 text-center">
      <h1 className="text-4xl font-bold text-white tracking-tight">
        AI Image <span className="text-purple-400">Template Generator</span>
      </h1>
      <p className="mt-2 text-lg text-gray-400">Создайте потрясающие изображения за несколько кликов</p>
    </header>
  );
};

export default Header;
