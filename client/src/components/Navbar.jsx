import { Link, NavLink } from 'react-router-dom'
import { useAppSelector, useTotalItems } from '../app/hooks'

const Navbar = () => {
  const { user } = useAppSelector((state) => state.auth)
  const { items } = useAppSelector((state) => state.cart)
  const cartCount = useTotalItems(items)

  const linkClasses = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
    }`

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-semibold text-slate-900">
          ShopSwift
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          {user?.isAdmin ? (
            <NavLink to="/admin/products/new" className={linkClasses}>
              Add Product
            </NavLink>
          ) : null}
          <NavLink to="/cart" className={linkClasses}>
            Cart
            {cartCount > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>
          {user ? (
            <NavLink to="/checkout" className={linkClasses}>
              Checkout
            </NavLink>
          ) : null}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <span className="rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
              Hello, {user.name.split(' ')[0]}
            </span>
          ) : (
            <>
              <NavLink to="/login" className={linkClasses}>
                Login
              </NavLink>
              <NavLink to="/register" className={linkClasses}>
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar

