"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Lesson } from "@/components/booking-section"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

interface ConfirmationFormProps {
  lesson: Lesson | null
  date: Date | undefined
  time: string
}

export function ConfirmationForm({ lesson, date, time }: ConfirmationFormProps) {
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    terms: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowSuccess(true)
  }

  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">Passo 4: Confirme seus Dados</h3>

      {/* Booking Summary */}
      <div className="bg-muted/50 p-6 rounded-lg mb-8">
        <h4 className="font-semibold text-lg mb-3">Resumo do Agendamento</h4>
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium">Aula:</span> {lesson?.title}
          </p>
          <p>
            <span className="font-medium">Data:</span>{" "}
            {date ? format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) : ""}
          </p>
          <p>
            <span className="font-medium">Horário:</span> {time}
          </p>
          <p className="text-xl font-bold text-accent mt-4">Total: R$ {lesson?.price.toFixed(2)}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nome Completo</Label>
          <Input
            id="name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Telefone (WhatsApp)</Label>
          <Input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>

        <div className="flex items-start gap-2">
          <Checkbox
            id="terms"
            required
            checked={formData.terms}
            onCheckedChange={(checked) => setFormData({ ...formData, terms: checked as boolean })}
          />
          <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
            Li e aceito os termos de serviço e a política de cancelamento
          </Label>
        </div>

        <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg">
          Confirmar Agendamento
        </Button>
      </form>

      {/* Success Dialog */}
      <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-serif text-primary">
              Agendamento realizado com sucesso!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              Enviamos um e-mail com os detalhes para você. Nos vemos no Rancho AFG!
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Button onClick={() => setShowSuccess(false)} className="bg-accent hover:bg-accent/90">
            Fechar
          </Button>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
