import { create } from 'zustand'

export interface LoanApplication {
  id: string
  submittedAt: string
  status: "pending" | "approved" | "rejected" | "under-review"
  personalInfo: {
    fullName: string
    email: string
    phone: string
    dateOfBirth: string
    address: {
      street: string
      city: string
      state: string
      zipCode: string
    }
  }
  employment: {
    status: string
    employerName: string
    jobTitle: string
    yearsEmployed: number
    workPhone: string
  }
  financial: {
    annualIncome: number
    monthlyExpenses: number
    creditScoreRange: string
    existingDebts: number
    assets: {
      savings: number
      investments: number
      property: number
      vehicles: number
    }
  }
  loanDetails: {
    amount: number
    purpose: string
    termMonths: number
    additionalNotes: string
  }
  aiAnalysis: {
    recommendation: "approve" | "reject"
    confidence: number
    riskScore: number
    biasFlags: string[]
    featureImportance: Array<{
      feature: string
      impact: number
    }>
  }
  humanReview?: {
    reviewedBy: string
    decision: "approved" | "rejected"
    justification: string
    reviewedAt: string
  }
}

interface ApplicationStore {
  applications: LoanApplication[]
  addApplication: (application: LoanApplication) => void
  updateApplication: (id: string, updates: Partial<LoanApplication>) => void
  reviewApplication: (
    id: string, 
    decision: "approved" | "rejected", 
    justification: string,
    reviewedBy: string
  ) => void
  getApplicationById: (id: string) => LoanApplication | undefined
  getPendingApplications: () => LoanApplication[]
  getReviewedApplications: () => LoanApplication[]
}

export const useApplicationStore = create<ApplicationStore>((set, get) => ({
  applications: [],
  
  addApplication: (application) => {
    set((state) => ({
      applications: [application, ...state.applications]
    }))
  },
  
  updateApplication: (id, updates) => {
    set((state) => ({
      applications: state.applications.map(app => 
        app.id === id ? { ...app, ...updates } : app
      )
    }))
  },
  
  reviewApplication: (id, decision, justification, reviewedBy) => {
    set((state) => ({
      applications: state.applications.map(app => 
        app.id === id 
          ? { 
              ...app, 
              status: decision,
              humanReview: {
                reviewedBy,
                decision,
                justification,
                reviewedAt: new Date().toISOString()
              }
            } 
          : app
      )
    }))
  },
  
  getApplicationById: (id) => {
    return get().applications.find(app => app.id === id)
  },
  
  getPendingApplications: () => {
    return get().applications.filter(app => app.status === "pending" || app.status === "under-review")
  },
  
  getReviewedApplications: () => {
    return get().applications.filter(app => app.status === "approved" || app.status === "rejected")
  }
}))
