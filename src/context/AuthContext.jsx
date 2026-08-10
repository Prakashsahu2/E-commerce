import React, { createContext, useContext, useState, useEffect } from 'react'
import { useToast } from './ToastContext'

const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

const USER_KEY = 'fashionhub_user'
const USERS_KEY = 'fashionhub_users'

const loadUsers = () => {
  try {
    const data = localStorage.getItem(USERS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

const loadCurrentUser = () => {
  try {
    const data = localStorage.getItem(USER_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

const generateId = () =>
  'CUST' + Math.floor(100000 + Math.random() * 900000)

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(loadUsers)
  const [currentUser, setCurrentUser] = useState(loadCurrentUser)
  const { showToast } = useToast()

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem(USER_KEY, JSON.stringify(currentUser))
  }, [currentUser])

  const register = (name, email, mobile, password) => {
    const emailExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
    if (emailExists) {
      showToast('Email already registered', 'error')
      return false
    }
    const newUser = { id: generateId(), name, email, mobile, password }
    setUsers((prev) => [...prev, newUser])
    setCurrentUser(newUser)
    showToast('Account created. Welcome!')
    return true
  }

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      showToast('Invalid email or password', 'error')
      return false
    }
    setCurrentUser(found)
    showToast(`Welcome, ${found.name}`)
    return true
  }

  const logout = () => {
    setCurrentUser(null)
    showToast('Logged out', 'info')
  }

  const updateProfile = (updates) => {
    setCurrentUser((prev) => {
      const updated = { ...prev, ...updates }
      setUsers((us) => us.map((u) => (u.id === prev.id ? updated : u)))
      return updated
    })
    showToast('Profile updated')
  }

  return (
    <AuthContext.Provider
      value={{ currentUser, register, login, logout, updateProfile, isAuthenticated: !!currentUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

