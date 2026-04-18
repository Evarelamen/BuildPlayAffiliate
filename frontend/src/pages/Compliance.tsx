import PageHeader from '../components/PageHeader'

export default function Compliance() {
  return (
    <div>
      <PageHeader
        title="Compliance"
        description="FTC disclosures, platform policies, and audit trail."
      />
      <p className="text-sm text-slate-600">No compliance issues detected.</p>
    </div>
  )
}
