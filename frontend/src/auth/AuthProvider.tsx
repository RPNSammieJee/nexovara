import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { clearToken, getToken, setUnauthorizedHandler } from '../services/apiClient'
import {
  getCurrentUser,
  loginWithPassword,
  registerAccount,
  signOut,
} from '../services/authService'
import type { AuthUser } from '../types/auth'
import { AuthContext } from './AuthContext'
import type { AuthContextValue, AuthStatus } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [status, setStatus] = useState<AuthStatus>(() => (getToken() ? 'loading' : 'anonymous'))

  // Any 401 from the API (for example an expired token) signs the user out.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null)
      setStatus('anonymous')
    })
    return () => setUnauthorizedHandler(null)
  }, [])

  // Restore the session when the page loads with a saved token.
  useEffect(() => {
    if (!getToken()) return
    let cancelled = false
    getCurrentUser()
      .then((current) => {
        if (cancelled) return
        setUser(current)
        setStatus('authenticated')
      })
      .catch(() => {
        if (!cancelled) setStatus('anonymous')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const current = await loginWithPassword(email, password)
    setUser(current)
    setStatus('authenticated')
  }, [])

  const register = useCallback(
    async (email: string, fullName: string, password: string) => {
      await registerAccount(email, fullName, password)
      await login(email, password)
    },
    [login],
  )

  const logout = useCallback(() => {
    signOut()
    clearToken()
    setUser(null)
    setStatus('anonymous')
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, login, register, logout }),
    [status, user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}