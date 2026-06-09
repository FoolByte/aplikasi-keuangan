"use client"

import { useMemo } from "react"
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/hooks/useTransactions"

export default function ReportsPage() {
  const { transactions } = useTransactions({ page: 1, pageSize: 500 })

  const monthly = useMemo(() => {
    const map = new Map<string, { month: string; income: number; expense: number }>()
    transactions.forEach((t) => {
      const month = new Date(t.date).toLocaleString("id-ID", { month: "short", year: "2-digit" })
      const curr = map.get(month) ?? { month, income: 0, expense: 0 }
      if (t.type === "income") curr.income += t.amount
      else curr.expense += t.amount
      map.set(month, curr)
    })
    return Array.from(map.values())
  }, [transactions])

  const byCategory = useMemo(() => {
    const map = new Map<string, number>()
    transactions.filter((t) => t.type === "expense").forEach((t) => map.set(t.category, (map.get(t.category) ?? 0) + t.amount))
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }))
  }, [transactions])

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Income vs Expense</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="income" fill="#10b981" /><Bar dataKey="expense" fill="#f43f5e" /></BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Spending by Category</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart><Pie data={byCategory} dataKey="value" nameKey="name" outerRadius={100} fill="#10b981" /><Tooltip /></PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader><CardTitle>Daily Spending Trend</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line type="monotone" dataKey="expense" stroke="#f43f5e" /></LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
