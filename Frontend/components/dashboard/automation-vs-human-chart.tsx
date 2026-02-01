"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { Bot, User } from "lucide-react"

const data = [
  { day: "Mon", automated: 245, human: 32 },
  { day: "Tue", automated: 312, human: 45 },
  { day: "Wed", automated: 287, human: 28 },
  { day: "Thu", automated: 356, human: 51 },
  { day: "Fri", automated: 298, human: 38 },
  { day: "Sat", automated: 156, human: 12 },
  { day: "Sun", automated: 123, human: 8 },
]

interface TooltipPayload {
  dataKey: string
  value: number
  payload: { day: string }
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload || payload.length === 0) return null
  
  return (
    <div className="bg-[#0f172a] border border-[#334155] rounded-lg p-3 shadow-lg">
      <p className="text-xs text-[#f1f5f9] font-medium mb-2">{payload[0]?.payload?.day}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2 text-xs">
          <div 
            className="h-2 w-2 rounded-full" 
            style={{ backgroundColor: entry.dataKey === 'automated' ? '#3b82f6' : '#f59e0b' }}
          />
          <span className="text-[#94a3b8]">
            {entry.dataKey === 'automated' ? 'AI Automated' : 'Human Override'}:
          </span>
          <span className="text-[#f1f5f9] font-medium">{entry.value}</span>
        </div>
      ))}
    </div>
  )
}

export function AutomationVsHumanChart() {
  const totalAutomated = data.reduce((sum, d) => sum + d.automated, 0)
  const totalHuman = data.reduce((sum, d) => sum + d.human, 0)
  const automationRate = ((totalAutomated / (totalAutomated + totalHuman)) * 100).toFixed(1)

  return (
    <Card className="bg-[#1e293b] border-[#334155]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-[#94a3b8]">
            Automation vs. Human Intervention
          </CardTitle>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#3b82f6]" />
              <span className="text-xs text-[#94a3b8]">AI Automated</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#f59e0b]" />
              <span className="text-xs text-[#94a3b8]">Human Override</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6 mb-4">
          <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#3b82f6]/10 border border-[#3b82f6]/30">
            <Bot className="h-5 w-5 text-[#3b82f6]" />
            <div>
              <p className="text-xs text-[#94a3b8]">Automation Rate</p>
              <p className="text-lg font-bold text-[#3b82f6]">{automationRate}%</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#f59e0b]/10 border border-[#f59e0b]/30">
            <User className="h-5 w-5 text-[#f59e0b]" />
            <div>
              <p className="text-xs text-[#94a3b8]">Human Reviews</p>
              <p className="text-lg font-bold text-[#f59e0b]">{totalHuman}</p>
            </div>
          </div>
        </div>
        
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={4}>
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <Tooltip 
                content={<CustomTooltip />}
                cursor={{ fill: '#334155', opacity: 0.5 }}
              />
              <Bar 
                dataKey="automated" 
                fill="#3b82f6" 
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
              <Bar 
                dataKey="human" 
                fill="#f59e0b" 
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
