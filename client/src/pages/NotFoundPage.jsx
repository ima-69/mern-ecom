import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <section className="mx-auto w-full max-w-lg rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
    <h2 className="text-3xl font-semibold text-slate-900">Page not found</h2>
    <p className="mt-3 text-sm text-slate-600">The page you’re looking for doesn’t exist or has been moved.</p>
    <Link to="/" className="mt-6 inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
      Back to home
    </Link>
  </section>
)

export default NotFoundPage

