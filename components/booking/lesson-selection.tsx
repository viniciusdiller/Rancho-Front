"use client"

import { Card, CardContent } from "@/components/ui/card"
import type { Lesson } from "@/components/booking-section"

const lessons: Lesson[] = [
  {
    id: "1",
    title: "Aula para Iniciantes",
    description: "60 minutos de aula focada nos fundamentos da montaria. Perfeito para quem está começando.",
    price: 150,
    image: "/beginner-horse-riding-lesson.jpg",
  },
  {
    id: "2",
    title: "Aula de Aperfeiçoamento",
    description: "90 minutos de técnicas avançadas para cavaleiros experientes. Melhore sua postura e controle.",
    price: 220,
    image: "/advanced-horse-riding-lesson.jpg",
  },
  {
    id: "3",
    title: "Passeio Guiado",
    description: "120 minutos de passeio pela natureza com guia experiente. Uma experiência inesquecível.",
    price: 280,
    image: "/guided-horse-trail-ride-in-nature.jpg",
  },
]

interface LessonSelectionProps {
  onSelect: (lesson: Lesson) => void
}

export function LessonSelection({ onSelect }: LessonSelectionProps) {
  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">Passo 1: Escolha sua Aula</h3>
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
              <h4 className="text-xl font-serif font-bold mb-2">{lesson.title}</h4>
              <p className="text-sm text-muted-foreground mb-4">{lesson.description}</p>
              <p className="text-2xl font-bold text-accent">R$ {lesson.price.toFixed(2)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
