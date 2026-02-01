"use client"

import Link from "next/link"
import Image from "next/image"
import { 
  FileText, 
  ArrowRight, 
  Building2, 
  User,
  CheckCircle2,
  Lock,
  Zap,
  BarChart3,
  Eye
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-[#f1f5f9]">
      {/* Header */}
      <header className="border-b border-[#334155]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg flex items-center justify-center">
              <Image 
                src="/aegis.png" 
                alt="Aegis Alliance Logo" 
                width={40} 
                height={40}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#f1f5f9]">Aegis Alliance</h1>
              <p className="text-xs text-[#64748b]">AI Governance Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/apply">
              <Button variant="ghost" className="text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#1e293b]">
                Apply for Loan
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="border-[#334155] text-[#f1f5f9] hover:bg-[#1e293b] bg-transparent">
                Admin Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#3b82f6] text-sm mb-6">
            <Zap className="h-4 w-4" />
            AI-Powered Lending with Human Oversight
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#f1f5f9] leading-tight">
            Fair, Transparent, and
            <span className="text-[#3b82f6]"> Responsible</span> AI Lending
          </h2>
          <p className="text-lg text-[#94a3b8] mt-6 leading-relaxed">
            Aegis Alliance combines cutting-edge AI with human expertise to deliver 
            fast loan decisions while ensuring fairness, transparency, and regulatory compliance.
          </p>
        </div>

        {/* Portal Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">
          {/* User Portal Card */}
          <Link href="/apply" className="group">
            <div className="h-full p-8 rounded-2xl bg-[#1e293b] border border-[#334155] hover:border-[#3b82f6] transition-all duration-300 hover:shadow-lg hover:shadow-[#3b82f6]/10">
              <div className="h-14 w-14 rounded-xl bg-[#10b981]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="h-7 w-7 text-[#10b981]" />
              </div>
              <h3 className="text-xl font-bold text-[#f1f5f9] mb-2">
                Loan Application Portal
              </h3>
              <p className="text-[#94a3b8] mb-6">
                Apply for a loan with our streamlined application process. 
                Get fast decisions powered by transparent AI.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Quick online application",
                  "Real-time status tracking",
                  "Transparent decision explanations",
                  "Secure data handling"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#94a3b8]">
                    <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-[#10b981] font-medium group-hover:gap-3 transition-all">
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </Link>

          {/* Admin Portal Card */}
          <Link href="/dashboard" className="group">
            <div className="h-full p-8 rounded-2xl bg-[#1e293b] border border-[#334155] hover:border-[#3b82f6] transition-all duration-300 hover:shadow-lg hover:shadow-[#3b82f6]/10">
              <div className="h-14 w-14 rounded-xl bg-[#3b82f6]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="h-7 w-7 text-[#3b82f6]" />
              </div>
              <h3 className="text-xl font-bold text-[#f1f5f9] mb-2">
                Admin Dashboard
              </h3>
              <p className="text-[#94a3b8] mb-6">
                Access the AI Governance Dashboard to review applications, 
                monitor bias metrics, and ensure compliance.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Real-time application queue",
                  "Explainable AI decisions",
                  "Bias & fairness monitoring",
                  "Complete audit trail"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#94a3b8]">
                    <CheckCircle2 className="h-4 w-4 text-[#3b82f6]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-[#3b82f6] font-medium group-hover:gap-3 transition-all">
                Access Dashboard
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-[#334155] bg-[#1e293b]/30">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-[#f1f5f9]">
              Why Choose Aegis Alliance?
            </h3>
            <p className="text-[#94a3b8] mt-2">
              Built on principles of fairness, transparency, and accountability
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "Glass Box AI",
                description: "Every AI decision comes with clear explanations. See exactly which factors influenced the outcome.",
                color: "#3b82f6"
              },
              {
                icon: BarChart3,
                title: "Bias Monitoring",
                description: "Continuous monitoring for discriminatory patterns. We flag and address bias before it causes harm.",
                color: "#f59e0b"
              },
              {
                icon: Lock,
                title: "Human Oversight",
                description: "AI assists, humans decide. Every flagged application is reviewed by trained professionals.",
                color: "#10b981"
              }
            ].map((feature) => (
              <div 
                key={feature.title}
                className="p-6 rounded-xl bg-[#1e293b] border border-[#334155]"
              >
                <div 
                  className="h-12 w-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <feature.icon className="h-6 w-6" style={{ color: feature.color }} />
                </div>
                <h4 className="text-lg font-semibold text-[#f1f5f9] mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-[#94a3b8] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#334155]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Image 
                src="/aegis.png" 
                alt="Aegis Alliance Logo" 
                width={20} 
                height={20}
                className="object-contain"
              />
              <span className="text-sm text-[#94a3b8]">
                Aegis Alliance - Responsible AI Lending
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#64748b]">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Contact</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
