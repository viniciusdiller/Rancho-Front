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
import type { Lesson, SelectedSlot } from "@/components/booking-section";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { IMaskInput } from "react-imask"; // 1. Importamos o componente de máscara
import { cn } from "@/lib/utils"; // Importamos o utilitário de classes
import { toast, useToast } from "@/components/ui/use-toast";

interface ConfirmationFormProps {
  lesson: Lesson | null;
  slots: SelectedSlot[];
  goToPreviousStep: () => void;
  onSuccess: () => void;
}

export function ConfirmationForm({
  lesson,
  slots,
  goToPreviousStep,
  onSuccess,
}: ConfirmationFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "", // O estado inicial continua a ser uma string vazia
    terms: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Removemos a máscara do telefone antes de enviar para a API
    const unmaskedPhone = formData.phone.replace(/\D/g, "");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: unmaskedPhone, // Enviamos o número limpo
          lessonId: lesson?.id,
          slots: slots,
        }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Falha ao confirmar o agendamento.");
      }
      const formattedSlots = slots
        .map((slot) => `- ${format(slot.date, "dd/MM/yyyy")} às ${slot.time}`)
        .join("\n");

      // 2. Construir a mensagem
      const message =
        `Olá! Gostaria de confirmar meu agendamento no Rancho AFG.\n\n` +
        `*Nome:* ${formData.name}\n` +
        `*Pacote:* ${lesson?.title}\n` +
        `*Valor:* R$ ${lesson?.price.toFixed(2)}\n\n` +
        `*Horários Selecionados:*\n${formattedSlots}`;

      // 3. Codificar a mensagem para URL
      const encodedMessage = encodeURIComponent(message);

      // 4. Construir o URL do WhatsApp e redirecionar
      const whatsappUrl = `https://wa.me/5522992634938?text=${encodedMessage}`;

      // Abre o WhatsApp numa nova aba
      window.open(whatsappUrl, "_blank");

      // Mostra uma mensagem de sucesso no site e reinicia o formulário
      toast({
        title: "Quase lá!",
        description:
          "Confirme a mensagem no WhatsApp para finalizar seu agendamento.",
      });
      onSuccess(); // Reinicia o fluxo de agendamento
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Erro",
        description:
          err instanceof Error ? err.message : "Ocorreu um erro desconhecido.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate total price based on lesson price and number of slots
  const totalPrice = lesson ? lesson.price * slots.length : 0;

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
        <div className="space-y-2">
          <Label htmlFor="name">Nome Completo</Label>
          <Input
            id="name"
            required
            value={formData.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail (Opcional)</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        {/* 2. SUBSTITUÍMOS O INPUT DE TELEFONE */}
        <div className="space-y-2">
          <Label htmlFor="phone">Telefone (WhatsApp)</Label>
          <IMaskInput
            id="phone"
            mask="(00) 00000-0000"
            value={formData.phone}
            onAccept={(value) =>
              setFormData({ ...formData, phone: value as string })
            }
            placeholder="(00) 00000-0000"
            required
            className={cn(
              "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors",
              "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              "disabled:cursor-not-allowed disabled:opacity-50"
            )}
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

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={goToPreviousStep}
            type="button"
            className="hover:cursor-pointer"
          >
            Voltar
          </Button>
          <Button
            type="submit"
            size="lg"
            className="bg-accent hover:bg-primary/90 hover:cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? "A confirmar..." : "Confirmar Agendamento"}
          </Button>
        </div>
      </form>
    </div>
  );
}
