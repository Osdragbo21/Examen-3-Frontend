import { useState } from 'react';

/**
 * Hook personalizado para gestionar el estado del Dashboard.
 * Controla qué pestaña está activa y el estado del sidebar.
 */
export const useDashboard = () => {
  const [activeTab, setActiveTab] = useState('inicio');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'inicio', label: 'Inicio (Gráfica)', icon: '📊' },
    { id: 'listar', label: '1. Listar Señales', icon: '📡' },
    { id: 'ordenar', label: '2. Muestras Ordenadas', icon: '🔢' },
    { id: 'promedio', label: '3. Promedio de Valores', icon: '📈' },
    { id: 'conteo', label: '4. Conteo de Muestras', icon: '📋' },
    { id: 'relacion', label: '5. Señales y Muestras', icon: '🔗' },
    { id: 'prediccion', label: '6. Predicción Futura', icon: '🚀' },
    { id: 'laplace', label: '7. Estimación Laplace', icon: '🧪' },
  ];

  return {
    activeTab,
    setActiveTab,
    isSidebarOpen,
    setIsSidebarOpen,
    menuItems
  };
};