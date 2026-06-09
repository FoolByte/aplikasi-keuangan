import { createAdminClient, createClient } from "@insforge/sdk"
import type { Account, Budget, Transaction, TransactionFilters } from "@/types"

const baseUrl = process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || "https://2uvmm7k3.ap-southeast.insforge.app"

export const insforgeBrowser = createClient({ baseUrl })

export function getInsforgeAdmin() {
  const apiKey = process.env.INSFORGE_API_KEY
  if (!apiKey) {
    throw new Error("Missing INSFORGE_API_KEY")
  }
  return createAdminClient({ baseUrl, apiKey })
}

export type PagedTransactions = {
  data: Transaction[]
  count: number
}

function buildQuery(params?: TransactionFilters) {
  const query = new URLSearchParams()
  if (!params) return query
  if (params.from) query.set("from", params.from)
  if (params.to) query.set("to", params.to)
  if (params.category) query.set("category", params.category)
  if (params.account_id) query.set("account_id", params.account_id)
  if (params.type && params.type !== "all") query.set("type", params.type)
  if (params.search) query.set("search", params.search)
  query.set("page", String(params.page ?? 1))
  query.set("pageSize", String(params.pageSize ?? 10))
  return query
}

export const db = {
  transactions: {
    async getAll(filters?: TransactionFilters): Promise<PagedTransactions> {
      const query = buildQuery(filters)
      const res = await fetch(`/api/transactions?${query.toString()}`, { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to fetch transactions")
      return res.json()
    },
    async getById(id: string): Promise<Transaction> {
      const res = await fetch(`/api/transactions/${id}`, { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to fetch transaction")
      return res.json()
    },
    async create(data: Omit<Transaction, "id" | "created_at" | "updated_at">): Promise<Transaction> {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to create transaction")
      return res.json()
    },
    async update(id: string, data: Partial<Transaction>): Promise<Transaction> {
      const res = await fetch(`/api/transactions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to update transaction")
      return res.json()
    },
    async delete(id: string): Promise<void> {
      const res = await fetch(`/api/transactions/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete transaction")
    },
  },
  accounts: {
    async getAll(): Promise<Account[]> {
      const res = await fetch("/api/accounts", { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to fetch accounts")
      return res.json()
    },
    async getById(id: string): Promise<Account> {
      const res = await fetch(`/api/accounts/${id}`, { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to fetch account")
      return res.json()
    },
    async create(data: Omit<Account, "id" | "created_at">): Promise<Account> {
      const res = await fetch("/api/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to create account")
      return res.json()
    },
    async update(id: string, data: Partial<Account>): Promise<Account> {
      const res = await fetch(`/api/accounts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to update account")
      return res.json()
    },
    async delete(id: string): Promise<void> {
      const res = await fetch(`/api/accounts/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete account")
    },
  },
  budgets: {
    async getAll(month: number, year: number): Promise<Budget[]> {
      const res = await fetch(`/api/budgets?month=${month}&year=${year}`, { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to fetch budgets")
      return res.json()
    },
    async upsert(data: Omit<Budget, "id" | "created_at"> & { id?: string }): Promise<Budget> {
      const res = await fetch("/api/budgets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to save budget")
      return res.json()
    },
    async delete(id: string): Promise<void> {
      const res = await fetch(`/api/budgets/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete budget")
    },
  },
}
