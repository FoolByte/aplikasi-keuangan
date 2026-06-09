import { NextResponse } from "next/server"
import { z } from "zod"
import { getInsforgeAdmin } from "@/lib/insforge"

const schema = z.object({ name: z.string().min(2), email: z.email(), password: z.string().min(8) })

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })

  const client = getInsforgeAdmin()

  const existing = await client.database
    .from("users")
    .select("id")
    .eq("email", parsed.data.email)
    .maybeSingle()

  if (existing.data?.id) {
    return NextResponse.json({ error: "EMAIL_EXISTS" }, { status: 409 })
  }

  const { data, error } = await client.database
    .from("users")
    .insert([{ name: parsed.data.name, email: parsed.data.email, password: parsed.data.password }])
    .select("id,name,email,created_at")
    .single()
  if (error || !data) return NextResponse.json({ error: error?.message ?? "failed" }, { status: 500 })

  const accountResult = await client.database
    .from("accounts")
    .insert([{ user_id: data.id, name: "Cash", type: "cash", balance: 0, currency: "IDR", color: "#10b981", icon: "Wallet" }])

  if (accountResult.error) {
    return NextResponse.json({ error: "ACCOUNT_INIT_FAILED" }, { status: 500 })
  }

  const res = NextResponse.json(data)
  res.cookies.set("ff_user", String(data.id), { httpOnly: true, sameSite: "lax", path: "/" })
  return res
}
