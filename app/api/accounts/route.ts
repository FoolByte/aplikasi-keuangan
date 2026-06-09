import { NextResponse } from "next/server"
import { getInsforgeAdmin } from "@/lib/insforge"
import { getUserId } from "@/app/api/_shared"

export async function GET() {
  const userId = await getUserId()
  const client = getInsforgeAdmin()
  const { data, error } = await client.database.from("accounts").select("*").eq("user_id", userId).order("created_at", { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data ?? [])
}

export async function POST(req: Request) {
  const userId = await getUserId()
  const body = await req.json()
  const client = getInsforgeAdmin()
  const { data, error } = await client.database.from("accounts").insert([{ ...body, user_id: userId }]).select("*").single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
