import React from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';

// Si la tabla resultados_laplace aún no tiene resolver, consultamos senales para mostrar estructura
const GET_ESTIMACIONES_FALLBACK = gql`
  query {
    senales {
      id
      nombre
      amplitud
      decaimiento
    }
  }
`;

const EstimacionLaplaceView = () => {
  const { loading, data } = useQuery(GET_ESTIMACIONES_FALLBACK);

  if (loading) return <div className="text-primary">Consultando dominio de Laplace...</div>;

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">7. Estimaciones Calculadas</h2>
      <div className="grid grid-cols-1 gap-4">
        {data?.senales.slice(0, 10).map((s) => (
          <div key={s.id} className="bg-dark-secondary p-6 rounded-2xl border border-gray-800 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold text-xl">L</div>
              <div>
                <h4 className="text-white font-bold">{s.nombre}</h4>
                <p className="text-xs text-gray-500">Parámetro s: 0.12</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase font-black">Resultado Z</p>
              <p className="text-primary font-black text-2xl">{(s.amplitud * Math.exp(-0.12)).toFixed(4)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EstimacionLaplaceView;
