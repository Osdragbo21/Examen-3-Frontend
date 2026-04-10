import React, { useMemo } from 'react';

/**
 * Gráfica de comportamiento que analiza el promedio de TODAS las señales
 * para generar una curva de tendencia global y su predicción.
 */
const LaplaceChart = ({ dataSenales }) => {
  
  // Procesamos la "Señal Promedio" basada en el total de la base de datos
  const trendPoints = useMemo(() => {
    if (!dataSenales || dataSenales.length === 0) return [];

    const numSenales = dataSenales.length;
    const numMuestras = dataSenales[0].muestras.length;

    // Calculamos el promedio de los últimos 3 puntos de todas las señales
    const getAvgAt = (indexFromEnd) => {
      let sum = 0;
      dataSenales.forEach(s => {
        sum += s.muestras[numMuestras - 1 - indexFromEnd].valor;
      });
      return sum / numSenales;
    };

    const v0 = getAvgAt(0); // t(0)
    const v1 = getAvgAt(1); // t-1
    const v2 = getAvgAt(2); // t-2

    // Predicción Laplace basada en el promedio global (alpha = e^-0.12)
    const alpha = Math.exp(-0.12);
    const vPred = (alpha * v0) + ((1 - alpha) * v1);

    // Escalamiento SVG (0 a 180)
    const scaleY = (v) => 180 - (v * 40);

    return [
      { label: 't-2', val: v2, x: 50, y: scaleY(v2) },
      { label: 't-1', val: v1, x: 250, y: scaleY(v1) },
      { label: 't(0)', val: v0, x: 450, y: scaleY(v0) },
      { label: 'PRED', val: vPred, x: 650, y: scaleY(vPred) },
    ];
  }, [dataSenales]);

  if (trendPoints.length === 0) return null;

  // Construcción de la curva Bezier
  const d = `M ${trendPoints[0].x} ${trendPoints[0].y} 
             C 150 ${trendPoints[0].y}, 150 ${trendPoints[1].y}, ${trendPoints[1].x} ${trendPoints[1].y}
             C 350 ${trendPoints[1].y}, 350 ${trendPoints[2].y}, ${trendPoints[2].x} ${trendPoints[2].y}
             C 550 ${trendPoints[2].y}, 550 ${trendPoints[3].y}, ${trendPoints[3].x} ${trendPoints[3].y}`;

  return (
    <div className="bg-dark-secondary rounded-2xl border border-gray-800 p-10 shadow-2xl relative overflow-hidden">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h3 className="text-white text-lg font-black tracking-tighter uppercase">Tendencia Promedio Global</h3>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Basado en {dataSenales.length} señales sincronizadas</p>
        </div>
        <div className="text-right">
          <p className="text-primary font-mono text-2xl font-black">{trendPoints[3].val.toFixed(4)}</p>
          <p className="text-gray-600 text-[9px] font-bold uppercase">Estimación del Próximo Estado</p>
        </div>
      </div>

      <div className="relative h-72 w-full">
        <svg viewBox="0 0 700 220" className="w-full h-full overflow-visible">
          {/* Líneas de Guía */}
          {[0, 1, 2, 3, 4].map(i => (
            <line key={i} x1="0" y1={40 * i + 40} x2="700" y2={40 * i + 40} stroke="#1f2937" strokeDasharray="6 6" />
          ))}

          {/* Área y Curva */}
          <path d={`${d} L 650 220 L 50 220 Z`} fill="url(#gradLaplace)" />
          <defs>
            <linearGradient id="gradLaplace" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path d={d} fill="none" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" className="drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

          {/* Nodos de Información */}
          {trendPoints.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="6" fill={i === 3 ? "#ec4899" : "#3B82F6"} className="transition-all hover:r-8" />
              <text x={p.x} y="215" fill="#4b5563" fontSize="11" textAnchor="middle" fontWeight="black" className="uppercase">{p.label}</text>
              <text x={p.x} y={p.y - 18} fill="white" fontSize="10" textAnchor="middle" fontWeight="bold" className="font-mono">
                {p.val.toFixed(3)}
                </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-10 pt-6 border-t border-gray-800 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-500">
         <div className="flex space-x-8">
            <div className="flex items-center"><span className="w-2 h-2 bg-primary rounded-full mr-2"></span> Datos de Histórico</div>
            <div className="flex items-center"><span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span> Punto de Predicción</div>
         </div>
         <div className="text-primary italic animate-pulse">SISTEMA EN LÍNEA</div>
      </div>
    </div>
  );
};

export default LaplaceChart;
