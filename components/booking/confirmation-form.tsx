"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Lesson, SelectedSlot } from "@/components/booking-section"; // Importa SelectedSlot
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

// 1. ATUALIZAMOS A INTERFACE DE PROPRIEDADES
interface ConfirmationFormProps {
  lesson: Lesson | null;
  slots: SelectedSlot[]; // Recebe a lista de horários
  goToPreviousStep: () => void;
  onSuccess: () => void;
}

// 2. ATUALIZAMOS A ASSINATURA DA FUNÇÃO PARA RECEBER AS NOVAS PROPRIEDADES
export function ConfirmationForm({
  lesson,
  slots,
  goToPreviousStep,
  onSuccess,
}: ConfirmationFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    terms: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Envia o corpo do pedido no novo formato esperado pela API
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          lessonId: lesson?.id,
          slots: slots, // Envia a lista de horários
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Falha ao confirmar o agendamento.");
      }

      setShowSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocorreu um erro desconhecido."
      );
    } finally {
      setIsLoading(false);
    }
  };
  const totalPrice = lesson ? lesson.price : 0;

  return (
    <div>
      <h3 className="text-2xl font-serif font-bold text-center mb-6">
        Passo 3: Confirme seus Dados
      </h3>

      {/* Resumo do Agendamento Atualizado */}
      <div className="bg-muted/50 p-6 rounded-lg mb-8">
        <h4 className="font-semibold text-lg mb-3">Resumo do Agendamento</h4>
        <div className="space-y-4 text-sm">
          <p>
            <span className="font-medium">Pacote:</span> {lesson?.title}
          </p>
          <div>
            <span className="font-medium">Horários Selecionados:</span>
            <ul className="list-disc list-inside mt-1">
              {slots.map((slot, index) => (
                <li key={index}>
                  {format(slot.date, "dd/MM/yyyy")} às {slot.time}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xl font-bold text-accent pt-2 border-t mt-4">
            Total: R$ {totalPrice.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Form (com alterações nos botões) */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ... (os inputs do formulário continuam iguais) ... */}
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
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Telefone (WhatsApp)</Label>
          <Input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>
        <div className="flex items-start gap-2">
          <Checkbox
            id="terms"
            required
            checked={formData.terms}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, terms: checked as boolean })
            }
          />
          <Label
            htmlFor="terms"
            className="text-sm leading-relaxed cursor-pointer"
          >
            Li e aceito os termos de serviço e a política de cancelamento
          </Label>
        </div>

        {error && (
          <p className="text-sm text-center text-destructive">{error}</p>
        )}

        {/* 3. ADICIONAMOS A LÓGICA DOS BOTÕES DE NAVEGAÇÃO AQUI */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={goToPreviousStep}
            type="button"
            className="hover:bg-accent hover:cursor-pointer hover:scale-110 transition-all duration-300"
          >
            Voltar
          </Button>
          <Button
            type="submit"
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
            disabled={isLoading}
          >
            {isLoading ? "A confirmar..." : "Confirmar Agendamento"}
          </Button>
        </div>
      </form>

      {/* Success Dialog (com pequena alteração no botão 'Fechar') */}
      <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-serif text-primary">
              Agendamento realizado com sucesso!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              Sua aula foi agendada. Em breve, entraremos em contato via
              WhatsApp para confirmar os detalhes.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Button
            onClick={() => {
              setShowSuccess(false);
              onSuccess(); // Chama a função para reiniciar o fluxo
            }}
            className="bg-accent hover:bg-accent/90 hover:cursor-pointer"
          >
            Fazer Novo Agendamento
          </Button>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
