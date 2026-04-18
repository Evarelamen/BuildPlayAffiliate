import { NavLink } from 'react-router-dom'

const NAV_ITEMS: Array<{ to: string; label: string }> = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/agents', label: 'Agents' },
  { to: '/content', label: 'Content' },
  { to: '/compliance', label: 'Compliance' },
  { to: '/approvals', label: 'Approvals' },
  { to: '/analytics', label: 'Analytics' },
]

function Navigation() {
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="px-6 py-5">
        <span className="text-base font-bold tracking-tight text-brand-700">BuildPlay</span>
        <p className="text-xs text-slate-500">Affiliate Ops</p>
      </div>
      <nav className="flex-1 px-3 pb-6">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  [
                    'block rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Navigation
