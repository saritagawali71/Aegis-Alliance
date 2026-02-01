"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, RefreshCw } from "lucide-react"
import { useState, useEffect } from "react"

const categories = ["Credit", "Fraud", "Compliance", "Market", "Operational"]
const timeSlots = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"]

// Generate risk data for heatmap
const generateHeatmapData = () => {
  return categories.map(category => ({
    category,
    values: timeSlots.map(() => Math.random() * 100)
  }))
}

const getRiskColor = (value: number) => {
  if (value < 25) return "#10b981" // emerald - low risk
  if (value < 50) return "#3b82f6" // blue - moderate
  if (value < 75) return "#f59e0b" // amber - elevated
  return "#ef4444" // red - high risk
}

const getRiskLevel = (value: number) => {
  if (value < 25) return "Low"
  if (value < 50) return "Moderate"
  if (value < 75) return "Elevated"
  return "High"
}

export function RiskDistributionHeatmap() {
  const [data, setData] = useState(generateHeatmapData)
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateHeatmapData())
      setLastUpdated(new Date())
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setData(generateHeatmapData())
      setLastUpdated(new Date())
      setIsRefreshing(false)
    }, 500)
  }

  // Calculate overall risk
  const allValues = data.flatMap(d => d.values)
  const avgRisk = allValues.reduce((a, b) => a + b, 0) / allValues.length
  const highRiskCount = allValues.filter(v => v >= 75).length

  return (
    <Card className="bg-[#1e293b] border-[#334155]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm font-medium text-[#94a3b8]">
              Real-time Risk Distribution
            </CardTitle>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
              </span>
              <span className="text-[10px] font-medium text-[#10b981]">LIVE</span>
            </div>
          </div>
          <button 
            onClick={handleRefresh}
            className="p-1.5 rounded-md hover:bg-[#334155] transition-colors"
            title="Refresh data"
          >
            <RefreshCw className={`h-4 w-4 text-[#94a3b8] ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Summary stats */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0f172a]">
            <span className="text-xs text-[#94a3b8]">Avg Risk:</span>
            <span 
              className="text-sm font-semibold"
              style={{ color: getRiskColor(avgRisk) }}
            >
              {avgRisk.toFixed(1)}%
            </span>
          </div>
          {highRiskCount > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#ef4444]/10 border border-[#ef4444]/30">
              <AlertTriangle className="h-3 w-3 text-[#ef4444]" />
              <span className="text-xs text-[#ef4444] font-medium">
                {highRiskCount} High Risk Zones
              </span>
            </div>
          )}
        </div>

        {/* Heatmap grid */}
        <div className="overflow-x-auto">
          <div className="min-w-[400px]">
            {/* Time labels */}
            <div className="flex mb-2 pl-24">
              {timeSlots.map(time => (
                <div key={time} className="flex-1 text-center text-xs text-[#94a3b8]">
                  {time}
                </div>
              ))}
            </div>

            {/* Heatmap rows */}
            <div className="space-y-1">
              {data.map(row => (
                <div key={row.category} className="flex items-center gap-2">
                  <div className="w-20 text-xs text-[#94a3b8] text-right pr-2 truncate">
                    {row.category}
                  </div>
                  <div className="flex-1 flex gap-1">
                    {row.values.map((value, i) => (
                      <div
                        key={i}
                        className="flex-1 h-10 rounded-md transition-all duration-300 hover:scale-105 cursor-pointer relative group"
                        style={{ 
                          backgroundColor: getRiskColor(value),
                          opacity: 0.7 + (value / 300)
                        }}
                      >
                        {/* Tooltip on hover */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#0f172a] border border-[#334155] rounded text-xs text-[#f1f5f9] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                          <div className="font-medium">{row.category}</div>
                          <div className="text-[#94a3b8]">{timeSlots[i]}</div>
                          <div style={{ color: getRiskColor(value) }}>
                            {value.toFixed(1)}% - {getRiskLevel(value)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-[#334155]">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#10b981]" />
                <span className="text-xs text-[#94a3b8]">Low</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#3b82f6]" />
                <span className="text-xs text-[#94a3b8]">Moderate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#f59e0b]" />
                <span className="text-xs text-[#94a3b8]">Elevated</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#ef4444]" />
                <span className="text-xs text-[#94a3b8]">High</span>
              </div>
            </div>

            {/* Last updated */}
            <div className="text-center mt-2">
              <span className="text-[10px] text-[#64748b]">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
