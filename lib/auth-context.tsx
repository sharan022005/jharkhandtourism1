"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface User {
  _id: string
  name: string
  email: string
  role: "tourist" | "seller" | "government" | "transport_provider"
  phone?: string
  address?: string
  verified: boolean
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string, loginType?: string) => Promise<void>
  logout: () => Promise<void>
  register: (userData: RegisterData) => Promise<void>
  refreshUser: () => Promise<void>
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  role?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  const isAuthenticated = !!user

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const response = await fetch("/api/auth/me")
      if (response.ok) {
        const data = await response.json()
        console.log("[v0] Auth check successful:", data.user)
        setUser(data.user)
      } else {
        console.log("[v0] Auth check failed:", response.status)
        setUser(null)
      }
    } catch (error) {
      console.error("Auth check failed:", error)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string, loginType = "tourist") => {
    setIsLoading(true)
    try {
      console.log("[v0] Attempting login with:", { email, loginType })

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          loginType,
        }),
      })

      console.log("[v0] Login response status:", response.status)

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text()
        console.error("[v0] Expected JSON but got:", text.substring(0, 200))
        throw new Error("Server returned an invalid response. Please check if the API endpoint exists.")
      }

      const data = await response.json()
      console.log("[v0] Login response data:", data)

      if (!response.ok) {
        throw new Error(data.error || "Login failed")
      }

      setUser(data.user)
      setIsLoading(false)

      // Redirect based on user role
      if (data.user.role === "government") {
        router.push("/government")
      } else {
        router.push("/")
      }
    } catch (error) {
      console.error("[v0] Login error:", error)
      setIsLoading(false)
      throw error
    }
  }

  const register = async (userData: RegisterData) => {
    setIsLoading(true)
    try {
      console.log("[v0] Attempting registration with:", userData.email)

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...userData,
          role: userData.role || "tourist",
        }),
      })

      console.log("[v0] Register response status:", response.status)

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text()
        console.error("[v0] Expected JSON but got:", text.substring(0, 200))
        throw new Error("Server returned an invalid response. Please check if the API endpoint exists.")
      }

      const data = await response.json()
      console.log("[v0] Register response data:", data)

      if (!response.ok) {
        throw new Error(data.error || "Registration failed")
      }

      // Don't auto-login after registration, let user login manually
      setIsLoading(false)
    } catch (error) {
      console.error("[v0] Registration error:", error)
      setIsLoading(false)
      throw error
    }
  }

  const logout = async () => {
    try {
      console.log("[v0] Attempting logout")
      await fetch("/api/auth/logout", {
        method: "POST",
      })
      console.log("[v0] Logout successful")
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setUser(null)
      router.push("/")
    }
  }

  const refreshUser = async () => {
    try {
      const response = await fetch("/api/auth/me")
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      }
    } catch (error) {
      console.error("Failed to refresh user:", error)
    }
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    register,
    refreshUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
