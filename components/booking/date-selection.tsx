"use client"

import { Calendar } from "@/components/ui/calendar"
import { ptBR } from "date-fns/locale"

interface DateSelectionProps {
  onSelect: (date: Date | undefined) => void
}

export function DateSelection({ onSelect }: DateSelectionProps) {
  const disabledDays = [
    { dayOfWeek: [1] }, // Disable Mondays
    { before: new Date() }, // Disable past dates
  ]

  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">Passo 2: Selecione a Data</h3>
      <div className="flex justify-center">
        <Calendar
          mode="single"
          onSelect={onSelect}
          disabled={disabledDays}
          locale={ptBR}
          className="rounded-md border"
        />
      </div>
    </div>
  )
}
