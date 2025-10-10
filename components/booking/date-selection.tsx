"use client";

import { Calendar } from "@/components/ui/calendar";
import { ptBR } from "date-fns/locale";
import { Button } from "@/components/ui/button";

interface DateSelectionProps {
  selectedDate: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
}

export function DateSelection({
  selectedDate,
  onSelect,
  goToNextStep,
  goToPreviousStep,
}: DateSelectionProps) {
  const disabledDays = [{ dayOfWeek: [0, 6] }, { before: new Date() }];

  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">
        Passo 2: Selecione a Data
      </h3>
      <div className="flex justify-center">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={onSelect}
          disabled={disabledDays}
          locale={ptBR}
          className="rounded-md border"
        />
      </div>

      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={goToPreviousStep}
          className="hover:bg-accent hover:cursor-pointer hover:scale-110 transition-all duration-300"
        >
          Voltar
        </Button>
        <Button
          onClick={goToNextStep}
          disabled={!selectedDate}
          className="hover:bg-accent hover:cursor-pointer hover:scale-110 transition-all duration-300"
        >
          Avançar
        </Button>
      </div>
    </div>
  );
}
