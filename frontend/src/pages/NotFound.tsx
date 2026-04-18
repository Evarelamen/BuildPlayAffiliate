import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <>
      <header className="page-header">
        <h1>404</h1>
        <p>That page doesn&rsquo;t exist.</p>
      </header>
      <section className="card">
        <Link to="/">Return to dashboard</Link>
      </section>
    </>
  );
}
