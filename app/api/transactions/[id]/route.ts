import { NextResponse } from "next/server"
import { getInsforgeAdmin } from "@/lib/insforge"

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const client = getInsforgeAdmin()

  // Get old transaction for balance reversion
  const { data: oldTx } = await client.database
    .from("transactions")
    .select("*")
    .eq("id", id)
    .single()

  // Get current account balance
  const accountId = body.account_id ?? oldTx?.account_id
  const { data: account } = await client.database
    .from("accounts")
    .select("balance")
    .eq("id", accountId)
    .single()
  const currentBalance = account?.balance ?? 0

  // Revert old transaction's effect
  const oldAdjustment = oldTx ? (oldTx.type === "income" ? -oldTx.amount : oldTx.amount) : 0
  // Apply new transaction's effect
  const newAdjustment = body.type === "income" ? body.amount : -body.amount

  const { data, error } = await client.database
    .from("transactions")
    .update(body)
    .eq("id", id)
    .select("*")
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Update account balance: revert old, apply new
  await client.database
    .from("accounts")
    .update({ balance: currentBalance + oldAdjustment + newAdjustment })
    .eq("id", accountId)

  return NextResponse.json(data)
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const client = getInsforgeAdmin()

  // Get transaction details for balance reversion
  const { data: tx } = await client.database
    .from("transactions")
    .select("*")
    .eq("id", id)
    .single()

  if (tx) {
    // Get current account balance
    const { data: account } = await client.database
      .from("accounts")
      .select("balance")
      .eq("id", tx.account_id)
      .single()
    const currentBalance = account?.balance ?? 0

    // Revert the effect: income created +balance, expense created -balance
    const revertAdjustment = tx.type === "income" ? -tx.amount : tx.amount

    await client.database
      .from("accounts")
      .update({ balance: currentBalance + revertAdjustment })
      .eq("id", tx.account_id)
  }

  const { error } = await client.database.from("transactions").delete().eq("id", id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const client = getInsforgeAdmin()
  const { data, error } = await client.database.from("transactions").select("*").eq("id", id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
