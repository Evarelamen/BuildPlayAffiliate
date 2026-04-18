import PagePlaceholder from '@/components/PagePlaceholder'

function Content() {
  return (
    <PagePlaceholder
      title="Content"
      description="Drafts from the TikTok, Landing Page, and Email Funnel agents will appear here for review."
      bullets={[
        'TikTok script drafts awaiting compliance review',
        'Landing page diffs for $600 build and prebuilt comparison',
        'ConvertKit email sequence revisions (parents vs beginners)',
      ]}
    />
  )
}

export default Content
