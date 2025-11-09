import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchCurrentUser } from '../features/auth/authSlice'
import { fetchCart, resetCartState } from '../features/cart/cartSlice'

const Layout = () => {
  const dispatch = useAppDispatch()
  const { token, user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchCurrentUser())
    }
  }, [dispatch, token, user])

  useEffect(() => {
    if (user) {
      dispatch(fetchCart())
    }
  }, [dispatch, user])

  useEffect(() => {
    if (!user) {
      dispatch(resetCartState())
    }
  }, [dispatch, user])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-4">
        <p className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} ShopSwift. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default Layout

