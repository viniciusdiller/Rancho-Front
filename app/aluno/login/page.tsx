// app/aluno/login/page.tsx

"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Phone } from "lucide-react";
import { IMaskInput } from "react-imask"; // 1. Importamos o novo componente
import { cn } from "@/lib/utils";

export default function AlunoLoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // A lógica para remover a máscara antes de enviar continua a mesma
    const unmaskedPhone = phone.replace(/\D/g, "");

    const result = await signIn("phone-login", {
      redirect: false,
      phone: unmaskedPhone,
    });

    if (result?.error) {
      setError(
        "Número de telefone não encontrado ou inválido. Tente novamente."
      );
      setIsLoading(false);
    } else {
      router.push("/aluno/agenda");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm bg-card shadow-2xl rounded-xl animate-in fade-in-50 slide-in-from-bottom-10 duration-500">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <CardTitle className="text-3xl font-serif text-primary">
              Rancho AFG
            </CardTitle>
          </div>
          <CardDescription>
            Insira o seu telefone para ver os seus agendamentos.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <div className="relative flex items-center">
                <Phone className="absolute left-3 h-5 w-5 text-muted-foreground" />

                {/* 2. Usamos o novo componente IMaskInput */}
                <IMaskInput
                  id="phone"
                  mask="(00) 00000-0000" // A sintaxe da máscara é um pouco diferente
                  value={phone}
                  unmask={false} // Importante: não remove a máscara ao obter o valor
                  onAccept={(value) => setPhone(value as string)} // O evento de mudança chama-se onAccept
                  placeholder="(xx) xxxxx-xxxx"
                  required
                  className={cn(
                    "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors",
                    "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    "pl-10 focus-visible:ring-primary"
                  )}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pt-6">
            {error && (
              <p className="text-sm text-center text-destructive">{error}</p>
            )}
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 transition-transform duration-200 hover:scale-105"
              disabled={isLoading}
            >
              {isLoading ? "A entrar..." : "Entrar"}
            </Button>
            <Button variant="link" asChild>
              <Link href="/">Voltar à página inicial</Link>
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
