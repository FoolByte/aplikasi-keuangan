/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { db } from "@/lib/insforge"
import { cacheGet, cacheSet, cacheInvalidate } from "@/lib/cache"
import type { Transaction, TransactionFilters } from "@/types"

const CACHE_KEY_TRANSACTIONS = "transactions:all"

export function useTransactions(filters?: TransactionFilters) {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const cached = cacheGet<Transaction[]>(CACHE_KEY_TRANSACTIONS)
    return cached ?? []
  })
  const [count, setCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mountedRef = useRef(false)

  const fetchData = useCallback(async (silent = false) => {
    try {
      if (!silent) setIsLoading(true)
      const result = await db.transactions.getAll(filters)
      cacheSet(CACHE_KEY_TRANSACTIONS, result.data)
      if (mountedRef.current) {
        setTransactions(result.data)
        setCount(result.count)
      }
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan")
    } finally {
      if (mountedRef.current) setIsLoading(false)
    }
  }, [filters])

  useEffect(() => {
    mountedRef.current = true
    const cached = cacheGet<Transaction[]>(CACHE_KEY_TRANSACTIONS)
    if (!cached) void fetchData(true)
    else {
      setIsLoading(false)
      void fetchData(true) // refresh in background
    }
    return () => { mountedRef.current = false }
  }, [fetchData])

  const add = async (payload: Omit<Transaction, "id" | "created_at" | "updated_at">) => {
    const item = await db.transactions.create(payload)
    cacheInvalidate(CACHE_KEY_TRANSACTIONS)
    void fetchData(true)
    return item
  }

  const update = async (id: string, payload: Partial<Transaction>) => {
    const item = await db.transactions.update(id, payload)
    cacheInvalidate(CACHE_KEY_TRANSACTIONS)
    void fetchData(true)
    return item
  }

  const remove = async (id: string) => {
    await db.transactions.delete(id)
    cacheInvalidate(CACHE_KEY_TRANSACTIONS)
    void fetchData(true)
  }

  return { transactions, count, isLoading, error, refetch: () => fetchData(), add, update, remove }
}
