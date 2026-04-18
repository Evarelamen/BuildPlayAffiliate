import PagePlaceholder from '@/components/PagePlaceholder'

function Compliance() {
  return (
    <PagePlaceholder
      title="Compliance"
      description="Automated FTC disclosure, misleading claim, and platform compliance checks from the Compliance_and_Trust_Agent."
      bullets={[
        'Latest compliance reports per content piece',
        'Blocked items preventing publish',
        'Daily, weekly, and monthly audit history',
      ]}
    />
  )
}

export default Compliance
