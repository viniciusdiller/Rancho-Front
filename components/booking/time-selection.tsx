// components/booking/time-selection.tsx

"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Lesson } from "@/components/booking-section";

interface TimeSelectionProps {
  selectedDate: Date | undefined;
  lesson: Lesson;
  onSelect: (time: string) => void;
}

export function TimeSelection({
  selectedDate,
  lesson,
  onSelect,
}: TimeSelectionProps) {
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Só executa se uma data e uma aula tiverem sido selecionadas
    if (selectedDate && lesson) {
      const fetchAvailability = async () => {
        setIsLoading(true);
        setError(null);
        try {
          // Construímos a URL com os parâmetros necessários
          const response = await fetch(
            `/api/availability?date=${selectedDate.toISOString()}&lessonId=${
              lesson.id
            }`
          );
          if (!response.ok) {
            throw new Error("Não foi possível carregar os horários.");
          }
          const data = await response.json();
          setAvailableTimes(data);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Ocorreu um erro.");
        } finally {
          setIsLoading(false);
        }
      };

      fetchAvailability();
    }
  }, [selectedDate, lesson]); // O efeito é re-executado se a data ou a aula mudarem

  if (isLoading) {
    return (
      <div>
        <h3 className="text-2xl font-serif font-bold text-center mb-6">
          Passo 3: Escolha o Horário Disponível
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Skeleton className="h-12 w-24 rounded-full" />
          <Skeleton className="h-12 w-24 rounded-full" />
          <Skeleton className="h-12 w-24 rounded-full" />
          <Skeleton className="h-12 w-24 rounded-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-destructive">Erro: {error}</div>;
  }

  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">
        Passo 3: Escolha o Horário Disponível
      </h3>
      <div className="flex flex-wrap justify-center gap-4">
        {availableTimes.length > 0 ? (
          availableTimes.map((time) => (
            <Badge
              key={time}
              variant="default"
              className="text-lg px-6 py-3 cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground bg-primary text-primary-foreground"
              onClick={() => onSelect(time)}
            >
              {time}
            </Badge>
          ))
        ) : (
          <p className="text-center text-muted-foreground">
            Não há horários disponíveis para este dia. Por favor, selecione
            outra data.
          </p>
        )}
      </div>
    </div>
  );
}
