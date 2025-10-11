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

export default function AlunoLoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const result = await signIn("phone-login", {
      redirect: false,
      phone: phone,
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
    // Contentor principal para centrar o card
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      {/* Card com novas animações e estilos */}
      <Card
        className="
          w-full max-w-sm 
          bg-card shadow-2xl rounded-xl 
          animate-in fade-in-50 slide-in-from-bottom-10 duration-500
        "
      >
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
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(xx) xxxxx-xxxx"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-10 focus-visible:ring-primary" // Foco mais visível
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
              className="
                w-full bg-primary hover:bg-primary/90 
                transition-transform duration-200 hover:scale-105 hover:cursor-pointer
              "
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
