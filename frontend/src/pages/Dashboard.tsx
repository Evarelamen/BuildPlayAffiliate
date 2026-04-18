import PageHeader from '../components/PageHeader'

const kpis = [
  { label: 'TikTok Watch Time (24h)', value: '—' },
  { label: 'Profile Clicks (24h)', value: '—' },
  { label: 'Affiliate Clicks (7d)', value: '—' },
  { label: 'Revenue (MTD)', value: '—' },
]

export default function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="High level view of daily, weekly, and monthly performance."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-sm text-slate-500">{kpi.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
