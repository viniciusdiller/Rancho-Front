// components/booking/lesson-selection.tsx

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton"; // Importamos o componente de Skeleton
import type { Lesson } from "@/components/booking-section";

interface LessonSelectionProps {
  onSelect: (lesson: Lesson) => void;
}

export function LessonSelection({ onSelect }: LessonSelectionProps) {
  // Estados para guardar as aulas, o estado de carregamento e possíveis erros
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect é um hook do React que executa código quando o componente é montado
  useEffect(() => {
    // Definimos uma função async para poder usar 'await'
    const fetchLessons = async () => {
      try {
        // Fazemos a chamada à nossa API
        const response = await fetch("/api/lessons");
        if (!response.ok) {
          throw new Error("Falha ao buscar as aulas.");
        }
        const data = await response.json();
        setLessons(data); // Guardamos os dados recebidos no nosso estado
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Ocorreu um erro desconhecido."
        );
      } finally {
        setIsLoading(false); // Marcamos que o carregamento terminou
      }
    };

    fetchLessons(); // Executamos a função
  }, []); // O array vazio [] significa que este efeito só executa uma vez, quando o componente é montado

  // Se estiver a carregar, mostramos "skeletons" para uma melhor experiência do utilizador
  if (isLoading) {
    return (
      <div>
        <h3 className="text-2xl font-serif font-bold text-center mb-6">
          Passo 1: Escolha sua Aula
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Skeletons que imitam o layout do card */}
          {[...Array(3)].map((_, index) => (
            <Card key={index} className="flex flex-col">
              <Skeleton className="w-full h-48 rounded-t-lg" />
              <CardContent className="p-4 flex flex-col gap-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-8 w-1/2 mt-2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Se houver um erro, mostramos uma mensagem
  if (error) {
    return <div className="text-center text-destructive">Erro: {error}</div>;
  }

  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">
        Passo 1: Escolha sua Aula
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <Card
            key={lesson.id}
            className="cursor-pointer transition-all hover:shadow-lg hover:border-accent"
            onClick={() => onSelect(lesson)}
          >
            <img
              src={lesson.image || "/placeholder.svg"}
              alt={lesson.title}
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <CardContent className="p-4">
              <h4 className="text-xl font-serif font-bold mb-2">
                {lesson.title}
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                {lesson.description}
              </p>
              <p className="text-2xl font-bold text-accent">
                R$ {lesson.price.toFixed(2)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
