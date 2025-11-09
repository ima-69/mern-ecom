import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { loginUser } from '../features/auth/authSlice'
import { fetchCart } from '../features/cart/cartSlice'

const LoginPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, status, error } = useAppSelector((state) => state.auth)
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [message, setMessage] = useState(location.state?.message || '')

  useEffect(() => {
    if (user) {
      dispatch(fetchCart())
      navigate(location.state?.from?.pathname || '/')
    }
  }, [dispatch, navigate, user, location.state])

  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => setMessage(''), 4000)
      return () => clearTimeout(timeout)
    }
    return undefined
  }, [message])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginUser(formData))
  }

  return (
    <section className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
      <p className="mt-1 text-sm text-slate-600">Login to continue shopping.</p>

      {message && <p className="mt-3 rounded-md bg-amber-100 px-3 py-2 text-sm text-amber-800">{message}</p>}
      {error && <p className="mt-3 rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-600">{error}</p>}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        Don’t have an account?{' '}
        <Link to="/register" className="text-emerald-600 hover:text-emerald-700">
          Create one
        </Link>
      </p>
    </section>
  )
}

export default LoginPage

