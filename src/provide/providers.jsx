"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const savedAuth = localStorage.getItem("authState")
    const savedUser = localStorage.getItem("userData")
    if (savedAuth === "true" && savedUser) {
      setIsAuthenticated(true)
      setUser(JSON.parse(savedUser))
    }
    setIsLoaded(true)
  }, [])

  const login = (email) => {
    setIsAuthenticated(true)
    setUser({ email })
    localStorage.setItem("authState", "true")
    localStorage.setItem("userData", JSON.stringify({ email }))
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem("authState")
    localStorage.removeItem("userData")
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>{isLoaded && children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
