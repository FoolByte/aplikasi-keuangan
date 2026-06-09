"use client"

import { useCallback, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { accountSchema, type AccountFormData } from "@/lib/schemas"
import { toast } from "sonner"
import { Plus, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RupiahInput } from "@/components/shared/RupiahInput"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EmptyState } from "@/components/shared/EmptyState"
import { CurrencyDisplay } from "@/components/shared/CurrencyDisplay"
import { ACCOUNT_TYPES } from "@/lib/constants"
import { useAccounts } from "@/hooks/useAccounts"
import { db } from "@/lib/insforge"

export default function AccountsPage() {
  const [openAdd, setOpenAdd] = useState(false)
  const [openTopup, setOpenTopup] = useState<{ id: string; name: string } | null>(null)
  const [topupDisplay, setTopupDisplay] = useState("")
  const [topupLoading, setTopupLoading] = useState(false)

  const { accounts, add, remove, refetch } = useAccounts()

  const addForm = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
    defaultValues: { name: "", type: "cash", balance: 0, currency: "IDR" },
  })
  const [addRupiah, setAddRupiah] = useState("")

  useEffect(() => {
    if (openAdd) {
      addForm.reset()
      setAddRupiah("")
    }
  }, [openAdd, addForm])

  const handleAdd = useCallback(
    async (data: AccountFormData) => {
      const optimisticAccount = { ...data, user_id: "", id: "optimistic", created_at: new Date().toISOString(), color: "#10b981", icon: "Wallet" }
      setOpenAdd(false)
      try {
        const enriched = { ...data, color: "#10b981", icon: "Wallet", user_id: "" }
        await add(enriched)
        await refetch()
        toast.success("Akun berhasil ditambahkan")
      } catch {
        toast.error("Gagal menambahkan akun")
      }
    },
    [add, refetch]
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Akun & Dompet</h2>
        <Button onClick={() => setOpenAdd(true)}>Tambah Akun</Button>
      </div>

      {accounts.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {accounts.map((acc) => (
            <Card key={acc.id}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Wallet className="h-4 w-4 text-muted-foreground" />
                  {acc.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-1 text-xs text-muted-foreground">{acc.type}</p>
                <CurrencyDisplay amount={acc.balance} currency={acc.currency} size="lg" />
                <div className="mt-4 flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-1.5"
                    onClick={() => { setOpenTopup({ id: acc.id, name: acc.name }); setTopupDisplay(""); setTopupLoading(false) }}
                  >
                    <Plus className="h-3.5 w-3.5" /> Topup
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-rose-500 hover:text-rose-600"
                    onClick={async () => { await remove(acc.id); await refetch(); toast.success("Akun dihapus") }}
                  >
                    Hapus
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Topup Dialog */}
      <Dialog open={!!openTopup} onOpenChange={(v) => { if (!v) setOpenTopup(null) }}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Topup {openTopup?.name ?? "Akun"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div>
              <Label htmlFor="topupAmount">Jumlah Topup</Label>
              <div className="mt-1.5">
                <RupiahInput
                  id="topupAmount"
                  value={topupDisplay}
                  onChange={(num, display) => {
                    setTopupDisplay(display)
                  }}
                  placeholder="0"
                />
              </div>
            </div>
            <Button
              disabled={topupLoading || !topupDisplay}
              onClick={async () => {
                if (!openTopup) return
                const amount = Number(topupDisplay.replace(/\D/g, ""))
                if (amount <= 0) return
                setTopupLoading(true)
                // Optimistic close
                const id = openTopup.id
                setOpenTopup(null)
                try {
                  const acc = accounts.find((a) => a.id === id)
                  if (!acc) return
                  await db.accounts.update(id, { balance: acc.balance + amount })
                  await refetch()
                  toast.success(`Topup Rp${amount.toLocaleString("id-ID")} berhasil`)
                } catch {
                  toast.error("Topup gagal")
                } finally {
                  setTopupLoading(false)
                }
              }}
            >
              {topupLoading ? "Memproses..." : `Topup Rp${Number(topupDisplay.replace(/\D/g, "")).toLocaleString("id-ID") || "0"}`}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Account Dialog */}
      <Dialog open={openAdd} onOpenChange={setOpenAdd}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Tambah Akun Baru</DialogTitle></DialogHeader>
          <form onSubmit={addForm.handleSubmit(handleAdd)} className="grid gap-4">
            <div>
              <Label htmlFor="accName">Nama Akun</Label>
              <Input id="accName" {...addForm.register("name")} placeholder="Contoh: BCA, Cash, GoPay" className="mt-1.5" />
              {addForm.formState.errors.name && <p className="mt-1 text-xs text-rose-500">{addForm.formState.errors.name.message}</p>}
            </div>

            <div>
              <Label>Tipe Akun</Label>
              <div className="mt-1.5">
                <Select value={addForm.watch("type")} onValueChange={(v) => addForm.setValue("type", (v ?? "cash") as "bank" | "cash" | "ewallet" | "investment")}>
                  <SelectTrigger><SelectValue placeholder="Pilih tipe" /></SelectTrigger>
                  <SelectContent>
                    {ACCOUNT_TYPES.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Saldo Awal</Label>
              <div className="mt-1.5">
                <RupiahInput
                  id="accBalance"
                  value={addRupiah}
                  onChange={(num, display) => {
                    addForm.setValue("balance", num)
                    setAddRupiah(display)
                  }}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setOpenAdd(false)}>Batal</Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
