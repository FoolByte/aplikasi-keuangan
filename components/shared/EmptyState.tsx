import { Button } from "@/components/ui/button"

export function EmptyState({ title = "Belum ada data", description = "Tambahkan data pertama kamu.", cta, onClick }: {
  title?: string
  description?: string
  cta?: string
  onClick?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-10 text-center">
      <div className="mb-3 text-5xl">📭</div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      {cta ? (
        <Button className="mt-4" onClick={onClick}>
          {cta}
        </Button>
      ) : null}
    </div>
  )
}
