import { BarChart3 } from 'lucide-react'
import './Pages.css'

const metricGroups = [
  { period: 'Daily', metrics: ['TikTok watch time', 'Profile clicks'] },
  { period: 'Weekly', metrics: ['Link-in-bio CTR', 'Affiliate clicks'] },
  { period: 'Monthly', metrics: ['Affiliate conversions', 'Revenue by build tier'] },
]

export default function Analytics() {
  return (
    <div>
      <h1 className="page-title">Analytics</h1>
      <p className="page-desc">Performance metrics across daily, weekly, and monthly cadences.</p>

      <div className="card-grid">
        {metricGroups.map((group) => (
          <div className="card card--vertical" key={group.period}>
            <div className="card-icon" style={{ color: 'var(--color-primary)' }}>
              <BarChart3 size={20} />
            </div>
            <h3 className="card-value">{group.period}</h3>
            <ul className="metric-list">
              {group.metrics.map((m) => (
                <li key={m} className="text-muted" style={{ fontSize: 13 }}>{m}: —</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="section">
        <h2 className="section-title">Performance Reports</h2>
        <p className="text-muted">No reports yet. The Analytics Agent will populate this after the Publisher Agent completes.</p>
      </section>
    </div>
  )
}
