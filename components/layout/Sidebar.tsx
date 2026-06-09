"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CreditCard, Home, Landmark, LogOut, Menu, User, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/dashboard", label: "Beranda", icon: Home },
  { href: "/transactions", label: "Transaksi", icon: CreditCard },
  { href: "/accounts", label: "Akun", icon: Landmark },
  { href: "/reports", label: "Laporan", icon: Wallet },
]

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname()

  return (
    <aside className={cn("hidden border-r bg-card md:flex md:flex-col", collapsed ? "w-16" : "w-60")}>
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className={cn("font-bold text-primary", collapsed && "sr-only")}>FinanceFlow</div>
        <Button variant="ghost" size="icon" onClick={onToggle} aria-label="Toggle sidebar">
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active ? "bg-primary text-primary-foreground" : "hover:bg-muted"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      <div className="border-t px-3 py-3">
        <Link
          href="/profile"
          className={cn(
            "mb-3 flex items-center gap-2 rounded-lg px-1 py-1.5 transition-colors hover:bg-muted",
            pathname === "/profile" && "bg-muted"
          )}
        >
          <Avatar className="h-8 w-8"><AvatarFallback>K</AvatarFallback></Avatar>
          {!collapsed && (
            <div className="flex flex-1 items-center gap-2">
              <span className="text-sm">Khairul</span>
              <User className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
            </div>
          )}
        </Link>
        <form action="/api/auth/logout" method="post">
          <Button type="submit" variant="outline" className={cn("w-full", collapsed && "px-2")}>
            <LogOut className="h-4 w-4" /> {!collapsed && "Keluar"}
          </Button>
        </form>
      </div>
    </aside>
  )
}
