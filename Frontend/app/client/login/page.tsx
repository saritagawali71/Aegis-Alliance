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
import { Shield, Mail, Lock, ArrowRight, Loader2, Eye, EyeOff, User, AlertCircle } from "lucide-react"

export default function ClientLoginPage() {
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

    const result = login(email, password, "client")
    
    if (result.success) {
      router.push("/client/dashboard")
    } else {
      setError(result.error || "Login failed")
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = () => {
    setEmail("client@demo.com")
    setPassword("client123")
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-[#10b981] to-[#059669] p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border border-white rounded-full" />
          <div className="absolute top-40 left-40 w-96 h-96 border border-white rounded-full" />
          <div className="absolute bottom-20 right-20 w-48 h-48 border border-white rounded-full" />
        </div>
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Aegis Alliance</h1>
              <p className="text-sm text-white/70">Loan Portal</p>
            </div>
          </Link>
        </div>
        
        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl font-bold text-white leading-tight">
            Your Financial Future<br />Starts Here
          </h2>
          <p className="text-lg text-white/80 max-w-md">
            Apply for loans with confidence. Our AI-powered platform ensures fair, 
            transparent, and quick decisions.
          </p>
          
          <div className="flex items-center gap-8 pt-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-white">24h</p>
              <p className="text-sm text-white/70">Avg. Decision Time</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">98%</p>
              <p className="text-sm text-white/70">Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">50K+</p>
              <p className="text-sm text-white/70">Loans Approved</p>
            </div>
          </div>
        </div>
        
        <div className="relative z-10">
          <p className="text-sm text-white/60">
            Secured by enterprise-grade encryption
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-xl bg-linear-to-br from-[#10b981] to-[#059669] flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#f1f5f9]">Aegis Alliance</h1>
              <p className="text-sm text-[#94a3b8]">Loan Portal</p>
            </div>
          </div>

          <Card className="bg-[#1e293b] border-[#334155]">
            <CardHeader className="space-y-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-8 w-8 rounded-lg bg-[#10b981]/10 flex items-center justify-center">
                  <User className="h-4 w-4 text-[#10b981]" />
                </div>
                <span className="text-xs font-medium text-[#10b981] bg-[#10b981]/10 px-2 py-1 rounded-full">
                  Client Portal
                </span>
              </div>
              <CardTitle className="text-2xl text-[#f1f5f9]">Welcome Back</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Sign in to your account to continue your loan application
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
                  <Label htmlFor="email" className="text-[#f1f5f9]">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94a3b8]" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#10b981] focus:ring-[#10b981]"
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
                      className="pl-10 pr-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#10b981] focus:ring-[#10b981]"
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

                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="w-full text-sm text-[#10b981] hover:text-[#34d399] text-left"
                >
                  Use demo credentials: client@demo.com / client123
                </button>
              </CardContent>
              
              <CardFooter className="flex flex-col gap-4">
                <Button 
                  type="submit" 
                  className="w-full bg-[#10b981] hover:bg-[#059669] text-white"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
                
                <div className="text-center space-y-2">
                  <p className="text-sm text-[#94a3b8]">
                    {"Don't have an account?"}{" "}
                    <Link href="/client/register" className="text-[#10b981] hover:text-[#34d399] font-medium">
                      Register here
                    </Link>
                  </p>
                  <Link href="/" className="text-sm text-[#64748b] hover:text-[#94a3b8]">
                    Back to home
                  </Link>
                </div>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
