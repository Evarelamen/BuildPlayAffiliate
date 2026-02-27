import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Bot,
  FileText,
  ShieldCheck,
  BarChart3,
  CheckCircle,
} from 'lucide-react'
import type { ReactNode } from 'react'

interface NavItem {
  to: string
  label: string
  icon: ReactNode
}

const navItems: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { to: '/agents', label: 'Agents', icon: <Bot size={20} /> },
  { to: '/content', label: 'Content', icon: <FileText size={20} /> },
  { to: '/compliance', label: 'Compliance', icon: <ShieldCheck size={20} /> },
  { to: '/analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
  { to: '/approvals', label: 'Approvals', icon: <CheckCircle size={20} /> },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo">▶</span>
        <div>
          <div className="sidebar-title">BuildPlay</div>
          <div className="sidebar-subtitle">Gaming PCs Made Simple</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
