"use client"

import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { forwardRef, useCallback } from "react"

interface RupiahInputProps {
  value: string
  onChange: (rawNumber: number, displayValue: string) => void
  id?: string
  placeholder?: string
  className?: string
  disabled?: boolean
}

function formatRupiahDisplay(angka: string): string {
  const digits = angka.replace(/\D/g, "")
  if (!digits) return ""
  return Number(digits).toLocaleString("id-ID")
}

export const RupiahInput = forwardRef<HTMLInputElement, RupiahInputProps>(
  ({ value, onChange, id, placeholder, className, disabled }, ref) => {
    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value
        const digits = raw.replace(/\D/g, "")
        const num = Number(digits)
        onChange(num, formatRupiahDisplay(digits))
      },
      [onChange]
    )

    return (
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">Rp</span>
        <Input
          ref={ref}
          id={id}
          inputMode="numeric"
          placeholder={placeholder ?? "0"}
          className={cn("pl-10", className)}
          value={value}
          onChange={handleChange}
          disabled={disabled}
        />
      </div>
    )
  }
)
RupiahInput.displayName = "RupiahInput"
