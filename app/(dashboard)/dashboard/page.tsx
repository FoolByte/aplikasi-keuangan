"use client"

import { useMemo } from "react"
import { SummaryCards } from "@/components/dashboard/SummaryCards"
import { SpendingChart } from "@/components/dashboard/SpendingChart"
import { RecentTransactions } from "@/components/dashboard/RecentTransactions"
import { useTransactions } from "@/hooks/useTransactions"

export default function DashboardPage() {
  const { transactions } = useTransactions({ page: 1, pageSize: 100 })

  const summary = useMemo(() => {
    const income = transactions.filter((t) => t.type === "income").reduce((acc, t) => acc + t.amount, 0)
    const expense = transactions.filter((t) => t.type === "expense").reduce((acc, t) => acc + t.amount, 0)
    return { income, expense }
  }, [transactions])

  return (
    <div className="space-y-6">
      <SummaryCards income={summary.income} expense={summary.expense} />
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><SpendingChart transactions={transactions} /></div>
        <div><RecentTransactions transactions={transactions} /></div>
      </section>
    </div>
  )
}
