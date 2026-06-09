import { NextResponse } from "next/server"
import { getInsforgeAdmin } from "@/lib/insforge"
import { getUserId } from "@/app/api/_shared"

export async function GET() {
  const userId = await getUserId()
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  const client = getInsforgeAdmin()
  const { data, error } = await client.database
    .from("users")
    .select("id,name,email,created_at")
    .eq("id", userId)
    .single()

  if (error || !data) {
    return NextResponse.json({ error: error?.message ?? "not found" }, { status: 404 })
  }

  return NextResponse.json(data)
}
