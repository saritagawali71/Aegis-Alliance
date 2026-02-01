"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

interface GovernanceHealthScoreProps {
  score: number
  trend: "up" | "down" | "stable"
  change: number
}

export function GovernanceHealthScore({ score, trend, change }: GovernanceHealthScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "#10b981" // emerald
    if (score >= 60) return "#f59e0b" // amber
    return "#ef4444" // red
  }

  const scoreColor = getScoreColor(score)
  const circumference = 2 * Math.PI * 90
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <Card className="bg-[#1e293b] border-[#334155] overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#3b82f6]" />
            Governance Health Score
          </CardTitle>
          <div className={`flex items-center gap-1 text-xs font-medium ${
            trend === "up" ? "text-[#10b981]" : trend === "down" ? "text-[#ef4444]" : "text-[#94a3b8]"
          }`}>
            {trend === "up" ? (
              <TrendingUp className="h-3 w-3" />
            ) : trend === "down" ? (
              <TrendingDown className="h-3 w-3" />
            ) : null}
            <span>{trend === "up" ? "+" : trend === "down" ? "-" : ""}{change}%</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center py-6">
        <div className="relative">
          <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="#334155"
              strokeWidth="12"
            />
            {/* Progress circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke={scoreColor}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
              style={{
                filter: `drop-shadow(0 0 8px ${scoreColor}40)`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span 
              className="text-5xl font-bold"
              style={{ color: scoreColor }}
            >
              {score}
            </span>
            <span className="text-sm text-[#94a3b8] mt-1">out of 100</span>
          </div>
        </div>
        
        <div className="mt-6 grid grid-cols-3 gap-4 w-full max-w-sm">
          <div className="text-center">
            <div className="h-2 w-full rounded-full bg-[#334155] mb-2">
              <div className="h-2 rounded-full bg-[#10b981]" style={{ width: "92%" }} />
            </div>
            <span className="text-xs text-[#94a3b8]">Fairness</span>
            <span className="block text-sm font-semibold text-[#f1f5f9]">92%</span>
          </div>
          <div className="text-center">
            <div className="h-2 w-full rounded-full bg-[#334155] mb-2">
              <div className="h-2 rounded-full bg-[#3b82f6]" style={{ width: "87%" }} />
            </div>
            <span className="text-xs text-[#94a3b8]">Transparency</span>
            <span className="block text-sm font-semibold text-[#f1f5f9]">87%</span>
          </div>
          <div className="text-center">
            <div className="h-2 w-full rounded-full bg-[#334155] mb-2">
              <div className="h-2 rounded-full bg-[#f59e0b]" style={{ width: "78%" }} />
            </div>
            <span className="text-xs text-[#94a3b8]">Compliance</span>
            <span className="block text-sm font-semibold text-[#f1f5f9]">78%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
