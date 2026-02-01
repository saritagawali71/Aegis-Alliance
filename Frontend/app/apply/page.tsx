"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  Shield, 
  ArrowLeft, 
  ArrowRight,
  User,
  Briefcase,
  Home,
  DollarSign,
  FileText,
  CheckCircle2,
  Loader2,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useApplicationStore, type LoanApplication } from "@/lib/application-store"

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Employment", icon: Briefcase },
  { id: 3, title: "Financial", icon: DollarSign },
  { id: 4, title: "Loan Details", icon: FileText },
  { id: 5, title: "Review", icon: CheckCircle2 },
]

export default function LoanApplicationPage() {
  const router = useRouter()
  const { addApplication } = useApplicationStore()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [applicationId, setApplicationId] = useState("")
  
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    ssn: "",
    
    // Address
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    
    // Employment
    employmentStatus: "",
    employerName: "",
    jobTitle: "",
    yearsEmployed: "",
    workPhone: "",
    
    // Financial
    annualIncome: "",
    monthlyExpenses: "",
    creditScoreRange: "",
    existingDebts: "",
    bankAccountType: "",
    
    // Assets
    savingsAmount: "",
    investmentsAmount: "",
    propertyValue: "",
    vehicleValue: "",
    
    // Loan Details
    loanAmount: "",
    loanPurpose: "",
    loanTerm: "",
    additionalNotes: "",
  })

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(prev => prev + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const newId = `LA-2024-${Math.floor(Math.random() * 9000) + 1000}`
    
    const application: LoanApplication = {
      id: newId,
      submittedAt: new Date().toISOString(),
      status: "pending",
      personalInfo: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        address: {
          street: formData.streetAddress,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        }
      },
      employment: {
        status: formData.employmentStatus,
        employerName: formData.employerName,
        jobTitle: formData.jobTitle,
        yearsEmployed: Number(formData.yearsEmployed),
        workPhone: formData.workPhone,
      },
      financial: {
        annualIncome: Number(formData.annualIncome),
        monthlyExpenses: Number(formData.monthlyExpenses),
        creditScoreRange: formData.creditScoreRange,
        existingDebts: Number(formData.existingDebts),
        assets: {
          savings: Number(formData.savingsAmount),
          investments: Number(formData.investmentsAmount),
          property: Number(formData.propertyValue),
          vehicles: Number(formData.vehicleValue),
        }
      },
      loanDetails: {
        amount: Number(formData.loanAmount),
        purpose: formData.loanPurpose,
        termMonths: Number(formData.loanTerm),
        additionalNotes: formData.additionalNotes,
      },
      aiAnalysis: {
        recommendation: Math.random() > 0.3 ? "approve" : "reject",
        confidence: Math.floor(Math.random() * 30) + 55,
        riskScore: Math.floor(Math.random() * 40) + 30,
        biasFlags: formData.zipCode.startsWith("9") ? ["Geographic correlation detected"] : [],
        featureImportance: [
          { feature: "Credit Score", impact: Math.floor(Math.random() * 30) - 10 },
          { feature: "Annual Income", impact: Math.floor(Math.random() * 25) },
          { feature: "Employment Years", impact: Math.floor(Math.random() * 20) - 5 },
          { feature: "Debt-to-Income", impact: -Math.floor(Math.random() * 15) },
          { feature: "Loan Amount", impact: Math.floor(Math.random() * 20) - 10 },
        ]
      }
    }
    
    addApplication(application)
    setApplicationId(newId)
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="h-20 w-20 rounded-full bg-[#10b981]/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-[#10b981]" />
          </div>
          <h1 className="text-2xl font-bold text-[#f1f5f9] mb-2">
            Application Submitted!
          </h1>
          <p className="text-[#94a3b8] mb-6">
            Your loan application has been received and is being processed by our AI system.
          </p>
          <div className="p-4 rounded-xl bg-[#1e293b] border border-[#334155] mb-6">
            <p className="text-xs text-[#94a3b8] mb-1">Application ID</p>
            <p className="text-xl font-mono font-bold text-[#3b82f6]">{applicationId}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30 mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-[#f59e0b] mt-0.5" />
              <div className="text-left">
                <p className="text-sm font-medium text-[#f59e0b]">Under Review</p>
                <p className="text-xs text-[#94a3b8] mt-1">
                  Your application has been flagged for human review to ensure fair treatment. 
                  A decision will be made within 24-48 hours.
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/" className="flex-1">
              <Button 
                variant="outline" 
                className="w-full border-[#334155] text-[#f1f5f9] hover:bg-[#1e293b] bg-transparent"
              >
                Back to Home
              </Button>
            </Link>
            <Link href="/dashboard" className="flex-1">
              <Button className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white">
                View in Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0f172a]">
      {/* Header */}
      <header className="border-b border-[#334155] bg-[#0f172a]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-linear-to-br from-[#3b82f6] to-[#1d4ed8] flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-[#f1f5f9]">Aegis Alliance</span>
          </Link>
          <Link href="/">
            <Button 
              variant="ghost" 
              size="sm"
              className="text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1e293b]"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div 
                    className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors ${
                      currentStep >= step.id 
                        ? "bg-[#3b82f6] text-white" 
                        : "bg-[#1e293b] text-[#64748b] border border-[#334155]"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  <span className={`text-xs mt-2 ${
                    currentStep >= step.id ? "text-[#f1f5f9]" : "text-[#64748b]"
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div 
                    className={`h-0.5 w-16 mx-2 transition-colors ${
                      currentStep > step.id ? "bg-[#3b82f6]" : "bg-[#334155]"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="p-8 rounded-2xl bg-[#1e293b] border border-[#334155]">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#f1f5f9]">Personal Information</h2>
                <p className="text-sm text-[#94a3b8] mt-1">Tell us about yourself</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Full Legal Name</Label>
                  <Input 
                    placeholder="John Michael Smith"
                    value={formData.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Email Address</Label>
                  <Input 
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Phone Number</Label>
                  <Input 
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Date of Birth</Label>
                  <Input 
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => updateField("dateOfBirth", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9]"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-[#f1f5f9]">Social Security Number</Label>
                  <Input 
                    placeholder="XXX-XX-XXXX"
                    value={formData.ssn}
                    onChange={(e) => updateField("ssn", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#334155]">
                <h3 className="text-lg font-semibold text-[#f1f5f9] mb-4 flex items-center gap-2">
                  <Home className="h-5 w-5 text-[#3b82f6]" />
                  Current Address
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <Label className="text-[#f1f5f9]">Street Address</Label>
                    <Input 
                      placeholder="123 Main Street, Apt 4B"
                      value={formData.streetAddress}
                      onChange={(e) => updateField("streetAddress", e.target.value)}
                      className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#f1f5f9]">City</Label>
                    <Input 
                      placeholder="San Francisco"
                      value={formData.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[#f1f5f9]">State</Label>
                      <Select value={formData.state} onValueChange={(v) => updateField("state", v)}>
                        <SelectTrigger className="bg-[#0f172a] border-[#334155] text-[#f1f5f9]">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1e293b] border-[#334155]">
                          <SelectItem value="CA">California</SelectItem>
                          <SelectItem value="NY">New York</SelectItem>
                          <SelectItem value="TX">Texas</SelectItem>
                          <SelectItem value="FL">Florida</SelectItem>
                          <SelectItem value="WA">Washington</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[#f1f5f9]">ZIP Code</Label>
                      <Input 
                        placeholder="94102"
                        value={formData.zipCode}
                        onChange={(e) => updateField("zipCode", e.target.value)}
                        className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Employment Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#f1f5f9]">Employment Information</h2>
                <p className="text-sm text-[#94a3b8] mt-1">Tell us about your employment</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Employment Status</Label>
                  <Select value={formData.employmentStatus} onValueChange={(v) => updateField("employmentStatus", v)}>
                    <SelectTrigger className="bg-[#0f172a] border-[#334155] text-[#f1f5f9]">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1e293b] border-[#334155]">
                      <SelectItem value="full-time">Full-Time Employee</SelectItem>
                      <SelectItem value="part-time">Part-Time Employee</SelectItem>
                      <SelectItem value="self-employed">Self-Employed</SelectItem>
                      <SelectItem value="contractor">Contractor</SelectItem>
                      <SelectItem value="retired">Retired</SelectItem>
                      <SelectItem value="unemployed">Unemployed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Years at Current Job</Label>
                  <Input 
                    type="number"
                    placeholder="5"
                    value={formData.yearsEmployed}
                    onChange={(e) => updateField("yearsEmployed", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Employer Name</Label>
                  <Input 
                    placeholder="Acme Corporation"
                    value={formData.employerName}
                    onChange={(e) => updateField("employerName", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Job Title</Label>
                  <Input 
                    placeholder="Software Engineer"
                    value={formData.jobTitle}
                    onChange={(e) => updateField("jobTitle", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-[#f1f5f9]">Work Phone (Optional)</Label>
                  <Input 
                    placeholder="(555) 987-6543"
                    value={formData.workPhone}
                    onChange={(e) => updateField("workPhone", e.target.value)}
                    className="bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Financial Information */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#f1f5f9]">Financial Information</h2>
                <p className="text-sm text-[#94a3b8] mt-1">Help us understand your financial situation</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Annual Income (Before Taxes)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                    <Input 
                      type="number"
                      placeholder="75000"
                      value={formData.annualIncome}
                      onChange={(e) => updateField("annualIncome", e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Monthly Expenses</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                    <Input 
                      type="number"
                      placeholder="3500"
                      value={formData.monthlyExpenses}
                      onChange={(e) => updateField("monthlyExpenses", e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Credit Score Range</Label>
                  <Select value={formData.creditScoreRange} onValueChange={(v) => updateField("creditScoreRange", v)}>
                    <SelectTrigger className="bg-[#0f172a] border-[#334155] text-[#f1f5f9]">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1e293b] border-[#334155]">
                      <SelectItem value="excellent">Excellent (750+)</SelectItem>
                      <SelectItem value="good">Good (700-749)</SelectItem>
                      <SelectItem value="fair">Fair (650-699)</SelectItem>
                      <SelectItem value="poor">Poor (600-649)</SelectItem>
                      <SelectItem value="bad">Bad (Below 600)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Existing Debts</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                    <Input 
                      type="number"
                      placeholder="15000"
                      value={formData.existingDebts}
                      onChange={(e) => updateField("existingDebts", e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#334155]">
                <h3 className="text-lg font-semibold text-[#f1f5f9] mb-4">Assets</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[#f1f5f9]">Savings Account Balance</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                      <Input 
                        type="number"
                        placeholder="25000"
                        value={formData.savingsAmount}
                        onChange={(e) => updateField("savingsAmount", e.target.value)}
                        className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#f1f5f9]">Investments (Stocks, Bonds, etc.)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                      <Input 
                        type="number"
                        placeholder="50000"
                        value={formData.investmentsAmount}
                        onChange={(e) => updateField("investmentsAmount", e.target.value)}
                        className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#f1f5f9]">Property Value (if owned)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                      <Input 
                        type="number"
                        placeholder="350000"
                        value={formData.propertyValue}
                        onChange={(e) => updateField("propertyValue", e.target.value)}
                        className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#f1f5f9]">Vehicle Value</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                      <Input 
                        type="number"
                        placeholder="25000"
                        value={formData.vehicleValue}
                        onChange={(e) => updateField("vehicleValue", e.target.value)}
                        className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Loan Details */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#f1f5f9]">Loan Details</h2>
                <p className="text-sm text-[#94a3b8] mt-1">Tell us about the loan you need</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Requested Loan Amount</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                    <Input 
                      type="number"
                      placeholder="50000"
                      value={formData.loanAmount}
                      onChange={(e) => updateField("loanAmount", e.target.value)}
                      className="pl-10 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[#f1f5f9]">Loan Term</Label>
                  <Select value={formData.loanTerm} onValueChange={(v) => updateField("loanTerm", v)}>
                    <SelectTrigger className="bg-[#0f172a] border-[#334155] text-[#f1f5f9]">
                      <SelectValue placeholder="Select term" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1e293b] border-[#334155]">
                      <SelectItem value="12">12 months</SelectItem>
                      <SelectItem value="24">24 months</SelectItem>
                      <SelectItem value="36">36 months</SelectItem>
                      <SelectItem value="48">48 months</SelectItem>
                      <SelectItem value="60">60 months</SelectItem>
                      <SelectItem value="84">84 months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-[#f1f5f9]">Loan Purpose</Label>
                  <Select value={formData.loanPurpose} onValueChange={(v) => updateField("loanPurpose", v)}>
                    <SelectTrigger className="bg-[#0f172a] border-[#334155] text-[#f1f5f9]">
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1e293b] border-[#334155]">
                      <SelectItem value="home-purchase">Home Purchase</SelectItem>
                      <SelectItem value="home-improvement">Home Improvement</SelectItem>
                      <SelectItem value="auto">Auto Purchase</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="debt-consolidation">Debt Consolidation</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="medical">Medical Expenses</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-[#f1f5f9]">Additional Notes (Optional)</Label>
                  <Textarea 
                    placeholder="Provide any additional information that might help us understand your loan request..."
                    value={formData.additionalNotes}
                    onChange={(e) => updateField("additionalNotes", e.target.value)}
                    className="min-h-30 bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Review */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#f1f5f9]">Review Your Application</h2>
                <p className="text-sm text-[#94a3b8] mt-1">Please verify all information before submitting</p>
              </div>
              
              <div className="space-y-6">
                {/* Personal Info Summary */}
                <div className="p-4 rounded-xl bg-[#0f172a] border border-[#334155]">
                  <div className="flex items-center gap-2 mb-3">
                    <User className="h-4 w-4 text-[#3b82f6]" />
                    <h3 className="font-medium text-[#f1f5f9]">Personal Information</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[#64748b]">Full Name</p>
                      <p className="text-[#f1f5f9]">{formData.fullName || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Email</p>
                      <p className="text-[#f1f5f9]">{formData.email || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Phone</p>
                      <p className="text-[#f1f5f9]">{formData.phone || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Address</p>
                      <p className="text-[#f1f5f9]">
                        {formData.city && formData.state ? `${formData.city}, ${formData.state} ${formData.zipCode}` : "—"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Employment Summary */}
                <div className="p-4 rounded-xl bg-[#0f172a] border border-[#334155]">
                  <div className="flex items-center gap-2 mb-3">
                    <Briefcase className="h-4 w-4 text-[#3b82f6]" />
                    <h3 className="font-medium text-[#f1f5f9]">Employment</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[#64748b]">Status</p>
                      <p className="text-[#f1f5f9] capitalize">{formData.employmentStatus?.replace("-", " ") || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Employer</p>
                      <p className="text-[#f1f5f9]">{formData.employerName || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Job Title</p>
                      <p className="text-[#f1f5f9]">{formData.jobTitle || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Years Employed</p>
                      <p className="text-[#f1f5f9]">{formData.yearsEmployed ? `${formData.yearsEmployed} years` : "—"}</p>
                    </div>
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="p-4 rounded-xl bg-[#0f172a] border border-[#334155]">
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign className="h-4 w-4 text-[#3b82f6]" />
                    <h3 className="font-medium text-[#f1f5f9]">Financial Information</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[#64748b]">Annual Income</p>
                      <p className="text-[#f1f5f9]">
                        {formData.annualIncome ? `$${Number(formData.annualIncome).toLocaleString()}` : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Credit Score</p>
                      <p className="text-[#f1f5f9] capitalize">{formData.creditScoreRange || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Existing Debts</p>
                      <p className="text-[#f1f5f9]">
                        {formData.existingDebts ? `$${Number(formData.existingDebts).toLocaleString()}` : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Total Assets</p>
                      <p className="text-[#f1f5f9]">
                        ${(
                          Number(formData.savingsAmount || 0) + 
                          Number(formData.investmentsAmount || 0) + 
                          Number(formData.propertyValue || 0) + 
                          Number(formData.vehicleValue || 0)
                        ).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Loan Summary */}
                <div className="p-4 rounded-xl bg-[#3b82f6]/10 border border-[#3b82f6]/30">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="h-4 w-4 text-[#3b82f6]" />
                    <h3 className="font-medium text-[#f1f5f9]">Loan Request</h3>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-[#64748b]">Amount</p>
                      <p className="text-xl font-bold text-[#3b82f6]">
                        {formData.loanAmount ? `$${Number(formData.loanAmount).toLocaleString()}` : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Term</p>
                      <p className="text-xl font-bold text-[#f1f5f9]">
                        {formData.loanTerm ? `${formData.loanTerm} mo` : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#64748b]">Purpose</p>
                      <p className="text-[#f1f5f9] capitalize">
                        {formData.loanPurpose?.replace("-", " ") || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Consent */}
                <div className="p-4 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30">
                  <p className="text-sm text-[#94a3b8]">
                    By submitting this application, you consent to Aegis Alliance using AI-assisted 
                    decision making to evaluate your loan request. You have the right to request a 
                    human review of any automated decision. Your data will be processed in accordance 
                    with our Privacy Policy.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-[#334155]">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="border-[#334155] text-[#f1f5f9] hover:bg-[#0f172a] disabled:opacity-50 bg-transparent"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            {currentStep < 5 ? (
              <Button
                onClick={nextStep}
                className="bg-[#3b82f6] hover:bg-[#2563eb] text-white"
              >
                Next Step
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-[#10b981] hover:bg-[#059669] text-white min-w-40"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Submit Application
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
