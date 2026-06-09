"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { TransactionFilter, type TransactionFilterValue } from "@/components/transactions/TransactionFilter"
import { TransactionForm } from "@/components/transactions/TransactionForm"
import { TransactionList } from "@/components/transactions/TransactionList"
import { useAccounts } from "@/hooks/useAccounts"
import { useTransactions } from "@/hooks/useTransactions"
import type { Transaction } from "@/types"

export default function TransactionsPage() {
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [filter, setFilter] = useState<TransactionFilterValue>({ search: "", category: "all", type: "all" })

  const { accounts } = useAccounts()
  const { transactions, add, remove, refetch } = useTransactions({ page: 1, pageSize: 100 })

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (filter.type !== "all" && t.type !== filter.type) return false
      if (filter.category !== "all" && t.category !== filter.category) return false
      if (filter.search && !`${t.title} ${t.category}`.toLowerCase().includes(filter.search.toLowerCase())) return false
      return true
    })
  }, [transactions, filter])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Transaksi</h2>
        <Button onClick={() => { setEditing(null); setOpen(true) }}>Tambah Transaksi</Button>
      </div>

      <TransactionFilter value={filter} onChange={setFilter} />

      {filtered.length === 0 && !editing && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-10 text-center">
          <div className="mb-3 text-5xl">📭</div>
          <h3 className="text-lg font-semibold">Belum ada transaksi</h3>
          <Button className="mt-4" onClick={() => setOpen(true)}>Tambah transaksi</Button>
        </div>
      )}

      <TransactionList
        items={filtered}
        accounts={accounts}
        onEdit={(item) => {
          setEditing(item)
          setOpen(true)
        }}
        onDelete={async (item) => {
          await remove(item.id)
          toast.success("Transaksi berhasil dihapus")
          await refetch()
        }}
      />

      <TransactionForm
        open={open}
        onOpenChange={setOpen}
        accounts={accounts}
        initial={editing}
        onSubmit={async (payload) => {
          await add(payload)
          toast.success("Transaksi berhasil ditambahkan")
          await refetch()
        }}
      />
    </div>
  )
}
