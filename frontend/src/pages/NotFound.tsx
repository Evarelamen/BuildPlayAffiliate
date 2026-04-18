import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-sm text-slate-600">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/dashboard"
        className="text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        Go back to the dashboard
      </Link>
    </div>
  )
}
