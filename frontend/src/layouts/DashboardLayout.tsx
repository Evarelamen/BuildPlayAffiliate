import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { navigationItems } from '../routes/navigation';
import '../styles/layout.css';

const DashboardLayout: React.FC = () => {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="brand">
          <h1 className="brand-title">BuildPlay</h1>
          <p className="brand-tagline">Gaming PCs Made Simple</p>
        </div>
        <nav className="app-nav" aria-label="Primary">
          <ul>
            {navigationItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? 'nav-link nav-link--active' : 'nav-link'
                  }
                >
                  <span className="nav-link__label">{item.label}</span>
                  <span className="nav-link__description">{item.description}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
