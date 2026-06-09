export const APP_NAME = "FinanceFlow"

export const EXPENSE_CATEGORIES = [
  { id: "food", label: "Makanan & Minuman", icon: "Utensils", color: "#f97316" },
  { id: "transport", label: "Transportasi", icon: "Car", color: "#3b82f6" },
  { id: "shopping", label: "Belanja", icon: "ShoppingBag", color: "#8b5cf6" },
  { id: "bills", label: "Tagihan", icon: "FileText", color: "#ef4444" },
  { id: "entertainment", label: "Hiburan", icon: "Tv", color: "#ec4899" },
  { id: "health", label: "Kesehatan", icon: "Heart", color: "#10b981" },
  { id: "education", label: "Pendidikan", icon: "BookOpen", color: "#06b6d4" },
  { id: "other", label: "Lainnya", icon: "MoreHorizontal", color: "#6b7280" },
] as const

export const INCOME_CATEGORIES = [
  { id: "salary", label: "Gaji", icon: "Briefcase", color: "#10b981" },
  { id: "freelance", label: "Freelance", icon: "Laptop", color: "#3b82f6" },
  { id: "investment", label: "Investasi", icon: "TrendingUp", color: "#f59e0b" },
  { id: "gift", label: "Hadiah", icon: "Gift", color: "#ec4899" },
  { id: "other_income", label: "Lainnya", icon: "PlusCircle", color: "#6b7280" },
] as const

export const ACCOUNT_TYPES = [
  { value: "bank", label: "Bank" },
  { value: "cash", label: "Cash" },
  { value: "ewallet", label: "E-Wallet" },
  { value: "investment", label: "Investasi" },
] as const

export const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#6b7280"]
