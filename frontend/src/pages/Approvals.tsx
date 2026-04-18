export function Approvals() {
  return (
    <>
      <header className="page-header">
        <h1>Approvals</h1>
        <p>
          Human-in-the-loop approval gate. Required before publishing TikToks,
          landing pages, or email sequences.
        </p>
      </header>
      <section className="card">
        <h2>Awaiting Approval</h2>
        <p className="placeholder-note">
          Items approved by the Compliance &amp; Trust Agent will show here for
          final human sign-off.
        </p>
      </section>
    </>
  );
}
