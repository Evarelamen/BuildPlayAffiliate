import PagePlaceholder from '@/components/PagePlaceholder'

function Analytics() {
  return (
    <PagePlaceholder
      title="Analytics"
      description="Performance metrics compiled by the Analytics_Agent: watch time, CTR, conversions, revenue by tier."
      bullets={[
        'Daily TikTok watch time and profile clicks',
        'Weekly link-in-bio CTR and affiliate clicks',
        'Monthly affiliate conversions and revenue by build tier',
      ]}
    />
  )
}

export default Analytics
