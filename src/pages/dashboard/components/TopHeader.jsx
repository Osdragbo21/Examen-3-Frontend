import React from 'react';

const TopHeader = ({ title }) => {
  return (
    <header className="flex justify-between items-center mb-10">
      <div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">{title}</h1>
        <div className="flex items-center mt-2 text-gray-500 text-sm">
          <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2"></span>
          Conectado a PostgreSQL: examen_senales_laplace
        </div>
      </div>
      
      <div className="flex space-x-4">
        <button className="p-2 bg-dark-secondary rounded-lg border border-gray-800 hover:border-gray-600 transition-colors">
          🔔
        </button>
        <button className="p-2 bg-dark-secondary rounded-lg border border-gray-800 hover:border-gray-600 transition-colors">
          ⚙️
        </button>
      </div>
    </header>
  );
};

export default TopHeader;