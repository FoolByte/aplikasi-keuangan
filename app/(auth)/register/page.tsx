"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
}).refine((v) => v.password === v.confirmPassword, { message: "Password tidak cocok", path: ["confirmPassword"] })

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" })

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader><CardTitle className="text-center">Daftar / Register</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div><Label>Nama Lengkap</Label><Input value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} /></div>
          <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} /></div>
          <div><Label>Password</Label><Input type="password" value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} /></div>
          <div><Label>Confirm Password</Label><Input type="password" value={form.confirmPassword} onChange={(e) => setForm((s) => ({ ...s, confirmPassword: e.target.value }))} /></div>
          <Button className="w-full" disabled={loading} onClick={async () => {
            const parsed = schema.safeParse(form)
            if (!parsed.success) return toast.error(parsed.error.issues[0]?.message ?? 'Form tidak valid')
            setLoading(true)
            try {
              const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
              if (!res.ok) {
                const payload = await res.json().catch(() => ({}))
                if (payload?.error === 'EMAIL_EXISTS') {
                  toast.error('Email sudah terdaftar. Silakan login.')
                  return
                }
                throw new Error('register fail')
              }
              toast.success('Akun berhasil dibuat')
              router.push('/dashboard')
            } catch {
              toast.error('Gagal daftar, coba lagi')
            } finally {
              setLoading(false)
            }
          }}>{loading ? 'Loading...' : 'Daftar / Register'}</Button>
          <p className="text-center text-sm">Sudah punya akun? <Link className="text-primary" href="/login">Login</Link></p>
        </CardContent>
      </Card>
    </main>
  )
}
