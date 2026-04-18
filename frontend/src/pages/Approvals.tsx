import PagePlaceholder from '@/components/PagePlaceholder'

function Approvals() {
  return (
    <PagePlaceholder
      title="Approvals"
      description="Human-in-the-loop approvals required before Publisher_Agent can publish or schedule content."
      bullets={[
        'Queue of items awaiting approval',
        'Approve / reject with reviewer notes',
        'Audit trail of prior decisions',
      ]}
    />
  )
}

export default Approvals
