import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';

// Consulta para obtener todas las señales incluyendo el ID
const GET_SENALES_COMPLETO = gql`
  query GetSenalesCompleto {
    senales {
      id
      nombre
      tipo
      amplitud
      decaimiento
    }
  }
`;

const ListarSenalesView = () => {
  const { loading, error, data } = useQuery(GET_SENALES_COMPLETO);
  
  // Estado para la paginación
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; // Mostraremos 9 señales por página (grid 3x3)

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-gray-400 font-bold tracking-widest animate-pulse uppercase text-xs">Sincronizando registros...</p>
    </div>
  );

  if (error) return <p className="text-red-500 text-center py-10">Error: {error.message}</p>;

  // Lógica de Paginación
  const totalItems = data.senales.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data.senales.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll suave hacia arriba al cambiar de página
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Listado Maestro de Señales</h2>
          <p className="text-cyan-500 text-[10px] font-bold uppercase tracking-widest">Base de Datos PostgreSQL • Vista Paginada</p>
        </div>
        <div className="text-right">
          <p className="text-white font-mono font-bold text-xl">{totalItems}</p>
          <p className="text-gray-500 text-[9px] font-black uppercase">Total Registros</p>
        </div>
      </div>

      {/* Grid de Señales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentItems.map((s) => (
          <div 
            key={s.id} 
            className="bg-[#1a1b2e] p-6 rounded-2xl border border-gray-800 hover:border-primary/50 transition-all group relative overflow-hidden"
          >
            {/* Badge de ID */}
            <div className="absolute top-0 right-0 bg-primary/10 px-3 py-1 rounded-bl-xl border-b border-l border-gray-800">
              <span className="text-[10px] font-black text-primary font-mono">ID: {s.id}</span>
            </div>

            <h4 className="text-white font-black text-lg mb-4 truncate pr-10">{s.nombre}</h4>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 font-bold uppercase tracking-tighter">Tipo de Señal</span>
                <span className={`font-black uppercase ${s.tipo === 'continua' ? 'text-blue-400' : 'text-purple-400'}`}>
                  {s.tipo}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 font-bold uppercase tracking-tighter">Amplitud Máxima</span>
                <span className="text-white font-mono">{s.amplitud.toFixed(2)} V</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 font-bold uppercase tracking-tighter">Decaimiento</span>
                <span className="text-white font-mono">{s.decaimiento.toFixed(3)}</span>
              </div>
            </div>

            <div className="w-full h-[2px] bg-gray-800 mb-4">
              <div className="h-full bg-primary" style={{ width: `${(s.amplitud / 5) * 100}%` }}></div>
            </div>

            <button className="w-full py-2 bg-dark-main rounded-lg text-[10px] font-black text-gray-400 hover:text-white hover:bg-primary transition-all uppercase tracking-widest border border-gray-800">
              Ver Detalles Laplace
            </button>
          </div>
        ))}
      </div>

      {/* Controles de Paginación */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center space-y-4 pt-10 border-t border-gray-800">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => paginate(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-dark-secondary rounded-lg border border-gray-800 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ←
            </button>

            {/* Generación de números de página (limitado para no llenar la pantalla si hay muchas) */}
            {[...Array(totalPages)].map((_, i) => {
              const pageNum = i + 1;
              // Lógica para mostrar solo algunas páginas si hay demasiadas
              if (
                pageNum === 1 || 
                pageNum === totalPages || 
                (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNum}
                    onClick={() => paginate(pageNum)}
                    className={`w-10 h-10 rounded-lg border font-bold text-xs transition-all ${
                      currentPage === pageNum 
                        ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-110' 
                        : 'bg-dark-secondary border-gray-800 text-gray-500 hover:border-gray-600'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              }
              if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                return <span key={pageNum} className="text-gray-700">...</span>;
              }
              return null;
            })}

            <button 
              onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-dark-secondary rounded-lg border border-gray-800 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              →
            </button>
          </div>
          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.2em]">
            Página {currentPage} de {totalPages}
          </p>
        </div>
      )}
    </div>
  );
};

export default ListarSenalesView;
