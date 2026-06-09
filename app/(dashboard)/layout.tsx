"use client"

import { useMemo, useState } from "react"
import { usePathname } from "next/navigation"
import { Sidebar } from "@/components/layout/Sidebar"
import { TopBar } from "@/components/layout/TopBar"
import { MobileNav } from "@/components/layout/MobileNav"

const titleMap: Record<string, string> = {
  "/dashboard": "Dashboard / Overview",
  "/transactions": "Transaksi / Transactions",
  "/budgets": "Anggaran / Budgets",
  "/accounts": "Akun & Dompet",
  "/reports": "Laporan Keuangan",
  "/profile": "Profil",
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const title = useMemo(() => titleMap[pathname] ?? "FinanceFlow", [pathname])

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((s) => !s)} />
      <div className="flex w-full flex-1 flex-col pb-14 md:pb-0">
        <TopBar title={title} />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
      <MobileNav />
    </div>
  )
}
