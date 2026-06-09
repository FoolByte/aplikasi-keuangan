"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CreditCard, Home, Landmark, User, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/dashboard", icon: Home, label: "Beranda" },
  { href: "/transactions", icon: CreditCard, label: "Transaksi" },
  { href: "/accounts", icon: Landmark, label: "Akun" },
  { href: "/reports", icon: Wallet, label: "Laporan" },
  { href: "/profile", icon: User, label: "Profil" },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-5 border-t bg-background md:hidden">
      {navItems.map((item) => {
        const active = pathname.startsWith(item.href)
        const Icon = item.icon
        return (
          <Link key={item.href} href={item.href} className={cn("flex flex-col items-center justify-center gap-0.5 text-[10px]", active ? "text-primary" : "text-muted-foreground")}>
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
