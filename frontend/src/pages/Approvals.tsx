import { CheckCircle } from 'lucide-react'
import './Pages.css'

export default function Approvals() {
  return (
    <div>
      <h1 className="page-title">Approvals</h1>
      <p className="page-desc">Human-in-the-loop approval queue. Content must be approved before publishing.</p>

      <div className="card">
        <div className="card-icon" style={{ color: 'var(--color-success)' }}>
          <CheckCircle size={24} />
        </div>
        <div>
          <div className="card-value">0</div>
          <div className="card-label">Items Pending Approval</div>
        </div>
      </div>

      <section className="section">
        <h2 className="section-title">Approval Queue</h2>
        <p className="text-muted">
          No items awaiting approval. Items will appear here once the Compliance &amp; Trust Agent
          passes content for human review.
        </p>
      </section>
    </div>
  )
}
