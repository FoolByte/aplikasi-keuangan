import { NextResponse } from "next/server"
import { getInsforgeAdmin } from "@/lib/insforge"
import { getUserId } from "@/app/api/_shared"

export async function GET(req: Request) {
  const userId = await getUserId()
  const { searchParams } = new URL(req.url)
  const page = Number(searchParams.get("page") ?? 1)
  const pageSize = Number(searchParams.get("pageSize") ?? 10)
  const from = (page - 1) * pageSize
  const to = from + pageSize - 1
  const search = searchParams.get("search")
  const category = searchParams.get("category")
  const type = searchParams.get("type")

  const client = getInsforgeAdmin()
  let query = client.database.from("transactions").select("*", { count: "exact" }).eq("user_id", userId).order("date", { ascending: false }).range(from, to)
  if (search) query = query.ilike("title", `%${search}%`)
  if (category && category != "all") query = query.eq("category", category)
  if (type && type != "all") query = query.eq("type", type)

  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data: data ?? [], count: count ?? 0 })
}

export async function POST(req: Request) {
  const userId = await getUserId()
  const body = await req.json()
  const client = getInsforgeAdmin()
  const payload = { ...body, user_id: userId }

  // Get current account balance
  const { data: account } = await client.database
    .from("accounts")
    .select("balance")
    .eq("id", body.account_id)
    .single()

  const currentBalance = account?.balance ?? 0
  const adjustment = body.type === "income" ? body.amount : -body.amount

  const { data: tx, error } = await client.database
    .from("transactions")
    .insert([payload])
    .select("*")
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Update account balance
  await client.database
    .from("accounts")
    .update({ balance: currentBalance + adjustment })
    .eq("id", body.account_id)

  return NextResponse.json(tx)
}
