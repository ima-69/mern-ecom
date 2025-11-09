import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchProducts } from '../features/products/productSlice'
import { updateCartItem } from '../features/cart/cartSlice'
import ProductCard from '../components/ProductCard'

const HomePage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { items: products, status, error } = useAppSelector((state) => state.products)
  const { items: cartItems } = useAppSelector((state) => state.cart)
  const { user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [dispatch, status])

  const handleAddToCart = (product) => {
    if (!user) {
      navigate('/login', { state: { message: 'Please login to add items to cart' } })
      return
    }

    const existing = cartItems.find((item) => item.product._id === product._id)
    const quantity = existing ? existing.quantity + 1 : 1
    dispatch(updateCartItem({ productId: product._id, quantity }))
  }

  return (
    <section className="space-y-6">
      <div className="rounded-xl bg-gradient-to-br from-emerald-50 via-white to-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Discover the latest products</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Browse curated selections tailored for modern lifestyles. Shop now and enjoy seamless checkout.
        </p>
      </div>

      {status === 'loading' && <p className="text-slate-600">Loading products...</p>}
      {status === 'failed' && <p className="text-rose-500">{error}</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>

      {products.length === 0 && status === 'succeeded' ? (
        <p className="text-slate-500">No products yet. Login as admin to add new items.</p>
      ) : null}
    </section>
  )
}

export default HomePage

