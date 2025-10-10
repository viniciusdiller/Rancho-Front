// components/booking/PackageScheduler.tsx

"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import type { Lesson, SelectedSlot } from "@/components/booking-section";
import { ptBR } from "date-fns/locale";
import { format, isEqual } from "date-fns";
import { X } from "lucide-react"; // Importamos o ícone 'X'
import { AlertCircle } from "lucide-react";

interface PackageSchedulerProps {
  lesson: Lesson;
  requiredSlots: number;
  selectedSlots: SelectedSlot[];
  error: string | null;
  onSlotToggle: (slot: SelectedSlot) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
}

export function PackageScheduler({
  lesson,
  requiredSlots,
  selectedSlots,
  onSlotToggle,
  goToNextStep,
  goToPreviousStep,
  error,
}: PackageSchedulerProps) {
  const [currentDate, setCurrentDate] = useState<Date | undefined>(new Date());
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [isLoadingTimes, setIsLoadingTimes] = useState(false);

  useEffect(() => {
    if (currentDate) {
      const fetchAvailability = async () => {
        setIsLoadingTimes(true);
        setAvailableTimes([]);
        try {
          const response = await fetch(
            `/api/availability?date=${currentDate.toISOString()}&lessonId=${
              lesson.id
            }`
          );
          if (!response.ok) throw new Error("Falha ao carregar horários.");
          const data = await response.json();
          setAvailableTimes(data);
        } catch (error) {
          console.error(error);
        } finally {
          setIsLoadingTimes(false);
        }
      };
      fetchAvailability();
    }
  }, [currentDate, lesson.id]);

  const disabledDays = [{ dayOfWeek: [0, 6] }, { before: new Date() }];

  const isSlotSelected = (time: string) => {
    if (!currentDate) return false;
    return selectedSlots.some(
      (slot) => isEqual(slot.date, currentDate) && slot.time === time
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-serif font-bold text-center mb-2">
        Selecione {requiredSlots} horário(s)
      </h2>
      <p className="text-center text-muted-foreground mb-6">
        Aulas selecionadas: {selectedSlots.length} de {requiredSlots}
      </p>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-md p-3 mb-4 flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          <p>{error}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Coluna do Calendário */}
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={currentDate}
            onSelect={setCurrentDate}
            disabled={disabledDays}
            locale={ptBR}
            className="rounded-md border"
          />
        </div>

        {/* Coluna dos Horários (COM NOVO DESIGN) */}
        <div className="border rounded-lg p-4">
          <h3 className="font-bold text-center mb-4">
            Horários para {currentDate ? format(currentDate, "dd/MM/yyyy") : ""}
          </h3>
          {isLoadingTimes ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-2">
              {availableTimes.length > 0 ? (
                availableTimes.map((time) => (
                  <Button
                    key={time}
                    variant={isSlotSelected(time) ? "default" : "outline"}
                    className="w-full justify-center hover:cursor-pointer"
                    onClick={() =>
                      currentDate && onSlotToggle({ date: currentDate, time })
                    }
                  >
                    {time}
                  </Button>
                ))
              ) : (
                <p className="text-center text-sm text-muted-foreground py-4">
                  Nenhum horário disponível para este dia.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* NOVA SECÇÃO: LISTA DE HORÁRIOS SELECIONADOS */}
      {selectedSlots.length > 0 && (
        <div className="mt-8">
          <h4 className="font-bold mb-3 text-center md:text-left">
            Horários Selecionados:
          </h4>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {selectedSlots.map((slot, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-md py-1 bg-accent text-accent-foreground flex items-center"
              >
                {format(slot.date, "dd/MM")} às {slot.time}
                <button
                  onClick={() => onSlotToggle(slot)}
                  className="ml-2 rounded-full hover:bg-black/10 p-0.5 hover:cursor-pointer"
                >
                  <X className="h-3 w-3 " />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Botões de Navegação */}
      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={goToPreviousStep}
          className="hover:cursor-pointer"
        >
          Voltar
        </Button>
        <Button
          onClick={goToNextStep}
          disabled={selectedSlots.length !== requiredSlots}
          className="hover:cursor-pointer"
        >
          Avançar
        </Button>
      </div>
    </div>
  );
}
