export function Dashboard() {
  return (
    <>
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>
          Daily overview of BuildPlay agents, approvals, and performance
          metrics.
        </p>
      </header>

      <section className="card">
        <h2>Workflow Status</h2>
        <p className="placeholder-note">
          Agent status tiles (Build Research, TikTok Content, Landing Page,
          Email Funnel, Compliance, Publisher, CRO, Analytics) will be rendered
          here.
        </p>
      </section>

      <section className="card">
        <h2>Today&rsquo;s KPIs</h2>
        <p className="placeholder-note">
          TikTok watch time, profile clicks, link-in-bio CTR, and affiliate
          conversions will be shown here.
        </p>
      </section>
    </>
  );
}
