import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'

const AdminRoute = () => {
  const { user, token } = useAppSelector((state) => state.auth)
  const location = useLocation()

  if (!user || !token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (!user.isAdmin) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default AdminRoute

