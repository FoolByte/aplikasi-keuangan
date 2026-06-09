"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const schema = z.object({ email: z.string().email(), password: z.string().min(1) })

export default function LoginPage() {
  const router = useRouter()
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: "", password: "" })

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">FinanceFlow — Masuk / Login</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} />
          </div>
          <div>
            <Label htmlFor="password">Kata Sandi</Label>
            <div className="relative">
              <Input id="password" type={show ? "text" : "password"} value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} />
              <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1" onClick={() => setShow((s) => !s)}>{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
            </div>
          </div>
          <Button className="w-full" disabled={loading} onClick={async () => {
            const parsed = schema.safeParse(form)
            if (!parsed.success) return toast.error("Email atau kata sandi salah")
            setLoading(true)
            try {
              const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
              if (!res.ok) throw new Error('invalid')
              toast.success('Login berhasil')
              router.push('/dashboard')
            } catch {
              toast.error('Email atau kata sandi salah')
            } finally {
              setLoading(false)
            }
          }}>{loading ? 'Loading...' : 'Masuk / Login'}</Button>

          <div className="text-sm text-center text-muted-foreground">atau / or</div>
          <Button variant="outline" className="w-full" disabled>Google (coming soon)</Button>
          <p className="text-sm text-center">Belum punya akun? <Link className="text-primary" href="/register">Daftar</Link></p>
        </CardContent>
      </Card>
    </main>
  )
}
