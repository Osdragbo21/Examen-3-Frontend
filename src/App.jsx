import React from 'react';
import DashboardPage from './pages/dashboard/DashboardPage';

/**
 * Punto de entrada principal de la aplicación.
 * Renderiza el Dashboard principal con la arquitectura de navegación.
 */
function App() {
  return (
    <div className="min-h-screen bg-dark-main">
      <DashboardPage />
    </div>
  );
}

export default App;