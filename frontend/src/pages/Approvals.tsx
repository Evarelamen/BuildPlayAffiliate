import PageHeader from '../components/PageHeader'

export default function Approvals() {
  return (
    <div>
      <PageHeader
        title="Approvals"
        description="Human-in-the-loop approval gate before publishing."
      />
      <p className="text-sm text-slate-600">Nothing pending your approval.</p>
    </div>
  )
}
