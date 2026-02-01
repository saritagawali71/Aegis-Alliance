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
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, Mail, Lock, ArrowRight, Loader2, Eye, EyeOff, User, AlertCircle, CheckCircle2 } from "lucide-react"

export default function ClientRegisterPage() {
  const router = useRouter()
  const { register } = useAuthStore()
  
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const passwordRequirements = [
    { met: password.length >= 8, text: "At least 8 characters" },
    { met: /[A-Z]/.test(password), text: "One uppercase letter" },
    { met: /[0-9]/.test(password), text: "One number" },
  ]

  const isPasswordValid = passwordRequirements.every((req) => req.met)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!isPasswordValid) {
      setError("Password does not meet requirements")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (!agreeTerms) {
      setError("Please agree to the terms and conditions")
      return
    }

    setIsLoading(true)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const result = register(name, email, password)
    
    if (result.success) {
      router.push("/client/dashboard")
    } else {
      setError(result.error || "Registration failed")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#10b981] to-[#059669] p-12 flex-col justify-between relative overflow-hidden">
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
            Start Your Journey<br />to Financial Freedom
          </h2>
          <p className="text-lg text-white/80 max-w-md">
            Create your account in minutes and get access to competitive loan rates 
            with transparent AI-powered decisions.
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 text-white" />
              </div>
              <p className="text-white">Quick 5-minute application process</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 text-white" />
              </div>
              <p className="text-white">Transparent AI-powered decisions</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 text-white" />
              </div>
              <p className="text-white">Track your application in real-time</p>
            </div>
          </div>
        </div>
        
        <div className="relative z-10">
          <p className="text-sm text-white/60">
            Your data is protected with bank-level security
          </p>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center">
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
                  New Account
                </span>
              </div>
              <CardTitle className="text-2xl text-[#f1f5f9]">Create Account</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Register to start your loan application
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
                  <Label htmlFor="name" className="text-[#f1f5f9]">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94a3b8]" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#10b981] focus:ring-[#10b981]"
                      required
                    />
                  </div>
                </div>
                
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
                      placeholder="Create a strong password"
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
                  
                  {/* Password Requirements */}
                  <div className="space-y-1 pt-1">
                    {passwordRequirements.map((req, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className={`h-1.5 w-1.5 rounded-full ${req.met ? "bg-[#10b981]" : "bg-[#64748b]"}`} />
                        <p className={`text-xs ${req.met ? "text-[#10b981]" : "text-[#64748b]"}`}>
                          {req.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-[#f1f5f9]">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94a3b8]" />
                    <Input
                      id="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#10b981] focus:ring-[#10b981]"
                      required
                    />
                  </div>
                  {confirmPassword && password !== confirmPassword && (
                    <p className="text-xs text-[#ef4444]">Passwords do not match</p>
                  )}
                </div>

                <div className="flex items-start gap-2 pt-2">
                  <Checkbox
                    id="terms"
                    checked={agreeTerms}
                    onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                    className="border-[#334155] data-[state=checked]:bg-[#10b981] data-[state=checked]:border-[#10b981]"
                  />
                  <label htmlFor="terms" className="text-sm text-[#94a3b8] leading-tight cursor-pointer">
                    I agree to the{" "}
                    <span className="text-[#10b981] hover:underline">Terms of Service</span>
                    {" "}and{" "}
                    <span className="text-[#10b981] hover:underline">Privacy Policy</span>
                  </label>
                </div>
              </CardContent>
              
              <CardFooter className="flex flex-col gap-4">
                <Button 
                  type="submit" 
                  className="w-full bg-[#10b981] hover:bg-[#059669] text-white"
                  disabled={isLoading || !isPasswordValid || password !== confirmPassword || !agreeTerms}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
                
                <div className="text-center space-y-2">
                  <p className="text-sm text-[#94a3b8]">
                    Already have an account?{" "}
                    <Link href="/client/login" className="text-[#10b981] hover:text-[#34d399] font-medium">
                      Sign in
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
