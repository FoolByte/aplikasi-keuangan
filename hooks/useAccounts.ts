/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { db } from "@/lib/insforge"
import { cacheGet, cacheSet, cacheInvalidate } from "@/lib/cache"
import type { Account } from "@/types"

const CACHE_KEY_ACCOUNTS = "accounts:all"

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const cached = cacheGet<Account[]>(CACHE_KEY_ACCOUNTS)
    return cached ?? []
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mountedRef = useRef(false)

  const fetchData = useCallback(async (silent = false) => {
    try {
      if (!silent) setIsLoading(true)
      const result = await db.accounts.getAll()
      cacheSet(CACHE_KEY_ACCOUNTS, result)
      if (mountedRef.current) setAccounts(result)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan")
    } finally {
      if (mountedRef.current) setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    const cached = cacheGet<Account[]>(CACHE_KEY_ACCOUNTS)
    if (!cached) void fetchData(true)
    else {
      setIsLoading(false)
      void fetchData(true)
    }
    return () => { mountedRef.current = false }
  }, [fetchData])

  const totalBalance = useMemo(() => accounts.reduce((acc, item) => acc + item.balance, 0), [accounts])

  const add = async (payload: Omit<Account, "id" | "created_at">) => {
    const item = await db.accounts.create(payload)
    cacheInvalidate(CACHE_KEY_ACCOUNTS)
    void fetchData(true)
    return item
  }

  const update = async (id: string, payload: Partial<Account>) => {
    const item = await db.accounts.update(id, payload)
    cacheInvalidate(CACHE_KEY_ACCOUNTS)
    void fetchData(true)
    return item
  }

  const remove = async (id: string) => {
    await db.accounts.delete(id)
    cacheInvalidate(CACHE_KEY_ACCOUNTS)
    void fetchData(true)
  }

  return { accounts, totalBalance, isLoading, error, refetch: () => fetchData(), add, update, remove }
}
