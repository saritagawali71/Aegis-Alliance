"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  User, 
  FileText, 
  Clock,
  Brain,
  Scale,
  Loader2
} from "lucide-react"

interface FeatureImportance {
  feature: string
  value: number
  direction: "positive" | "negative"
}

const featureImportanceData: FeatureImportance[] = [
  { feature: "Credit Score", value: 20, direction: "positive" },
  { feature: "Debt-to-Income Ratio", value: 15, direction: "negative" },
  { feature: "Employment Length", value: 12, direction: "positive" },
  { feature: "Annual Income", value: 10, direction: "negative" },
  { feature: "Loan Amount", value: 8, direction: "negative" },
  { feature: "Payment History", value: 18, direction: "positive" },
  { feature: "Credit Utilization", value: 7, direction: "negative" },
]

interface GlassBoxReviewProps {
  applicationId?: string
  applicantName?: string
  loanAmount?: number
  confidence?: number
  prediction?: "Approve" | "Deny"
  biasAlerts?: string[]
}

export function GlassBoxReview({
  applicationId = "LA-2024-8847",
  applicantName = "Sarah Mitchell",
  loanAmount = 45000,
  confidence = 65,
  prediction = "Deny",
  biasAlerts = ["Age-based correlation detected", "Zip code proxy variable flagged"]
}: GlassBoxReviewProps) {
  const [justification, setJustification] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleAction = (action: "approve" | "reject") => {
    if (!justification.trim()) {
      return
    }
    setIsSubmitting(true)
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  const getConfidenceColor = (conf: number) => {
    if (conf >= 80) return "#10b981"
    if (conf >= 60) return "#f59e0b"
    return "#ef4444"
  }

  const maxValue = Math.max(...featureImportanceData.map(f => Math.abs(f.value)))

  return (
    <Card className="bg-[#1e293b] border-[#334155] overflow-hidden">
      <CardHeader className="pb-4 border-b border-[#334155]">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Brain className="h-5 w-5 text-[#3b82f6]" />
              <CardTitle className="text-lg font-semibold text-[#f1f5f9]">
                Glass Box Review
              </CardTitle>
            </div>
            <p className="text-xs text-[#94a3b8]">
              AI Decision Explainability Module - SHAP Analysis
            </p>
          </div>
          {biasAlerts.length > 0 && (
            <Badge className="bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/30 hover:bg-[#ef4444]/20">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Bias Alert
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Application Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 rounded-lg bg-[#0f172a] border border-[#334155]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#3b82f6]/10 flex items-center justify-center">
              <FileText className="h-5 w-5 text-[#3b82f6]" />
            </div>
            <div>
              <p className="text-xs text-[#94a3b8]">Application ID</p>
              <p className="text-sm font-semibold text-[#f1f5f9]">{applicationId}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#8b5cf6]/10 flex items-center justify-center">
              <User className="h-5 w-5 text-[#8b5cf6]" />
            </div>
            <div>
              <p className="text-xs text-[#94a3b8]">Applicant</p>
              <p className="text-sm font-semibold text-[#f1f5f9]">{applicantName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#10b981]/10 flex items-center justify-center">
              <Scale className="h-5 w-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-xs text-[#94a3b8]">Loan Amount</p>
              <p className="text-sm font-semibold text-[#f1f5f9]">${loanAmount.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#f59e0b]/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-[#f59e0b]" />
            </div>
            <div>
              <p className="text-xs text-[#94a3b8]">AI Prediction</p>
              <p className={`text-sm font-semibold ${prediction === "Approve" ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                {prediction}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* SHAP Feature Importance Chart */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-medium text-[#f1f5f9] mb-4">Feature Importance (SHAP Values)</h3>
            <div className="space-y-3">
              {featureImportanceData.map((feature) => (
                <div key={feature.feature} className="flex items-center gap-3">
                  <div className="w-32 text-xs text-[#94a3b8] text-right truncate">
                    {feature.feature}
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 h-6 relative bg-[#0f172a] rounded overflow-hidden">
                      {/* Center line */}
                      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#334155]" />
                      {/* Bar */}
                      <div
                        className={`absolute top-1 bottom-1 rounded transition-all duration-500 ${
                          feature.direction === "positive" ? "bg-[#10b981]" : "bg-[#ef4444]"
                        }`}
                        style={{
                          left: feature.direction === "positive" ? "50%" : `${50 - (feature.value / maxValue) * 50}%`,
                          width: `${(feature.value / maxValue) * 50}%`,
                        }}
                      />
                    </div>
                    <span className={`text-xs font-medium w-10 text-right ${
                      feature.direction === "positive" ? "text-[#10b981]" : "text-[#ef4444]"
                    }`}>
                      {feature.direction === "positive" ? "+" : "-"}{feature.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-6 mt-4 text-xs text-[#94a3b8]">
              <span className="flex items-center gap-1">
                <span className="text-[#ef4444]">◀</span> Toward Denial
              </span>
              <span className="flex items-center gap-1">
                Toward Approval <span className="text-[#10b981]">▶</span>
              </span>
            </div>
          </div>

          {/* Confidence Meter & Bias Alerts */}
          <div className="space-y-6">
            {/* Confidence Meter */}
            <div className="p-4 rounded-lg bg-[#0f172a] border border-[#334155]">
              <h3 className="text-sm font-medium text-[#f1f5f9] mb-3">Confidence Meter</h3>
              <div className="relative">
                <svg viewBox="0 0 200 100" className="w-full">
                  {/* Background arc */}
                  <path
                    d="M 20 90 A 80 80 0 0 1 180 90"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* Confidence arc */}
                  <path
                    d="M 20 90 A 80 80 0 0 1 180 90"
                    fill="none"
                    stroke={getConfidenceColor(confidence)}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${(confidence / 100) * 251.2} 251.2`}
                    style={{ filter: `drop-shadow(0 0 6px ${getConfidenceColor(confidence)}40)` }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center pt-4">
                  <div className="text-center">
                    <span 
                      className="text-3xl font-bold"
                      style={{ color: getConfidenceColor(confidence) }}
                    >
                      {confidence}%
                    </span>
                    <p className="text-xs text-[#94a3b8] mt-1">
                      {confidence >= 80 ? "High" : confidence >= 60 ? "Medium" : "Low"} Confidence
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bias Alerts */}
            {biasAlerts.length > 0 && (
              <div className="p-4 rounded-lg bg-[#ef4444]/5 border border-[#ef4444]/30">
                <h3 className="text-sm font-medium text-[#ef4444] mb-3 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Bias Alerts ({biasAlerts.length})
                </h3>
                <ul className="space-y-2">
                  {biasAlerts.map((alert, index) => (
                    <li key={index} className="text-xs text-[#f1f5f9] flex items-start gap-2">
                      <span className="text-[#ef4444] mt-0.5">•</span>
                      {alert}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Action Center */}
        {!submitted ? (
          <div className="mt-6 p-4 rounded-lg bg-[#0f172a] border border-[#334155]">
            <h3 className="text-sm font-medium text-[#f1f5f9] mb-3">Action Center</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#94a3b8] block mb-2">
                  Human Justification <span className="text-[#ef4444]">*</span>
                  <span className="text-[#64748b] ml-1">(Required for audit logging)</span>
                </label>
                <Textarea
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  placeholder="Provide detailed reasoning for your decision. This will be permanently recorded in the audit log..."
                  className="min-h-[100px] bg-[#1e293b] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20"
                />
                <p className="text-xs text-[#64748b] mt-1">
                  {justification.length} characters
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => handleAction("approve")}
                  disabled={!justification.trim() || isSubmitting}
                  className="flex-1 bg-[#10b981] hover:bg-[#059669] text-white disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <CheckCircle className="h-4 w-4 mr-2" />
                  )}
                  Approve
                </Button>
                <Button
                  onClick={() => handleAction("reject")}
                  disabled={!justification.trim() || isSubmitting}
                  className="flex-1 bg-[#ef4444] hover:bg-[#dc2626] text-white disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-2" />
                  )}
                  Reject
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 p-4 rounded-lg bg-[#10b981]/10 border border-[#10b981]/30 text-center">
            <CheckCircle className="h-8 w-8 text-[#10b981] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#10b981]">Decision Recorded</p>
            <p className="text-xs text-[#94a3b8] mt-1">
              Your decision has been logged to the audit trail
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
