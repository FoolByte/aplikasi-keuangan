import { NextResponse } from "next/server"
import { z } from "zod"
import { getInsforgeAdmin } from "@/lib/insforge"

const schema = z.object({ email: z.email(), password: z.string().min(1) })

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })

  const client = getInsforgeAdmin()
  const { data, error } = await client.database.from("users").select("id,email,password").eq("email", parsed.data.email).single()
  if (error || !data || data.password !== parsed.data.password) {
    return NextResponse.json({ error: "invalid credentials" }, { status: 401 })
  }

  const res = NextResponse.json({ id: data.id, email: data.email })
  res.cookies.set("ff_user", String(data.id), { httpOnly: true, sameSite: "lax", path: "/" })
  return res
}
