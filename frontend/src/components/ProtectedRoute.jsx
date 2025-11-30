import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-2xl text-indigo-600 animate-pulse">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (requireAdmin) {
    const isAdmin =
      user?.app_metadata?.is_admin === true || user?.user_metadata?.is_admin === true

    if (!isAdmin) {
      return <Navigate to="/" replace />
    }
  }

  return children
}
