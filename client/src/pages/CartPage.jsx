import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector, useTotalItems } from '../app/hooks'
import { fetchCart, removeCartItem, updateCartItem } from '../features/cart/cartSlice'

const CartPage = () => {
  const dispatch = useAppDispatch()
  const { items, status, error } = useAppSelector((state) => state.cart)
  const { user } = useAppSelector((state) => state.auth)
  const itemCount = useTotalItems(items)
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  useEffect(() => {
    if (user) {
      dispatch(fetchCart())
    }
  }, [dispatch, user])

  const handleQuantityChange = (productId, quantity) => {
    if (quantity < 1) return
    dispatch(updateCartItem({ productId, quantity }))
  }

  const handleRemove = (productId) => {
    dispatch(removeCartItem(productId))
  }

  if (!user) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-sm text-slate-600">Login to view the products you added to your cart.</p>
        <Link to="/login" className="mt-4 inline-flex rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white">
          Login
        </Link>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Your cart</h2>
          <p className="text-sm text-slate-600">{itemCount} items</p>
        </div>
        <Link to="/checkout" className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
          Proceed to checkout
        </Link>
      </div>

      {status === 'loading' && <p className="text-slate-600">Loading cart...</p>}
      {error && <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-600">{error}</p>}

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.product._id} className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center">
            <img src={item.product.imageUrl} alt={item.product.name} className="h-32 w-32 rounded-lg object-cover" />
            <div className="flex flex-1 flex-col gap-2">
              <h3 className="text-lg font-semibold text-slate-900">{item.product.name}</h3>
              <p className="text-sm text-slate-600">{item.product.description}</p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-sm font-medium text-slate-900">₹{item.product.price}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}
                    className="rounded-md border border-slate-300 px-2 py-1 text-sm hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                    className="rounded-md border border-slate-300 px-2 py-1 text-sm hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => handleRemove(item.product._id)}
                  className="text-sm font-medium text-rose-500 hover:text-rose-600"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && status === 'succeeded' ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
          Your cart is empty. Explore products to add to your cart.
        </p>
      ) : null}

      <div className="flex justify-end">
        <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Order summary</h3>
          <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-sm text-slate-600">
            <span>Shipping</span>
            <span>₹0.00</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-base font-semibold text-slate-900">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CartPage

