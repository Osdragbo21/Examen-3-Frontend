import React from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';

// Usamos la consulta base que sí funciona
const GET_DATA_PARA_ORDENAR = gql`
  query {
    senales {
      nombre
      muestras {
        id
        n
        valor
        timestamp
      }
    }
  }
`;

const MuestrasOrdenadasView = () => {
  const { loading, error, data } = useQuery(GET_DATA_PARA_ORDENAR);

  if (loading) return <div className="text-primary text-center py-20">Procesando magnitudes...</div>;
  if (error) return <div className="text-red-500 text-center py-20">Error: {error.message}</div>;

  // Lógica de procesamiento en Frontend: Aplanamos y ordenamos
  const todasLasMuestras = data?.senales.flatMap(s => 
    s.muestras.map(m => ({ ...m, senalNombre: s.nombre }))
  ) || [];

  const muestrasOrdenadas = [...todasLasMuestras]
    .sort((a, b) => b.valor - a.valor)
    .slice(0, 50);

  return (
    <div className="bg-dark-secondary rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-gray-800 flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">2. Muestras con mayor magnitud (Procesado en Cliente)</h2>
        <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full uppercase font-bold tracking-tighter">Top 50</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-dark-main/50 text-gray-500 text-xs uppercase">
              <th className="p-4 font-semibold">Señal</th>
              <th className="p-4 font-semibold">n</th>
              <th className="p-4 font-semibold text-right">Valor</th>
              <th className="p-4 font-semibold text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {muestrasOrdenadas.map((m, idx) => (
              <tr key={idx} className="hover:bg-dark-main/30 transition-colors">
                <td className="p-4 text-white font-medium">{m.senalNombre}</td>
                <td className="p-4 text-gray-300">{m.n}</td>
                <td className="p-4 text-right text-primary font-bold">{m.valor.toFixed(6)}</td>
                <td className="p-4 text-right text-gray-500 text-xs italic">{m.timestamp}ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MuestrasOrdenadasView;