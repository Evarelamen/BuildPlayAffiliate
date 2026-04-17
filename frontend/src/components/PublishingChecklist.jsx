export function PublishingChecklist({ complianceApproved, humanApproved }) {
  const publishEnabled = complianceApproved && humanApproved;

  return (
    <section aria-label="BuildPlay publish checklist">
      <h2>Publishing checklist</h2>
      <p>All affiliate pages and scripts must include clear FTC disclosure language.</p>
      <ul>
        <li>{complianceApproved ? "Done" : "Pending"}: Compliance_and_Trust_Agent approval</li>
        <li>{humanApproved ? "Done" : "Pending"}: Human approval</li>
      </ul>
      <button type="button" disabled={!publishEnabled}>
        Publish content
      </button>
    </section>
  );
}
