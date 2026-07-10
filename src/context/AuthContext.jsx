import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const FAKE_USER = {
  id: 1,
  name: 'Sarah Connor',
  email: 'sarah.connor@nexora.io',
  role: 'Administrator',
  avatar: 'https://i.pravatar.cc/150?img=47'
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('crm-auth')
    return stored ? JSON.parse(stored) : null
  })

  const login = async (email, password) => {
    // Simulated network/auth delay - replace with real Spring Boot call later
    await new Promise((r) => setTimeout(r, 700))
    if (!email || !password) throw new Error('Invalid credentials')
    const loggedInUser = { ...FAKE_USER, email }
    localStorage.setItem('crm-auth', JSON.stringify(loggedInUser))
    setUser(loggedInUser)
    return loggedInUser
  }

  const logout = () => {
    localStorage.removeItem('crm-auth')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
