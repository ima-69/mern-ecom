import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'

const ProtectedRoute = () => {
  const { user, token } = useAppSelector((state) => state.auth)
  const location = useLocation()

  if (!user || !token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default ProtectedRoute

