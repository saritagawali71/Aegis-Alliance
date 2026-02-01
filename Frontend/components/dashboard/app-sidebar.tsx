"use client"

import Image from "next/image"
import {
  LayoutDashboard,
  ClipboardCheck,
  BarChart3,
  FileText,
  Settings,
  HelpCircle,
  ChevronDown,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const mainNavItems = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    isActive: true,
    badge: null,
  },
  {
    title: "Pending Reviews",
    icon: ClipboardCheck,
    isActive: false,
    badge: 12,
  },
  {
    title: "Bias & Fairness Metrics",
    icon: BarChart3,
    isActive: false,
    badge: null,
  },
  {
    title: "Audit Logs",
    icon: FileText,
    isActive: false,
    badge: null,
  },
]

const systemItems = [
  {
    title: "Settings",
    icon: Settings,
  },
  {
    title: "Help & Support",
    icon: HelpCircle,
  },
]

interface AppSidebarProps {
  pendingCount?: number
}

export function AppSidebar({ pendingCount = 12 }: AppSidebarProps) {
  const navItems = mainNavItems.map(item => 
    item.title === "Pending Reviews" 
      ? { ...item, badge: pendingCount }
      : item
  )
  return (
    <Sidebar className="border-r border-[#334155]">
      <SidebarHeader className="p-4 border-b border-[#334155]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg">
            <Image 
              src="/aegis.png" 
              alt="Aegis Alliance Logo" 
              width={40} 
              height={40}
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-[#f1f5f9]">Aegis Alliance</span>
            <span className="text-xs text-[#94a3b8]">AI Governance Platform</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-4 py-2">
            Main Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={item.isActive}
                    className={`mx-2 rounded-lg transition-all duration-200 ${
                      item.isActive 
                        ? "bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/30" 
                        : "text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1e293b]"
                    }`}
                  >
                    <item.icon className={`h-4 w-4 ${item.isActive ? "text-[#3b82f6]" : ""}`} />
                    <span className="flex-1">{item.title}</span>
                    {item.badge && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f59e0b] text-[10px] font-semibold text-[#0f172a]">
                        {item.badge}
                      </span>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="bg-[#334155] mx-4" />

        <SidebarGroup>
          <Collapsible defaultOpen className="group/collapsible">
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel className="text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-4 py-2 cursor-pointer hover:text-[#f1f5f9] flex items-center justify-between w-full">
                Quick Stats
                <ChevronDown className="h-3 w-3 transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="px-4 py-2 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#94a3b8]">Models Active</span>
                  <span className="text-sm font-semibold text-[#f1f5f9]">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#94a3b8]">Decisions Today</span>
                  <span className="text-sm font-semibold text-[#3b82f6]">1,847</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#94a3b8]">Compliance Rate</span>
                  <span className="text-sm font-semibold text-[#10b981]">98.6%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#94a3b8]">Active Alerts</span>
                  <span className="text-sm font-semibold text-[#f59e0b]">3</span>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-[#334155] p-2">
        <SidebarMenu>
          {systemItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton className="mx-2 text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1e293b] rounded-lg">
                <item.icon className="h-4 w-4" />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
