import { Bot, TrendingUp, ShieldCheck, CheckCircle } from 'lucide-react'
import './Pages.css'

const summaryCards = [
  { label: 'Active Agents', value: '9', icon: <Bot size={24} />, color: 'var(--color-primary)' },
  { label: 'Pending Approvals', value: '—', icon: <CheckCircle size={24} />, color: 'var(--color-warning)' },
  { label: 'Compliance Status', value: 'OK', icon: <ShieldCheck size={24} />, color: 'var(--color-success)' },
  { label: 'Weekly CTR', value: '—', icon: <TrendingUp size={24} />, color: 'var(--color-primary-light)' },
]

export default function Dashboard() {
  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-desc">Overview of the BuildPlay affiliate marketing workflow.</p>

      <div className="card-grid">
        {summaryCards.map((card) => (
          <div className="card" key={card.label}>
            <div className="card-icon" style={{ color: card.color }}>
              {card.icon}
            </div>
            <div>
              <div className="card-value">{card.value}</div>
              <div className="card-label">{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      <section className="section">
        <h2 className="section-title">Recent Activity</h2>
        <p className="text-muted">No activity data yet. Connect the backend API to populate this view.</p>
      </section>
    </div>
  )
}
