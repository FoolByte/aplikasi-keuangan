"use client"

import { format } from "date-fns"
import { id } from "date-fns/locale"
import { Pencil, Trash2, Utensils, Car, ShoppingBag, FileText, Tv, Heart, BookOpen, MoreHorizontal, Briefcase, Laptop, TrendingUp, Gift, PlusCircle } from "lucide-react"
import type { Account, Transaction } from "@/types"
import { Button } from "@/components/ui/button"
import { CurrencyDisplay } from "@/components/shared/CurrencyDisplay"

const iconMap: Record<string, typeof Utensils> = {
  food: Utensils, transport: Car, shopping: ShoppingBag, bills: FileText,
  entertainment: Tv, health: Heart, education: BookOpen, other: MoreHorizontal,
  salary: Briefcase, freelance: Laptop, investment: TrendingUp, gift: Gift,
  other_income: PlusCircle,
}

export function TransactionList({
  items,
  accounts,
  onEdit,
  onDelete,
}: {
  items: Transaction[]
  accounts: Account[]
  onEdit: (item: Transaction) => void
  onDelete: (item: Transaction) => void
}) {
  const accountMap = new Map(accounts.map((a) => [a.id, a.name]))

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-10 text-center">
        <div className="mb-3 text-5xl">📭</div>
        <h3 className="text-lg font-semibold">Belum ada transaksi</h3>
        <p className="text-sm text-muted-foreground">Mulai catat pemasukan dan pengeluaran kamu</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const Icon = iconMap[item.category] ?? MoreHorizontal
        return (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-xl border bg-card p-3 transition hover:shadow-sm active:scale-[0.98]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
              <Icon className="h-5 w-5 text-muted-foreground" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-medium">{item.title}</span>
              <span className="text-xs text-muted-foreground">
                {format(new Date(item.date), "dd MMM yyyy", { locale: id })} · {item.category} · {accountMap.get(item.account_id) ?? "—"}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <CurrencyDisplay amount={item.amount} type={item.type} size="sm" />
              <div className="flex flex-col gap-0.5">
                <Button size="icon" variant="ghost" onClick={() => onEdit(item)} aria-label="Edit transaksi" className="h-7 w-7">
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => onDelete(item)} aria-label="Hapus transaksi" className="h-7 w-7 text-rose-500">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
