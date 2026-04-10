import React from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';

const GET_DATA_PARA_PROMEDIO = gql`
  query {
    senales {
      tipo
      muestras {
        valor
      }
    }
  }
`;

const PromedioValoresView = () => {
  const { loading, error, data } = useQuery(GET_DATA_PARA_PROMEDIO);

  if (loading) return <div className="text-primary text-center">Calculando estadísticas...</div>;
  if (error) return <div className="text-red-500">Error: {error.message}</div>;

  // Calculamos promedios en Frontend
  const calculos = data?.senales.reduce((acc, s) => {
    if (!acc[s.tipo]) acc[s.tipo] = { suma: 0, count: 0 };
    s.muestras.forEach(m => {
      acc[s.tipo].suma += m.valor;
      acc[s.tipo].count += 1;
    });
    return acc;
  }, {});

  const resultados = Object.keys(calculos || {}).map(tipo => ({
    tipo,
    promedio: calculos[tipo].suma / calculos[tipo].count,
    total: calculos[tipo].count
  }));

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-white">3. Promedios por Tipo de Señal</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {resultados.map((res) => (
          <div key={res.tipo} className="bg-dark-secondary p-8 rounded-3xl border border-gray-800 flex flex-col items-center text-center">
            <h4 className="text-gray-500 uppercase tracking-widest text-sm mb-2 font-bold">{res.tipo}</h4>
            <div className="text-5xl font-black text-white mb-4">
              {res.promedio.toFixed(5)}
            </div>
            <p className="text-gray-400 text-sm">Muestras analizadas: {res.total.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromedioValoresView;
