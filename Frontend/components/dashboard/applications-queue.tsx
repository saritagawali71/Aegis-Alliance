"use client"

import { useState } from "react"
import { useApplicationStore, type LoanApplication } from "@/lib/application-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { 
  User, 
  DollarSign, 
  Briefcase, 
  MapPin,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Clock,
  Brain,
  TrendingUp,
  TrendingDown,
  FileText
} from "lucide-react"

interface ApplicationDetailProps {
  application: LoanApplication
  onClose: () => void
}

function ApplicationDetail({ application, onClose }: ApplicationDetailProps) {
  const { reviewApplication } = useApplicationStore()
  const [justification, setJustification] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleDecision = async (decision: "approved" | "rejected") => {
    if (!justification.trim()) return
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    reviewApplication(application.id, decision, justification, "Alex Chen")
    setIsSubmitting(false)
    onClose()
  }

  const aiAnalysis = application.aiAnalysis

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-[#f1f5f9]">
              Application {application.id}
            </h3>
            {aiAnalysis.biasFlags.length > 0 && (
              <Badge className="bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30">
                <AlertTriangle className="h-3 w-3 mr-1" />
                Bias Alert
              </Badge>
            )}
          </div>
          <p className="text-sm text-[#94a3b8] mt-1">
            Submitted {new Date(application.submittedAt).toLocaleString()}
          </p>
        </div>
        <Badge 
          className={
            aiAnalysis.recommendation === "approve"
              ? "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30"
              : "bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/30"
          }
        >
          AI Recommends: {aiAnalysis.recommendation === "approve" ? "Approve" : "Reject"}
        </Badge>
      </div>

      {/* Applicant Summary */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#0f172a] border border-[#334155]">
          <div className="flex items-center gap-2 mb-3">
            <User className="h-4 w-4 text-[#3b82f6]" />
            <h4 className="font-medium text-[#f1f5f9]">Applicant</h4>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#64748b]">Name</span>
              <span className="text-[#f1f5f9]">{application.personalInfo.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748b]">Email</span>
              <span className="text-[#f1f5f9]">{application.personalInfo.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748b]">Location</span>
              <span className="text-[#f1f5f9]">
                {application.personalInfo.address.city}, {application.personalInfo.address.state}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0f172a] border border-[#334155]">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase className="h-4 w-4 text-[#3b82f6]" />
            <h4 className="font-medium text-[#f1f5f9]">Employment</h4>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#64748b]">Status</span>
              <span className="text-[#f1f5f9] capitalize">{application.employment.status.replace("-", " ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748b]">Employer</span>
              <span className="text-[#f1f5f9]">{application.employment.employerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748b]">Tenure</span>
              <span className="text-[#f1f5f9]">{application.employment.yearsEmployed} years</span>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Request */}
      <div className="p-4 rounded-xl bg-[#3b82f6]/10 border border-[#3b82f6]/30">
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="h-4 w-4 text-[#3b82f6]" />
          <h4 className="font-medium text-[#f1f5f9]">Loan Request</h4>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-[#64748b]">Amount</p>
            <p className="text-xl font-bold text-[#3b82f6]">
              ${application.loanDetails.amount.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748b]">Term</p>
            <p className="text-xl font-bold text-[#f1f5f9]">
              {application.loanDetails.termMonths} mo
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748b]">Purpose</p>
            <p className="text-sm font-medium text-[#f1f5f9] capitalize">
              {application.loanDetails.purpose.replace("-", " ")}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748b]">Annual Income</p>
            <p className="text-xl font-bold text-[#10b981]">
              ${application.financial.annualIncome.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* AI Analysis */}
      <div className="p-4 rounded-xl bg-[#0f172a] border border-[#334155]">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="h-4 w-4 text-[#3b82f6]" />
          <h4 className="font-medium text-[#f1f5f9]">AI Analysis (Glass Box)</h4>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Confidence & Risk */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-[#94a3b8]">Confidence</span>
                <span className="text-[#f1f5f9]">{aiAnalysis.confidence}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#334155]">
                <div 
                  className={`h-2 rounded-full ${
                    aiAnalysis.confidence >= 80 ? "bg-[#10b981]" :
                    aiAnalysis.confidence >= 60 ? "bg-[#f59e0b]" : "bg-[#ef4444]"
                  }`}
                  style={{ width: `${aiAnalysis.confidence}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-[#94a3b8]">Risk Score</span>
                <span className="text-[#f1f5f9]">{aiAnalysis.riskScore}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#334155]">
                <div 
                  className={`h-2 rounded-full ${
                    aiAnalysis.riskScore <= 30 ? "bg-[#10b981]" :
                    aiAnalysis.riskScore <= 60 ? "bg-[#f59e0b]" : "bg-[#ef4444]"
                  }`}
                  style={{ width: `${aiAnalysis.riskScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* Feature Importance */}
          <div>
            <p className="text-sm text-[#94a3b8] mb-2">Feature Importance</p>
            <div className="space-y-2">
              {aiAnalysis.featureImportance.map((feature) => (
                <div key={feature.feature} className="flex items-center gap-2">
                  {feature.impact >= 0 ? (
                    <TrendingUp className="h-3 w-3 text-[#10b981]" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-[#ef4444]" />
                  )}
                  <span className="text-xs text-[#94a3b8] flex-1">{feature.feature}</span>
                  <span className={`text-xs font-medium ${
                    feature.impact >= 0 ? "text-[#10b981]" : "text-[#ef4444]"
                  }`}>
                    {feature.impact >= 0 ? "+" : ""}{feature.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bias Alerts */}
        {aiAnalysis.biasFlags.length > 0 && (
          <div className="mt-4 p-3 rounded-lg bg-[#f59e0b]/10 border border-[#f59e0b]/30">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-[#f59e0b]" />
              <span className="text-sm font-medium text-[#f59e0b]">Bias Flags Detected</span>
            </div>
            <ul className="text-xs text-[#94a3b8] space-y-1">
              {aiAnalysis.biasFlags.map((flag, i) => (
                <li key={i}>- {flag}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Human Decision */}
      <div className="p-4 rounded-xl bg-[#1e293b] border border-[#334155]">
        <h4 className="font-medium text-[#f1f5f9] mb-3">Human Review Decision</h4>
        <Textarea
          placeholder="Provide justification for your decision (required for audit trail)..."
          value={justification}
          onChange={(e) => setJustification(e.target.value)}
          className="min-h-[100px] bg-[#0f172a] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] mb-4"
        />
        <div className="flex gap-3">
          <Button
            onClick={() => handleDecision("approved")}
            disabled={!justification.trim() || isSubmitting}
            className="flex-1 bg-[#10b981] hover:bg-[#059669] text-white"
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Approve
          </Button>
          <Button
            onClick={() => handleDecision("rejected")}
            disabled={!justification.trim() || isSubmitting}
            className="flex-1 bg-[#ef4444] hover:bg-[#dc2626] text-white"
          >
            <XCircle className="h-4 w-4 mr-2" />
            Reject
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ApplicationsQueue() {
  const { applications } = useApplicationStore()
  const [selectedApp, setSelectedApp] = useState<LoanApplication | null>(null)
  
  const pendingApps = applications.filter(a => a.status === "pending")

  if (pendingApps.length === 0) {
    return (
      <Card className="bg-[#1e293b] border-[#334155]">
        <CardContent className="p-8 text-center">
          <div className="h-16 w-16 rounded-full bg-[#334155] flex items-center justify-center mx-auto mb-4">
            <FileText className="h-8 w-8 text-[#64748b]" />
          </div>
          <h3 className="text-lg font-medium text-[#f1f5f9] mb-2">No New Applications</h3>
          <p className="text-sm text-[#94a3b8]">
            Applications submitted through the User Portal will appear here in real-time.
          </p>
        </CardContent>
      </Card>
    )
  }

  if (selectedApp) {
    return (
      <Card className="bg-[#1e293b] border-[#334155]">
        <CardHeader className="border-b border-[#334155]">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-[#94a3b8]">
              Application Review
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedApp(null)}
              className="text-[#94a3b8] hover:text-[#f1f5f9]"
            >
              Back to Queue
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <ApplicationDetail 
            application={selectedApp} 
            onClose={() => setSelectedApp(null)} 
          />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-[#1e293b] border-[#334155]">
      <CardHeader className="border-b border-[#334155]">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-[#94a3b8]">
            New Applications from User Portal
          </CardTitle>
          <Badge className="bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/30 animate-pulse">
            {pendingApps.length} New
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-3">
          {pendingApps.map((app) => (
            <button
              key={app.id}
              onClick={() => setSelectedApp(app)}
              className="w-full p-4 rounded-xl bg-[#0f172a] border border-[#334155] hover:border-[#3b82f6]/50 transition-colors text-left"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#3b82f6]/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-[#3b82f6]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#f1f5f9]">{app.personalInfo.fullName}</p>
                    <p className="text-xs text-[#64748b]">{app.id}</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-[#64748b]" />
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-[#3b82f6]">
                  <DollarSign className="h-4 w-4" />
                  <span>${app.loanDetails.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1 text-[#94a3b8]">
                  <MapPin className="h-4 w-4" />
                  <span>{app.personalInfo.address.city}, {app.personalInfo.address.state}</span>
                </div>
                <div className="flex items-center gap-1 text-[#94a3b8]">
                  <Clock className="h-4 w-4" />
                  <span>Just now</span>
                </div>
                {app.aiAnalysis.biasFlags.length > 0 && (
                  <Badge className="bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30 text-xs">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Bias Flag
                  </Badge>
                )}
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
