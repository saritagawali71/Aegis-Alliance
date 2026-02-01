"use client"

import React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore, UserRole } from "@/lib/auth-store"
import { Loader2, Shield } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  allowedRole: UserRole
  redirectTo?: string
}

export function AuthGuard({ children, allowedRole, redirectTo }: AuthGuardProps) {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    // Small delay to allow hydration
    const timer = setTimeout(() => {
      if (!isAuthenticated || !user) {
        const loginPath = allowedRole === "admin" ? "/admin/login" : "/client/login"
        router.push(redirectTo || loginPath)
        return
      }

      if (user.role !== allowedRole) {
        // Redirect to appropriate dashboard based on role
        const dashboardPath = user.role === "admin" ? "/admin/dashboard" : "/client/dashboard"
        router.push(dashboardPath)
        return
      }

      setIsAuthorized(true)
      setIsLoading(false)
    }, 100)

    return () => clearTimeout(timer)
  }, [isAuthenticated, user, allowedRole, redirectTo, router])

  if (isLoading || !isAuthorized) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] flex items-center justify-center">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <div className="flex items-center gap-2 text-[#94a3b8]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Verifying access...</span>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
