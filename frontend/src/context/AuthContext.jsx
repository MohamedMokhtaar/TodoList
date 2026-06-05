import { useCallback, useMemo, useState } from 'react'
import { authService } from '../services/authService'
import { AuthContext } from './authContext'

const storedUser = () => {
  const value = localStorage.getItem('todo_user')
  return value ? JSON.parse(value) : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storedUser)
  const [token, setToken] = useState(localStorage.getItem('todo_token'))

  const saveSession = useCallback((authData) => {
    localStorage.setItem('todo_token', authData.token)
    localStorage.setItem('todo_user', JSON.stringify(authData.user))
    setToken(authData.token)
    setUser(authData.user)
  }, [])

  const login = useCallback(async (payload) => {
    const response = await authService.login(payload)
    saveSession(response.data)
    return response
  }, [saveSession])

  const register = useCallback(async (payload) => {
    const response = await authService.register(payload)
    saveSession(response.data)
    return response
  }, [saveSession])

  const logout = useCallback(async () => {
    try {
      if (token) {
        await authService.logout()
      }
    } finally {
      localStorage.removeItem('todo_token')
      localStorage.removeItem('todo_user')
      setToken(null)
      setUser(null)
    }
  }, [token])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [login, logout, register, user, token],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
