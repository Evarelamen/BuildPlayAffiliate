import { ShieldCheck, AlertTriangle } from 'lucide-react'
import './Pages.css'

const safeguards = [
  'Block publishing if Compliance & Trust Agent fails',
  'Require Human Approval before publishing',
  'No automated commenting or DMs',
  'No deceptive UX or claims',
]

export default function Compliance() {
  return (
    <div>
      <h1 className="page-title">Compliance</h1>
      <p className="page-desc">FTC disclosure status, platform compliance, and gating controls.</p>

      <div className="card-grid">
        <div className="card">
          <div className="card-icon" style={{ color: 'var(--color-success)' }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="card-value">Passing</div>
            <div className="card-label">Current Gate Status</div>
          </div>
        </div>
        <div className="card">
          <div className="card-icon" style={{ color: 'var(--color-warning)' }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <div className="card-value">0</div>
            <div className="card-label">Open Violations</div>
          </div>
        </div>
      </div>

      <section className="section">
        <h2 className="section-title">Safeguards</h2>
        <ul className="safeguard-list">
          {safeguards.map((s) => (
            <li key={s} className="safeguard-item">
              <ShieldCheck size={16} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">Compliance Reports</h2>
        <p className="text-muted">No reports yet. Reports will appear after the Compliance & Trust Agent runs.</p>
      </section>
    </div>
  )
}
