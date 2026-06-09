"use client"

import { useMemo, useState } from "react"
import { Landmark, Wallet, ArrowUpRight, ArrowDownRight, PiggyBank, X } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CurrencyDisplay } from "@/components/shared/CurrencyDisplay"
import { useAccounts } from "@/hooks/useAccounts"
import type { Account } from "@/types"

export function SummaryCards({ income, expense }: { income: number; expense: number }) {
  const { accounts } = useAccounts()
  const [showAccounts, setShowAccounts] = useState(false)

  const totalBalance = useMemo(() => accounts.reduce((acc, a) => acc + a.balance, 0), [accounts])

  return (
    <>
      <section className="grid gap-3 sm:grid-cols-3">
        <Card className="cursor-pointer transition hover:shadow-md" onClick={() => setShowAccounts(true)}>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
              <Wallet className="h-4 w-4" /> Total Saldo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CurrencyDisplay amount={totalBalance} type="neutral" size="lg" />
            <p className="mt-1 text-xs text-muted-foreground">{accounts.length} akun &bull; ketuk untuk detail</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
              <ArrowUpRight className="h-4 w-4 text-emerald-500" /> Pemasukan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CurrencyDisplay amount={income} type="income" size="lg" />
            <p className="mt-1 text-xs text-muted-foreground">Bulan ini</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
              <ArrowDownRight className="h-4 w-4 text-rose-500" /> Pengeluaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CurrencyDisplay amount={expense} type="expense" size="lg" />
            <p className="mt-1 text-xs text-muted-foreground">Bulan ini</p>
          </CardContent>
        </Card>
      </section>

      {/* Account list overlay */}
      {showAccounts && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/40 sm:items-center"
          onClick={() => setShowAccounts(false)}
        >
          <div
            className="w-full rounded-t-2xl bg-card p-5 shadow-xl sm:mx-auto sm:max-w-md sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Daftar Akun</h3>
              <button onClick={() => setShowAccounts(false)} aria-label="Tutup">
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            <div className="space-y-3">
              {accounts.map((acc: Account) => (
                <div
                  key={acc.id}
                  className="flex items-center justify-between rounded-xl border bg-card px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <Landmark className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{acc.name}</p>
                      <p className="text-xs text-muted-foreground">{acc.type}</p>
                    </div>
                  </div>
                  <CurrencyDisplay amount={acc.balance} currency={acc.currency} size="sm" />
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Total: <CurrencyDisplay amount={totalBalance} type="neutral" />
            </p>
          </div>
        </div>
      )}
    </>
  )
}
