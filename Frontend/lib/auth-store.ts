"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type UserRole = "client" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  createdAt: Date
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  registeredUsers: User[]
  
  // Actions
  login: (email: string, password: string, role: UserRole) => { success: boolean; error?: string }
  register: (name: string, email: string, password: string) => { success: boolean; error?: string }
  logout: () => void
}

// Demo admin accounts
const demoAdmins = [
  { email: "admin@aegis.com", password: "admin123", name: "Sarah Johnson" },
  { email: "officer@aegis.com", password: "officer123", name: "Michael Chen" },
]

// Store passwords separately (in real app, this would be hashed in a database)
const passwordStore: Record<string, string> = {
  "admin@aegis.com": "admin123",
  "officer@aegis.com": "officer123",
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      registeredUsers: [],

      login: (email: string, password: string, role: UserRole) => {
        const { registeredUsers } = get()
        
        if (role === "admin") {
          // Check demo admin accounts
          const admin = demoAdmins.find(
            (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
          )
          
          if (admin) {
            const user: User = {
              id: `admin-${Date.now()}`,
              email: admin.email,
              name: admin.name,
              role: "admin",
              createdAt: new Date(),
            }
            set({ user, isAuthenticated: true })
            return { success: true }
          }
          return { success: false, error: "Invalid admin credentials" }
        }
        
        if (role === "client") {
          // Check registered client accounts
          const client = registeredUsers.find(
            (u) => u.email.toLowerCase() === email.toLowerCase()
          )
          
          if (client && passwordStore[email.toLowerCase()] === password) {
            set({ user: { ...client, createdAt: new Date(client.createdAt) }, isAuthenticated: true })
            return { success: true }
          }
          
          // Demo client account
          if (email.toLowerCase() === "client@demo.com" && password === "client123") {
            const user: User = {
              id: "demo-client",
              email: "client@demo.com",
              name: "Demo Client",
              role: "client",
              createdAt: new Date(),
            }
            set({ user, isAuthenticated: true })
            return { success: true }
          }
          
          return { success: false, error: "Invalid email or password" }
        }
        
        return { success: false, error: "Invalid role" }
      },

      register: (name: string, email: string, password: string) => {
        const { registeredUsers } = get()
        
        // Check if email already exists
        const exists = registeredUsers.some(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        )
        
        if (exists) {
          return { success: false, error: "Email already registered" }
        }
        
        // Check demo accounts
        if (demoAdmins.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
          return { success: false, error: "Email already registered" }
        }
        
        const newUser: User = {
          id: `client-${Date.now()}`,
          email: email.toLowerCase(),
          name,
          role: "client",
          createdAt: new Date(),
        }
        
        // Store password
        passwordStore[email.toLowerCase()] = password
        
        set({ 
          registeredUsers: [...registeredUsers, newUser],
          user: newUser,
          isAuthenticated: true,
        })
        
        return { success: true }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
    }),
    {
      name: "aegis-auth-storage",
      partialize: (state) => ({ 
        registeredUsers: state.registeredUsers,
      }),
    }
  )
)
