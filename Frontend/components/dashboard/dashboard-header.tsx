"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, Search, User, ChevronDown, Play, LayoutDashboard, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function DashboardHeader() {
  const pathname = usePathname()
  const isDemo = pathname === "/demo"
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-[#334155] bg-[#0f172a]/95 backdrop-blur px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1e293b]" />
        <div className="hidden md:flex relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
          <Input 
            placeholder="Search applications, models, logs..." 
            className="w-80 pl-9 bg-[#1e293b] border-[#334155] text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Navigation Buttons */}
        <Link href="/">
          <Button 
            variant="outline" 
            size="sm"
            className="border-[#334155] text-[#f1f5f9] hover:bg-[#1e293b] hover:text-[#f1f5f9] bg-transparent"
          >
            <Home className="h-4 w-4 mr-2" />
            Home
          </Button>
        </Link>
        {isDemo ? (
          <Link href="/dashboard">
            <Button 
              variant="outline" 
              size="sm"
              className="border-[#334155] text-[#f1f5f9] hover:bg-[#1e293b] hover:text-[#f1f5f9] bg-transparent"
            >
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
          </Link>
        ) : (
          <Link href="/demo">
            <Button 
              size="sm"
              className="bg-[#3b82f6] hover:bg-[#2563eb] text-white"
            >
              <Play className="h-4 w-4 mr-2" />
              Demo
            </Button>
          </Link>
        )}

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1e293b]"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#ef4444] text-[10px] font-medium text-white flex items-center justify-center">
                3
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 bg-[#1e293b] border-[#334155]">
            <DropdownMenuLabel className="text-[#f1f5f9]">Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#334155]" />
            <DropdownMenuItem className="text-[#f1f5f9] focus:bg-[#334155] focus:text-[#f1f5f9] cursor-pointer">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">New bias alert detected</p>
                <p className="text-xs text-[#94a3b8]">Credit scoring model - 2 minutes ago</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[#f1f5f9] focus:bg-[#334155] focus:text-[#f1f5f9] cursor-pointer">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">12 applications pending review</p>
                <p className="text-xs text-[#94a3b8]">Requires human intervention - 15 minutes ago</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[#f1f5f9] focus:bg-[#334155] focus:text-[#f1f5f9] cursor-pointer">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Monthly compliance report ready</p>
                <p className="text-xs text-[#94a3b8]">January 2024 - 1 hour ago</p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="flex items-center gap-2 text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1e293b] px-2"
            >
              <div className="h-8 w-8 rounded-full bg-[#3b82f6]/20 flex items-center justify-center">
                <User className="h-4 w-4 text-[#3b82f6]" />
              </div>
              <div className="hidden md:flex flex-col items-start text-left">
                <span className="text-sm font-medium text-[#f1f5f9]">Sarita Gawali</span>
                <span className="text-xs text-[#64748b]">Risk Analyst</span>
              </div>
              <ChevronDown className="h-4 w-4 hidden md:block" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-[#1e293b] border-[#334155]">
            <DropdownMenuLabel className="text-[#f1f5f9]">My Account</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#334155]" />
            <DropdownMenuItem className="text-[#f1f5f9] focus:bg-[#334155] focus:text-[#f1f5f9] cursor-pointer">
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[#f1f5f9] focus:bg-[#334155] focus:text-[#f1f5f9] cursor-pointer">
              Audit History
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[#f1f5f9] focus:bg-[#334155] focus:text-[#f1f5f9] cursor-pointer">
              API Keys
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-[#334155]" />
            <DropdownMenuItem className="text-[#ef4444] focus:bg-[#ef4444]/10 focus:text-[#ef4444] cursor-pointer">
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
