import React from 'react';

/**
 * Componente de navegación lateral.
 * Permite cambiar entre las diferentes vistas del examen.
 */
const Sidebar = ({ activeTab, setActiveTab, menuItems }) => {
  return (
    <aside className="w-64 bg-dark-secondary h-screen sticky top-0 border-r border-gray-800 flex flex-col">
      <div className="p-6">
        <h2 className="text-primary font-bold text-2xl tracking-wider">LAPLACE-APP</h2>
        <p className="text-gray-500 text-xs uppercase mt-1">Examen Señales v1.0</p>
      </div>

      <nav className="flex-grow px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === item.id
                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                : 'text-gray-400 hover:bg-dark-main hover:text-white'
            }`}
          >
            <span>{item.icon}</span>
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold">
            OS
          </div>
          <div className="text-xs">
            <p className="text-white font-semibold italic">osval@v2.0</p>
            <p className="text-gray-500">Sesión Activa</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;