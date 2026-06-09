import Link from "next/link"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { APP_NAME } from "@/lib/constants"
import { Button } from "@/components/ui/button"

export default async function LandingPage() {
  const store = await cookies()
  const user = store.get("ff_user")?.value
  if (user) redirect("/dashboard")

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-100 via-background to-emerald-50 dark:from-emerald-950 dark:to-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(16,185,129,0.15)_1px,transparent_0)] [background-size:22px_22px]" />
      <section className="relative z-10 mx-auto max-w-xl rounded-2xl border bg-card/80 p-8 text-center backdrop-blur">
        <div className="mx-auto mb-3 h-14 w-14 rounded-xl bg-primary/15 text-3xl leading-[56px]">💰</div>
        <h1 className="text-4xl font-bold">{APP_NAME}</h1>
        <p className="mt-3 text-muted-foreground">Kelola keuanganmu dengan mudah / Manage your finances effortlessly</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/login"><Button className="w-full sm:w-auto">Login</Button></Link>
          <Link href="/register"><Button variant="outline" className="w-full sm:w-auto">Daftar Sekarang</Button></Link>
        </div>
      </section>
    </main>
  )
}
