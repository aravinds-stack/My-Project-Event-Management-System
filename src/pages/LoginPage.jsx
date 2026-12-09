import { useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { CalendarDays, Eye, EyeOff, Lock, Mail, Shield, Users } from "lucide-react"
import { useAuth } from "../context/AuthContext"

export default function LoginPage() {
  const [searchParams] = useSearchParams()
  const role = searchParams.get("role") === "admin" ? "admin" : "user"
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState(role === "admin" ? "admin@events.com" : "user@events.com")
  const [password, setPassword] = useState(role === "admin" ? "admin123" : "user123")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const isAdmin = role === "admin"

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const result = await login(email, password, role)
    setLoading(false)

    if (result.success) {
      navigate(isAdmin ? "/admin/dashboard" : "/user/dashboard", { replace: true })
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left panel */}
      <div
        className={`hidden w-1/2 flex-col justify-between p-12 lg:flex ${
          isAdmin
            ? "bg-gradient-to-br from-indigo-700 to-indigo-900"
            : "bg-gradient-to-br from-brand-600 to-brand-800"
        }`}
      >
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
            <CalendarDays className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white">EventFlow</span>
        </Link>

        <div>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
            {isAdmin ? (
              <Shield className="h-7 w-7 text-white" />
            ) : (
              <Users className="h-7 w-7 text-white" />
            )}
          </div>
          <h1 className="text-3xl font-bold text-white">
            {isAdmin ? "Admin Portal" : "User Portal"}
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/80">
            {isAdmin
              ? "Manage events, track registrations, and monitor performance from your dashboard."
              : "Discover events, register instantly, and keep track of everything you've signed up for."}
          </p>
        </div>

        <p className="text-sm text-white/60">
          Demo: {isAdmin ? "admin@events.com / admin123" : "user@events.com / user123"}
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 lg:hidden">
            ← Back to home
          </Link>

          <div className="mb-8 lg:hidden">
            <div
              className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                isAdmin ? "bg-indigo-100 text-indigo-700" : "bg-brand-100 text-brand-700"
              }`}
            >
              {isAdmin ? <Shield className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
              {isAdmin ? "Admin Login" : "User Login"}
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          </div>

          <div className="hidden lg:block">
            <h2 className="text-2xl font-bold text-slate-900">Sign in to your account</h2>
            <p className="mt-2 text-slate-500">
              Enter your credentials to access the {isAdmin ? "admin" : "user"} dashboard.
            </p>
          </div>

          {/* Role toggle */}
          <div className="mt-6 flex rounded-xl border border-slate-200 p-1">
            <Link
              to="/login?role=user"
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition ${
                !isAdmin ? "bg-brand-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Users className="h-4 w-4" />
              User
            </Link>
            <Link
              to="/login?role=admin"
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition ${
                isAdmin ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Shield className="h-4 w-4" />
              Admin
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-11 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full rounded-xl py-3 text-sm font-semibold text-white transition disabled:opacity-60 ${
                isAdmin ? "bg-indigo-600 hover:bg-indigo-700" : "bg-brand-600 hover:bg-brand-700"
              }`}
            >
              {loading ? "Signing in..." : `Sign in as ${isAdmin ? "Admin" : "User"}`}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            {!isAdmin && (
              <>
                New here?{" "}
                <Link to="/signup" className="font-medium text-brand-600 hover:text-brand-700">
                  Create a user account
                </Link>
                <span className="mx-2 text-slate-300">·</span>
              </>
            )}
            Not sure which portal?{" "}
            <Link to="/" className="font-medium text-brand-600 hover:text-brand-700">
              Go back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
