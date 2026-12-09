import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Loading...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to={`/login?role=${requiredRole}`} replace />
  }

  if (user.role !== requiredRole) {
    const redirect = user.role === "admin" ? "/admin/dashboard" : "/user/dashboard"
    return <Navigate to={redirect} replace />
  }

  return children
}
