import { Outlet } from 'react-router-dom';

import { Navigation } from './Navigation';

export function Layout() {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-brand">
          <span className="app-brand-name">BuildPlay</span>
          <span className="app-brand-tagline">Gaming PCs Made Simple</span>
        </div>
        <Navigation />
      </aside>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
