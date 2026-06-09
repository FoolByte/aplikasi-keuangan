import { cn, formatCurrency } from "@/lib/utils"

interface CurrencyDisplayProps {
  amount: number
  currency?: "IDR" | "USD"
  type?: "income" | "expense" | "neutral"
  size?: "sm" | "md" | "lg"
}

export function CurrencyDisplay({ amount, currency = "IDR", type = "neutral", size = "md" }: CurrencyDisplayProps) {
  return (
    <span
      className={cn(
        "font-mono",
        size === "sm" && "text-sm",
        size === "md" && "text-base",
        size === "lg" && "text-2xl font-bold",
        type === "income" && "text-emerald-500",
        type === "expense" && "text-rose-500",
        type === "neutral" && "text-foreground"
      )}
    >
      {type === "income" ? "+" : type === "expense" ? "-" : ""}
      {formatCurrency(Math.abs(amount), currency)}
    </span>
  )
}
