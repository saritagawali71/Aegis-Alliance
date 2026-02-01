"use client"

import { useState, useEffect } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/app-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { GovernanceHealthScore } from "@/components/dashboard/governance-health-score"
import { AutomationVsHumanChart } from "@/components/dashboard/automation-vs-human-chart"
import { RiskDistributionHeatmap } from "@/components/dashboard/risk-distribution-heatmap"
import { GlassBoxReview } from "@/components/dashboard/glass-box-review"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Bot,
  User,
  FileText,
  Shield,
  X,
  Sparkles
} from "lucide-react"

const demoSteps = [
  {
    id: 1,
    title: "New Loan Application Arrives",
    description: "A loan application for $45,000 is submitted by Sarah Mitchell. The AI model begins processing...",
    highlight: "application",
    icon: FileText,
  },
  {
    id: 2,
    title: "AI Model Analyzes Application",
    description: "The Credit-V3 model evaluates 47 features including credit score, income, debt ratio, and payment history.",
    highlight: "ai-processing",
    icon: Bot,
  },
  {
    id: 3,
    title: "Risk Assessment Complete",
    description: "Model predicts DENY with 65% confidence. Low confidence triggers human review requirement.",
    highlight: "risk",
    icon: AlertTriangle,
  },
  {
    id: 4,
    title: "Bias Detection Alert",
    description: "Fairness monitoring detects potential bias: Zip code correlates with protected demographic attributes.",
    highlight: "bias",
    icon: Shield,
  },
  {
    id: 5,
    title: "Flagged for Human Review",
    description: "Application added to Pending Reviews queue. A compliance officer must review before final decision.",
    highlight: "queue",
    icon: User,
  },
  {
    id: 6,
    title: "Glass Box Explainability",
    description: "Reviewer opens the Glass Box module to see SHAP values explaining each feature's contribution to the decision.",
    highlight: "glassbox",
    icon: Sparkles,
  },
  {
    id: 7,
    title: "Human Decision Required",
    description: "The reviewer analyzes the explanation, recognizes potential bias, and must provide written justification.",
    highlight: "action",
    icon: CheckCircle2,
  },
]

