"use client"

import { Badge } from "@/components/ui/badge"

interface TimeSelectionProps {
  selectedDate: Date | undefined
  onSelect: (time: string) => void
}

const availableTimes = ["09:00", "10:30", "14:00", "15:30", "17:00"]
const bookedTimes = ["10:30", "15:30"] // Example booked times

export function TimeSelection({ selectedDate, onSelect }: TimeSelectionProps) {
  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">Passo 3: Escolha o Horário Disponível</h3>
      <div className="flex flex-wrap justify-center gap-4">
        {availableTimes.map((time) => {
          const isBooked = bookedTimes.includes(time)
          return (
            <Badge
              key={time}
              variant={isBooked ? "outline" : "default"}
              className={`text-lg px-6 py-3 cursor-pointer transition-all ${
                isBooked
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-accent hover:text-accent-foreground bg-primary text-primary-foreground"
              }`}
              onClick={() => !isBooked && onSelect(time)}
            >
              {time}
            </Badge>
          )
        })}
      </div>
      <p className="text-center text-sm text-muted-foreground mt-6">Horários em cinza já estão reservados</p>
    </div>
  )
}
