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
    <div className="flex min-h-screen items-center justify-center bg-muted/30">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-serif">Área do Aluno</CardTitle>
          <CardDescription>
            Insira o seu número de telefone para ver os seus agendamentos.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(xx) xxxxx-xxxx"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            {error && (
              <p className="text-sm text-center text-destructive">{error}</p>
            )}
            <Button type="submit" className="w-full" disabled={isLoading}>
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
