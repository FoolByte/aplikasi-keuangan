import { cookies } from "next/headers"

export async function getUserId() {
  const c = await cookies()
  return c.get("ff_user")?.value ?? ""
}
