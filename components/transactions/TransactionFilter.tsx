"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/constants"

export interface TransactionFilterValue {
  search: string
  category: string
  type: "all" | "income" | "expense"
}

export function TransactionFilter({ value, onChange }: { value: TransactionFilterValue; onChange: (v: TransactionFilterValue) => void }) {
  return (
    <div className="grid gap-2 md:grid-cols-3">
      <Input
        placeholder="Cari transaksi..."
        value={value.search}
        onChange={(e) => onChange({ ...value, search: e.target.value })}
      />
      <Select value={value.category} onValueChange={(v) => onChange({ ...value, category: v ?? "all" })}>
        <SelectTrigger><SelectValue placeholder="Kategori" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Semua Kategori</SelectItem>
          {[...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].map((c) => (
            <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={value.type} onValueChange={(v) => onChange({ ...value, type: v as TransactionFilterValue["type"] ?? "all" })}>
        <SelectTrigger><SelectValue placeholder="Tipe" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Semua</SelectItem>
          <SelectItem value="income">Pemasukan</SelectItem>
          <SelectItem value="expense">Pengeluaran</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
