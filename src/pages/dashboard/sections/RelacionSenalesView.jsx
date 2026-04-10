import React from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';

const GET_RELACION = gql`
  query {
    senales {
      id
      nombre
      muestras {
        n
        valor
      }
    }
  }
`;

const RelacionSenalesView = () => {
  const { loading, data } = useQuery(GET_RELACION);

  if (loading) return <p className="text-primary">Relacionando datos...</p>;

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">5. Señales y sus Muestras (Relación)</h2>
      <div className="space-y-4">
        {data.senales.slice(0, 10).map((s) => (
          <div key={s.id} className="bg-dark-secondary p-4 rounded-lg border-l-4 border-primary">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white font-bold">{s.nombre}</span>
              <span className="bg-dark-main px-3 py-1 rounded-full text-xs text-gray-400">ID: {s.id}</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {s.muestras.slice(0, 5).map((m, idx) => (
                <div key={idx} className="bg-dark-main p-2 rounded text-[10px] text-blue-300 font-mono">
                  n={m.n}: {m.valor.toFixed(3)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelacionSenalesView;