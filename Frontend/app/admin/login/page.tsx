"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuthStore } from "@/lib/auth-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Mail, Lock, ArrowRight, Loader2, Eye, EyeOff, Briefcase, AlertCircle, KeyRound } from "lucide-react"

export default function AdminLoginPage() {
  const router = useRouter()
  const { login } = useAuthStore()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const result = login(email, password, "admin")
    
    if (result.success) {
      router.push("/admin/dashboard")
    } else {
      setError(result.error || "Login failed")
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = (type: "admin" | "officer") => {
    if (type === "admin") {
      setEmail("admin@aegis.com")
      setPassword("admin123")
    } else {
      setEmail("officer@aegis.com")
      setPassword("officer123")
    }
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-[#3b82f6] to-[#1d4ed8] p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 border border-white rounded-full" />
          <div className="absolute top-32 right-32 w-96 h-96 border border-white rounded-full" />
          <div className="absolute bottom-10 left-10 w-64 h-64 border border-white rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 border border-white rounded-full" />
        </div>
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Aegis Alliance</h1>
              <p className="text-sm text-white/70">Admin Console</p>
            </div>
          </Link>
        </div>
        
        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl font-bold text-white leading-tight">
            AI Governance<br />Command Center
          </h2>
          <p className="text-lg text-white/80 max-w-md">
            Monitor AI decisions, review flagged applications, and ensure 
            fair, transparent, and compliant lending practices.
          </p>
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
              <p className="text-2xl font-bold text-white">86%</p>
              <p className="text-sm text-white/70">Governance Score</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
              <p className="text-2xl font-bold text-white">12</p>
              <p className="text-sm text-white/70">Pending Reviews</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
              <p className="text-2xl font-bold text-white">89%</p>
              <p className="text-sm text-white/70">Automation Rate</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
              <p className="text-2xl font-bold text-white">3</p>
              <p className="text-sm text-white/70">Bias Alerts</p>
            </div>
          </div>
        </div>
        
        <div className="relative z-10">
          <p className="text-sm text-white/60">
            Access restricted to authorized personnel only
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-xl bg-linear-to-br from-[#3b82f6] to-[#1d4ed8] flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#f1f5f9]">Aegis Alliance</h1>
              <p className="text-sm text-[#94a3b8]">Admin Console</p>
            </div>
          </div>

          <Card className="bg-[#1e293b] border-[#334155]">
            <CardHeader className="space-y-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-8 w-8 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center">
                  <Briefcase className="h-4 w-4 text-[#3b82f6]" />
                </div>
                <span className="text-xs font-medium text-[#3b82f6] bg-[#3b82f6]/10 px-2 py-1 rounded-full">
                  Bank Officer Portal
                </span>
              </div>
              <CardTitle className="text-2xl text-[#f1f5f9]">Admin Sign In</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Access the AI Governance Dashboard
              </CardDescription>
            </CardHeader>
            
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-[#ef4444]/10 border border-[#ef4444]/30">
                    <AlertCircle className="h-4 w-4 text-[#ef4444]" />
                    <p className="text-sm text-[#ef4444]">{error}</p>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#f1f5f9]">Corporate Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94a3b8]" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@aegis.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-[#f1f5f9]">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94a3b8]" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#f1f5f9]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Demo Credentials */}
                <div className="p-3 rounded-lg bg-[#0f172a] border border-[#334155] space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
                    <KeyRound className="h-3 w-3" />
                    <span>Demo Credentials:</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => fillDemoCredentials("admin")}
                      className="flex-1 text-xs py-1.5 px-2 rounded bg-[#3b82f6]/10 text-[#3b82f6] hover:bg-[#3b82f6]/20 transition-colors"
                    >
                      Admin User
                    </button>
                    <button
                      type="button"
                      onClick={() => fillDemoCredentials("officer")}
                      className="flex-1 text-xs py-1.5 px-2 rounded bg-[#3b82f6]/10 text-[#3b82f6] hover:bg-[#3b82f6]/20 transition-colors"
                    >
                      Loan Officer
                    </button>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="flex flex-col gap-4">
                <Button 
                  type="submit" 
                  className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      Access Dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
                
                <div className="text-center">
                  <Link href="/" className="text-sm text-[#64748b] hover:text-[#94a3b8]">
                    Back to home
                  </Link>
                </div>
              </CardFooter>
            </form>
          </Card>

          {/* Security Notice */}
          <div className="mt-6 p-4 rounded-lg border border-[#334155] bg-[#1e293b]/50">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-[#f59e0b] mt-0.5" />
              <div>
                <p className="text-sm font-medium text-[#f1f5f9]">Secure Access</p>
                <p className="text-xs text-[#94a3b8] mt-1">
                  This portal is for authorized Aegis Alliance employees only. 
                  All access attempts are logged and monitored.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
