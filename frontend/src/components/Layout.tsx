import { Outlet } from 'react-router-dom'

import Navigation from './Navigation'

function Layout() {
  return (
    <div className="flex min-h-screen">
      <Navigation />
      <div className="flex flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-slate-900">BuildPlay Dashboard</h1>
              <p className="text-xs text-slate-500">Gaming PCs Made Simple</p>
            </div>
            <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">
              Dev build
            </span>
          </div>
        </header>
        <main className="flex-1 bg-slate-50 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
