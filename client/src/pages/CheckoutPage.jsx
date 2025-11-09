import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../services/apiClient'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchCart, clearCart } from '../features/cart/cartSlice'

const CheckoutPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { items } = useAppSelector((state) => state.cart)
  const { user } = useAppSelector((state) => state.auth)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    paymentMethod: 'cod',
  })

  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { message: 'Login to continue checkout' } })
    } else {
      dispatch(fetchCart())
    }
  }, [dispatch, navigate, user])

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError(null)
    try {
      const payload = {
        items: items.map((item) => ({
          productId: item.product._id,
          quantity: item.quantity,
        })),
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country,
        },
        paymentMethod: formData.paymentMethod,
      }

      await apiClient.post('/orders', payload)
      setStatus('succeeded')
      dispatch(clearCart())
      navigate('/', { state: { message: 'Order placed successfully!' } })
    } catch (err) {
      setStatus('failed')
      setError(err.response?.data?.message || 'Failed to place order')
    }
  }

  if (!items.length) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-sm text-slate-600">Add products to cart before proceeding to checkout.</p>
      </section>
    )
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Shipping details</h2>
          <p className="text-sm text-slate-600">Provide accurate address information for delivery.</p>
        </div>

        {error && <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-600">{error}</p>}

        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Full name
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            City
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Postal code
            <input
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Country
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            />
          </label>
        </div>
        <label className="block text-sm font-medium text-slate-700">
          Address
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            rows={3}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
        </label>

        <div>
          <h3 className="text-sm font-medium text-slate-700">Payment method</h3>
          <div className="mt-2 flex gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={formData.paymentMethod === 'cod'}
                onChange={handleChange}
              />
              Cash on delivery
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={formData.paymentMethod === 'card'}
                onChange={handleChange}
              />
              Credit/Debit card
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Placing order...' : 'Place order'}
        </button>
      </form>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Order summary</h3>
        <ul className="space-y-3 text-sm text-slate-600">
          {items.map((item) => (
            <li key={item.product._id} className="flex items-center justify-between">
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <span>₹{(item.product.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-slate-200 pt-3">
          <div className="flex items-center justify-between text-base font-semibold text-slate-900">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CheckoutPage

