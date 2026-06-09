"use client"

import { useCallback, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { transactionSchema, type TransactionFormData } from "@/lib/schemas"
import type { Account, Transaction } from "@/types"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RupiahInput } from "@/components/shared/RupiahInput"
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function TransactionForm({
  open,
  onOpenChange,
  onSubmit,
  accounts,
  initial,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  onSubmit: (data: Omit<Transaction, "id" | "created_at" | "updated_at">) => Promise<void>
  accounts: Account[]
  initial?: Transaction | null
}) {
  const [loading, setLoading] = useState(false)
  const [rupiahDisplay, setRupiahDisplay] = useState("")

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: { title: "", amount: 0, type: "expense", category: "food", account_id: accounts[0]?.id ?? "", date: new Date().toISOString().slice(0, 10), note: "" },
  })

  const watchType = watch("type")

  // Reset form when dialog opens
  useEffect(() => {
    if (open) {
      if (initial) {
        setValue("title", initial.title)
        setValue("amount", initial.amount)
        setRupiahDisplay(initial.amount.toLocaleString("id-ID"))
        setValue("type", initial.type)
        setValue("category", initial.category)
        setValue("account_id", initial.account_id)
        setValue("date", initial.date.slice(0, 10))
        setValue("note", initial.note ?? "")
      } else {
        reset()
        setRupiahDisplay("")
        setValue("account_id", accounts[0]?.id ?? "")
      }
    }
  }, [open, initial, reset, setValue, accounts])

  const categories = watchType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const doSubmit = useCallback(
    async (data: TransactionFormData) => {
      setLoading(true)
      try {
        // Optimistic: close immediately
        onOpenChange(false)
        await onSubmit({
          ...data,
          user_id: initial?.user_id ?? "",
          date: new Date(data.date).toISOString(),
        })
      } finally {
        setLoading(false)
      }
    },
    [onSubmit, onOpenChange, initial]
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Transaksi" : "Tambah Transaksi Baru"}</DialogTitle>
          <DialogDescription>Isi detail transaksi kamu</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(doSubmit)} className="grid gap-4">
          {/* Type toggle */}
          <div>
            <Label>Jenis</Label>
            <div className="mt-1.5 flex rounded-lg border p-1">
              {(["expense", "income"] as const).map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => { setValue("type", t); setValue("category", t === "income" ? "salary" : "food") }}
                  className={cn(
                    "flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    watchType === t
                      ? t === "income"
                        ? "bg-emerald-500 text-white"
                        : "bg-rose-500 text-white"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  {t === "income" ? "Pemasukan" : "Pengeluaran"}
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div>
            <Label htmlFor="amount">Jumlah</Label>
            <div className="mt-1.5">
              <RupiahInput
                id="amount"
                value={rupiahDisplay}
                onChange={(num, display) => {
                  setValue("amount", num, { shouldValidate: true })
                  setRupiahDisplay(display)
                }}
                placeholder="0"
              />
            </div>
            {errors.amount && <p className="mt-1 text-xs text-rose-500">{errors.amount.message}</p>}
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="title">Keterangan</Label>
            <Input id="title" {...register("title")} placeholder="Contoh: Gaji Juni, Makan Siang" className="mt-1.5" />
            {errors.title && <p className="mt-1 text-xs text-rose-500">{errors.title.message}</p>}
          </div>

          {/* Category */}
          <div>
            <Label>Kategori</Label>
            <div className="mt-1.5">
              <Select value={watch("category")} onValueChange={(v) => setValue("category", v ?? "food")}>
                <SelectTrigger><SelectValue placeholder="Pilih kategori" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Account */}
          <div>
            <Label>Akun</Label>
            <div className="mt-1.5">
              <Select value={watch("account_id")} onValueChange={(v) => setValue("account_id", v ?? accounts[0]?.id ?? "")}>
                <SelectTrigger><SelectValue placeholder="Pilih akun" /></SelectTrigger>
                <SelectContent>
                  {accounts.map((a) => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            {errors.account_id && <p className="mt-1 text-xs text-rose-500">{errors.account_id.message}</p>}
          </div>

          {/* Date */}
          <div>
            <Label htmlFor="date">Tanggal</Label>
            <Input id="date" type="date" {...register("date")} className="mt-1.5" />
            {errors.date && <p className="mt-1 text-xs text-rose-500">{errors.date.message}</p>}
          </div>

          {/* Note */}
          <div>
            <Label htmlFor="note">Catatan</Label>
            <Textarea id="note" {...register("note")} placeholder="Opsional" className="mt-1.5" rows={2} />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Menyimpan..." : initial ? "Simpan Perubahan" : "Simpan"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
