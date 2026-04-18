const SUMMARY_CARDS: Array<{ title: string; value: string; hint: string }> = [
  { title: 'Agents configured', value: '9', hint: 'Per workflow spec' },
  { title: 'Pending approvals', value: '—', hint: 'Requires backend API' },
  { title: 'Compliance status', value: 'Unknown', hint: 'Awaiting Compliance_and_Trust_Agent' },
  { title: 'Last publish', value: '—', hint: 'Awaiting Publisher_Agent data' },
]

function Dashboard() {
  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold text-slate-900">Overview</h2>
        <p className="mt-1 text-sm text-slate-600">
          High-level status of the BuildPlay affiliate marketing workflow.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SUMMARY_CARDS.map((card) => (
          <article
            key={card.title}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {card.title}
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{card.value}</p>
            <p className="mt-1 text-xs text-slate-500">{card.hint}</p>
          </article>
        ))}
      </div>
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
        Backend integration is pending. Once the API is wired up, this page will surface live agent
        activity, scheduled runs, and open approvals.
      </div>
    </section>
  )
}

export default Dashboard