export default function DemoPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showTour, setShowTour] = useState(true)
  const [notifications, setNotifications] = useState<Array<{id: number, message: string, type: string}>>([])

  // Auto-advance steps when playing
  useEffect(() => {
    if (isPlaying && currentStep < demoSteps.length) {
      const timer = setTimeout(() => {
        if (currentStep < demoSteps.length - 1) {
          setCurrentStep(prev => prev + 1)
          addNotification(demoSteps[currentStep + 1].title, "info")
        } else {
          setIsPlaying(false)
        }
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [isPlaying, currentStep])

  const addNotification = (message: string, type: string) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 3000)
  }

  const handleNext = () => {
    if (currentStep < demoSteps.length - 1) {
      setCurrentStep(prev => prev + 1)
      addNotification(demoSteps[currentStep + 1].title, "info")
    }
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsPlaying(false)
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
    if (!isPlaying && currentStep === 0) {
      addNotification(demoSteps[0].title, "info")
    }
  }

  const currentHighlight = demoSteps[currentStep]?.highlight

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#0f172a] relative">
        <DashboardHeader />
        
        {/* Notification Stack */}
        <div className="fixed top-20 right-6 z-50 space-y-2">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="bg-[#1e293b] border border-[#3b82f6]/50 rounded-lg p-3 shadow-lg shadow-[#3b82f6]/20 animate-in slide-in-from-right-5 fade-in duration-300 flex items-center gap-3 min-w-[280px]"
            >
              <div className="h-8 w-8 rounded-full bg-[#3b82f6]/10 flex items-center justify-center">
                <Bot className="h-4 w-4 text-[#3b82f6]" />
              </div>
              <div>
                <p className="text-xs text-[#94a3b8]">System Event</p>
                <p className="text-sm text-[#f1f5f9]">{notification.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Tour Panel */}
        {showTour && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4">
            <Card className="bg-[#1e293b]/95 backdrop-blur-lg border-[#3b82f6]/30 shadow-xl shadow-[#3b82f6]/10">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center">
                      {demoSteps[currentStep] && (() => {
                        const IconComponent = demoSteps[currentStep].icon
                        return <IconComponent className="h-5 w-5 text-[#3b82f6]" />
                      })()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-[#3b82f6] text-white text-[10px]">
                          Step {currentStep + 1} of {demoSteps.length}
                        </Badge>
                        {isPlaying && (
                          <Badge className="bg-[#10b981] text-white text-[10px] animate-pulse">
                            Live Demo
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-[#f1f5f9] mt-1">
                        {demoSteps[currentStep]?.title}
                      </h3>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowTour(false)}
                    className="text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#334155] -mt-1 -mr-1"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <p className="text-sm text-[#94a3b8] mb-4">
                  {demoSteps[currentStep]?.description}
                </p>

                {/* Progress Bar */}
                <div className="h-1 bg-[#334155] rounded-full mb-4 overflow-hidden">
                  <div 
                    className="h-full bg-[#3b82f6] transition-all duration-500 rounded-full"
                    style={{ width: `${((currentStep + 1) / demoSteps.length) * 100}%` }}
                  />
                </div>

                {/* Step Indicators */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  {demoSteps.map((step, index) => (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentStep 
                          ? "w-6 bg-[#3b82f6]" 
                          : index < currentStep 
                            ? "w-2 bg-[#10b981]" 
                            : "w-2 bg-[#334155]"
                      }`}
                    />
                  ))}
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    className="border-[#334155] text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#334155] bg-transparent"
                  >
                    <RotateCcw className="h-4 w-4 mr-1" />
                    Reset
                  </Button>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={togglePlay}
                      className={`border-[#334155] ${isPlaying ? "text-[#f59e0b] border-[#f59e0b]/30" : "text-[#3b82f6] border-[#3b82f6]/30"} hover:bg-[#334155]`}
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-4 w-4 mr-1" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-1" />
                          Auto Play
                        </>
                      )}
                    </Button>
                    
                    <Button
                      size="sm"
                      onClick={handleNext}
                      disabled={currentStep >= demoSteps.length - 1}
                      className="bg-[#3b82f6] hover:bg-[#2563eb] text-white disabled:opacity-50"
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Minimized Tour Button */}
        {!showTour && (
          <Button
            onClick={() => setShowTour(true)}
            className="fixed bottom-6 right-6 z-50 bg-[#3b82f6] hover:bg-[#2563eb] text-white shadow-lg shadow-[#3b82f6]/30"
          >
            <Play className="h-4 w-4 mr-2" />
            Resume Demo
          </Button>
        )}
        
        <main className="flex-1 overflow-auto pb-40">
          <div className="p-6 space-y-6">
            {/* Demo Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 border border-[#3b82f6]/30">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-[#3b82f6] flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-[#f1f5f9]">
                    Interactive Demo Mode
                  </h1>
                  <p className="text-sm text-[#94a3b8]">
                    Experience the complete AI governance workflow - from loan application to human review
                  </p>
                </div>
              </div>
            </div>

            {/* Simulated Application Status */}
            <div className={`p-4 rounded-xl border transition-all duration-500 ${
              currentHighlight === "application" || currentHighlight === "ai-processing"
                ? "bg-[#3b82f6]/10 border-[#3b82f6] shadow-lg shadow-[#3b82f6]/20"
                : currentHighlight === "bias" || currentHighlight === "risk"
                  ? "bg-[#f59e0b]/10 border-[#f59e0b] shadow-lg shadow-[#f59e0b]/20"
                  : "bg-[#1e293b] border-[#334155]"
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-3 w-3 rounded-full ${
                    currentStep >= 2 ? "bg-[#f59e0b] animate-pulse" : currentStep >= 1 ? "bg-[#3b82f6] animate-pulse" : "bg-[#334155]"
                  }`} />
                  <span className="text-sm font-medium text-[#f1f5f9]">
                    Application LA-2024-8847: Sarah Mitchell - $45,000 Loan
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {currentStep >= 1 && (
                    <Badge className="bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/30 animate-in fade-in duration-300">
                      <Bot className="h-3 w-3 mr-1" />
                      AI Processing
                    </Badge>
                  )}
                  {currentStep >= 3 && (
                    <Badge className="bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/30 animate-in fade-in duration-300">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Bias Alert
                    </Badge>
                  )}
                  {currentStep >= 4 && (
                    <Badge className="bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30 animate-in fade-in duration-300">
                      <User className="h-3 w-3 mr-1" />
                      Human Review Required
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className={`lg:col-span-1 transition-all duration-500 ${
                currentHighlight === "risk" ? "ring-2 ring-[#3b82f6] ring-offset-2 ring-offset-[#0f172a] rounded-xl" : ""
              }`}>
                <GovernanceHealthScore 
                  score={currentStep >= 3 ? 82 : 86} 
                  trend="up" 
                  change={2.4} 
                />
              </div>
              
              <div className="lg:col-span-2 space-y-6">
                <div className={`transition-all duration-500 ${
                  currentHighlight === "ai-processing" ? "ring-2 ring-[#3b82f6] ring-offset-2 ring-offset-[#0f172a] rounded-xl" : ""
                }`}>
                  <AutomationVsHumanChart />
                </div>
                <div className={`transition-all duration-500 ${
                  currentHighlight === "risk" ? "ring-2 ring-[#f59e0b] ring-offset-2 ring-offset-[#0f172a] rounded-xl" : ""
                }`}>
                  <RiskDistributionHeatmap />
                </div>
              </div>
            </div>

            {/* Glass Box Review - Highlighted in later steps */}
            <div className={`transition-all duration-500 ${
              currentHighlight === "glassbox" || currentHighlight === "action" 
                ? "ring-2 ring-[#3b82f6] ring-offset-2 ring-offset-[#0f172a] rounded-xl" 
                : currentStep < 5 ? "opacity-50 pointer-events-none" : ""
            }`}>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-[#f1f5f9]">
                  Flagged Applications
                </h2>
                {currentStep >= 4 && (
                  <Badge className="bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30 animate-pulse">
                    1 New
                  </Badge>
                )}
              </div>
              <GlassBoxReview />
            </div>

            {/* Workflow Summary */}
            <div className="p-6 rounded-xl bg-[#1e293b] border border-[#334155]">
              <h3 className="text-sm font-medium text-[#f1f5f9] mb-4">Workflow Progress</h3>
              <div className="grid grid-cols-7 gap-2">
                {demoSteps.map((step, index) => (
                  <div key={step.id} className="text-center">
                    <div className={`h-12 w-12 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
                      index < currentStep 
                        ? "bg-[#10b981] text-white" 
                        : index === currentStep 
                          ? "bg-[#3b82f6] text-white animate-pulse" 
                          : "bg-[#334155] text-[#94a3b8]"
                    }`}>
                      {index < currentStep ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <step.icon className="h-5 w-5" />
                      )}
                    </div>
                    <p className={`text-[10px] mt-2 ${
                      index <= currentStep ? "text-[#f1f5f9]" : "text-[#64748b]"
                    }`}>
                      {step.title.split(" ").slice(0, 2).join(" ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
