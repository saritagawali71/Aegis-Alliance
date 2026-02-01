"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/app-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { GovernanceHealthScore } from "@/components/dashboard/governance-health-score"
import { AutomationVsHumanChart } from "@/components/dashboard/automation-vs-human-chart"
import { RiskDistributionHeatmap } from "@/components/dashboard/risk-distribution-heatmap"
import { GlassBoxReview } from "@/components/dashboard/glass-box-review"
import { ApplicationsQueue } from "@/components/dashboard/applications-queue"
import { useApplicationStore } from "@/lib/application-store"
import { 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2,
  Clock,
  Users,
  FileText
} from "lucide-react"

const quickStats = [
  {
    label: "Total Decisions Today",
    value: "1,847",
    change: "+12.5%",
    trend: "up" as const,
    icon: Activity,
    color: "#3b82f6",
  },
  {
    label: "Approval Rate",
    value: "73.4%",
    change: "+2.1%",
    trend: "up" as const,
    icon: TrendingUp,
    color: "#10b981",
  },
  {
    label: "Active Alerts",
    value: "3",
    change: "-2",
    trend: "down" as const,
    icon: AlertTriangle,
    color: "#f59e0b",
  },
  {
    label: "Compliance Score",
    value: "98.6%",
    change: "+0.3%",
    trend: "up" as const,
    icon: CheckCircle2,
    color: "#10b981",
  },
]

export default function DashboardPage() {
  const { applications } = useApplicationStore()
  const pendingCount = applications.filter(a => a.status === "pending").length + 12 // 12 existing mock

  return (
    <SidebarProvider>
      <AppSidebar pendingCount={pendingCount} />
      <SidebarInset className="bg-[#0f172a]">
        <DashboardHeader />
        
        <main className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Page Title */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-[#f1f5f9]">
                  Governance Overview
                </h1>
                <p className="text-sm text-[#94a3b8] mt-1">
                  Monitor AI decision-making, bias metrics, and compliance status
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#64748b]">
                <Clock className="h-4 w-4" />
                Last updated: {new Date().toLocaleString()}
              </div>
            </div>

            {/* New Applications Alert */}
            {applications.filter(a => a.status === "pending").length > 0 && (
              <div className="p-4 rounded-xl bg-[#3b82f6]/10 border border-[#3b82f6]/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#3b82f6]/20 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-[#3b82f6]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#f1f5f9]">
                      {applications.filter(a => a.status === "pending").length} New Application(s) Received
                    </p>
                    <p className="text-xs text-[#94a3b8]">
                      Real-time submissions from the User Portal
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#3b82f6] text-white text-xs font-medium animate-pulse">
                  Live
                </span>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-[#1e293b] border border-[#334155] hover:border-[#3b82f6]/30 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-[#94a3b8] font-medium">{stat.label}</p>
                      <p className="text-2xl font-bold text-[#f1f5f9] mt-1">{stat.value}</p>
                    </div>
                    <div 
                      className="h-10 w-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}15` }}
                    >
                      <stat.icon className="h-5 w-5" style={{ color: stat.color }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className={`text-xs font-medium ${
                      stat.trend === "up" ? "text-[#10b981]" : "text-[#ef4444]"
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-[#64748b]">vs yesterday</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Governance Health Score - Takes 1 column */}
              <div className="lg:col-span-1">
                <GovernanceHealthScore 
                  score={86} 
                  trend="up" 
                  change={2.4} 
                />
              </div>
              
              {/* Charts - Take 2 columns */}
              <div className="lg:col-span-2 space-y-6">
                <AutomationVsHumanChart />
                <RiskDistributionHeatmap />
              </div>
            </div>

            {/* New Applications from User Portal */}
            {applications.filter(a => a.status === "pending").length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-[#f1f5f9]">
                    New Applications
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-xs font-medium border border-[#3b82f6]/30 animate-pulse">
                    Real-time
                  </span>
                </div>
                <ApplicationsQueue />
              </div>
            )}

            {/* Glass Box Review Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-[#f1f5f9]">
                    Flagged Applications (Demo Data)
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] text-xs font-medium border border-[#f59e0b]/30">
                    {pendingCount} Pending
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#94a3b8]" />
                  <span className="text-xs text-[#94a3b8]">Requires human review</span>
                </div>
              </div>
              
              <GlassBoxReview />
            </div>

            {/* Recent Activity Feed */}
            <div className="p-6 rounded-xl bg-[#1e293b] border border-[#334155]">
              <h3 className="text-sm font-medium text-[#f1f5f9] mb-4">Recent Audit Activity</h3>
              <div className="space-y-4">
                {[
                  ...applications.slice(0, 2).map(app => ({
                    action: "New Application Submitted",
                    user: app.personalInfo.fullName,
                    id: app.id,
                    time: "Just now",
                    type: "info" as const
                  })),
                  {
                    action: "Application Approved",
                    user: "Maria Santos",
                    id: "LA-2024-8846",
                    time: "2 minutes ago",
                    type: "success" as const
                  },
                  {
                    action: "Bias Alert Generated",
                    user: "System",
                    id: "Model: Credit-V3",
                    time: "15 minutes ago",
                    type: "warning" as const
                  },
                  {
                    action: "Application Rejected",
                    user: "James Wilson",
                    id: "LA-2024-8845",
                    time: "32 minutes ago",
                    type: "error" as const
                  },
                ].map((activity, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-[#334155] last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-2 w-2 rounded-full ${
                        activity.type === "success" ? "bg-[#10b981]" :
                        activity.type === "warning" ? "bg-[#f59e0b]" :
                        activity.type === "error" ? "bg-[#ef4444]" :
                        "bg-[#3b82f6]"
                      }`} />
                      <div>
                        <p className="text-sm text-[#f1f5f9]">{activity.action}</p>
                        <p className="text-xs text-[#64748b]">
                          by {activity.user} - {activity.id}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-[#64748b]">{activity.time}</span>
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
