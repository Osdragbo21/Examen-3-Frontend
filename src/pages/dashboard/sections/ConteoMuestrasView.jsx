import React from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';

const GET_DATA_PARA_CONTEO = gql`
  query {
    senales {
      id
      nombre
      muestras {
        id
      }
    }
  }
`;

const ConteoMuestrasView = () => {
  const { loading, data } = useQuery(GET_DATA_PARA_CONTEO);

  if (loading) return <div className="text-primary">Contando registros...</div>;

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">4. Inventario de Muestras por Señal</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data?.senales.map((s) => (
          <div key={s.id} className="bg-dark-secondary p-4 rounded-xl border border-gray-800">
            <h5 className="text-white font-medium text-sm truncate mb-2">{s.nombre}</h5>
            <div className="flex items-baseline space-x-1">
              <span className="text-primary font-black text-xl">{s.muestras.length}</span>
              <span className="text-[10px] text-gray-500">MUESTRAS</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConteoMuestrasView;
