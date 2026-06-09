import { format } from "date-fns"
import { id } from "date-fns/locale"
import type { Transaction } from "@/types"
import { CurrencyDisplay } from "@/components/shared/CurrencyDisplay"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function RecentTransactions({ transactions }: { transactions: Transaction[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaksi Terbaru</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {transactions.slice(0, 5).map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b pb-2 last:border-none">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-muted-foreground">{format(new Date(item.date), "dd MMM yyyy", { locale: id })}</p>
            </div>
            <CurrencyDisplay amount={item.amount} type={item.type} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
