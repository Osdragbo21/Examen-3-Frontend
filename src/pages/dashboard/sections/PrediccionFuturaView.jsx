import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';

const PrediccionFuturaView = () => {
  const [factorS, setFactorS] = useState(0.12);

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-2">6. Predicción Futura</h2>
      <p className="text-gray-400 mb-8 italic text-sm">Cálculo basado en factor de suavizado exponencial (Laplace).</p>
      
      <div className="bg-dark-secondary p-8 rounded-2xl border border-gray-800 max-w-2xl">
        <label className="block text-sm text-gray-500 uppercase mb-4">Ajuste de Factor Laplace (s):</label>
        <input 
          type="range" min="0.01" max="1" step="0.01" value={factorS}
          onChange={(e) => setFactorS(e.target.value)}
          className="w-full h-2 bg-dark-main rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between mt-2 text-primary font-bold">
          <span>0.01</span>
          <span className="text-2xl">{factorS}</span>
          <span>1.00</span>
        </div>

        <div className="mt-10 p-6 bg-primary/10 rounded-xl border border-primary/20">
          <h4 className="text-white font-bold mb-2">Alpha Estimado (α = e⁻ˢ):</h4>
          <p className="text-4xl text-primary font-mono">{Math.exp(-factorS).toFixed(4)}</p>
        </div>
      </div>
    </div>
  );
};

export default PrediccionFuturaView;