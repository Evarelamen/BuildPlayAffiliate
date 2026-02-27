import { FileText, Video, Mail } from 'lucide-react'
import './Pages.css'

const contentTypes = [
  { label: 'TikTok Scripts', icon: <Video size={20} />, description: 'Daily generated scripts with parent-friendly hooks for the $600 build.' },
  { label: 'Landing Pages', icon: <FileText size={20} />, description: 'Weekly updates to the $600 build page and prebuilt comparison page.' },
  { label: 'Email Sequences', icon: <Mail size={20} />, description: 'ConvertKit sequences optimised for parents vs beginners.' },
]

export default function Content() {
  return (
    <div>
      <h1 className="page-title">Content</h1>
      <p className="page-desc">Generated marketing content across all channels.</p>

      <div className="card-grid">
        {contentTypes.map((ct) => (
          <div className="card card--vertical" key={ct.label}>
            <div className="card-icon" style={{ color: 'var(--color-primary)' }}>{ct.icon}</div>
            <h3 className="card-value">{ct.label}</h3>
            <p className="text-muted" style={{ fontSize: 13 }}>{ct.description}</p>
          </div>
        ))}
      </div>

      <section className="section">
        <h2 className="section-title">Content Queue</h2>
        <p className="text-muted">No content items yet. Content will appear here once agents begin producing output.</p>
      </section>
    </div>
  )
}
