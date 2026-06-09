"use client"

import { Bell, Search } from "lucide-react"
import { ThemeToggle } from "@/components/shared/ThemeToggle"
import { Button } from "@/components/ui/button"

export function TopBar({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-background/90 px-4 backdrop-blur">
      <h1 className="font-semibold">{title}</h1>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="Cari"><Search className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" aria-label="Notifikasi"><Bell className="h-4 w-4" /></Button>
        <ThemeToggle />
      </div>
    </header>
  )
}
