// components/booking-section.tsx

"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { LessonSelection } from "@/components/booking/lesson-selection";
import { PackageScheduler } from "@/components/booking/PackageScheduler";
import { ConfirmationForm } from "@/components/booking/confirmation-form";
import { isEqual, getWeek } from "date-fns";

export type SelectedSlot = {
  date: Date;
  time: string;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  duration: number;
};

export function BookingSection() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedSlots, setSelectedSlots] = useState<SelectedSlot[]>([]);
  const [requiredSlots, setRequiredSlots] = useState(0);
  const [slotError, setSlotError] = useState<string | null>(null); // NOVO ESTADO PARA O ERRO

  const goToNextStep = () => setCurrentStep((prev) => prev + 1);
  const goToPreviousStep = () => setCurrentStep((prev) => prev - 1);

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    if (lesson.title.includes("1x semana")) setRequiredSlots(4);
    else if (lesson.title.includes("2x semana")) setRequiredSlots(8);
    else setRequiredSlots(1);
    setCurrentStep(2);
  };

  const handleSlotToggle = (slot: SelectedSlot) => {
    // Limpa qualquer erro anterior ao tentar uma nova ação
    setSlotError(null);

    setSelectedSlots((prevSlots) => {
      const isAlreadySelected = prevSlots.some(
        (s) => isEqual(s.date, slot.date) && s.time === slot.time
      );

      if (isAlreadySelected) {
        return prevSlots.filter(
          (s) => !(isEqual(s.date, slot.date) && s.time === slot.time)
        );
      }

      // Validações de ADIÇÃO
      if (prevSlots.length >= requiredSlots) {
        setSlotError(
          "Você já selecionou o número máximo de aulas para este pacote."
        );
        return prevSlots;
      }

      if (requiredSlots > 1) {
        const weeklyLimit = requiredSlots === 8 ? 2 : 1;
        const weekNumberOfNewSlot = getWeek(slot.date, { weekStartsOn: 1 });
        const slotsInSameWeek = prevSlots.filter(
          (s) => getWeek(s.date, { weekStartsOn: 1 }) === weekNumberOfNewSlot
        ).length;

        if (slotsInSameWeek >= weeklyLimit) {
          setSlotError(
            `Você só pode selecionar ${weeklyLimit} horário(s) por semana para este pacote.`
          );
          return prevSlots;
        }
      }

      return [...prevSlots, slot];
    });
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedLesson(null);
    setSelectedSlots([]);
    setRequiredSlots(0);
  };

  return (
    <section id="booking" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Agende Sua Aula
          </h2>
          <p className="text-lg text-muted-foreground">
            {currentStep === 1
              ? "Primeiro, escolha a sua modalidade de aula."
              : "Agora, selecione os horários desejados."}
          </p>
        </div>

        {/* O indicador de progresso aqui pode ser ajustado para 3 passos se preferir */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 md:gap-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    currentStep >= step
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step}
                </div>
                {step < 4 && (
                  <div
                    className={`w-8 md:w-16 h-1 transition-colors ${
                      currentStep > step ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card className="p-6 md:p-8">
          {currentStep === 1 && (
            <LessonSelection onSelect={handleLessonSelect} />
          )}

          {currentStep === 2 && selectedLesson && (
            <PackageScheduler
              lesson={selectedLesson}
              requiredSlots={requiredSlots}
              selectedSlots={selectedSlots}
              onSlotToggle={handleSlotToggle}
              goToNextStep={goToNextStep}
              goToPreviousStep={goToPreviousStep}
              error={slotError} // Passa o erro para o componente filho
            />
          )}

          {currentStep === 3 && (
            <ConfirmationForm
              lesson={selectedLesson}
              slots={selectedSlots}
              goToPreviousStep={goToPreviousStep}
              onSuccess={handleReset}
            />
          )}
        </Card>
      </div>
    </section>
  );
}
