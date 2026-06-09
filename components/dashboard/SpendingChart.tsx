"use client"

import { useMemo, useState } from "react"
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { Transaction } from "@/types"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function SpendingChart({ transactions }: { transactions: Transaction[] }) {
  const [mode, setMode] = useState<"bar" | "line">("bar")

  const data = useMemo(() => {
    const byMonth = new Map<string, { month: string; income: number; expense: number }>()
    transactions.forEach((t) => {
      const month = new Date(t.date).toLocaleString("id-ID", { month: "short", year: "2-digit" })
      const prev = byMonth.get(month) ?? { month, income: 0, expense: 0 }
      if (t.type === "income") prev.income += t.amount
      else prev.expense += t.amount
      byMonth.set(month, prev)
    })
    return Array.from(byMonth.values()).slice(-6)
  }, [transactions])

  return (
    <div className="rounded-xl border p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Monthly Spending Chart</h3>
        <Tabs value={mode} onValueChange={(v) => setMode(v as "bar" | "line")}> <TabsList><TabsTrigger value="bar">Bar</TabsTrigger><TabsTrigger value="line">Line</TabsTrigger></TabsList></Tabs>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          {mode === "bar" ? (
            <BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Legend /><Bar dataKey="income" fill="#10b981" name="Pemasukan" /><Bar dataKey="expense" fill="#f43f5e" name="Pengeluaran" /></BarChart>
          ) : (
            <LineChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Legend /><Line type="monotone" dataKey="income" stroke="#10b981" name="Pemasukan" /><Line type="monotone" dataKey="expense" stroke="#f43f5e" name="Pengeluaran" /></LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
