const CACHE_TTL = 30_000 // 30 detik

interface CacheEntry<T> {
  data: T
  ttl: number
}

const store = new Map<string, CacheEntry<unknown>>()

export function cacheGet<T>(key: string): T | null {
  const entry = store.get(key)
  if (!entry) return null
  const fresh = Date.now() - entry.ttl < CACHE_TTL
  if (!fresh) {
    store.delete(key)
    return null
  }
  return entry.data as T
}

export function cacheSet<T>(key: string, data: T): void {
  store.set(key, { data, ttl: Date.now() })
}

export function cacheInvalidate(pattern: string): void {
  for (const key of store.keys()) {
    if (key.startsWith(pattern)) store.delete(key)
  }
}

export function cacheClear(): void {
  store.clear()
}
