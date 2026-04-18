import PageHeader from '../components/PageHeader'

export default function ContentReview() {
  return (
    <div>
      <PageHeader
        title="Content Review"
        description="Drafts awaiting review across TikTok, landing pages, and email funnels."
      />
      <p className="text-sm text-slate-600">No drafts to display yet.</p>
    </div>
  )
}
