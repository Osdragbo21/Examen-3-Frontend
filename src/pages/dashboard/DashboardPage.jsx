import React, { useMemo } from 'react';
import Sidebar from './components/Sidebar';
import { useDashboard } from './hooks/useDashboard';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';
import LaplaceChart from './components/LaplaceChart';

// Importación de las vistas de sección
import ListarSenalesView from './sections/ListarSenalesView';
import MuestrasOrdenadasView from './sections/MuestrasOrdenadasView';
import PromedioValoresView from './sections/PromedioValoresView';
import ConteoMuestrasView from './sections/ConteoMuestrasView';
import RelacionSenalesView from './sections/RelacionSenalesView';
import PrediccionFuturaView from './sections/PrediccionFuturaView';
import EstimacionLaplaceView from './sections/EstimacionLaplaceView';

// Consulta para traer TODAS las señales y muestras (Análisis Masivo)
const GET_DATA_COMPLETA = gql`
  query GetDataCompleta {
    senales {
      id
      amplitud
      muestras {
        valor
      }
    }
  }
`;

const DashboardPage = () => {
  const { activeTab, setActiveTab, menuItems } = useDashboard();
  const { loading, error, data } = useQuery(GET_DATA_COMPLETA);

  // Procesamiento pesado memorizado para evitar recálculos innecesarios
  const stats = useMemo(() => {
    if (!data?.senales) return { promedio: 0, maximo: 0, totalMuestras: 0 };

    let sumaAmplitudes = 0;
    let valorMaximo = 0;
    let contadorMuestras = 0;

    data.senales.forEach(senal => {
      sumaAmplitudes += senal.amplitud;
      senal.muestras.forEach(m => {
        contadorMuestras++;
        if (m.valor > valorMaximo) valorMaximo = m.valor;
      });
    });

    return {
      promedio: sumaAmplitudes / data.senales.length,
      maximo: valorMaximo,
      totalMuestras: contadorMuestras
    };
  }, [data]);

  const renderContent = () => {
    if (loading && activeTab === 'inicio') {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-400 font-bold animate-pulse">PROCESANDO 100,000 REGISTROS...</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'inicio':
        return (
          <div className="space-y-10 animate-in fade-in duration-700">
            <div>
              <h1 className="text-white text-3xl font-black tracking-tighter uppercase">Análisis de Sistema (Total BD)</h1>
              <p className="text-primary text-[10px] font-black uppercase mt-1 tracking-widest">
                Motor de Procesamiento Activo • {stats.totalMuestras.toLocaleString()} Muestras
              </p>
            </div>

            {/* KPIs con datos de TODA la base de datos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-dark-secondary p-8 rounded-2xl border border-gray-800 border-t-4 border-t-primary shadow-xl transition-transform hover:scale-[1.02]">
                <p className="text-gray-500 text-[10px] font-black uppercase mb-2 tracking-widest">Promedio de Amplitud (Global)</p>
                <div className="flex items-baseline space-x-2">
                  <p className="text-white text-4xl font-black tracking-tighter">{stats.promedio.toFixed(4)}</p>
                  <span className="text-primary text-xs font-bold font-mono">V</span>
                </div>
              </div>
              <div className="bg-dark-secondary p-8 rounded-2xl border border-gray-800 border-t-4 border-t-pink-500 shadow-xl transition-transform hover:scale-[1.02]">
                <p className="text-gray-500 text-[10px] font-black uppercase mb-2 tracking-widest">Valor Pico Detectado (Max)</p>
                <div className="flex items-baseline space-x-2">
                  <p className="text-white text-4xl font-black tracking-tighter">{stats.maximo.toFixed(4)}</p>
                  <span className="text-pink-500 text-xs font-bold font-mono">peak</span>
                </div>
              </div>
            </div>

            {/* Gráfica de tendencia real */}
            <LaplaceChart dataSenales={data?.senales} />
          </div>
        );
      case 'listar': return <ListarSenalesView />;
      case 'ordenar': return <MuestrasOrdenadasView />;
      case 'promedio': return <PromedioValoresView />;
      case 'conteo': return <ConteoMuestrasView />;
      case 'relacion': return <RelacionSenalesView />;
      case 'prediccion': return <PrediccionFuturaView />;
      case 'laplace': return <EstimacionLaplaceView />;
      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-dark-main">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} menuItems={menuItems} />
      <main className="flex-grow p-12 overflow-y-auto h-screen custom-scrollbar">
        <div className="max-w-6xl mx-auto">
          {error ? (
            <div className="bg-red-500/10 p-10 rounded-2xl border border-red-500/20 text-center">
              <p className="text-red-500 font-bold">Error de conexión con PostgreSQL</p>
              <p className="text-gray-500 text-sm mt-2">{error.message}</p>
            </div>
          ) : renderContent()}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
