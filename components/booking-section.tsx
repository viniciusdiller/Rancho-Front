"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { LessonSelection } from "@/components/booking/lesson-selection";
import { DateSelection } from "@/components/booking/date-selection";
import { TimeSelection } from "@/components/booking/time-selection";
import { ConfirmationForm } from "@/components/booking/confirmation-form";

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
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");

  const goToNextStep = () => setCurrentStep((prev) => prev + 1);
  const goToPreviousStep = () => setCurrentStep((prev) => prev - 1);

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    goToNextStep();
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedLesson(null);
    setSelectedDate(undefined);
    setSelectedTime("");
  };

  return (
    <section id="booking" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Agende Sua Aula
          </h2>
          <p className="text-lg text-muted-foreground">
            Siga os passos abaixo para reservar sua experiência
          </p>
        </div>

        {/* Progress Indicator */}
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

          {currentStep === 2 && (
            <DateSelection
              selectedDate={selectedDate}
              onSelect={handleDateSelect}
              goToNextStep={goToNextStep}
              goToPreviousStep={goToPreviousStep}
            />
          )}

          {currentStep === 3 && selectedLesson && (
            <TimeSelection
              selectedDate={selectedDate}
              lesson={selectedLesson}
              selectedTime={selectedTime}
              onSelect={handleTimeSelect}
              goToNextStep={goToNextStep}
              goToPreviousStep={goToPreviousStep}
            />
          )}

          {currentStep === 4 && (
            <ConfirmationForm
              lesson={selectedLesson}
              date={selectedDate}
              time={selectedTime}
              goToPreviousStep={goToPreviousStep}
              onSuccess={handleReset}
            />
          )}
        </Card>
      </div>
    </section>
  );
}
