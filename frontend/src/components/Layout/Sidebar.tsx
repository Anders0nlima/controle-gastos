import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Controle de Gastos</h2>
      </div>
      <nav className="sidebar-nav">
        <NavLink 
          to="/pessoas" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <span className="nav-icon">👤</span> Pessoas
        </NavLink>
        
        <NavLink 
          to="/transacoes" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <span className="nav-icon">💸</span> Transações
        </NavLink>

        <NavLink 
          to="/totais" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <span className="nav-icon">📊</span> Dashboard
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
