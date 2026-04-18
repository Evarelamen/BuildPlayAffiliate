import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="mx-auto max-w-lg space-y-3 text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">404</p>
      <h2 className="text-2xl font-semibold text-slate-900">Page not found</h2>
      <p className="text-sm text-slate-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/dashboard"
        className="inline-flex items-center rounded-md bg-brand-700 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-800"
      >
        Back to dashboard
      </Link>
    </section>
  )
}

export default NotFound
