export type TransactionType = "income" | "expense"

export interface Transaction {
  id: string
  user_id?: string
  title: string
  amount: number
  type: TransactionType
  category: string
  account_id: string
  date: string
  note?: string | null
  created_at: string
  updated_at: string
}

export type AccountType = "bank" | "cash" | "ewallet" | "investment"

export interface Account {
  id: string
  user_id?: string
  name: string
  type: AccountType
  balance: number
  currency: "IDR" | "USD"
  color: string
  icon: string
  created_at: string
}

export interface Budget {
  id: string
  user_id?: string
  category: string
  limit_amount: number
  spent_amount: number
  period: "monthly" | "weekly"
  month: number
  year: number
  color: string
  created_at: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  created_at: string
}

export interface TransactionFilters {
  from?: string
  to?: string
  category?: string
  account_id?: string
  type?: "all" | TransactionType
  search?: string
  page?: number
  pageSize?: number
}

export interface DashboardSummary {
  totalBalance: number
  monthlyIncome: number
  monthlyExpense: number
  budgetUsagePercent: number
}
