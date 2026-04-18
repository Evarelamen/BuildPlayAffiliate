import PageHeader from '../components/PageHeader'

export default function Analytics() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Performance reports by build tier, channel, and timeframe."
      />
      <p className="text-sm text-slate-600">Connect the Analytics_Agent to populate reports.</p>
    </div>
  )
}
