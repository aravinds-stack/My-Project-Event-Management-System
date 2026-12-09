import { createContext, useContext, useState, useEffect } from "react"
import { apiRequest, clearSession, getToken, setSession } from "../api/client"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const restoreSession = async () => {
      const token = getToken()
      const stored = localStorage.getItem("eventflow_user")

      if (!token || !stored) {
        setLoading(false)
        return
      }

      try {
        const data = await apiRequest("/api/auth/me")
        setUser(data.user)
        localStorage.setItem("eventflow_user", JSON.stringify(data.user))
      } catch {
        clearSession()
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    restoreSession()
  }, [])

  const signup = async (name, email, password) => {
    try {
      const data = await apiRequest("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      })
      setSession(data.token, data.user)
      setUser(data.user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const login = async (email, password, expectedRole) => {
    try {
      const data = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, role: expectedRole }),
      })
      setSession(data.token, data.user)
      setUser(data.user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    clearSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
