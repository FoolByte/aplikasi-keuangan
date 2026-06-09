import { z } from "zod"

const messages = {
  required: "Wajib diisi",
  min2: "Minimal 2 karakter",
  min8: "Minimal 8 karakter",
  email: "Email tidak valid",
  number: "Harus berupa angka",
  positive: "Jumlah harus lebih dari 0",
}

export const transactionSchema = z.object({
  title: z.string().min(2, messages.min2),
  amount: z.number().positive(messages.positive),
  type: z.enum(["income", "expense"]),
  category: z.string().min(1, messages.required),
  account_id: z.string().min(1, messages.required),
  date: z.string().min(1, messages.required),
  note: z.string().optional(),
})

export const accountSchema = z.object({
  name: z.string().min(2, messages.min2),
  type: z.enum(["bank", "cash", "ewallet", "investment"]),
  balance: z.number().nonnegative(),
  currency: z.enum(["IDR", "USD"]),
})

export type TransactionFormData = z.infer<typeof transactionSchema>
export type AccountFormData = z.infer<typeof accountSchema>
